const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getNotices, getNoticeById, createNotice, updateNotice, deleteNotice } = require('../controllers/noticeController');

router.get('/',    getNotices);
router.get('/:id', getNoticeById);
router.post('/',        protect, createNotice);
router.put('/:id',      protect, updateNotice);
router.delete('/:id',   protect, deleteNotice);

module.exports = router;
