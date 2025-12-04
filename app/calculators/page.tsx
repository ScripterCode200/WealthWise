import React, { Suspense } from 'react';
import CalculatorWrapper from '@/components/calculators/CalculatorWrapper';

export default function CalculatorsPage() {
    return (
        <div className="bg-[#FAFAFA] min-h-screen pt-24 pb-16">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="mb-10">
                    <h1 className="font-display text-4xl font-bold text-[#161616] mb-4">Financial Calculators</h1>
                    <p className="text-[#525252] max-w-2xl">
                        Plan your financial future with our suite of easy-to-use tools. Calculate returns, plan goals, and estimate taxes.
                    </p>
                </div>

                <Suspense fallback={<div className="text-center py-20">Loading Calculator...</div>}>
                    <CalculatorWrapper />
                </Suspense>
            </div>
        </div>
    );
}
