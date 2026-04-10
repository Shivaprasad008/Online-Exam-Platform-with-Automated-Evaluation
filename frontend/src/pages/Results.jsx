import React, { useState, useEffect } from 'react';
import { resultAPI } from '../services/api';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Hash, Award, CheckCircle2, AlertCircle, History, Zap } from 'lucide-react';

const Results = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const { data } = await resultAPI.getResults();
                setResults(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchResults();
    }, []);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-12 h-12 border-4 border-secondary/20 border-t-secondary rounded-full animate-spin mb-4"></div>
            <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Parsing Analytics...</p>
        </div>
    );

    return (
        <div className="w-full max-w-6xl mx-auto py-10 px-4">
            <header className="mb-24 text-center flex flex-col items-center">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 text-primary mb-8 bg-primary/5 px-6 py-2 rounded-full border border-primary/10"
                >
                    <TrendingUp size={20} />
                    <span className="font-bold uppercase tracking-[0.3em] text-[10px]">Your Growth Metrics</span>
                </motion.div>
                
                <motion.h1 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-7xl md:text-8xl font-black mb-8 tracking-tighter leading-none"
                >
                    Growth <span className="gradient-text">Insights</span>
                </motion.h1>
                
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-text-secondary text-xl md:text-2xl max-w-3xl leading-relaxed font-medium"
                >
                    Quantifying your intellectual evolution. Every data point below represents a step towards absolute mastery of your chosen domain.
                </motion.p>
            </header>

            <div className="grid gap-16">
                {results.map((result, index) => (
                    <motion.div
                        key={result._id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="card flex flex-col lg:flex-row items-center gap-20 group relative overflow-hidden"
                    >
                        {/* Status Glow */}
                        <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-20 transition-opacity group-hover:opacity-40
                            ${result.percentage >= 80 ? 'bg-secondary' : result.percentage >= 50 ? 'bg-primary' : 'bg-accent'}`}></div>

                        <div className="relative w-56 h-56 shrink-0">
                            <svg className="w-full h-full -rotate-90">
                                <circle
                                    cx="112"
                                    cy="112"
                                    r="100"
                                    fill="transparent"
                                    stroke="rgba(255,255,255,0.03)"
                                    strokeWidth="16"
                                />
                                <circle
                                    cx="112"
                                    cy="112"
                                    r="100"
                                    fill="transparent"
                                    stroke={result.percentage >= 80 ? 'var(--secondary)' : result.percentage >= 50 ? 'var(--primary)' : 'var(--accent)'}
                                    strokeWidth="16"
                                    strokeDasharray={628.3}
                                    strokeDashoffset={628.3 - (628.3 * result.percentage) / 100}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000 ease-out"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-6xl font-black leading-none mb-1">{Math.round(result.percentage)}%</span>
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Efficiency</span>
                            </div>
                        </div>

                        <div className="flex-grow w-full">
                            <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12">
                                <h3 className="text-5xl font-black tracking-tight">{result.exam.title}</h3>
                                <div className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] w-fit border
                                    ${result.percentage >= 80 ? 'bg-secondary/10 text-secondary border-secondary/20' : 
                                      result.percentage >= 50 ? 'bg-primary/10 text-primary border-primary/20' : 
                                      'bg-accent/10 text-accent border-accent/20'}`}>
                                    {result.percentage >= 80 ? 'Elite Performance' : result.percentage >= 50 ? 'Pathway Clear' : 'Analysis Required'}
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                                <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
                                    <div className="flex items-center gap-2 text-slate-600 text-[10px] font-black uppercase tracking-widest mb-3">
                                        <Hash size={14} />
                                        <span>Raw Score</span>
                                    </div>
                                    <div className="text-4xl font-black">{result.score} <span className="text-slate-700 text-xl font-normal">/ {result.totalMarks}</span></div>
                                </div>
                                <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
                                    <div className="flex items-center gap-2 text-slate-600 text-[10px] font-black uppercase tracking-widest mb-3">
                                        <Calendar size={14} />
                                        <span>Timeline</span>
                                    </div>
                                    <div className="text-2xl font-bold">{new Date(result.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                                </div>
                                <div className="p-6 bg-emerald-500/5 rounded-3xl border border-emerald-500/10">
                                    <div className="flex items-center gap-2 text-emerald-500/60 text-[10px] font-black uppercase tracking-widest mb-3">
                                        <CheckCircle2 size={14} />
                                        <span>Successes</span>
                                    </div>
                                    <div className="text-4xl font-black text-emerald-500">{result.answers.filter(a => a.isCorrect).length}</div>
                                </div>
                                <div className="p-6 bg-accent/5 rounded-3xl border border-accent/10">
                                    <div className="flex items-center gap-2 text-accent/60 text-[10px] font-black uppercase tracking-widest mb-3">
                                        <AlertCircle size={14} />
                                        <span>Divergences</span>
                                    </div>
                                    <div className="text-4xl font-black text-accent">{result.answers.filter(a => !a.isCorrect).length}</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {results.length === 0 && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="card text-center py-40 border-dashed bg-transparent"
                >
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-10 border border-white/10">
                        <Zap size={48} className="text-slate-800" />
                    </div>
                    <h4 className="text-2xl font-black mb-4">No Metrics Sampled</h4>
                    <p className="text-text-secondary text-xl max-w-md mx-auto font-medium opacity-60">
                        Complete your first mastery assessment to initialize your growth visualization engine.
                    </p>
                </motion.div>
            )}
        </div>
    );
};

export default Results;
