'use client';

import React, { useState, useMemo } from 'react';

export default function TaxEstimator() {
    const [income, setIncome] = useState(1200000);
    const [investments, setInvestments] = useState(150000);

    const tax = useMemo(() => {
        // Simplified New Regime Tax Slabs (FY 2023-24)
        // 0-3L: 0%
        // 3-6L: 5%
        // 6-9L: 10%
        // 9-12L: 15%
        // 12-15L: 20%
        // >15L: 30%
        // Standard Deduction: 50k

        let taxableIncome = income - 50000; // Standard Deduction

        if (taxableIncome <= 700000) {
            return 0; // Rebate u/s 87A
        }

        let calculatedTax = 0;

        if (taxableIncome > 1500000) {
            calculatedTax += (taxableIncome - 1500000) * 0.30;
            taxableIncome = 1500000;
        }
        if (taxableIncome > 1200000) {
            calculatedTax += (taxableIncome - 1200000) * 0.20;
            taxableIncome = 1200000;
        }
        if (taxableIncome > 900000) {
            calculatedTax += (taxableIncome - 900000) * 0.15;
            taxableIncome = 900000;
        }
        if (taxableIncome > 600000) {
            calculatedTax += (taxableIncome - 600000) * 0.10;
            taxableIncome = 600000;
        }
        if (taxableIncome > 300000) {
            calculatedTax += (taxableIncome - 300000) * 0.05;
        }

        return Math.round(calculatedTax * 1.04); // Adding 4% Cess
    }, [income]);

    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">Tax Estimator (New Regime)</h2>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Annual Income</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <span className="text-[#525252] mr-2">₹</span>
                            <input
                                type="number"
                                value={income}
                                onChange={(e) => setIncome(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                        </div>
                        <input
                            type="range"
                            min="300000"
                            max="5000000"
                            step="50000"
                            value={income}
                            onChange={(e) => setIncome(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>

                    {/* Placeholder for investments - strictly visual for now as New Regime logic is default */}
                    <div className="opacity-50 pointer-events-none">
                        <label className="block text-sm font-medium text-[#525252] mb-2">Section 80C Investments (Old Regime Only)</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent">
                            <span className="text-[#525252] mr-2">₹</span>
                            <input
                                type="number"
                                value={investments}
                                readOnly
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                        </div>
                        <p className="text-xs text-[#525252] mt-2">Currently calculating for New Tax Regime which has lower rates but fewer deductions.</p>
                    </div>
                </div>

                <div className="bg-[#F4F4F4] rounded-xl p-8 flex flex-col justify-center text-center">
                    <span className="text-[#525252] mb-2">Estimated Annual Tax</span>
                    <span className="text-4xl font-bold text-[#FA4D56] mb-4">₹{tax.toLocaleString('en-IN')}</span>
                    <p className="text-sm text-[#525252]">
                        Based on FY 2023-24 New Tax Regime slabs including 4% Health & Education Cess.
                    </p>
                </div>
            </div>
        </div>
    );
}
