const mockStore = {
    users: [
        {
            _id: "u1",
            name: "John Doe",
            email: "john@example.com",
            password: "password123",
            role: "student"
        }
    ],
    questions: [
        {
            _id: "q1",
            text: "What is the primary goal of Adaptive E-Learning?",
            options: ["To provide the same content to everyone", "To tailor learning based on student performance", "To replace teachers entirely", "To make exams harder"],
            correctAnswer: "To tailor learning based on student performance",
            marks: 5,
            difficulty: "easy"
        },
        {
            _id: "q2",
            text: "In Machine Learning, what does 'NLP' stand for?",
            options: ["Natural Language Processing", "Node Level Protocol", "Network Layer Process", "Numeric Linear Programming"],
            correctAnswer: "Natural Language Processing",
            marks: 5,
            difficulty: "easy"
        },
        {
            _id: "q3",
            text: "Which algorithm is commonly used for recommendation systems in E-Learning?",
            options: ["Collaborative Filtering", "Binary Search", "Quick Sort", "Bubble Sort"],
            correctAnswer: "Collaborative Filtering",
            marks: 10,
            difficulty: "medium"
        }
    ],
    exams: [
        {
            _id: "e1",
            title: "The Neural Nexus Initiation",
            description: "A foundational probe into the intersection of human cognitive patterns and adaptive algorithmic structures.",
            questions: [], 
            duration: 20,
            totalMarks: 50
        }
    ],
    results: []
};

// Populate exam questions
mockStore.exams[0].questions = [...mockStore.questions];

module.exports = mockStore;
