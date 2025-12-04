'use client';

import React from 'react';

const goals = [
    {
        name: 'Home Down Payment',
        target: 2000000,
        current: 850000,
        deadline: 'Dec 2026',
        icon: (
            <svg className="w-5 h-5 text-[#0F62FE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        )
    },
    {
        name: 'Europe Vacation',
        target: 300000,
        current: 120000,
        deadline: 'Jun 2025',
        icon: (
            <svg className="w-5 h-5 text-[#F1C21B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
        )
    },
    {
        name: 'Emergency Fund',
        target: 500000,
        current: 450000,
        deadline: 'Mar 2025',
        icon: (
            <svg className="w-5 h-5 text-[#00D084]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
];

export default function GoalTracker() {
    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-6 shadow-sm h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-[#161616]">Your Goals</h3>
                <button className="p-2 hover:bg-[#F4F4F4] rounded-full transition-colors">
                    <svg className="w-5 h-5 text-[#525252]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>

            <div className="space-y-6">
                {goals.map((goal) => {
                    const progress = (goal.current / goal.target) * 100;
                    return (
                        <div key={goal.name} className="group cursor-pointer">
                            <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-[#F4F4F4] rounded-lg flex items-center justify-center group-hover:bg-[#E0E0E0] transition-colors">
                                        {goal.icon}
                                    </div>
                                    <div>
                                        <div className="font-medium text-[#161616]">{goal.name}</div>
                                        <div className="text-xs text-[#525252]">Target: {goal.deadline}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-semibold text-[#161616]">₹{(goal.current / 1000).toFixed(0)}k</div>
                                    <div className="text-xs text-[#525252]">of ₹{(goal.target / 1000).toFixed(0)}k</div>
                                </div>
                            </div>
                            <div className="h-2 bg-[#F4F4F4] rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[#0F62FE] rounded-full transition-all duration-500"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <button className="w-full mt-6 py-3 border border-[#C6C6C6] rounded-lg text-sm font-medium text-[#161616] hover:bg-[#F4F4F4] transition-colors">
                Create New Goal
            </button>
        </div>
    );
}
