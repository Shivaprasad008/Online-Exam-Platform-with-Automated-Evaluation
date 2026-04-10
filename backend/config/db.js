const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/exam_module';
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
        console.log(`MongoDB Connected`);
    } catch (err) {
        // Just throw to trigger fallback in server.js
        throw err;
    }
};

module.exports = connectDB;
