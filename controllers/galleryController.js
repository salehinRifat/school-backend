const GalleryImage = require('../models/GalleryImage');

const getGalleryImages = async (req, res) => {
  try {
    const images = await GalleryImage.find().sort({ date: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getGalleryImageById = async (req, res) => {
  try {
    const image = await GalleryImage.findById(req.params.id);
    if (!image) return res.status(404).json({ message: 'Image not found' });
    res.json(image);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createGalleryImage = async (req, res) => {
  try {
    const image = new GalleryImage(req.body);
    const saved = await image.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateGalleryImage = async (req, res) => {
  try {
    const updated = await GalleryImage.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Image not found' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteGalleryImage = async (req, res) => {
  try {
    const deleted = await GalleryImage.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Image not found' });
    res.json({ message: 'Image removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getGalleryImages, getGalleryImageById, createGalleryImage, updateGalleryImage, deleteGalleryImage };
