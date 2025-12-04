'use client';

import React, { useState, useEffect } from 'react';

interface MarketData {
    symbol: string;
    price: number;
    change: number;
    changePercent: number;
}

const INITIAL_DATA: MarketData[] = [
    { symbol: 'S&P 500', price: 4783.45, change: 24.12, changePercent: 0.51 },
    { symbol: 'NIFTY 50', price: 21731.40, change: -42.50, changePercent: -0.20 },
    { symbol: 'Gold (10g)', price: 62550.00, change: 120.00, changePercent: 0.19 },
];

export default function MarketSummary() {
    const [data, setData] = useState<MarketData[]>(INITIAL_DATA);

    useEffect(() => {
        const interval = setInterval(() => {
            setData((prevData) =>
                prevData.map((item) => {
                    const volatility = item.price * 0.0005; // 0.05% volatility
                    const change = (Math.random() - 0.5) * volatility;
                    const newPrice = item.price + change;
                    const newChange = item.change + change;
                    const newChangePercent = (newChange / (newPrice - newChange)) * 100;

                    return {
                        ...item,
                        price: newPrice,
                        change: newChange,
                        changePercent: newChangePercent,
                    };
                })
            );
        }, 30000); // Update every 30 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-[#161616] text-white py-3 px-6 overflow-x-auto">
            <div className="max-w-[1440px] mx-auto flex items-center space-x-8 min-w-max">
                <span className="text-xs font-semibold tracking-wider text-[#8D8D8D] uppercase">
                    Market Live
                </span>
                {data.map((item) => (
                    <div key={item.symbol} className="flex items-center space-x-3 text-sm">
                        <span className="font-medium text-[#C6C6C6]">{item.symbol}</span>
                        <span className="font-mono">{item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        <span className={`flex items-center ${item.change >= 0 ? 'text-[#42BE65]' : 'text-[#FA4D56]'}`}>
                            {item.change >= 0 ? '▲' : '▼'}
                            <span className="ml-1">{Math.abs(item.change).toFixed(2)}</span>
                            <span className="ml-1">({Math.abs(item.changePercent).toFixed(2)}%)</span>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
