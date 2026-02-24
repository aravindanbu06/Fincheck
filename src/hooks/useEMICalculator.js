import { useState, useEffect } from 'react';

const useEMICalculator = () => {
    const [inputs, setInputs] = useState(() => {
        const saved = localStorage.getItem('fincheck_emi');
        return saved ? JSON.parse(saved) : { amount: '', rate: '', tenure: '' };
    });

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        localStorage.setItem('fincheck_emi', JSON.stringify(inputs));
    }, [inputs]);

    const calculate = () => {
        setLoading(true);
        setResult(null);

        setTimeout(() => {
            const { amount, rate, tenure } = inputs;
            const p = Number(amount) || 0;
            const rInt = Number(rate) || 0;
            const t = Number(tenure) || 0;

            if (!p || !rInt || !t) {
                setLoading(false);
                return;
            }

            const r = rInt / 12 / 100;
            const n = t * 12;
            const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

            const totalPayment = emi * n;
            const totalInterest = totalPayment - p;

            setResult({
                emi: Math.round(emi),
                totalInterest: Math.round(totalInterest),
                totalPayment: Math.round(totalPayment),
                principal: p
            });
            setLoading(false);
        }, 500);
    };

    const updateInput = (key, value) => {
        setInputs(prev => ({ ...prev, [key]: value }));
    };

    const reset = () => {
        setInputs({ amount: '', rate: '', tenure: '' });
        setResult(null);
    };

    return { inputs, updateInput, calculate, reset, loading, result };
};

export default useEMICalculator;
