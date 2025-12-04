'use client';

import React, { useState, useMemo } from 'react';

export default function GoalPlanner() {
    const [targetAmount, setTargetAmount] = useState(500000);
    const [years, setYears] = useState(3);
    const [returnRate, setReturnRate] = useState(10);

    const monthlySavings = useMemo(() => {
        const months = years * 12;
        const monthlyRate = returnRate / 12 / 100;

        // Formula: PMT = FV * r / ((1 + r)^n - 1)
        const savings = (targetAmount * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1);

        return Math.round(savings);
    }, [targetAmount, years, returnRate]);

    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">Goal Planner</h2>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Target Goal Amount</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <span className="text-[#525252] mr-2">₹</span>
                            <input
                                type="number"
                                value={targetAmount}
                                onChange={(e) => setTargetAmount(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                        </div>
                        <input
                            type="range"
                            min="10000"
                            max="10000000"
                            step="10000"
                            value={targetAmount}
                            onChange={(e) => setTargetAmount(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Time to Goal (Years)</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <input
                                type="number"
                                value={years}
                                onChange={(e) => setYears(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                            <span className="text-[#525252] ml-2">Yr</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="30"
                            step="1"
                            value={years}
                            onChange={(e) => setYears(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Expected Return Rate (p.a)</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <input
                                type="number"
                                value={returnRate}
                                onChange={(e) => setReturnRate(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                            <span className="text-[#525252] ml-2">%</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            step="0.1"
                            value={returnRate}
                            onChange={(e) => setReturnRate(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>
                </div>

                <div className="bg-[#F4F4F4] rounded-xl p-8 flex flex-col justify-center text-center">
                    <span className="text-[#525252] mb-2">You need to save monthly</span>
                    <span className="text-4xl font-bold text-[#0F62FE] mb-4">₹{monthlySavings.toLocaleString('en-IN')}</span>
                    <p className="text-sm text-[#525252]">
                        To reach <span className="font-semibold text-[#161616]">₹{targetAmount.toLocaleString('en-IN')}</span> in {years} years at {returnRate}% return.
                    </p>
                </div>
            </div>
        </div>
    );
}
