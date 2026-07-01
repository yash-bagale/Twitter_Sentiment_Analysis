export interface SentimentDist {
    positive: number;
    negative: number;
    neutral: number;
}

export interface TrendingTopic {
    word: string;
    count: number;
}

export interface AnalyticsData {
    sentimentDistribution: SentimentDist;
    trendingTopics: TrendingTopic[];
    totalComments: number;
    generatedAt: string;
}