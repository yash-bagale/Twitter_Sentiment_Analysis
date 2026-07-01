const axios = require('axios');
const Comment = require('../models/Comment');
const { updateAnalytics } = require('../services/analyticsService');

exports.processComment = async (req, res) => {
    try {
        const { content } = req.body;
        // Call Python ML Service
        const mlRes = await axios.post('http://localhost:8000/predict', { text: content });
        
        const comment = new Comment({
            userId: req.user.id,
            content,
            sentiment: mlRes.data.sentiment,
            summary: mlRes.data.summary,
            isSpam: content.toLowerCase().includes("buy now") // Basic spam logic
        });

        await comment.save();
        await updateAnalytics();
        
        res.status(201).json(comment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};