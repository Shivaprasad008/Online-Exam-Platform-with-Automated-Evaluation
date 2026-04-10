import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { examAPI } from '../services/api';
import { motion } from 'framer-motion';
import { Clock, Award, PlayCircle, Sparkles, LayoutGrid } from 'lucide-react';

const Dashboard = () => {
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExams = async () => {
            try {
                const { data } = await examAPI.getExams();
                setExams(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchExams();
    }, []);

    if (loading) return <div className="full-width-content text-slate-400 font-bold uppercase tracking-widest text-xs animate-pulse">Synchronizing pathways...</div>;

    return (
        <div className="center-container">
            <header className="mb-24 flex flex-col items-center max-w-4xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 text-primary mb-8 bg-primary/5 px-6 py-2 rounded-full border border-primary/10"
                >
                    <LayoutGrid size={20} />
                    <span className="font-bold uppercase tracking-[0.4em] text-[10px]">Learning Hub</span>
                </motion.div>
                
                <motion.h1 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-7xl font-black mb-8 leading-[0.9] tracking-tighter"
                >
                    Mastery <span className="gradient-text">Pathways</span>
                </motion.h1>
                
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl font-medium max-w-3xl leading-relaxed text-text-secondary"
                >
                    Accelerate your potential through AI-driven assessment modules. Tailored complexity for maximized academic engagement.
                </motion.p>
            </header>

            <div className="w-full grid md:grid-cols-2 gap-10 text-left">
                {exams.map((exam, index) => (
                    <motion.div
                        key={exam._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="card group hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-3xl font-black mb-2 group-hover:text-primary transition-colors">{exam.title}</h3>
                                <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                                    <span className="flex items-center gap-2"><Clock size={12} /> {exam.duration}m</span>
                                    <span className="flex items-center gap-2"><Award size={12} /> {exam.totalMarks} pts</span>
                                </div>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl group-hover:bg-primary/10 transition-colors">
                                <Sparkles className="text-slate-500 group-hover:text-primary" size={24} />
                            </div>
                        </div>
                        
                        <p className="text-text-secondary text-lg mb-10 leading-relaxed font-medium line-clamp-2">{exam.description}</p>
                        
                        <Link to={`/exam/${exam._id}`} className="btn btn-primary w-full justify-center">
                            <PlayCircle size={22} />
                            Initiate Core Module
                        </Link>
                    </motion.div>
                ))}
            </div>

            {exams.length === 0 && (
                <div className="card text-center py-32 border-dashed bg-transparent border-white/5">
                    <p className="text-text-secondary text-xl italic opacity-50 font-medium">No pathways detected for your current level.</p>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
