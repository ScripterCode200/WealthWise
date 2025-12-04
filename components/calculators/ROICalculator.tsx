'use client';

import React, { useState, useMemo } from 'react';

export default function ROICalculator() {
    const [initialInvestment, setInitialInvestment] = useState(100000);
    const [finalValue, setFinalValue] = useState(150000);
    const [years, setYears] = useState(3);

    const result = useMemo(() => {
        const absReturn = ((finalValue - initialInvestment) / initialInvestment) * 100;
        const annualized = (Math.pow(finalValue / initialInvestment, 1 / years) - 1) * 100;

        return {
            absoluteReturn: absReturn,
            annualizedROI: annualized,
        };
    }, [initialInvestment, finalValue, years]);

    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">ROI Calculator</h2>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Initial Investment</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <span className="text-[#525252] mr-2">₹</span>
                            <input
                                type="number"
                                value={initialInvestment}
                                onChange={(e) => setInitialInvestment(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Final Value</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <span className="text-[#525252] mr-2">₹</span>
                            <input
                                type="number"
                                value={finalValue}
                                onChange={(e) => setFinalValue(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Time Period (Years)</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <input
                                type="number"
                                value={years}
                                onChange={(e) => setYears(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                            <span className="text-[#525252] ml-2">Yr</span>
                        </div>
                    </div>
                </div>

                <div className="bg-[#F4F4F4] rounded-xl p-8 flex flex-col justify-center">
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <span className="text-[#525252]">Absolute Return</span>
                            <span className={`text-xl font-bold ${result.absoluteReturn >= 0 ? 'text-[#00D084]' : 'text-[#FA4D56]'}`}>
                                {result.absoluteReturn.toFixed(2)}%
                            </span>
                        </div>
                        <div className="pt-6 border-t border-[#C6C6C6] flex justify-between items-center">
                            <span className="text-[#161616] font-medium">Annualized ROI (CAGR)</span>
                            <span className={`text-2xl font-bold ${result.annualizedROI >= 0 ? 'text-[#0F62FE]' : 'text-[#FA4D56]'}`}>
                                {result.annualizedROI.toFixed(2)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
