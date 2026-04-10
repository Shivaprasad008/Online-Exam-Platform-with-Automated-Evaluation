const mongoose = require('mongoose');
const dotenv = require('dotenv');
const seedLogic = require('./seed_logic');

dotenv.config();

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/exam_module');
        console.log("Connected to DB for seeding...");
        await seedLogic();
        mongoose.connection.close();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
