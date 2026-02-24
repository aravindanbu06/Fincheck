import React from 'react';
import ToolLayout from '../layout/ToolLayout';
import InputField from '../components/InputField';
import EmptyState from '../components/EmptyState';
import useCompare from '../hooks/useCompare';
import { IndianRupee, Percent, Calendar, FileText, RotateCcw, Calculator, ArrowRight } from 'lucide-react';

const Compare = () => {
    const { inputs, updateInput, calculate, reset, loading, result } = useCompare();

    const renderLoanInput = (loanKey, title) => (
        <div className="space-y-4 p-5 rounded-2xl bg-white/5 border border-white/10 shadow-sm">
            <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
            <InputField
                label="Amount"
                value={inputs[loanKey].amount}
                onChange={(e) => updateInput(loanKey, 'amount', e.target.value)}
                placeholder="e.g. 500000"
                icon={IndianRupee}
            />
            <InputField
                label="Interest Rate"
                value={inputs[loanKey].rate}
                onChange={(e) => updateInput(loanKey, 'rate', e.target.value)}
                placeholder="e.g. 9.5"
                icon={Percent}
                unit="%"
            />
            <InputField
                label="Tenure"
                value={inputs[loanKey].tenure}
                onChange={(e) => updateInput(loanKey, 'tenure', e.target.value)}
                placeholder="e.g. 10"
                icon={Calendar}
                unit="Yrs"
            />
        </div>
    );

    return (
        <ToolLayout
            title="Loan Comparison"
            description="Compare two different loan offers to find the cheapest option for you."
            icon={FileText}
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {renderLoanInput('loanA', 'Loan Option A')}
                {renderLoanInput('loanB', 'Loan Option B')}
            </div>

            <div className="flex justify-center gap-4 mb-8">
                <button
                    onClick={calculate}
                    disabled={loading}
                    className="bg-primary hover:bg-blue-700 text-white px-12 py-3.5 rounded-2xl font-semibold transition-all shadow-md shadow-primary/20 disabled:opacity-70 flex items-center justify-center gap-2 min-w-[200px]"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <>
                            <Calculator size={18} />
                            Compare Offers
                        </>
                    )}
                </button>
                <button
                    onClick={reset}
                    className="p-3.5 bg-white/10 hover:bg-white/20 text-indigo-100 rounded-2xl transition-all"
                    title="Reset"
                >
                    <RotateCcw size={20} />
                </button>
            </div>

            <div className="mt-8">
                {!result && !loading && (
                    <EmptyState message="Enter details for both loans to see a side-by-side comparison." />
                )}

                {loading && (
                    <div className="flex flex-col items-center justify-center p-12 glass min-h-[250px] animate-pulse">
                        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                        <p className="text-indigo-200 font-medium">Crunching numbers...</p>
                    </div>
                )}

                {result && !loading && (
                    <div className="glass overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500">
                        {result.cheaperLoan !== 'Tie' && (
                            <div className="bg-emerald-500/20 border-b border-emerald-500/30 p-4 text-center">
                                <p className="text-emerald-300 font-medium">
                                    <span className="font-bold">Loan {result.cheaperLoan}</span> is cheaper by <span className="font-bold">₹{result.savings.toLocaleString()}</span> overall.
                                </p>
                            </div>
                        )}

                        <div className="overflow-x-auto p-4 md:p-6">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="p-4 text-indigo-200/80 font-medium">Metric</th>
                                        <th className="p-4 font-bold text-white">
                                            Loan A {result.cheaperLoan === 'A' && <span className="ml-2 text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">Best</span>}
                                        </th>
                                        <th className="p-4 font-bold text-white">
                                            Loan B {result.cheaperLoan === 'B' && <span className="ml-2 text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">Best</span>}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-indigo-100">
                                    <tr className="border-b border-white/5 transition-colors hover:bg-white/10">
                                        <td className="p-4 font-medium text-indigo-200/80">Monthly EMI</td>
                                        <td className={`p-4 font-bold ${result.loanA.emi < result.loanB.emi ? 'text-cyan-300' : ''}`}>
                                            ₹{result.loanA.emi.toLocaleString()}
                                        </td>
                                        <td className={`p-4 font-bold ${result.loanB.emi < result.loanA.emi ? 'text-cyan-300' : ''}`}>
                                            ₹{result.loanB.emi.toLocaleString()}
                                        </td>
                                    </tr>
                                    <tr className="border-b border-white/5 transition-colors hover:bg-white/10">
                                        <td className="p-4 font-medium text-indigo-200/80">Total Interest</td>
                                        <td className="p-4">₹{result.loanA.totalInterest.toLocaleString()}</td>
                                        <td className="p-4">₹{result.loanB.totalInterest.toLocaleString()}</td>
                                    </tr>
                                    <tr className="transition-colors hover:bg-white/10">
                                        <td className="p-4 font-medium text-indigo-200/80">Total Payment</td>
                                        <td className="p-4 font-semibold text-white">₹{result.loanA.totalPayment.toLocaleString()}</td>
                                        <td className="p-4 font-semibold text-white">₹{result.loanB.totalPayment.toLocaleString()}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </ToolLayout>
    );
};

export default Compare;
