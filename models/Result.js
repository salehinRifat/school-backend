const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    pdfUrl:      { type: String, required: true },
    examType:    { type: String, enum: ['unit-test', 'midterm', 'final', 'annual'], required: true },
    class:       { type: String, trim: true, default: '' },
    group:       { type: String, enum: ['Science', 'Business Studies', 'Humanities', 'General', ''], default: '' },
    year:        { type: String, required: true },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Result', resultSchema);
