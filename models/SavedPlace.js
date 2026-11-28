import mongoose from 'mongoose';

const savedPlaceSchema = new mongoose.Schema(
  {
    placeId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    address: { type: String, default: '', trim: true },
    phone: { type: String, default: '', trim: true },
    rating: { type: Number, default: null },
    userRatingCount: { type: Number, default: 0 },
    googleMapsUri: { type: String, default: '' },
    websiteUri: { type: String, default: '' },
    category: { type: String, enum: ['nursery', 'interior', 'other'], default: 'nursery' },
    location: {
      latitude: { type: Number, default: null },
      longitude: { type: Number, default: null },
    },
    photoUrl: { type: String, default: '' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

export default mongoose.model('SavedPlace', savedPlaceSchema);
