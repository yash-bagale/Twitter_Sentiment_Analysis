const Analytics = require('../models/Analytics');
const Comment = require('../models/Comment');

exports.updateAnalytics = async () => {
    const comments = await Comment.find();
    const dist = { positive: 0, negative: 0, neutral: 0 };
    const words = {};

    comments.forEach(c => {
        dist[c.sentiment] = (dist[c.sentiment] || 0) + 1;
        c.content.toLowerCase().split(/\W+/).forEach(w => {
            if (w.length > 3) words[w] = (words[w] || 0) + 1;
        });
    });

    const trending = Object.entries(words)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([word, count]) => ({ word, count }));

    await Analytics.findOneAndUpdate({}, {
        sentimentDistribution: dist,
        trendingTopics: trending,
        totalComments: comments.length,
        generatedAt: new Date()
    }, { upsert: true });
};