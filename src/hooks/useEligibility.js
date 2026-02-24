import { useState, useEffect, useMemo } from 'react';

const useEligibility = () => {
    const [inputs, setInputs] = useState(() => {
        const saved = localStorage.getItem('fincheck_eligibility');
        return saved ? JSON.parse(saved) : { salary: '', existingEmi: '', amount: '', rate: '', tenure: '' };
    });

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        localStorage.setItem('fincheck_eligibility', JSON.stringify(inputs));
    }, [inputs]);

    const calculate = () => {
        setLoading(true);
        setResult(null);

        setTimeout(() => {
            const { salary, existingEmi, amount, rate, tenure } = inputs;
            const s = Number(salary) || 0;
            const e = Number(existingEmi) || 0;
            const p = Number(amount) || 0;
            const rInt = Number(rate) || 0;
            const t = Number(tenure) || 0;

            if (!s || !p || !rInt || !t) {
                setLoading(false);
                return;
            }

            // Max affordable EMI is 40% of salary minus existing EMIs
            const eligibleEMI = (0.4 * s) - e;

            // Calculate requested EMI
            const r = rInt / 12 / 100;
            const n = t * 12;
            const requestedEMI = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

            const isEligible = eligibleEMI > 0 && requestedEMI <= eligibleEMI;
            const totalRepayment = requestedEMI * n;
            const interestPayable = totalRepayment - p;

            setResult({
                isEligible,
                requestedEMI: Math.round(requestedEMI),
                eligibleEMI: Math.round(Math.max(0, eligibleEMI)),
                totalRepayment: Math.round(totalRepayment),
                interestPayable: Math.round(interestPayable),
            });
            setLoading(false);
        }, 500);
    };

    const updateInput = (key, value) => {
        setInputs(prev => ({ ...prev, [key]: value }));
    };

    const reset = () => {
        setInputs({ salary: '', existingEmi: '', amount: '', rate: '', tenure: '' });
        setResult(null);
    };

    return { inputs, updateInput, calculate, reset, loading, result };
};

export default useEligibility;
