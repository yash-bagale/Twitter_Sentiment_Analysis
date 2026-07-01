exports.processWordFreq = (comments) => {
    const freq = {};
    const stopWords = ['the', 'this', 'that', 'and', 'for', 'with'];
    
    comments.forEach(c => {
        const words = c.content.toLowerCase().split(/\W+/);
        words.forEach(w => {
            if (w.length > 3 && !stopWords.includes(w)) {
                freq[w] = (freq[w] || 0) + 1;
            }
        });
    });
    
    return Object.entries(freq).map(([text, value]) => ({ text, value }));
};