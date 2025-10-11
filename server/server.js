const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./routes/courseRoutes'); // exact casing

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Root route (optional, avoids "Cannot GET /")
app.get('/', (req, res) => {
    res.send('Welcome to Edusity API!');
});

// Routes
app.use('/api/courses', courseRoutes);

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/edusity')
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch(err => console.error('MongoDB connection error:', err));
