const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getAcademicInfos, getAcademicInfoById, createAcademicInfo, updateAcademicInfo, deleteAcademicInfo } = require('../controllers/academicController');

router.get('/',    getAcademicInfos);
router.get('/:id', getAcademicInfoById);
router.post('/',        protect, createAcademicInfo);
router.put('/:id',      protect, updateAcademicInfo);
router.delete('/:id',   protect, deleteAcademicInfo);

module.exports = router;
