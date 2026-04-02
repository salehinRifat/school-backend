const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getPublishedResults, getAllResults, getResultById,
  createResult, updateResult, deleteResult
} = require('../controllers/resultController');

// Public
router.get('/published', getPublishedResults);
router.get('/:id',       getResultById);      // public — needed for detail page

// Admin only
router.get('/',           protect, getAllResults);
router.post('/',          protect, createResult);
router.put('/:id',        protect, updateResult);
router.delete('/:id',     protect, deleteResult);

module.exports = router;
