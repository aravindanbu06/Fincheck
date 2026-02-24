import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { tools } from '../config/tools';
import { LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    return (
<nav className="fixed top-0 left-1/2 -translate-x-1/2 w-[102%] z-50 px-4 py-4 md:px-8 xl:px-12 glass rounded-none border-x-0 border-t-0 bg-slate-900/40 backdrop-blur-xl border-white/10">            <div className="w-full flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-cyan-400 to-primary bg-clip-text text-transparent">
                    <LayoutDashboard className="w-6 h-6 text-cyan-400" />
                    Fincheck
                </Link>
                <div className="hidden md:flex items-center gap-1 bg-slate-900/50 p-1 rounded-xl shadow-sm border border-white/10">
                    {tools.map((tool) => {
                        const isActive = location.pathname.startsWith(tool.path);
                        return (
                            <Link
                                key={tool.name}
                                to={tool.path}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? 'bg-primary/20 shadow-sm text-cyan-300'
                                    : 'text-indigo-200/70 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {tool.name}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
