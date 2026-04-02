const mongoose = require('mongoose');

const academicInfoSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category:    { type: String, enum: ['curriculum', 'faculty', 'timetable'], required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AcademicInfo', academicInfoSchema);
