'use client';

import React, { useState, useMemo } from 'react';

export default function EMICalculator() {
    const [loanAmount, setLoanAmount] = useState(1000000);
    const [interestRate, setInterestRate] = useState(8.5);
    const [tenure, setTenure] = useState(5);

    const result = useMemo(() => {
        const monthlyRate = interestRate / 12 / 100;
        const months = tenure * 12;

        const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        const totalAmount = emi * months;
        const totalInterest = totalAmount - loanAmount;

        return {
            monthlyEMI: Math.round(emi),
            totalInterest: Math.round(totalInterest),
            totalAmount: Math.round(totalAmount),
        };
    }, [loanAmount, interestRate, tenure]);

    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">EMI Calculator</h2>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Loan Amount</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <span className="text-[#525252] mr-2">₹</span>
                            <input
                                type="number"
                                value={loanAmount}
                                onChange={(e) => setLoanAmount(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                        </div>
                        <input
                            type="range"
                            min="10000"
                            max="10000000"
                            step="10000"
                            value={loanAmount}
                            onChange={(e) => setLoanAmount(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Interest Rate (p.a)</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <input
                                type="number"
                                value={interestRate}
                                onChange={(e) => setInterestRate(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                            <span className="text-[#525252] ml-2">%</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            step="0.1"
                            value={interestRate}
                            onChange={(e) => setInterestRate(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Loan Tenure</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <input
                                type="number"
                                value={tenure}
                                onChange={(e) => setTenure(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                            <span className="text-[#525252] ml-2">Yr</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="30"
                            step="1"
                            value={tenure}
                            onChange={(e) => setTenure(Number(e.target.value))}
                            className="w-full mt-4 accent-[#0F62FE]"
                        />
                    </div>
                </div>

                <div className="bg-[#F4F4F4] rounded-xl p-8 flex flex-col justify-center">
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <span className="text-[#525252]">Monthly EMI</span>
                            <span className="text-2xl font-bold text-[#0F62FE]">₹{result.monthlyEMI.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[#525252]">Total Interest</span>
                            <span className="text-lg font-semibold text-[#FA4D56]">₹{result.totalInterest.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="pt-6 border-t border-[#C6C6C6] flex justify-between items-center">
                            <span className="text-[#161616] font-medium">Total Amount</span>
                            <span className="text-lg font-semibold text-[#161616]">₹{result.totalAmount.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
