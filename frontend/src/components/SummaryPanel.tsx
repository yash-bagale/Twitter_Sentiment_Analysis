
const SummaryPanel = ({ summary }: { summary: string }) => (
  <div className="mt-2 p-3 bg-blue-50 rounded-md border-l-4 border-blue-400">
    <p className="text-sm text-blue-900">
      <span className="font-bold uppercase text-[10px]">AI Summary:</span> {summary}
    </p>
  </div>
);
export default SummaryPanel;