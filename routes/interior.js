import express from 'express';
import Consultation from '../models/Consultation.js';
import HomeEstimate from '../models/HomeEstimate.js';
import KitchenEstimate from '../models/KitchenEstimate.js';
import { interiorCategories } from '../data/seedData.js';
import { optionalAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9]{10}$/;

const APARTMENT_BASE_LAKH = {
  '1BHK': 4.5,
  '2BHK': 7.2,
  '3BHK': 10.5,
  '4BHK': 14.5,
  '5BHK+': 19.0,
};

const KITCHEN_LAYOUT_MULTIPLIER = {
  Straight: 0.9,
  'L-shaped': 1.0,
  Parallel: 1.15,
  'U-shaped': 1.3,
};

const KITCHEN_PACKAGE_RATE_PER_FT = {
  essentials: 0.14,
  premium: 0.22,
  luxury: 0.34,
};

router.get('/catalog', (req, res) => {
  const { topic } = req.query;
  if (topic) {
    const category = interiorCategories.find((c) => c.slug === topic);
    if (!category) {
      return res.status(404).json({ error: 'Design category not found' });
    }
    return res.json({ category });
  }
  res.json({ categories: interiorCategories });
});

router.get('/consultations', optionalAuth, async (req, res, next) => {
  try {
    const filter = req.user ? { $or: [{ userId: req.user.id }, { userId: null }] } : {};
    const consultations = await Consultation.find(filter).sort({ createdAt: -1 }).limit(50);
    res.json({ consultations });
  } catch (err) {
    next(err);
  }
});

router.post('/consultations', optionalAuth, async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const mobile = String(req.body.mobile || '').trim();
    const property = String(req.body.property || '').trim();
    const whatsappUpdates = Boolean(req.body.whatsappUpdates ?? true);
    const designTopic = String(req.body.designTopic || '').trim();

    if (!name || !email || !mobile || !property) {
      return res.status(400).json({ error: 'Please fill in all required fields.' });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!PHONE_RE.test(mobile)) {
      return res.status(400).json({ error: 'Mobile number must be exactly 10 digits.' });
    }

    const consultation = await Consultation.create({
      name,
      email,
      mobile,
      property,
      whatsappUpdates,
      designTopic,
      userId: req.user?.id || null,
    });

    res.status(201).json({
      message: `Thank you, ${name}! Your consultation request has been submitted successfully.`,
      consultation,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/estimates', optionalAuth, async (req, res, next) => {
  try {
    const filter = req.user ? { $or: [{ userId: req.user.id }, { userId: null }] } : {};
    const estimates = await HomeEstimate.find(filter).sort({ createdAt: -1 }).limit(50);
    res.json({ estimates });
  } catch (err) {
    next(err);
  }
});

router.post('/estimates', optionalAuth, upload.array('roomImages', 20), async (req, res, next) => {
  try {
    const apartmentType = String(req.body.apartmentType || '').trim();
    const extraDiningCount = Math.max(0, Number(req.body.extraDiningCount || 0));

    const rawRooms = typeof req.body.rooms === 'string' ? JSON.parse(req.body.rooms) : req.body.rooms || [];
    const rawContact =
      typeof req.body.contact === 'string' ? JSON.parse(req.body.contact) : req.body.contact || {};

    if (!APARTMENT_BASE_LAKH[apartmentType]) {
      return res.status(400).json({ error: 'Please select a valid apartment type.' });
    }

    const firstName = String(rawContact.firstName || '').trim();
    const email = String(rawContact.email || '').trim().toLowerCase();
    const phoneCode = String(rawContact.phoneCode || '+91').trim();
    const phone = String(rawContact.phone || '').trim();
    const propertyAddress = String(rawContact.propertyAddress || '').trim();
    const whatsappUpdates = Boolean(rawContact.whatsappUpdates ?? true);

    if (!firstName || !/^[a-zA-Z\s]+$/.test(firstName)) {
      return res.status(400).json({ error: 'Name must contain only letters.' });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!PHONE_RE.test(phone)) {
      return res.status(400).json({ error: 'Phone number must be exactly 10 digits.' });
    }
    if (!propertyAddress) {
      return res.status(400).json({ error: 'Property address is required.' });
    }

    const uploadedFiles = req.files || [];
    const rooms = rawRooms
      .map((room) => {
        const fileIndex = Number.isInteger(room.fileIndex) ? room.fileIndex : -1;
        const uploaded = fileIndex >= 0 ? uploadedFiles[fileIndex] : null;
        return {
          roomName: String(room.roomName || 'Room').trim(),
          width: Math.max(1, Number(room.width || 10)),
          height: Math.max(1, Number(room.height || 10)),
          imageUrl: uploaded ? `/uploads/${uploaded.filename}` : '',
        };
      })
      .filter((r) => r.roomName && r.width > 0 && r.height > 0);

    const totalSqFt = rooms.reduce((sum, r) => sum + r.width * r.height, 0);
    const base = APARTMENT_BASE_LAKH[apartmentType];
    const areaAddon = Math.min(8, (totalSqFt / 450) * 1.15);
    const diningAddon = extraDiningCount * 0.65;
    const minEstimateLakh = Number((base + areaAddon * 0.6 + diningAddon).toFixed(1));
    const maxEstimateLakh = Number((minEstimateLakh * 1.32 + 0.8).toFixed(1));

    const estimate = await HomeEstimate.create({
      apartmentType,
      extraDiningCount,
      rooms,
      contact: {
        firstName,
        email,
        phoneCode,
        phone,
        propertyAddress,
        whatsappUpdates,
      },
      minEstimateLakh,
      maxEstimateLakh,
      userId: req.user?.id || null,
    });

    res.status(201).json({
      message: 'Home interior estimate generated and saved!',
      estimate,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/kitchen-estimates', optionalAuth, async (req, res, next) => {
  try {
    const filter = req.user ? { $or: [{ userId: req.user.id }, { userId: null }] } : {};
    const kitchenEstimates = await KitchenEstimate.find(filter).sort({ createdAt: -1 }).limit(50);
    res.json({ kitchenEstimates });
  } catch (err) {
    next(err);
  }
});

router.post('/kitchen-estimates', optionalAuth, async (req, res, next) => {
  try {
    const layout = String(req.body.layout || '').trim();
    const measurementA = Number(req.body.measurementA || 0);
    const measurementB = Number(req.body.measurementB || 0);
    const packageTier = String(req.body.packageTier || '').trim().toLowerCase();
    const contact = req.body.contact || {};

    if (!KITCHEN_LAYOUT_MULTIPLIER[layout]) {
      return res.status(400).json({ error: 'Please select a valid kitchen layout.' });
    }
    if (!measurementA || measurementA <= 0 || !measurementB || measurementB <= 0) {
      return res.status(400).json({ error: 'Valid positive measurements A and B are required.' });
    }
    if (!KITCHEN_PACKAGE_RATE_PER_FT[packageTier]) {
      return res.status(400).json({ error: 'Please select Essentials, Premium, or Luxury package.' });
    }

    const name = String(contact.name || '').trim();
    const email = String(contact.email || '').trim().toLowerCase();
    const phoneCode = String(contact.phoneCode || '+91').trim();
    const phone = String(contact.phone || '').trim();
    const property = String(contact.property || '').trim();
    const whatsappUpdates = Boolean(contact.whatsappUpdates ?? true);

    if (!name || !EMAIL_RE.test(email) || !PHONE_RE.test(phone) || !property) {
      return res.status(400).json({
        error: 'Please enter valid name, email, 10-digit phone number, and property details.',
      });
    }

    const linearFeet = measurementA + measurementB;
    const rawLakh =
      linearFeet * KITCHEN_PACKAGE_RATE_PER_FT[packageTier] * KITCHEN_LAYOUT_MULTIPLIER[layout];
    const minEstimateLakh = Number(Math.max(1.2, rawLakh * 0.9).toFixed(2));
    const maxEstimateLakh = Number((minEstimateLakh * 1.25).toFixed(2));

    const kitchenEstimate = await KitchenEstimate.create({
      layout,
      measurementA,
      measurementB,
      packageTier,
      contact: {
        name,
        email,
        phoneCode,
        phone,
        property,
        whatsappUpdates,
      },
      minEstimateLakh,
      maxEstimateLakh,
      userId: req.user?.id || null,
    });

    res.status(201).json({
      message: 'Kitchen estimate generated and saved!',
      kitchenEstimate,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
