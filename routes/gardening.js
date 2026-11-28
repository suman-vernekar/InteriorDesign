import express from 'express';
import Nursery from '../models/Nursery.js';
import Plant from '../models/Plant.js';
import { grassTypes } from '../data/seedData.js';
import { optionalAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/grass-types', (_req, res) => {
  res.json({ grassTypes });
});

router.get('/nurseries', async (req, res, next) => {
  try {
    const { city, slug } = req.query;
    const filter = {};
    if (city) filter.city = String(city).toLowerCase();
    if (slug) filter.slug = String(slug);

    const nurseries = await Nursery.find(filter).sort({ name: 1 });
    res.json({ nurseries });
  } catch (err) {
    next(err);
  }
});

router.get('/plants', async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category && category !== 'all') {
      filter.category = String(category);
    }
    if (search) {
      filter.name = { $regex: String(search).trim(), $options: 'i' };
    }
    const plants = await Plant.find(filter).sort({ createdAt: -1 });
    res.json({ plants });
  } catch (err) {
    next(err);
  }
});

router.post('/plants', optionalAuth, upload.single('plantImage'), async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const price = Number(req.body.price);
    const category = String(req.body.category || 'Flowering').trim();
    const description = String(req.body.description || '').trim();
    const careLevel = String(req.body.careLevel || 'Moderate').trim();
    const sunlight = String(req.body.sunlight || 'Full Sun').trim();
    const sellerName = String(
      req.body.sellerName ||
        (req.user ? `${req.user.firstName} ${req.user.lastName}` : 'Community Grower')
    ).trim();

    if (!name || !Number.isFinite(price) || price <= 0) {
      return res.status(400).json({ error: 'Plant name and a valid positive price are required.' });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const plant = await Plant.create({
      name,
      price,
      category,
      description: description || `${name} listed via the Heritage Garden Marketplace.`,
      careLevel,
      sunlight,
      sellerName,
      imageUrl,
      userId: req.user?.id || null,
    });

    res.status(201).json({
      message: `${name} has been listed in the Plant Marketplace!`,
      plant,
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/plants/:id', optionalAuth, async (req, res, next) => {
  try {
    const deleted = await Plant.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Plant listing not found' });
    }
    res.json({ message: 'Plant listing removed', id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
