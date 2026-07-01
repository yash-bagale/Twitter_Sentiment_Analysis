const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Analytics = require('../models/Analytics');

router.get('/', auth, async (req, res) => {
    try {
        const stats = await Analytics.findOne().sort({ generatedAt: -1 });
        res.json(stats || { sentimentDistribution: { positive: 0, negative: 0, neutral: 0 }, trendingTopics: [] });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;