const mongoose = require('mongoose');
const analyticsSchema = new mongoose.Schema({
    sentimentDistribution: {
        positive: { type: Number, default: 0 },
        negative: { type: Number, default: 0 },
        neutral: { type: Number, default: 0 }
    },
    trendingTopics: [{ word: String, count: Number }],
    totalComments: { type: Number, default: 0 },
    generatedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Analytics', analyticsSchema);