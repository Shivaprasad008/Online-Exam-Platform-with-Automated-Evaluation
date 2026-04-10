const express = require('express');
const router = express.Router();
const { submitExam, getMyResults } = require('../controllers/resultController');
const { protect } = require('../middleware/auth');

router.route('/')
    .post(protect, submitExam)
    .get(protect, getMyResults);

module.exports = router;
