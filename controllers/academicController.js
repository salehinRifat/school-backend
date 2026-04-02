const AcademicInfo = require('../models/AcademicInfo');

const getAcademicInfos = async (req, res) => {
  try {
    const infos = await AcademicInfo.find().sort({ category: 1 });
    res.json(infos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAcademicInfoById = async (req, res) => {
  try {
    const info = await AcademicInfo.findById(req.params.id);
    if (!info) return res.status(404).json({ message: 'Academic info not found' });
    res.json(info);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createAcademicInfo = async (req, res) => {
  try {
    const info = new AcademicInfo(req.body);
    const saved = await info.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateAcademicInfo = async (req, res) => {
  try {
    const updated = await AcademicInfo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Academic info not found' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteAcademicInfo = async (req, res) => {
  try {
    const deleted = await AcademicInfo.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Academic info not found' });
    res.json({ message: 'Academic info removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAcademicInfos, getAcademicInfoById, createAcademicInfo, updateAcademicInfo, deleteAcademicInfo };
