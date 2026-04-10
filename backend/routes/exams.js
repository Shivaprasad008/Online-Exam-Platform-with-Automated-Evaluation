const express = require('express');
const router = express.Router();
const { getExams, getExamById, createExam } = require('../controllers/examController');
const { protect, admin } = require('../middleware/auth');

router.route('/')
    .get(protect, getExams)
    .post(protect, admin, createExam);

router.route('/:id')
    .get(protect, getExamById);

module.exports = router;
