import { useEffect, useState } from 'react';
import { analyticsAPI } from '../services/api';
import TrendingTopics from './TrendingTopics';
import WordCloudChart from './WordCloudChart';
import { Pie } from 'react-chartjs-2';

const Dashboard = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    analyticsAPI.getStats().then(res => setData(res.data));
  }, []);

  if (!data) return <div className="p-10">Loading Dashboard...</div>;

  const chartData = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [{
      data: [data.sentimentDistribution.positive, data.sentimentDistribution.negative, data.sentimentDistribution.neutral],
      backgroundColor: ['#22c55e', '#ef4444', '#eab308'],
    }]
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Admin Insights</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-4">Sentiment Split</h3>
          <Pie data={chartData} />
        </div>
        <TrendingTopics topics={data.trendingTopics} />
        <WordCloudChart words={data.trendingTopics} />
      </div>
    </div>
  );
};
export default Dashboard;