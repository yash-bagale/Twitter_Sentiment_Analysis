

const TrendingTopics = ({ topics }: { topics: any[] }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm">
    <h3 className="font-semibold mb-4">Trending Topics</h3>
    <div className="space-y-3">
      {topics.map((t, i) => (
        <div key={i} className="flex justify-between items-center border-b pb-2">
          <span className="text-blue-600 font-medium">#{t.word}</span>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{t.count} mentions</span>
        </div>
      ))}
    </div>
  </div>
);
export default TrendingTopics;