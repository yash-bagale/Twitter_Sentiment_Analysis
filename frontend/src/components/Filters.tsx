

const Filters = ({ onFilterChange }: { onFilterChange: (f: any) => void }) => (
  <div className="flex gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm">
    <select onChange={(e) => onFilterChange({ sentiment: e.target.value })} className="border p-2 rounded">
      <option value="">All Sentiments</option>
      <option value="positive">Positive</option>
      <option value="negative">Negative</option>
      <option value="neutral">Neutral</option>
    </select>
    <select onChange={(e) => onFilterChange({ isSpam: e.target.value })} className="border p-2 rounded">
      <option value="">Spam Filter: Off</option>
      <option value="true">Show Spam Only</option>
      <option value="false">Hide Spam</option>
    </select>
  </div>
);
export default Filters;