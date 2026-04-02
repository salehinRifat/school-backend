const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getSection, upsertSection } = require('../controllers/siteContentController');

router.get('/:section',          getSection);
router.put('/:section', protect, upsertSection);

module.exports = router;
