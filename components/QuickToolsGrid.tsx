'use client';

import React from 'react';
import Link from 'next/link';

const tools = [
    {
        name: 'SIP Calculator',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        href: '/calculators?type=sip',
        color: 'bg-blue-100 text-blue-600',
    },
    {
        name: 'EMI Calculator',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
        ),
        href: '/calculators?type=emi',
        color: 'bg-purple-100 text-purple-600',
    },
    {
        name: 'Goal Planner',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        href: '/calculators?type=goal',
        color: 'bg-green-100 text-green-600',
    },
    {
        name: 'Tax Estimator',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        href: '/calculators?type=tax',
        color: 'bg-orange-100 text-orange-600',
    },
    {
        name: 'Currency',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
        ),
        href: '/calculators?type=currency',
        color: 'bg-teal-100 text-teal-600',
    },
    {
        name: 'ROI Calc',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
        href: '/calculators?type=roi',
        color: 'bg-indigo-100 text-indigo-600',
    },
];

export default function QuickToolsGrid() {
    return (
        <div className="bg-white rounded-2xl border border-[#C6C6C6] p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#161616] mb-4">Quick Tools</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {tools.map((tool) => (
                    <Link
                        key={tool.name}
                        href={tool.href}
                        className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-[#C6C6C6] group"
                    >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${tool.color} group-hover:scale-110 transition-transform`}>
                            {tool.icon}
                        </div>
                        <span className="text-sm font-medium text-[#525252] group-hover:text-[#161616] text-center">
                            {tool.name}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
