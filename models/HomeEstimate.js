import mongoose from 'mongoose';

const roomDimensionSchema = new mongoose.Schema(
  {
    roomName: { type: String, required: true, trim: true },
    width: { type: Number, required: true, min: 1 },
    height: { type: Number, required: true, min: 1 },
    imageUrl: { type: String, default: '' },
  },
  { _id: false }
);

const homeEstimateSchema = new mongoose.Schema(
  {
    apartmentType: {
      type: String,
      required: true,
      enum: ['1BHK', '2BHK', '3BHK', '4BHK', '5BHK+'],
    },
    extraDiningCount: { type: Number, default: 0, min: 0 },
    rooms: { type: [roomDimensionSchema], default: [] },
    contact: {
      firstName: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true, trim: true },
      phoneCode: { type: String, default: '+91' },
      phone: { type: String, required: true, trim: true },
      propertyAddress: { type: String, required: true, trim: true },
      whatsappUpdates: { type: Boolean, default: true },
    },
    minEstimateLakh: { type: Number, required: true },
    maxEstimateLakh: { type: Number, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

export default mongoose.model('HomeEstimate', homeEstimateSchema);
