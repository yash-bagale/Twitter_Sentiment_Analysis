const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const twitterController = require('../controllers/twitterController');

// Get comments for a specific "post"
router.get('/post/:postId', auth, twitterController.getPostWithComments);

module.exports = router;