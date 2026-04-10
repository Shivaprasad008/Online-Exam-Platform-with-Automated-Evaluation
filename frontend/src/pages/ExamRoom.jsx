import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { examAPI, resultAPI } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Send, Timer, ShieldCheck, Cpu, Terminal } from 'lucide-react';

const ExamRoom = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [exam, setExam] = useState(null);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [timeLeft, setTimeLeft] = useState(0);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = useCallback(async () => {
        if (submitting) return;
        setSubmitting(true);
        try {
            await resultAPI.submitExam({
                examId: id,
                userAnswers: answers
            });
            navigate('/results');
        } catch (err) {
            console.error(err);
            setSubmitting(false);
        }
    }, [id, answers, navigate, submitting]);

    useEffect(() => {
        const fetchExam = async () => {
            try {
                const { data } = await examAPI.getExam(id);
                setExam(data);
                setTimeLeft(data.duration * 60);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchExam();
    }, [id]);

    useEffect(() => {
        if (timeLeft <= 0) {
            if (exam) handleSubmit();
            return;
        }
        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft, exam, handleSubmit]);

    const handleOptionSelect = (option) => {
        const newAnswers = [...answers];
        const existingIdx = newAnswers.findIndex(a => a.questionId === exam.questions[currentIdx]._id);
        
        if (existingIdx > -1) {
            newAnswers[existingIdx].selectedOption = option;
        } else {
            newAnswers.push({
                questionId: exam.questions[currentIdx]._id,
                selectedOption: option
            });
        }
        setAnswers(newAnswers);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
            <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Initializing Secure Environment...</p>
        </div>
    );
    
    if (!exam) return <div className="text-center mt-20 text-red-500 font-black">Error: Pathway Link Broken.</div>;

    const currentQuestion = exam.questions[currentIdx];
    const selectedOption = answers.find(a => a.questionId === currentQuestion._id)?.selectedOption;

    return (
        <div className="w-full max-w-6xl mx-auto py-6">
            <header className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 px-4 gap-8">
                <div className="space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
                    <div className="flex items-center gap-3 text-secondary font-black uppercase tracking-[0.2em] text-[10px] bg-secondary/5 px-4 py-1 rounded-full border border-secondary/10">
                        <Terminal size={14} />
                        Active Stream
                    </div>
                    <h2 className="text-6xl font-black tracking-tighter leading-none">{exam.title}</h2>
                    <div className="flex items-center gap-4">
                        <div className="h-1.5 w-48 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${((currentIdx + 1) / exam.questions.length) * 100}%` }}
                                className="h-full bg-gradient-to-r from-primary to-secondary"
                            ></motion.div>
                        </div>
                        <p className="text-text-secondary font-black text-sm uppercase tracking-widest">
                            Probe {currentIdx + 1} / {exam.questions.length}
                        </p>
                    </div>
                </div>
                
                <div className={`p-8 rounded-[32px] border-2 bg-black/40 backdrop-blur-xl flex flex-col items-center gap-2 transition-colors duration-500
                    ${timeLeft < 60 ? 'border-accent text-accent animate-pulse shadow-[0_0_30px_rgba(245,158,11,0.2)]' : 'border-white/5 text-white'}`}>
                    <Timer size={32} />
                    <span className="font-mono text-4xl font-black">{formatTime(timeLeft)}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Stability Window</span>
                </div>
            </header>

            <div className="grid lg:grid-cols-4 gap-12 px-4">
                <div className="lg:col-span-3">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIdx}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="card !py-16 !px-12 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Cpu size={120} />
                            </div>
                            
                            <h3 className="text-4xl font-bold mb-16 leading-tight relative z-10">
                                {currentQuestion.text}
                            </h3>

                            <div className="grid gap-6 relative z-10">
                                {currentQuestion.options.map((option, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleOptionSelect(option)}
                                        className={`w-full p-8 rounded-3xl text-left transition-all border-2 flex items-center gap-8 group
                                            ${selectedOption === option ? 
                                              'bg-primary/10 border-primary text-white shadow-[0_0_40px_rgba(99,102,241,0.15)]' : 
                                              'bg-white/3 border-white/5 text-slate-400 hover:bg-white/10 hover:border-white/20'}`}
                                    >
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black transition-all
                                            ${selectedOption === option ? 'bg-primary text-white scale-110' : 'bg-white/5 text-slate-500 group-hover:bg-white/10'}`}>
                                            {String.fromCharCode(65 + idx)}
                                        </div>
                                        <span className="text-2xl font-bold">{option}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex justify-between items-center mt-12 px-2">
                        <button
                            disabled={currentIdx === 0}
                            onClick={() => setCurrentIdx(curr => curr - 1)}
                            className="btn bg-white/5 text-slate-500 disabled:opacity-20 disabled:cursor-not-allowed hover:text-white hover:bg-white/10"
                        >
                            <ChevronLeft className="mr-3" size={24} />
                            Previous Data
                        </button>

                        {currentIdx === exam.questions.length - 1 ? (
                            <button
                                onClick={handleSubmit}
                                disabled={submitting}
                                className="btn bg-secondary hover:bg-secondary/90 text-[#030712] px-14 py-6 text-xl font-black rounded-2xl"
                            >
                                {submitting ? 'Transmitting...' : 'Finalize Submission'}
                                <Send className="ml-4" size={24} />
                            </button>
                        ) : (
                            <button
                                onClick={() => setCurrentIdx(curr => curr + 1)}
                                className="btn btn-primary px-14 py-6 text-xl font-black rounded-2xl"
                            >
                                Proceed
                                <ChevronRight className="ml-3" size={28} />
                            </button>
                        )}
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="card !p-10">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-8 flex items-center gap-2">
                            <ShieldCheck size={14} className="text-primary" />
                            Data Integrity Map
                        </h4>
                        <div className="grid grid-cols-4 gap-4">
                            {exam.questions.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIdx(idx)}
                                    className={`h-14 rounded-2xl font-black transition-all flex items-center justify-center text-xl border-2
                                        ${currentIdx === idx ? 'bg-primary border-primary text-white shadow-lg shadow-primary/30' : 
                                          answers.find(a => a.questionId === exam.questions[idx]._id) ? 'bg-secondary/10 border-secondary/30 text-secondary' : 
                                          'bg-white/2 border-white/5 text-slate-700 hover:border-white/20 hover:text-slate-400'}`}
                                >
                                    {idx + 1}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <div className="px-6 py-8 rounded-[32px] bg-gradient-to-br from-primary/10 to-transparent border border-primary/10">
                        <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-4">AI Insight</p>
                        <p className="text-slate-400 text-sm leading-relaxed italic">"Engagement levels are optimal. Focus on the core principles of each probe for maximum precision."</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExamRoom;
