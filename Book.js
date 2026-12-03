import mongoose from 'mongoose';

export default mongoose.model('Book', new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  status: { type: String, enum: ['Available', 'Issued'], default: 'Available' },
}, { timestamps: true }));
