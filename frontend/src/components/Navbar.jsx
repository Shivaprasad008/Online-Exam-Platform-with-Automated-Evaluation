import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Compass, TrendingUp, Stars, Power, User, Layers } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <aside className="sidebar">
            <div className="flex items-center gap-4 mb-16 px-2">
                <div className="bg-primary p-2.5 rounded-2xl shadow-lg shadow-primary/20">
                    <Stars className="text-white" size={24} />
                </div>
                <div className="flex flex-col">
                    <span className="text-xl font-black tracking-tighter">AURORA</span>
                    <span className="text-[9px] font-black tracking-[0.3em] text-slate-500 uppercase -mt-0.5">Institute</span>
                </div>
            </div>

            <nav className="flex-grow">
                <p className="text-[10px] font-black tracking-[0.2em] text-slate-600 uppercase mb-6 px-4">Navigation</p>
                
                <Link 
                    to="/" 
                    className={`sidebar-link ${location.pathname === '/' ? 'active' : ''}`}
                >
                    <Compass size={20} />
                    <span>Pathways</span>
                </Link>
                
                <Link 
                    to="/create-exam" 
                    className={`sidebar-link ${location.pathname === '/create-exam' ? 'active' : ''}`}
                >
                    <Layers size={20} />
                    <span>Architect</span>
                </Link>

                <Link 
                    to="/results" 
                    className={`sidebar-link ${location.pathname === '/results' ? 'active' : ''}`}
                >
                    <TrendingUp size={20} />
                    <span>Insights</span>
                </Link>
            </nav>

            <div className="mt-auto border-t border-white/5 pt-8">
                <div className="flex items-center gap-4 mb-8 px-2">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-400">
                        <User size={20} />
                    </div>
                    <div className="flex flex-col overflow-hidden gap-0.5">
                        <span className="text-sm font-bold truncate leading-none">{user.name}</span>
                        <span className="text-[9px] font-black tracking-widest text-slate-500 uppercase leading-none">Student</span>
                    </div>
                </div>

                <button 
                    onClick={handleLogout}
                    className="sidebar-link w-full text-red-400/80 hover:text-red-400 hover:bg-red-400/5"
                >
                    <Power size={20} />
                    <span>Terminate</span>
                </button>
            </div>
        </aside>
    );
};

export default Navbar;
