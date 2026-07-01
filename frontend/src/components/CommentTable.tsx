
const CommentTable = ({ comments }: { comments: any[] }) => {
    return (
        <table className="min-w-full bg-white border mt-4">
            <thead>
                <tr className="bg-gray-200">
                    <th className="p-3 text-left">Comment</th>
                    <th className="p-3 text-left">Sentiment</th>
                    <th className="p-3 text-left">Summary</th>
                    <th className="p-3 text-left">Spam</th>
                </tr>
            </thead>
            <tbody>
                {comments.map((c, i) => (
                    <tr key={i} className="border-b">
                        <td className="p-3">{c.content}</td>
                        <td className={`p-3 font-bold ${c.sentiment === 'positive' ? 'text-green-500' : 'text-red-500'}`}>
                            {c.sentiment}
                        </td>
                        <td className="p-3 text-sm text-gray-600 italic">{c.summary}</td>
                        <td className="p-3">{c.isSpam ? "🚩 Yes" : "✅ No"}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};
export default CommentTable;