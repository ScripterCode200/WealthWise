'use client';

import React, { useState, useMemo } from 'react';

const RATES: Record<string, number> = {
    'USD': 1,
    'INR': 83.12,
    'EUR': 0.92,
    'GBP': 0.79,
    'JPY': 148.50,
};

export default function CurrencyConverter() {
    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('INR');

    const result = useMemo(() => {
        const rate = RATES[toCurrency] / RATES[fromCurrency];
        return amount * rate;
    }, [amount, fromCurrency, toCurrency]);

    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">Currency Converter</h2>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <label className="block text-sm font-medium text-[#525252] mb-2">Amount</label>
                        <div className="flex items-center bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus-within:border-[#0F62FE] transition-colors">
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(Number(e.target.value))}
                                className="bg-transparent w-full focus:outline-none text-[#161616] font-semibold"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[#525252] mb-2">From</label>
                            <select
                                value={fromCurrency}
                                onChange={(e) => setFromCurrency(e.target.value)}
                                className="w-full bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus:outline-none focus:border-[#0F62FE] text-[#161616] font-semibold appearance-none cursor-pointer"
                            >
                                {Object.keys(RATES).map(curr => <option key={curr} value={curr}>{curr}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#525252] mb-2">To</label>
                            <select
                                value={toCurrency}
                                onChange={(e) => setToCurrency(e.target.value)}
                                className="w-full bg-[#F4F4F4] rounded-lg px-4 py-3 border border-transparent focus:outline-none focus:border-[#0F62FE] text-[#161616] font-semibold appearance-none cursor-pointer"
                            >
                                {Object.keys(RATES).map(curr => <option key={curr} value={curr}>{curr}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="bg-[#F4F4F4] rounded-xl p-8 flex flex-col justify-center text-center">
                    <span className="text-[#525252] mb-2">{amount} {fromCurrency} =</span>
                    <span className="text-4xl font-bold text-[#0F62FE] mb-4">{result.toFixed(2)} {toCurrency}</span>
                    <p className="text-xs text-[#525252]">
                        Indicative exchange rates. Actual rates may vary.
                    </p>
                </div>
            </div>
        </div>
    );
}
