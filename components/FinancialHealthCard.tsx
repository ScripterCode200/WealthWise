import React from 'react';
import Link from 'next/link';

export default function FinancialHealthCard() {
    return (
        <div className="bg-gradient-to-br from-[#0F62FE] to-[#0043CE] rounded-2xl p-6 text-white shadow-md h-full flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-6">
                    <h3 className="text-lg font-semibold opacity-90">Financial Health</h3>
                    <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium backdrop-blur-sm">
                        Beta
                    </span>
                </div>

                <div className="flex items-end space-x-2 mb-8">
                    <span className="text-5xl font-bold font-display">B+</span>
                    <span className="text-sm opacity-80 mb-2">Good Standing</span>
                </div>

                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="opacity-80">Cash Flow</span>
                            <span className="font-medium">Positive</span>
                        </div>
                        <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                            <div className="h-full bg-[#42BE65] w-[75%] rounded-full"></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="opacity-80">Savings Rate</span>
                            <span className="font-medium">22%</span>
                        </div>
                        <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                            <div className="h-full bg-[#F1C21B] w-[45%] rounded-full"></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="opacity-80">Emergency Fund</span>
                            <span className="font-medium">3 Months</span>
                        </div>
                        <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                            <div className="h-full bg-[#FA4D56] w-[30%] rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20">
                <Link href="#" className="flex items-center justify-between text-sm font-medium hover:opacity-80 transition-opacity">
                    <span>View Full Report</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </div>
    );
}
