const mongoose = require('mongoose');

const galleryImageSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    imageUrl:    { type: String, required: true },
    description: { type: String, default: '' },
    category:    { type: String, enum: ['events', 'sports', 'academics', 'campus'], default: 'events' },
    date:        { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GalleryImage', galleryImageSchema);
