import React from 'react';
import GlassCard from '../components/GlassCard';

const ToolLayout = ({ title, description, children, icon: Icon }) => {
    return (
        <div className="max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
            <div className="mb-6 flex items-center gap-4">
                {Icon && (
                    <div className="p-3 bg-white/10 rounded-2xl shadow-sm border border-white/20 backdrop-blur-md">
                        <Icon className="w-6 h-6 text-cyan-300" />
                    </div>
                )}
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{title}</h1>
                    {description && <p className="text-indigo-200/80 mt-1 font-medium">{description}</p>}
                </div>
            </div>
            <GlassCard className="w-full">
                {children}
            </GlassCard>
        </div>
    );
};

export default ToolLayout;
