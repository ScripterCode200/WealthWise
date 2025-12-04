'use client';

import React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import SIPCalculator from './SIPCalculator';
import EMICalculator from './EMICalculator';
import GoalPlanner from './GoalPlanner';
import TaxEstimator from './TaxEstimator';
import CurrencyConverter from './CurrencyConverter';
import ROICalculator from './ROICalculator';

const CALCULATORS = [
    { id: 'sip', name: 'SIP Calculator', component: SIPCalculator },
    { id: 'emi', name: 'EMI Calculator', component: EMICalculator },
    { id: 'goal', name: 'Goal Planner', component: GoalPlanner },
    { id: 'tax', name: 'Tax Estimator', component: TaxEstimator },
    { id: 'currency', name: 'Currency Converter', component: CurrencyConverter },
    { id: 'roi', name: 'ROI Calculator', component: ROICalculator },
];

export default function CalculatorWrapper() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const activeType = searchParams.get('type') || 'sip';

    const ActiveComponent = CALCULATORS.find(c => c.id === activeType)?.component || SIPCalculator;

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Navigation */}
            <div className="w-full lg:w-64 flex-shrink-0">
                <div className="bg-white rounded-xl border border-[#C6C6C6] overflow-hidden sticky top-24">
                    {CALCULATORS.map((calc) => (
                        <button
                            key={calc.id}
                            onClick={() => router.push(`/calculators?type=${calc.id}`)}
                            className={`w-full text-left px-6 py-4 text-sm font-medium transition-colors border-l-4 ${activeType === calc.id
                                    ? 'bg-[#F4F4F4] text-[#0F62FE] border-[#0F62FE]'
                                    : 'text-[#525252] hover:bg-[#FAFAFA] border-transparent'
                                }`}
                        >
                            {calc.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Calculator Area */}
            <div className="flex-grow">
                <ActiveComponent />
            </div>
        </div>
    );
}
