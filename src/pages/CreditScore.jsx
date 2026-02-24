import React from 'react';
import ToolLayout from '../layout/ToolLayout';
import InputField from '../components/InputField';
import EmptyState from '../components/EmptyState';
import StatusBadge from '../components/StatusBadge';
import useCreditScore from '../hooks/useCreditScore';
import { IndianRupee, Percent, Activity, Calculator, RotateCcw, AlertCircle, CheckCircle } from 'lucide-react';

const CreditScore = () => {
    const { inputs, updateInput, calculate, reset, loading, result } = useCreditScore();

    return (
        <ToolLayout
            title="Credit Score Simulator"
            description="Estimate your credit score and discover ways to improve your financial health."
            icon={Activity}
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Input Section */}
                <div className="lg:col-span-6 space-y-4">
                    <InputField
                        label="Monthly Income"
                        value={inputs.income}
                        onChange={(e) => updateInput('income', e.target.value)}
                        placeholder="e.g. 75000"
                        icon={IndianRupee}
                    />
                    <InputField
                        label="Total Monthly EMIs"
                        value={inputs.emi}
                        onChange={(e) => updateInput('emi', e.target.value)}
                        placeholder="e.g. 15000"
                        icon={IndianRupee}
                    />
                    <InputField
                        label="Credit Card Utilization"
                        value={inputs.utilization}
                        onChange={(e) => updateInput('utilization', e.target.value)}
                        placeholder="e.g. 25"
                        icon={Percent}
                        unit="%"
                    />

                    <div className="flex flex-col gap-1.5 w-full">
                        <label className="text-sm font-medium text-indigo-100">Payment History</label>
                        <select
                            value={inputs.history}
                            onChange={(e) => updateInput('history', e.target.value)}
                            className="w-full bg-white/10 border border-white/20 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 rounded-xl px-4 py-3 outline-none transition-all cursor-pointer"
                        >
                            <option className="bg-slate-800" value="Excellent">Excellent (Never Missed)</option>
                            <option className="bg-slate-800" value="Good">Good (Seldom Missed)</option>
                            <option className="bg-slate-800" value="Average">Average (Occasionally Missed)</option>
                            <option className="bg-slate-800" value="Poor">Poor (Frequently Missed)</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                        <label className="text-sm font-medium text-indigo-100">Active Loans / Cards</label>
                        <select
                            value={inputs.loans}
                            onChange={(e) => updateInput('loans', e.target.value)}
                            className="w-full bg-white/10 border border-white/20 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 rounded-xl px-4 py-3 outline-none transition-all cursor-pointer"
                        >
                            <option className="bg-slate-800" value="Single">Single (1-2 accounts)</option>
                            <option className="bg-slate-800" value="Multiple">Multiple (3+ accounts)</option>
                        </select>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            onClick={calculate}
                            disabled={loading}
                            className="flex-1 bg-primary hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold transition-all shadow-md shadow-primary/20 disabled:opacity-70 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <Activity size={18} />
                                    Simulate Score
                                </>
                            )}
                        </button>
                        <button
                            onClick={reset}
                            className="p-3.5 bg-white/10 hover:bg-white/20 text-indigo-100 rounded-xl transition-all"
                            title="Reset"
                        >
                            <RotateCcw size={20} />
                        </button>
                    </div>
                </div>

                {/* Results Section */}
                <div className="lg:col-span-6 flex flex-col h-full">
                    {!result && !loading && (
                        <div className="flex-grow flex flex-col justify-center">
                            <EmptyState message="Fill in your financial habits to predict your score." />
                        </div>
                    )}

                    {loading && (
                        <div className="flex-grow flex flex-col items-center justify-center p-12 glass animate-pulse">
                            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                            <p className="text-indigo-200 font-medium">Evaluating profile...</p>
                        </div>
                    )}

                    {result && !loading && (
                        <div className="flex-grow glass p-6 md:p-8 flex flex-col animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="flex flex-col items-center justify-center py-6 border-b border-white/10 mb-6">
                                <span className="text-sm font-semibold text-indigo-300 uppercase tracking-widest mb-2">Simulated Score</span>

                                <div className="relative mb-4">
                                    {/* Decorative circle */}
                                    <div className={`w-36 h-36 rounded-full flex items-center justify-center shadow-lg border-8 border-slate-800/50
                    ${result.rating === 'Excellent' ? 'bg-gradient-to-tr from-emerald-400 to-green-500' :
                                            result.rating === 'Good' ? 'bg-gradient-to-tr from-blue-400 to-indigo-500' :
                                                result.rating === 'Fair' ? 'bg-gradient-to-tr from-amber-400 to-orange-500' :
                                                    'bg-gradient-to-tr from-rose-400 to-red-500'}
                    `}>
                                        <span className="text-5xl font-black text-white tracking-tighter drop-shadow-md">
                                            {result.score}
                                        </span>
                                    </div>
                                </div>

                                <StatusBadge
                                    status={`${result.rating} Profile`}
                                    type={
                                        result.rating === 'Excellent' ? 'success' :
                                            result.rating === 'Good' ? 'primary' :
                                                result.rating === 'Fair' ? 'warning' : 'error'
                                    }
                                />
                            </div>

                            <div className="flex-grow">
                                <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                                    <AlertCircle size={16} className="text-cyan-300" />
                                    Improvement Tips
                                </h4>
                                <ul className="space-y-3">
                                    {result.tips.map((tip, idx) => (
                                        <li key={idx} className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
                                            <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                                            <span className="text-sm text-indigo-100/90 font-medium">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ToolLayout>
    );
};

export default CreditScore;
