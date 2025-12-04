'use client';

import React from 'react';

const assets = [
    { name: 'Equity', value: 55, color: 'bg-[#0F62FE]', amount: '₹12,45,000' },
    { name: 'Debt', value: 25, color: 'bg-[#00D084]', amount: '₹5,65,000' },
    { name: 'Gold', value: 10, color: 'bg-[#F1C21B]', amount: '₹2,25,000' },
    { name: 'Cash', value: 10, color: 'bg-[#8A3FFC]', amount: '₹2,25,000' },
];

export default function PortfolioSnapshot() {
    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-6 shadow-sm h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-[#161616]">Portfolio Snapshot</h3>
                <button className="text-sm text-[#0F62FE] font-medium hover:underline">
                    View Details
                </button>
            </div>

            <div className="flex items-center justify-center mb-8">
                <div className="relative w-48 h-48 rounded-full border-[12px] border-[#F4F4F4] flex items-center justify-center">
                    {/* Simple CSS Conic Gradient for Pie Chart Visualization - simplified for MVP */}
                    <div className="absolute inset-0 rounded-full opacity-20"
                        style={{ background: `conic-gradient(#0F62FE 0% 55%, #00D084 55% 80%, #F1C21B 80% 90%, #8A3FFC 90% 100%)` }}>
                    </div>
                    <div className="text-center">
                        <div className="text-sm text-[#525252]">Net Worth</div>
                        <div className="text-xl font-bold text-[#161616]">₹22.6L</div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {assets.map((asset) => (
                    <div key={asset.name}>
                        <div className="flex justify-between text-sm mb-1">
                            <div className="flex items-center">
                                <span className={`w-3 h-3 rounded-full ${asset.color} mr-2`}></span>
                                <span className="text-[#525252]">{asset.name}</span>
                            </div>
                            <span className="font-medium text-[#161616]">{asset.amount}</span>
                        </div>
                        <div className="h-2 bg-[#F4F4F4] rounded-full overflow-hidden">
                            <div
                                className={`h-full ${asset.color} rounded-full`}
                                style={{ width: `${asset.value}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
