const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const courseRoutes = require('./routes/courseRoutes'); // ✅ Ensure path and file exist

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(cors()); // allows frontend (React) to access backend API
app.use(express.json()); // parse incoming JSON requests

// ✅ Routes
app.use('/api/courses', courseRoutes);

// ✅ Root route (optional)
app.get('/', (req, res) => {
    res.send('🎓 Welcome to the Edusity API! Backend is running successfully.');
});

// ✅ MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/edusity', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => {
        console.log('✅ MongoDB connected successfully');
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ MongoDB connection error:', err.message);
    });
