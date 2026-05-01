const express = require('express');
const { saveSearch, getHistory, clearHistory } = require('../controllers/searchController');
const router = express.Router();

router.post('/history', saveSearch);
router.get('/history', getHistory);
router.delete('/history', clearHistory);

module.exports = router;
