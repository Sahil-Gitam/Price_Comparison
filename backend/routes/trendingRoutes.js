const express = require('express');
const { trending } = require('../controllers/trendingController');
const router = express.Router();

router.get('/', trending);

module.exports = router;
