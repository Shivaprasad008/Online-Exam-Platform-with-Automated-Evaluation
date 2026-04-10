const Exam = require('../models/Exam');
const mockStore = require('../mockStore');

const getExams = async (req, res) => {
    if (global.isMock) {
        return res.json(mockStore.exams);
    }
    const exams = await Exam.find({}).populate('questions');
    res.json(exams);
};

const getExamById = async (req, res) => {
    if (global.isMock) {
        const exam = mockStore.exams.find(e => e._id === req.params.id);
        return exam ? res.json(exam) : res.status(404).json({ message: 'Exam not found' });
    }
    const exam = await Exam.findById(req.params.id).populate('questions');
    if (exam) {
        res.json(exam);
    } else {
        res.status(404).json({ message: 'Exam not found' });
    }
};

const createExam = async (req, res) => {
    const { title, description, questions, duration, totalMarks } = req.body;
    if (global.isMock) {
        const exam = { _id: Date.now().toString(), title, description, questions, duration, totalMarks };
        mockStore.exams.push(exam);
        return res.status(201).json(exam);
    }
    const exam = new Exam({ title, description, questions, duration, totalMarks });
    const createdExam = await exam.save();
    res.status(201).json(createdExam);
};

module.exports = { getExams, getExamById, createExam };
