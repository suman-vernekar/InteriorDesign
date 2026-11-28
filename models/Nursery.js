import mongoose from 'mongoose';

const nurserySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, lowercase: true, trim: true },
    cityDisplay: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    specialty: { type: String, default: 'Exotic plants and ornamental flowers', trim: true },
    galleryItems: {
      type: [{ title: String, subtitle: String }],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model('Nursery', nurserySchema);
