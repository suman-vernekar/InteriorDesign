import mongoose from 'mongoose';

const plantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 1 },
    category: { type: String, default: 'Flowering', trim: true },
    description: { type: String, default: '', trim: true },
    careLevel: { type: String, default: 'Moderate', trim: true },
    sunlight: { type: String, default: 'Full Sun', trim: true },
    imageUrl: { type: String, default: '' },
    sellerName: { type: String, default: 'Heritage Nursery', trim: true },
    inStock: { type: Boolean, default: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Plant', plantSchema);
