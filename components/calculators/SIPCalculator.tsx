'use client';

import React, { useState, useMemo } from 'react';

export default function SIPCalculator() {
    const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
    const [returnRate, setReturnRate] = useState(12);
    const [years, setYears] = useState(10);

    const result = useMemo(() => {
        const months = years * 12;
        const monthlyRate = returnRate / 12 / 100;

        const investedAmount = monthlyInvestment * months;
        const totalValue = (monthlyInvestment * (Math.pow(1 + monthlyRate, months) - 1) * (1 + monthlyRate)) / monthlyRate;
        const estReturns = totalValue - investedAmount;

        return {
            investedAmount: Math.round(investedAmount),
            estReturns: Math.round(estReturns),
            totalValue: Math.round(totalValue),
        };
    }, [monthlyInvestment, returnRate, years]);

    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">SIP Calculator</h2>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Monthly Investment</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <span className="text-[#525252] mr-2">₹</span>
                            <input
                                type="number"
                                value={monthlyInvestment}
                                onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                        </div>
                        <input
                            type="range"
                            min="500"
                            max="100000"
                            step="500"
                            value={monthlyInvestment}
                            onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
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
                            max="30"
                            step="0.1"
                            value={returnRate}
                            onChange={(e) => setReturnRate(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Time Period</label>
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
                            max="40"
                            step="1"
                            value={years}
                            onChange={(e) => setYears(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>
                </div>

                <div className="bg-[#F4F4F4] rounded-xl p-8 flex flex-col justify-center">
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <span className="text-[#525252]">Invested Amount</span>
                            <span className="text-lg font-semibold text-[#161616]">₹{result.investedAmount.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[#525252]">Est. Returns</span>
                            <span className="text-lg font-semibold text-[#00D084]">₹{result.estReturns.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="pt-6 border-t border-[#C6C6C6] flex justify-between items-center">
                            <span className="text-[#161616] font-medium">Total Value</span>
                            <span className="text-2xl font-bold text-[#0F62FE]">₹{result.totalValue.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
