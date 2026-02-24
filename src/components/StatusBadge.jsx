import React from 'react';

const StatusBadge = ({ status, type = 'neutral' }) => {
    const styles = {
        success: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        error: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
        warning: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        neutral: 'bg-white/10 text-indigo-200 border-white/20',
        primary: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    };

    const selectedStyle = styles[type] || styles.neutral;

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${selectedStyle}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
