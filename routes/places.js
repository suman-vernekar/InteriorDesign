import express from 'express';
import SavedPlace from '../models/SavedPlace.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

const PLACES_NEW_BASE = 'https://places.googleapis.com/v1';
const PLACES_LEGACY_BASE = 'https://maps.googleapis.com/maps/api/place';
const PHOTO_NAME_RE = /^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/;
const FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.location',
  'places.rating',
  'places.userRatingCount',
  'places.nationalPhoneNumber',
  'places.regularOpeningHours.openNow',
  'places.googleMapsUri',
  'places.websiteUri',
  'places.photos',
].join(',');

function getApiKey() {
  return (process.env.GOOGLE_MAPS_API_KEY || '').trim();
}

function normalizeNewPlace(place) {
  const firstPhoto = place.photos?.[0]?.name;
  return {
    id: place.id,
    name: place.displayName?.text || 'Unnamed Place',
    address: place.formattedAddress || '',
    phone: place.nationalPhoneNumber || '',
    rating: place.rating ?? null,
    userRatingCount: place.userRatingCount ?? 0,
    openNow: place.regularOpeningHours?.openNow ?? null,
    googleMapsUri:
      place.googleMapsUri ||
      (place.location
        ? `https://www.google.com/maps/search/?api=1&query=${place.location.latitude},${place.location.longitude}&query_place_id=${encodeURIComponent(place.id)}`
        : ''),
    websiteUri: place.websiteUri || '',
    location: place.location
      ? { latitude: place.location.latitude, longitude: place.location.longitude }
      : null,
    photoUrl: firstPhoto ? `/api/places/photo?name=${encodeURIComponent(firstPhoto)}` : '',
  };
}

function normalizeLegacyPlace(place) {
  const ref = place.photos?.[0]?.photo_reference;
  const lat = place.geometry?.location?.lat;
  const lng = place.geometry?.location?.lng;
  return {
    id: place.place_id,
    name: place.name || 'Unnamed Place',
    address: place.formatted_address || '',
    phone: '',
    rating: place.rating ?? null,
    userRatingCount: place.user_ratings_total ?? 0,
    openNow: place.opening_hours?.open_now ?? null,
    googleMapsUri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${place.name || ''} ${place.formatted_address || ''}`.trim()
    )}&query_place_id=${encodeURIComponent(place.place_id)}`,
    websiteUri: '',
    location: lat !== undefined && lng !== undefined ? { latitude: lat, longitude: lng } : null,
    photoUrl: ref ? `/api/places/photo?photoreference=${encodeURIComponent(ref)}` : '',
  };
}

router.get('/status', (_req, res) => {
  res.json({
    configured: Boolean(getApiKey()),
    provider: 'Google Maps Places API (New)',
  });
});

router.post('/search', async (req, res, next) => {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      return res.status(503).json({
        code: 'MAPS_API_KEY_MISSING',
        error: 'Google Maps Places API key is not configured. Add GOOGLE_MAPS_API_KEY to server/.env.',
      });
    }

    const query = String(req.body.query || '').trim();
    const category = String(req.body.category || 'nursery').trim();
    const latitude = req.body.latitude !== undefined ? Number(req.body.latitude) : null;
    const longitude = req.body.longitude !== undefined ? Number(req.body.longitude) : null;
    const radiusMeters = Math.min(50000, Math.max(1000, Number(req.body.radiusMeters || 12000)));

    const defaultQuery =
      category === 'interior'
        ? 'interior design studio showroom'
        : 'plant nursery garden center';
    const textQuery = query || defaultQuery;

    const payload = {
      textQuery,
      maxResultCount: 12,
    };

    if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
      payload.locationBias = {
        circle: {
          center: { latitude, longitude },
          radius: radiusMeters,
        },
      };
    }

    const response = await fetch(`${PLACES_NEW_BASE}/places:searchText`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': FIELD_MASK,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      const apiReason = data?.error?.details?.find((d) => d.reason)?.reason;
      const shouldTryLegacy = response.status === 403 || apiReason === 'SERVICE_DISABLED';

      if (shouldTryLegacy) {
        const legacyParams = new URLSearchParams({
          query: textQuery,
          key: apiKey,
        });
        if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
          legacyParams.set('location', `${latitude},${longitude}`);
          legacyParams.set('radius', String(radiusMeters));
        }

        const legacyRes = await fetch(`${PLACES_LEGACY_BASE}/textsearch/json?${legacyParams}`);
        const legacyData = await legacyRes.json();
        if (legacyData.status === 'OK' || legacyData.status === 'ZERO_RESULTS') {
          return res.json({
            provider: 'Google Maps Places API (Legacy)',
            places: (legacyData.results || []).slice(0, 12).map(normalizeLegacyPlace),
          });
        }
        return res.status(502).json({
          error: legacyData.error_message || data?.error?.message || 'Google Places API request failed.',
        });
      }

      return res.status(response.status).json({
        error: data?.error?.message || 'Google Places API request failed.',
      });
    }

    res.json({
      provider: 'Google Maps Places API (New)',
      places: (data.places || []).map(normalizeNewPlace),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/autocomplete', async (req, res, next) => {
  try {
    const apiKey = getApiKey();
    const input = String(req.body.input || '').trim();
    if (!apiKey || input.length < 2) {
      return res.json({ configured: Boolean(apiKey), suggestions: [] });
    }

    const response = await fetch(`${PLACES_NEW_BASE}/places:autocomplete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'suggestions.placePrediction.placeId,suggestions.placePrediction.text.text',
      },
      body: JSON.stringify({ input }),
    });

    const data = await response.json();
    if (!response.ok) {
      return res.json({ configured: true, suggestions: [] });
    }

    const suggestions = (data.suggestions || [])
      .map((item) => item.placePrediction)
      .filter(Boolean)
      .map((p) => ({
        placeId: p.placeId,
        text: p.text?.text || '',
      }))
      .filter((p) => p.text);

    res.json({ configured: true, suggestions });
  } catch (err) {
    next(err);
  }
});

router.get('/photo', async (req, res, next) => {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      return res.status(503).send('Google Maps API key not configured');
    }

    const name = String(req.query.name || '').trim();
    const photoreference = String(req.query.photoreference || '').trim();

    let upstreamUrl = '';
    if (name) {
      if (!PHOTO_NAME_RE.test(name)) {
        return res.status(400).send('Invalid photo resource name');
      }
      upstreamUrl = `${PLACES_NEW_BASE}/${name}/media?maxWidthPx=640&key=${encodeURIComponent(apiKey)}`;
    } else if (photoreference && /^[A-Za-z0-9_-]+$/.test(photoreference)) {
      upstreamUrl = `${PLACES_LEGACY_BASE}/photo?maxwidth=640&photoreference=${encodeURIComponent(
        photoreference
      )}&key=${encodeURIComponent(apiKey)}`;
    } else {
      return res.status(400).send('Missing photo reference');
    }

    const upstream = await fetch(upstreamUrl);
    if (!upstream.ok) {
      return res.status(upstream.status).send('Failed to fetch place photo');
    }

    const contentType = upstream.headers.get('content-type') || 'image/jpeg';
    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buffer);
  } catch (err) {
    next(err);
  }
});

router.get('/saved', optionalAuth, async (req, res, next) => {
  try {
    const filter = req.user ? { $or: [{ userId: req.user.id }, { userId: null }] } : {};
    const places = await SavedPlace.find(filter).sort({ createdAt: -1 }).limit(50);
    res.json({ places });
  } catch (err) {
    next(err);
  }
});

router.post('/saved', optionalAuth, async (req, res, next) => {
  try {
    const placeId = String(req.body.id || req.body.placeId || '').trim();
    const name = String(req.body.name || '').trim();
    if (!placeId || !name) {
      return res.status(400).json({ error: 'Place id and name are required.' });
    }

    const doc = await SavedPlace.findOneAndUpdate(
      { placeId },
      {
        placeId,
        name,
        address: String(req.body.address || '').trim(),
        phone: String(req.body.phone || '').trim(),
        rating: req.body.rating ?? null,
        userRatingCount: Number(req.body.userRatingCount || 0),
        googleMapsUri: String(req.body.googleMapsUri || '').trim(),
        websiteUri: String(req.body.websiteUri || '').trim(),
        category: ['nursery', 'interior', 'other'].includes(req.body.category)
          ? req.body.category
          : 'nursery',
        location: req.body.location || { latitude: null, longitude: null },
        photoUrl: String(req.body.photoUrl || '').trim(),
        userId: req.user?.id || null,
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(201).json({ message: `${name} saved to MongoDB!`, place: doc });
  } catch (err) {
    next(err);
  }
});

router.delete('/saved/:placeId', optionalAuth, async (req, res, next) => {
  try {
    const deleted = await SavedPlace.findOneAndDelete({ placeId: req.params.placeId });
    if (!deleted) {
      return res.status(404).json({ error: 'Saved place not found' });
    }
    res.json({ message: 'Removed from saved places', placeId: req.params.placeId });
  } catch (err) {
    next(err);
  }
});

export default router;
