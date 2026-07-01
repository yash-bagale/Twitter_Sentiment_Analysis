// Simple rule-based spam detection (Expandable)
exports.detectSpam = (text) => {
    const spamKeywords = ['win money', 'click here', 'free gift', 'subscribe', 'buy now'];
    const content = text.toLowerCase();
    return spamKeywords.some(keyword => content.includes(keyword));
};