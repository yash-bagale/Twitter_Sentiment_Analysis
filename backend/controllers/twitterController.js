const Comment = require('../models/Comment');

exports.getPostWithComments = async (req, res) => {
    try {
        const { postId } = req.params;
        const comments = await Comment.find({ postId })
            .populate('userId', 'name')
            .sort({ createdAt: -1 });
        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: "Error fetching post data" });
    }
};