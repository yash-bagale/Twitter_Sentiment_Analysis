const stopWords = new Set(['the', 'and', 'this', 'that', 'with', 'from', 'your', 'have']);

exports.getTrendingTopics = (comments) => {
    const wordCounts = {};
    
    comments.forEach(comment => {
        // Simple regex to get words, lowercase them, and filter out short/stop words
        const words = comment.content.toLowerCase().match(/\b(\w+)\b/g);
        if (words) {
            words.forEach(word => {
                if (word.length > 3 && !stopWords.has(word)) {
                    wordCounts[word] = (wordCounts[word] || 0) + 1;
                }
            });
        }
    });

    // Convert to array, sort by count, and take top 10
    return Object.entries(wordCounts)
        .map(([word, count]) => ({ word, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);
};