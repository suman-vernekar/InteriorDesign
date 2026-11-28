import express from 'express';
import Contact from '../models/Contact.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const filter = req.user ? { $or: [{ userId: req.user.id }, { userId: null }] } : {};
    const contacts = await Contact.find(filter).sort({ createdAt: -1 }).limit(50);
    res.json({ contacts });
  } catch (err) {
    next(err);
  }
});

router.post('/', optionalAuth, async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const phone = String(req.body.phone || '').trim();
    const message = String(req.body.message || '').trim();
    const source = ['homepage', 'interior', 'gardening'].includes(req.body.source)
      ? req.body.source
      : 'homepage';

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: 'All fields are required. Please fill out the form completely.' });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Invalid email address. Please enter a valid email.' });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
      source,
      userId: req.user?.id || null,
    });

    res.status(201).json({
      message: 'Your message has been saved. Thank you for contacting us!',
      contact,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
