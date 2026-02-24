import React from 'react';
import { Calculator } from 'lucide-react';

const EmptyState = ({ message = "Enter details to calculate results" }) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center text-indigo-200/80 glass min-h-[300px]">
            <Calculator className="w-12 h-12 mb-4 text-cyan-300/50" strokeWidth={1.5} />
            <p className="text-lg">{message}</p>
        </div>
    );
};

export default EmptyState;
