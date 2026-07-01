require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

const twitterRoutes = require('./routes/twitterRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const sentimentRoutes = require('./routes/sentimentRoutes');
const authRoutes = require('./routes/authRoutes');

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/comments', require('./routes/sentimentRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/twitter', require('./routes/twitterRoutes'));
app.use(require('./middleware/errorHandler'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

