const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { processComment } = require('../controllers/sentimentController');
const Comment = require('../models/Comment');

// Add new comment (triggers ML)
router.post('/', auth, processComment);

// Get all comments with filters
router.get('/', auth, async (req, res) => {
    try {
        const { sentiment, isSpam } = req.query;
        let query = {};
        if (sentiment) query.sentiment = sentiment;
        if (isSpam) query.isSpam = isSpam === 'true';
        
        const comments = await Comment.find(query).sort({ createdAt: -1 }).populate('userId', 'name');
        res.json(comments);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;