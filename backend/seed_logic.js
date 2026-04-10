const Question = require('./models/Question');
const Exam = require('./models/Exam');

const questionsData = [
    {
        text: "What is the primary goal of Adaptive E-Learning?",
        options: ["To provide the same content to everyone", "To tailor learning based on student performance", "To replace teachers entirely", "To make exams harder"],
        correctAnswer: "To tailor learning based on student performance",
        marks: 5,
        difficulty: "easy"
    },
    {
        text: "In Machine Learning, what does 'NLP' stand for?",
        options: ["Natural Language Processing", "Node Level Protocol", "Network Layer Process", "Numeric Linear Programming"],
        correctAnswer: "Natural Language Processing",
        marks: 5,
        difficulty: "easy"
    },
    {
        text: "Which algorithm is commonly used for recommendation systems in E-Learning?",
        options: ["Collaborative Filtering", "Binary Search", "Quick Sort", "Bubble Sort"],
        correctAnswer: "Collaborative Filtering",
        marks: 10,
        difficulty: "medium"
    },
    {
        text: "What is a 'Knowledge Graph' in the context of AI education?",
        options: ["A graph of student grades", "A structured representation of concepts and their relationships", "A list of books", "A social network for students"],
        correctAnswer: "A structured representation of concepts and their relationships",
        marks: 10,
        difficulty: "medium"
    },
    {
        text: "Which of these is a key benefit of real-time student engagement analytics?",
        options: ["Reducing teacher salary", "Immediate intervention for struggling students", "Increasing electricity usage", "Making the UI look pretty"],
        correctAnswer: "Immediate intervention for struggling students",
        marks: 10,
        difficulty: "hard"
    }
];

const seedLogic = async () => {
    try {
        // Clear existing
        await Question.deleteMany({});
        await Exam.deleteMany({});

        // Insert questions
        const createdQuestions = await Question.insertMany(questionsData);
        console.log(`${createdQuestions.length} questions created`);

        // Create an exam
        const exam = new Exam({
            title: "Intro to AI & Adaptive Learning",
            description: "Assess your basic understanding of how AI is transforming education through adaptive technologies and engagement analytics.",
            questions: createdQuestions.map(q => q._id),
            duration: 15,
            totalMarks: createdQuestions.reduce((acc, q) => acc + q.marks, 0)
        });

        await exam.save();
        console.log("Exam created successfully!");
    } catch (err) {
        console.error('Seed Error:', err);
    }
};

module.exports = seedLogic;
