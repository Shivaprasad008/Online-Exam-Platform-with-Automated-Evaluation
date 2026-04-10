const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Global mock state
global.isMock = false;

// Connect to database
connectDB().catch(err => {
    console.log('Falling back to In-Memory Mock Mode due to connection issue.');
    global.isMock = true;
});

// Root Route
app.get('/', (req, res) => {
    res.json({ message: 'Aurora Adaptive Engine API is running...', status: 'Active' });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/exams', require('./routes/exams'));
app.use('/api/questions', require('./routes/questions'));
app.use('/api/results', require('./routes/results'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
