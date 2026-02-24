import React from 'react';
import { Link } from 'react-router-dom';
import { tools } from '../config/tools';
import GlassCard from '../components/GlassCard';
import { Landmark, ArrowRight, Calculator, CheckCircle2, FileText, Activity } from 'lucide-react';

const icons = {
    "Eligibility": CheckCircle2,
    "EMI": Calculator,
    "Compare": FileText,
    "Credit Score": Activity
};

const descriptions = {
    "Eligibility": "Check how much loan you can afford based on your income and existing EMIs.",
    "EMI": "Calculate your monthly payments, total interest, and complete loan summary.",
    "Compare": "Evaluate two loan offers side-by-side to find the most cost-effective option.",
    "Credit Score": "Simulate your credit score based on spending habits and current loans."
};

const Home = () => {
    return (
        <div className="w-full flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">

            {/* Hero Section */}
            <div className="text-center mt-10 mb-32 w-full flex flex-col items-center justify-center min-h-[50vh]">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-8 border border-primary/20">
                    <Landmark size={18} />
                    The Ultimate Fintech Suite
                </div>
                <h1 className="text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-8 drop-shadow-lg max-w-5xl">
                    Smart Financial Decisions <br className="hidden md:block" />
                    <span className="bg-gradient-to-r from-cyan-400 via-primary to-secondary bg-clip-text text-transparent">Made Simple</span>
                </h1>
                <p className="text-xl md:text-2xl text-indigo-100/75 font-medium mb-12 max-w-3xl mx-auto leading-relaxed">
                    Take control of your finances with Fincheck. Explore powerful calculators and simulators designed to give you clarity and confidence.
                </p>
                <Link
                    to="/eligibility"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-l font-semibold shadow-xl shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-primary/30"
                >
                    Explore Tools
                    <ArrowRight size={20} />
                </Link>
            </div>

            {/* Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto mb-24">
                {tools.map((tool) => {
                    const Icon = icons[tool.name] || Landmark;
                    const desc = descriptions[tool.name];

                    return (
                        <Link key={tool.path} to={tool.path}>
                            <GlassCard className="h-full flex flex-col hover:border-white/40 group cursor-pointer transition-all duration-300 bg-white/10 hover:bg-white/20 backdrop-blur-xl">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl shadow-sm border border-white/20 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300 backdrop-blur-md">
                                        <Icon size={24} />
                                    </div>
                                    <div className="p-2 bg-white/10 rounded-full text-white/50 group-hover:text-cyan-300 transition-colors">
                                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{tool.name}</h3>
                                <p className="text-indigo-100/80 text-sm flex-grow">{desc}</p>
                            </GlassCard>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default Home;
