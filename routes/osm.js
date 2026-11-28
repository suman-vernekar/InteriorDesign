import express from 'express';

const router = express.Router();

const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org';
const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
];
const HEADERS = {
  'User-Agent': 'heritage-design-mern/1.0 (contact@heritage-design.example)',
  'Accept-Language': 'en',
  'Referer': 'https://heritage-design.example',
};

// Overpass tag sets by category
const TAG_SETS = {
  nursery: [
    '["shop"="garden_centre"]',
    '["amenity"="plant_nursery"]',
    '["shop"="florist"]',
    '["shop"="agrarian"]',
  ],
  interior: [
    '["shop"="interior_design"]',
    '["craft"="interior_decorator"]',
    '["shop"="furniture"]',
    '["shop"="houseware"]',
  ],
  all: [
    '["shop"="garden_centre"]',
    '["amenity"="plant_nursery"]',
    '["shop"="interior_design"]',
    '["craft"="interior_decorator"]',
    '["shop"="florist"]',
  ],
};

function buildOverpassQuery(lat, lon, radiusM, category) {
  const tags = TAG_SETS[category] || TAG_SETS.all;
  const radius = radiusM || 12000;
  const lines = tags.flatMap((tag) => [
    `  node${tag}(around:${radius},${lat},${lon});`,
    `  way${tag}(around:${radius},${lat},${lon});`,
  ]);
  return `[out:json][timeout:25];\n(\n${lines.join('\n')}\n);\nout center body;`;
}

// GET /api/osm/status
router.get('/status', (_req, res) => {
  res.json({ provider: 'OpenStreetMap + Overpass', ready: true });
});

// GET /api/osm/geocode?q=Hassan+Karnataka
router.get('/geocode', async (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) return res.status(400).json({ error: 'q is required' });

  try {
    const url = `${NOMINATIM_BASE}/search?q=${encodeURIComponent(q)}&format=json&limit=5&addressdetails=1`;
    const resp = await fetch(url, { headers: HEADERS });
    if (!resp.ok) throw new Error(`Nominatim ${resp.status}`);
    const data = await resp.json();
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// GET /api/osm/reverse?lat=...&lon=...
router.get('/reverse', async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: 'lat and lon are required' });

  try {
    const url = `${NOMINATIM_BASE}/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;
    const resp = await fetch(url, { headers: HEADERS });
    if (!resp.ok) throw new Error(`Nominatim ${resp.status}`);
    const data = await resp.json();
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// POST /api/osm/search
// Body: { lat, lon, radius?, category? }
router.post('/search', async (req, res) => {
  const { lat, lon, radius, category = 'all' } = req.body || {};

  if (lat == null || lon == null) {
    return res.status(400).json({ error: 'lat and lon are required' });
  }

  const query = buildOverpassQuery(parseFloat(lat), parseFloat(lon), radius, category);

  try {
    let resp = null;
    let lastErrorText = '';
    for (const endpoint of OVERPASS_ENDPOINTS) {
      try {
        const attempt = await fetch(endpoint, {
          method: 'POST',
          headers: { ...HEADERS, 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `data=${encodeURIComponent(query)}`,
          signal: AbortSignal.timeout(12000),
        });
        if (attempt.ok) {
          resp = attempt;
          break;
        }
        lastErrorText = `Overpass ${attempt.status}: ${(await attempt.text()).slice(0, 200)}`;
      } catch (e) {
        lastErrorText = e.message;
      }
    }

    if (!resp) {
      return res.status(502).json({ error: 'All Overpass endpoints failed', detail: lastErrorText });
    }

    const data = await resp.json();
    const elements = (data.elements || []).map((el) => ({
      id: el.id,
      type: el.type,
      lat: el.lat ?? el.center?.lat,
      lon: el.lon ?? el.center?.lon,
      tags: el.tags || {},
      name: el.tags?.name || 'Unnamed',
      address: [
        el.tags?.['addr:housenumber'],
        el.tags?.['addr:street'],
        el.tags?.['addr:city'],
        el.tags?.['addr:state'],
      ]
        .filter(Boolean)
        .join(', '),
      website: el.tags?.website || el.tags?.['contact:website'] || null,
      phone: el.tags?.phone || el.tags?.['contact:phone'] || null,
      opening_hours: el.tags?.opening_hours || null,
      osm_url: `https://www.openstreetmap.org/${el.type}/${el.id}`,
    }));

    res.json({ count: elements.length, elements });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

export default router;
