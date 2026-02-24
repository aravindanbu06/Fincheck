import React from 'react';

const InputField = ({ label, type = 'number', value, onChange, placeholder, min, max, step, icon: Icon, unit }) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && <label className="text-sm font-medium text-indigo-100">{label}</label>}
            <div className="relative flex items-center">
                {Icon && (
                    <div className="absolute left-3 text-indigo-300">
                        <Icon size={18} />
                    </div>
                )}
                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    min={min}
                    max={max}
                    step={step}
                    className={`w-full bg-white/10 border border-white/20 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 rounded-xl px-4 py-2.5 outline-none transition-all placeholder:text-indigo-200/50 ${Icon ? 'pl-10' : ''
                        } ${unit ? 'pr-12' : ''}`}
                />
                {unit && (
                    <div className="absolute right-3 text-indigo-300 text-sm font-medium">
                        {unit}
                    </div>
                )}
            </div>
        </div>
    );
};

export default InputField;
