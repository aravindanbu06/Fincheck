import React from 'react';
import ToolLayout from '../layout/ToolLayout';
import InputField from '../components/InputField';
import ResultCard from '../components/ResultCard';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import useEligibility from '../hooks/useEligibility';
import { IndianRupee, Percent, Calendar, CheckCircle2, RotateCcw, Calculator } from 'lucide-react';

const Eligibility = () => {
    const { inputs, updateInput, calculate, reset, loading, result } = useEligibility();

    return (
        <ToolLayout
            title="Loan Eligibility Checker"
            description="Find out if you qualify for a loan based on your income and existing obligations."
            icon={CheckCircle2}
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Input Section */}
                <div className="lg:col-span-5 space-y-5">
                    <InputField
                        label="Monthly Salary"
                        value={inputs.salary}
                        onChange={(e) => updateInput('salary', e.target.value)}
                        placeholder="e.g. 50000"
                        icon={IndianRupee}
                    />
                    <InputField
                        label="Existing Monthly EMIs"
                        value={inputs.existingEmi}
                        onChange={(e) => updateInput('existingEmi', e.target.value)}
                        placeholder="e.g. 5000"
                        icon={IndianRupee}
                    />
                    <InputField
                        label="Requested Loan Amount"
                        value={inputs.amount}
                        onChange={(e) => updateInput('amount', e.target.value)}
                        placeholder="e.g. 1000000"
                        icon={IndianRupee}
                    />
                    <InputField
                        label="Interest Rate (p.a.)"
                        value={inputs.rate}
                        onChange={(e) => updateInput('rate', e.target.value)}
                        placeholder="e.g. 10.5"
                        icon={Percent}
                        unit="%"
                    />
                    <InputField
                        label="Loan Tenure (Years)"
                        value={inputs.tenure}
                        onChange={(e) => updateInput('tenure', e.target.value)}
                        placeholder="e.g. 5"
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
                        <EmptyState message="Enter your salary, existing obligations, and desired loan to see eligibility." />
                    )}

                    {loading && (
                        <div className="flex flex-col items-center justify-center p-12 glass min-h-[300px] animate-pulse">
                            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                            <p className="text-indigo-200 font-medium">Analyzing eligibility...</p>
                        </div>
                    )}

                    {result && !loading && (
                        <div className="glass p-6 min-h-[300px] animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                                <h3 className="text-lg font-bold text-white">Analysis Status</h3>
                                <StatusBadge
                                    status={result.isEligible ? 'Eligible' : 'Not Eligible'}
                                    type={result.isEligible ? 'success' : 'error'}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <ResultCard
                                    label="Estimated EMI"
                                    value={`₹${result.requestedEMI.toLocaleString()}`}
                                    highlight={true}
                                    subtext={result.isEligible ? 'Within limit' : `Exceeds max affordable EMI (₹${result.eligibleEMI.toLocaleString()})`}
                                />
                                <ResultCard
                                    label="Max Affordable EMI"
                                    value={`₹${result.eligibleEMI.toLocaleString()}`}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <ResultCard
                                    label="Total Interest"
                                    value={`₹${result.interestPayable.toLocaleString()}`}
                                />
                                <ResultCard
                                    label="Total Repayment"
                                    value={`₹${result.totalRepayment.toLocaleString()}`}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ToolLayout>
    );
};

export default Eligibility;
