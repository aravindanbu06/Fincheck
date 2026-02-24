import { useState, useEffect } from 'react';

const useCompare = () => {
    const [inputs, setInputs] = useState(() => {
        const saved = localStorage.getItem('fincheck_compare');
        return saved ? JSON.parse(saved) : {
            loanA: { amount: '', rate: '', tenure: '' },
            loanB: { amount: '', rate: '', tenure: '' }
        };
    });

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        localStorage.setItem('fincheck_compare', JSON.stringify(inputs));
    }, [inputs]);

    const calculateEmi = (amount, rate, tenure) => {
        const p = Number(amount) || 0;
        const rInt = Number(rate) || 0;
        const t = Number(tenure) || 0;

        if (!p || !rInt || !t) return null;

        const r = rInt / 12 / 100;
        const n = t * 12;
        const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

        const totalPayment = emi * n;
        const totalInterest = totalPayment - p;

        return {
            emi: Math.round(emi),
            totalInterest: Math.round(totalInterest),
            totalPayment: Math.round(totalPayment),
        };
    };

    const calculate = () => {
        setLoading(true);
        setResult(null);

        setTimeout(() => {
            const loanA_Result = calculateEmi(inputs.loanA.amount, inputs.loanA.rate, inputs.loanA.tenure);
            const loanB_Result = calculateEmi(inputs.loanB.amount, inputs.loanB.rate, inputs.loanB.tenure);

            if (!loanA_Result || !loanB_Result) {
                setLoading(false);
                return;
            }

            setResult({
                loanA: loanA_Result,
                loanB: loanB_Result,
                cheaperLoan: loanA_Result.totalPayment < loanB_Result.totalPayment ? 'A' :
                    loanB_Result.totalPayment < loanA_Result.totalPayment ? 'B' : 'Tie',
                savings: Math.abs(loanA_Result.totalPayment - loanB_Result.totalPayment)
            });
            setLoading(false);
        }, 500);
    };

    const updateInput = (loan, key, value) => {
        setInputs(prev => ({
            ...prev,
            [loan]: {
                ...prev[loan],
                [key]: value
            }
        }));
    };

    const reset = () => {
        setInputs({
            loanA: { amount: '', rate: '', tenure: '' },
            loanB: { amount: '', rate: '', tenure: '' }
        });
        setResult(null);
    };

    return { inputs, updateInput, calculate, reset, loading, result };
};

export default useCompare;
