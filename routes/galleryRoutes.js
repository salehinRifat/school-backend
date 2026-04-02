const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getGalleryImages, getGalleryImageById, createGalleryImage, updateGalleryImage, deleteGalleryImage } = require('../controllers/galleryController');

router.get('/',    getGalleryImages);
router.get('/:id', getGalleryImageById);
router.post('/',        protect, createGalleryImage);
router.put('/:id',      protect, updateGalleryImage);
router.delete('/:id',   protect, deleteGalleryImage);

module.exports = router;
