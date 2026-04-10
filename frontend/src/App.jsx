import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ExamRoom from './pages/ExamRoom';
import Results from './pages/Results';
import CreateExam from './pages/CreateExam';
import Navbar from './components/Navbar';

const PrivateRoute = ({ children }) => {
    const { user, loading } = React.useContext(AuthContext);
    if (loading) return null;
    return user ? children : <Navigate to="/login" />;
};

const LayoutWrapper = ({ children }) => {
    const { user } = React.useContext(AuthContext);
    
    // For non-logged in users (Login page), we use a full width container
    if (!user) {
        return <div className="full-width-content">{children}</div>;
    }

    return (
        <div className="layout-container">
            <Navbar />
            <main className="main-content">
                {children}
            </main>
        </div>
    );
}

function App() {
    return (
        <AuthProvider>
            <Router>
                <LayoutWrapper>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/create-exam" element={<PrivateRoute><CreateExam /></PrivateRoute>} />
                        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                        <Route path="/exam/:id" element={<PrivateRoute><ExamRoom /></PrivateRoute>} />
                        <Route path="/results" element={<PrivateRoute><Results /></PrivateRoute>} />
                    </Routes>
                </LayoutWrapper>
            </Router>
        </AuthProvider>
    );
}

export default App;
