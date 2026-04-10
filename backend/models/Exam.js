const mongoose = require('mongoose');

const ExamSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    duration: { type: Number, required: true }, // in minutes
    totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Exam', ExamSchema);
