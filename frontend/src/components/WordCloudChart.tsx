
// Note: In a real environment, use 'react-tagcloud' or similar. 
// This simulates the cloud using varying font sizes based on counts.
const WordCloudChart = ({ words }: { words: any[] }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm">
    <h3 className="font-semibold mb-4">Word Cloud</h3>
    <div className="flex flex-wrap gap-4 items-center justify-center h-48">
      {words.map((w, i) => (
        <span key={i} style={{ fontSize: `${Math.max(12, w.count * 5)}px` }} className="text-gray-700 hover:text-blue-500 transition-colors">
          {w.word}
        </span>
      ))}
    </div>
  </div>
);
export default WordCloudChart;