const mongoose = require('mongoose');
const commentSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    content: { type: String, required: true },
    sentiment: String,
    summary: String,
    isSpam: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model('Comment', commentSchema);