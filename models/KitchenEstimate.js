import mongoose from 'mongoose';

const kitchenEstimateSchema = new mongoose.Schema(
  {
    layout: {
      type: String,
      required: true,
      enum: ['L-shaped', 'Straight', 'U-shaped', 'Parallel'],
    },
    measurementA: { type: Number, required: true, min: 1 },
    measurementB: { type: Number, required: true, min: 1 },
    packageTier: {
      type: String,
      required: true,
      enum: ['essentials', 'premium', 'luxury'],
    },
    contact: {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true, trim: true },
      phoneCode: { type: String, default: '+91' },
      phone: { type: String, required: true, trim: true },
      property: { type: String, required: true, trim: true },
      whatsappUpdates: { type: Boolean, default: true },
    },
    minEstimateLakh: { type: Number, required: true },
    maxEstimateLakh: { type: Number, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

export default mongoose.model('KitchenEstimate', kitchenEstimateSchema);
