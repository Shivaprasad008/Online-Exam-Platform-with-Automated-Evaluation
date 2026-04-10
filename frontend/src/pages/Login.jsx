import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { motion } from 'framer-motion';
import { Mail, Lock, User as UserIcon, ArrowRight, Stars, ShieldCheck } from 'lucide-react';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const { user, login } = useContext(AuthContext);
    const navigate = useNavigate();

    React.useEffect(() => {
        if (user) navigate('/');
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const { data } = isLogin 
                ? await authAPI.login({ email: formData.email, password: formData.password })
                : await authAPI.register(formData);
            login(data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed. Please verify credentials.');
        }
    };

    return (
        <div className="w-full h-full flex items-center justify-center py-12 px-6">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-lg"
            >
                <div className="card shadow-2xl shadow-blue-900/10">
                    <div className="flex flex-col items-center mb-12">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 border border-primary/20">
                            <Stars size={32} />
                        </div>
                        <h2 className="text-4xl font-black mb-3">
                            Portal <span className="gradient-text">Gateway</span>
                        </h2>
                        <p className="text-text-secondary text-base font-medium text-center">
                            Authorized access for Aurora Institute members.
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-10 text-center font-bold text-sm flex items-center justify-center gap-2">
                            <ShieldCheck size={18} />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {!isLogin && (
                            <div className="input-group">
                                <label className="input-label">Full Name</label>
                                <div className="relative">
                                    <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    <input
                                        type="text"
                                        className="input-field pl-14"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                        )}
                        <div className="input-group">
                            <label className="input-label">College Login ID</label>
                            <div className="relative">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="email"
                                    className="input-field pl-14"
                                    placeholder="id@college.edu"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Security Password</label>
                            <div className="relative">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="password"
                                    className="input-field pl-14"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                        
                        <button type="submit" className="btn btn-primary w-full py-5 text-lg font-black mt-4">
                            {isLogin ? 'Establish Connection' : 'Register Identity'}
                            <ArrowRight size={20} />
                        </button>
                    </form>

                    <div className="mt-10 text-center text-text-secondary text-sm">
                        <span>{isLogin ? "No account? " : "Joined already? "}</span>
                        <button 
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-white font-black hover:text-primary transition-colors underline underline-offset-8"
                        >
                            {isLogin ? 'Request Access' : 'Return to Login'}
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
