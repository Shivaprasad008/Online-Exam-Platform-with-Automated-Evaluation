import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { examAPI } from '../services/api';
import { motion } from 'framer-motion';
import { Plus, Trash2, Save, ArrowLeft, Layers, Type, Clock, Award } from 'lucide-react';

const CreateExam = () => {
    const navigate = useNavigate();
    const [examData, setExamData] = useState({
        title: '',
        description: '',
        duration: 30,
        totalMarks: 0,
        questions: []
    });

    const addQuestion = () => {
        setExamData({
            ...examData,
            questions: [
                ...examData.questions,
                { text: '', options: ['', '', '', ''], correctAnswer: '', marks: 5 }
            ]
        });
    };

    const removeQuestion = (idx) => {
        const newQuestions = [...examData.questions];
        newQuestions.splice(idx, 1);
        setExamData({ ...examData, questions: newQuestions });
    };

    const handleQuestionChange = (idx, field, value) => {
        const newQuestions = [...examData.questions];
        newQuestions[idx][field] = value;
        setExamData({ ...examData, questions: newQuestions });
    };

    const handleOptionChange = (qIdx, optIdx, value) => {
        const newQuestions = [...examData.questions];
        newQuestions[qIdx].options[optIdx] = value;
        setExamData({ ...examData, questions: newQuestions });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const totalMarks = examData.questions.reduce((sum, q) => sum + Number(q.marks), 0);
        try {
            await examAPI.createExam({ ...examData, totalMarks });
            navigate('/');
        } catch (err) {
            console.error(err);
            alert('Failed to architect the module. Please check your data points.');
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto py-10 px-4">
            <header className="mb-16 flex flex-col items-center">
                <button 
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-8 self-start font-bold uppercase tracking-widest text-xs"
                >
                    <ArrowLeft size={16} />
                    Back to Pathways
                </button>
                
                <div className="flex items-center gap-3 text-primary mb-6 bg-primary/5 px-6 py-2 rounded-full border border-primary/10">
                    <Layers size={20} />
                    <span className="font-bold uppercase tracking-[0.4em] text-[10px]">Module Architect</span>
                </div>
                
                <h1 className="text-6xl font-black mb-6 tracking-tighter text-center">
                    Design New <span className="gradient-text">Pathway</span>
                </h1>
            </header>

            <form onSubmit={handleSubmit} className="space-y-12 pb-32">
                <div className="card space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="input-group">
                            <label className="input-label">Pathway Title</label>
                            <div className="relative">
                                <Type className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="text"
                                    className="input-field pl-14"
                                    placeholder="e.g. Advanced Quantum Logic"
                                    value={examData.title}
                                    onChange={(e) => setExamData({ ...examData, title: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Time Allocation (Mins)</label>
                            <div className="relative">
                                <Clock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="number"
                                    className="input-field pl-14"
                                    value={examData.duration}
                                    onChange={(e) => setExamData({ ...examData, duration: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                    </div>
                    <div className="input-group">
                        <label className="input-label">Mission Briefing (Description)</label>
                        <textarea
                            className="input-field min-h-[120px]"
                            placeholder="Describe the learning objectives and challenges..."
                            value={examData.description}
                            onChange={(e) => setExamData({ ...examData, description: e.target.value })}
                            required
                        ></textarea>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="flex justify-between items-center">
                        <h2 className="text-3xl font-black flex items-center gap-4">
                            Module Probes
                            <span className="bg-white/5 text-slate-500 px-4 py-1 rounded-full text-xs font-black tracking-widest">{examData.questions.length}</span>
                        </h2>
                        <button
                            type="button"
                            onClick={addQuestion}
                            className="btn btn-primary !py-4 !px-8 text-sm"
                        >
                            <Plus size={18} />
                            Deploy Probe
                        </button>
                    </div>

                    {examData.questions.map((q, qIdx) => (
                        <motion.div
                            key={qIdx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card !p-10 border-white/5 relative group hover:border-primary/20 transition-all"
                        >
                            <button
                                type="button"
                                onClick={() => removeQuestion(qIdx)}
                                className="absolute top-8 right-8 text-slate-700 hover:text-red-500 transition-colors"
                            >
                                <Trash2 size={24} />
                            </button>

                            <div className="grid gap-8">
                                <div className="input-group">
                                    <label className="input-label">Probe Question {qIdx + 1}</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        placeholder="What is the objective of this probe?"
                                        value={q.text}
                                        onChange={(e) => handleQuestionChange(qIdx, 'text', e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    {q.options.map((opt, oIdx) => (
                                        <div key={oIdx} className="input-group mb-0">
                                            <label className="input-label !text-[10px]">Option {String.fromCharCode(65 + oIdx)}</label>
                                            <input
                                                type="text"
                                                className={`input-field !py-4 ${q.correctAnswer === opt && opt !== '' ? 'border-secondary/50 bg-secondary/5' : ''}`}
                                                placeholder={`Factor ${oIdx + 1}`}
                                                value={opt}
                                                onChange={(e) => handleOptionChange(qIdx, oIdx, e.target.value)}
                                                required
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div className="grid md:grid-cols-2 gap-8 items-end">
                                    <div className="input-group mb-0">
                                        <label className="input-label">Correct Solution</label>
                                        <select
                                            className="input-field"
                                            value={q.correctAnswer}
                                            onChange={(e) => handleQuestionChange(qIdx, 'correctAnswer', e.target.value)}
                                            required
                                        >
                                            <option value="">Select Solution</option>
                                            {q.options.map((opt, oIdx) => opt && (
                                                <option key={oIdx} value={opt}>Option {String.fromCharCode(65 + oIdx)}: {opt}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="input-group mb-0">
                                        <label className="input-label">Point Weight</label>
                                        <div className="relative">
                                            <Award className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                            <input
                                                type="number"
                                                className="input-field pl-14"
                                                value={q.marks}
                                                onChange={(e) => handleQuestionChange(qIdx, 'marks', e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {examData.questions.length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed bottom-12 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 px-6"
                    >
                        <button type="submit" className="btn btn-primary w-full py-6 text-xl font-black shadow-2xl shadow-primary/40">
                            <Save size={24} />
                            Finalize Pathway Architect
                        </button>
                    </motion.div>
                )}
            </form>
        </div>
    );
};

export default CreateExam;
