const express = require('express');
const { search, autocomplete } = require('../controllers/productController');
const router = express.Router();

router.get('/search', search);
router.get('/suggestions', autocomplete);

module.exports = router;
