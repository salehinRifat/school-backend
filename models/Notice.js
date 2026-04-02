const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    content:     { type: String, required: true },
    date:        { type: Date, default: Date.now },
    category:    { type: String, enum: ['general', 'exam', 'event', 'holiday'], default: 'general' },
    isImportant: { type: Boolean, default: false },
    pdfUrl:      { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notice', noticeSchema);
