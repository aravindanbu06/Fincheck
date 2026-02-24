import React from 'react';

const ResultCard = ({ label, value, highlight = false, subtext, icon: Icon }) => {
    return (
        <div className={`p-4 rounded-xl border ${highlight ? 'bg-cyan-500/10 border-cyan-400/30' : 'bg-white/5 border-white/10'} transition-all`}>
            <div className="flex items-center gap-2 mb-1">
                {Icon && <Icon size={16} className={highlight ? 'text-cyan-300' : 'text-indigo-300'} />}
                <span className="text-sm font-medium text-indigo-200/80">{label}</span>
            </div>
            <div className={`text-2xl font-bold ${highlight ? 'text-cyan-300' : 'text-white'}`}>
                {value}
            </div>
            {subtext && <div className="text-xs text-indigo-300/60 mt-1">{subtext}</div>}
        </div>
    );
};

export default ResultCard;
