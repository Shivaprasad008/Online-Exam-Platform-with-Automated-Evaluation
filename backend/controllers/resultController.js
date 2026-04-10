const Result = require('../models/Result');
const Exam = require('../models/Exam');
const mockStore = require('../mockStore');

const submitExam = async (req, res) => {
    const { examId, userAnswers } = req.body;
    
    let exam;
    if (global.isMock) {
        exam = mockStore.exams.find(e => e._id === examId);
    } else {
        exam = await Exam.findById(examId).populate('questions');
    }

    if (!exam) return res.status(404).json({ message: 'Exam not found' });

    let score = 0;
    const answers = [];

    exam.questions.forEach(question => {
        const userAnswer = userAnswers.find(ua => ua.questionId === (question._id || question.id).toString());
        const isCorrect = userAnswer && userAnswer.selectedOption === question.correctAnswer;
        
        if (isCorrect) score += question.marks;

        answers.push({
            questionId: question._id || question.id,
            selectedOption: userAnswer ? userAnswer.selectedOption : null,
            isCorrect
        });
    });

    const percentage = (score / exam.totalMarks) * 100;

    const resultData = {
        student: req.user._id,
        exam: global.isMock ? exam : examId,
        answers,
        score,
        totalMarks: exam.totalMarks,
        percentage,
        createdAt: new Date()
    };

    if (global.isMock) {
        const savedResult = { ...resultData, _id: Date.now().toString() };
        mockStore.results.push(savedResult);
        return res.status(201).json(savedResult);
    }

    const result = new Result(resultData);
    const savedResult = await result.save();
    res.status(201).json(savedResult);
};

const getMyResults = async (req, res) => {
    if (global.isMock) {
        return res.json(mockStore.results.filter(r => r.student === req.user._id));
    }
    const results = await Result.find({ student: req.user._id }).populate('exam');
    res.json(results);
};

module.exports = { submitExam, getMyResults };
