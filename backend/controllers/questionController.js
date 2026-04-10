const Question = require('../models/Question');
const mockStore = require('../mockStore');

// @desc    Get all questions
const getQuestions = async (req, res) => {
    if (global.isMock) {
        return res.json(mockStore.questions);
    }
    const questions = await Question.find({});
    res.json(questions);
};

// @desc    Create a question
const createQuestion = async (req, res) => {
    const { text, options, correctAnswer, marks, difficulty } = req.body;
    if (global.isMock) {
        const question = { _id: Date.now().toString(), text, options, correctAnswer, marks, difficulty };
        mockStore.questions.push(question);
        return res.status(201).json(question);
    }
    const question = new Question({ text, options, correctAnswer, marks, difficulty });
    const createdQuestion = await question.save();
    res.status(201).json(createdQuestion);
};

// @desc    Update a question
const updateQuestion = async (req, res) => {
    const { text, options, correctAnswer, marks, difficulty } = req.body;
    
    if (global.isMock) {
        const question = mockStore.questions.find(q => q._id === req.params.id);
        if (question) {
            question.text = text || question.text;
            question.options = options || question.options;
            question.correctAnswer = correctAnswer || question.correctAnswer;
            question.marks = marks || question.marks;
            question.difficulty = difficulty || question.difficulty;
            return res.json(question);
        }
    } else {
        const question = await Question.findById(req.params.id);
        if (question) {
            question.text = text || question.text;
            question.options = options || question.options;
            question.correctAnswer = correctAnswer || question.correctAnswer;
            question.marks = marks || question.marks;
            question.difficulty = difficulty || question.difficulty;

            const updatedQuestion = await question.save();
            return res.json(updatedQuestion);
        }
    }
    res.status(404).json({ message: 'Question not found' });
};

// @desc    Delete a question
const deleteQuestion = async (req, res) => {
    if (global.isMock) {
        const index = mockStore.questions.findIndex(q => q._id === req.params.id);
        if (index !== -1) {
            mockStore.questions.splice(index, 1);
            return res.json({ message: 'Question removed' });
        }
    } else {
        const question = await Question.findById(req.params.id);
        if (question) {
            await question.deleteOne();
            return res.json({ message: 'Question removed' });
        }
    }
    res.status(404).json({ message: 'Question not found' });
};

module.exports = { getQuestions, createQuestion, updateQuestion, deleteQuestion };
