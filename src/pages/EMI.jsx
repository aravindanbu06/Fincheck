import React from 'react';
import ToolLayout from '../layout/ToolLayout';
import InputField from '../components/InputField';
import ResultCard from '../components/ResultCard';
import EmptyState from '../components/EmptyState';
import useEMICalculator from '../hooks/useEMICalculator';
import { IndianRupee, Percent, Calendar, Calculator, RotateCcw } from 'lucide-react';

const EMI = () => {
    const { inputs, updateInput, calculate, reset, loading, result } = useEMICalculator();

    return (
        <ToolLayout
            title="EMI Calculator"
            description="Plan your finances by calculating your accurate monthly loan payments."
            icon={Calculator}
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Input Section */}
                <div className="lg:col-span-5 space-y-5">
                    <InputField
                        label="Loan Amount"
                        value={inputs.amount}
                        onChange={(e) => updateInput('amount', e.target.value)}
                        placeholder="e.g. 500000"
                        icon={IndianRupee}
                    />
                    <InputField
                        label="Interest Rate (p.a.)"
                        value={inputs.rate}
                        onChange={(e) => updateInput('rate', e.target.value)}
                        placeholder="e.g. 9.5"
                        icon={Percent}
                        unit="%"
                    />
                    <InputField
                        label="Loan Tenure (Years)"
                        value={inputs.tenure}
                        onChange={(e) => updateInput('tenure', e.target.value)}
                        placeholder="e.g. 10"
                        icon={Calendar}
                        unit="Yrs"
                    />

                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={calculate}
                            disabled={loading}
                            className="flex-1 bg-primary hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all shadow-md shadow-primary/20 disabled:opacity-70 flex justify-center items-center gap-2"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <Calculator size={18} />
                                    Calculate
                                </>
                            )}
                        </button>
                        <button
                            onClick={reset}
                            className="p-3 bg-white/10 hover:bg-white/20 text-indigo-100 rounded-xl transition-all"
                            title="Reset"
                        >
                            <RotateCcw size={20} />
                        </button>
                    </div>
                </div>

                {/* Results Section */}
                <div className="lg:col-span-7">
                    {!result && !loading && (
                        <EmptyState message="Enter the loan amount, interest rate, and tenure to construct repayment details." />
                    )}

                    {loading && (
                        <div className="flex flex-col items-center justify-center p-12 glass min-h-[300px] animate-pulse">
                            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                            <p className="text-indigo-200 font-medium">Computing EMI...</p>
                        </div>
                    )}

                    {result && !loading && (
                        <div className="glass p-6 min-h-[300px] animate-in fade-in slide-in-from-right-8 duration-500">
                            <h3 className="text-lg font-bold text-white mb-6 pb-2 border-b border-white/10">Repayment Summary</h3>

                            <div className="mb-6">
                                <ResultCard
                                    label="Monthly EMI"
                                    value={`₹${result.emi.toLocaleString()}`}
                                    highlight={true}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <ResultCard
                                    label="Principal Amount"
                                    value={`₹${result.principal.toLocaleString()}`}
                                />
                                <ResultCard
                                    label="Total Interest"
                                    value={`₹${result.totalInterest.toLocaleString()}`}
                                />
                            </div>

                            <div className="mt-4">
                                <ResultCard
                                    label="Total Payment (Principal + Interest)"
                                    value={`₹${result.totalPayment.toLocaleString()}`}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ToolLayout>
    );
};

export default EMI;
