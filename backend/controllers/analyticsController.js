const Analytics = require('../models/Analytics');

exports.getDashboardStats = async (req, res) => {
    try {
        const stats = await Analytics.findOne().sort({ generatedAt: -1 });
        if (!stats) {
            return res.json({
                sentimentDistribution: { positive: 0, negative: 0, neutral: 0 },
                trendingTopics: [],
                totalComments: 0
            });
        }
        res.json(stats);
    } catch (err) {
        res.status(500).json({ message: "Error fetching analytics" });
    }
};