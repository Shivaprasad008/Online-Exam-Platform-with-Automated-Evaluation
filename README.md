# AI-Based Adaptive E-Learning - Examination Module

This project is a modern, full-stack Examination Module designed for an AI-Based Adaptive E-Learning system. It features a premium, glassmorphic UI, JWT authentication, and an automated scoring engine.

## 🚀 Features
- **Modern UI**: Built with React, Framer Motion, and Tailwind-inspired CSS for a premium feel.
- **Authentication**: Secure registration and login using JWT.
- **Exam Management**: CRUD APIs for questions and examinations.
- **Adaptive Engine**: Logic to calculate scores and percentages in real-time.
- **Results Dashboard**: Data visualization of student performance.

## 🛠️ Tech Stack
- **Frontend**: React (Vite), Axios, Lucide React, Framer Motion.
- **Backend**: Node.js (Express), MongoDB (Mongoose), JWT.
- **Database**: MongoDB.

## 📦 Setup Instructions

### 1. Prerequisites
- Node.js installed.
- MongoDB installed and running locally.

### 2. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the database with sample data:
   ```bash
   npm run seed
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### 4. Access the App
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## 📝 Usage
1. **Register** a new account (or login if you already have one).
2. Browse the **Available Exams** on the dashboard.
3. Click **Start Exam** to enter the timed exam environment.
4. Answer the questions and click **Finish Exam**.
5. View your performance in the **My Results** tab.
