import { useState, useEffect } from 'react';

const useCreditScore = () => {
    const [inputs, setInputs] = useState(() => {
        const saved = localStorage.getItem('fincheck_credit_score');
        return saved ? JSON.parse(saved) : { income: '', emi: '', utilization: '', history: 'Excellent', loans: 'Single' };
    });

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        localStorage.setItem('fincheck_credit_score', JSON.stringify(inputs));
    }, [inputs]);

    const calculate = () => {
        setLoading(true);
        setResult(null);

        setTimeout(() => {
            let score = 300;
            const income = Number(inputs.income) || 0;
            const emi = Number(inputs.emi) || 0;
            const util = Number(inputs.utilization) || 0;

            // Payment History Rules
            if (inputs.history === 'Excellent') score += 200;
            else if (inputs.history === 'Good') score += 150;
            else if (inputs.history === 'Average') score += 80;
            else if (inputs.history === 'Poor') score += 20;

            // Credit Utilization Rules
            if (util > 0 && util < 30) score += 150;
            else if (util >= 30 && util < 50) score += 80;

            // Debt to Income Ratio
            if (income > 0) {
                const dti = (emi / income) * 100;
                if (dti < 30) score += 100;
                else if (dti < 50) score += 50;
            }

            // Loan History
            if (inputs.loans === 'Multiple') score -= 50;

            // Clamp between 300 and 900
            const finalScore = Math.max(300, Math.min(900, score));

            let rating = '';
            let tips = [];
            if (finalScore >= 750) {
                rating = 'Excellent';
                tips.push("Keep maintaining low credit utilization.");
                tips.push("Continue paying all EMIs on time.");
            } else if (finalScore >= 650) {
                rating = 'Good';
                tips.push("Try bringing down your credit utilization below 30%.");
                if (inputs.loans === 'Multiple') tips.push("Consider closing unused credit accounts.");
            } else if (finalScore >= 550) {
                rating = 'Fair';
                tips.push("Ensure you don't miss any upcoming EMI payments.");
                tips.push("Lower your outstanding debts to improve debt-to-income ratio.");
            } else {
                rating = 'Poor';
                tips.push("Consolidate your high-interest debts.");
                tips.push("Pay all overdue balances immediately.");
                tips.push("Avoid applying for any new loans or credit cards right now.");
            }

            if (tips.length === 0) tips.push("Good job keeping your finances in order!");

            setResult({
                score: finalScore,
                rating,
                tips
            });
            setLoading(false);
        }, 500);
    };

    const updateInput = (key, value) => {
        setInputs(prev => ({ ...prev, [key]: value }));
    };

    const reset = () => {
        setInputs({ income: '', emi: '', utilization: '', history: 'Excellent', loans: 'Single' });
        setResult(null);
    };

    return { inputs, updateInput, calculate, reset, loading, result };
};

export default useCreditScore;
