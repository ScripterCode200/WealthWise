'use client';

import React, { useState } from 'react';

const faqs = [
    {
        question: 'How do I get started with investing?',
        answer: 'Start by setting clear financial goals, building an emergency fund, and educating yourself about different investment options. Begin with low-risk investments like index funds or mutual funds, and gradually diversify your portfolio as you gain experience.',
    },
    {
        question: 'What is the difference between SIP and lump sum investment?',
        answer: 'SIP (Systematic Investment Plan) involves investing a fixed amount regularly, which helps average out market volatility through rupee cost averaging. Lump sum investment means investing a large amount at once, which can be beneficial during market lows but carries higher risk.',
    },
    {
        question: 'How much should I save for retirement?',
        answer: 'A general rule is to save at least 15-20% of your income for retirement. The exact amount depends on your current age, desired retirement age, lifestyle expectations, and expected returns. Use our retirement calculator to get a personalized estimate.',
    },
    {
        question: 'Are mutual funds safe?',
        answer: 'Mutual funds carry market risk, but they are regulated by SEBI and offer professional management and diversification. The safety depends on the type of fund - debt funds are generally safer than equity funds, but offer lower returns. Always invest based on your risk tolerance and time horizon.',
    },
    {
        question: 'What is the best tax-saving investment?',
        answer: 'Popular tax-saving options under Section 80C include ELSS mutual funds, PPF, EPF, NPS, and tax-saving FDs. ELSS offers the shortest lock-in period (3 years) and potential for higher returns, while PPF offers guaranteed returns with a 15-year lock-in. Choose based on your risk appetite and liquidity needs.',
    },
    {
        question: 'How does compound interest work?',
        answer: 'Compound interest is interest calculated on both the principal amount and accumulated interest. This creates exponential growth over time. For example, ₹10,000 invested at 10% annual compound interest becomes ₹25,937 in 10 years, compared to ₹20,000 with simple interest.',
    },
    {
        question: 'What is an emergency fund and how much do I need?',
        answer: 'An emergency fund is money set aside for unexpected expenses like medical emergencies or job loss. Experts recommend saving 3-6 months of living expenses. Keep this in a liquid, easily accessible account like a savings account or liquid mutual fund.',
    },
    {
        question: 'Should I invest in stocks or mutual funds?',
        answer: 'Stocks offer higher potential returns but require research, time, and risk tolerance. Mutual funds provide professional management, diversification, and are better for beginners or those with limited time. Many investors use both - mutual funds for core portfolio and stocks for specific opportunities.',
    },
    {
        question: 'How do I choose the right health insurance?',
        answer: 'Consider factors like coverage amount (minimum ₹5-10 lakhs), network hospitals, claim settlement ratio, waiting periods, and premium costs. Look for features like no-claim bonus, restoration benefits, and coverage for pre-existing diseases. Compare multiple policies before deciding.',
    },
    {
        question: 'What is asset allocation and why is it important?',
        answer: 'Asset allocation is dividing your investments across different asset classes (equity, debt, gold, real estate) to balance risk and returns. It reduces portfolio volatility and helps achieve financial goals. The right allocation depends on your age, goals, and risk tolerance.',
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-gradient-to-b from-white to-[#FAFAFA]">
            <div className="max-w-4xl mx-auto px-6 md:px-12">
                <div className="text-center mb-12">
                    <h2 className="font-display text-4xl font-bold text-[#161616] mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-lg text-[#525252]">
                        Get answers to common questions about investing and personal finance
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl border border-[#E0E0E0] overflow-hidden hover:border-[#0F62FE]/30 transition-all duration-300"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#FAFAFA] transition-colors"
                            >
                                <span className="font-semibold text-[#161616] pr-4 text-base">
                                    {faq.question}
                                </span>
                                <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-[#F4F4F4] flex items-center justify-center transition-all duration-300 ${openIndex === index ? 'bg-[#0F62FE] rotate-180' : ''
                                    }`}>
                                    <svg
                                        className={`w-5 h-5 transition-colors ${openIndex === index ? 'text-white' : 'text-[#525252]'
                                            }`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="px-6 pb-5 pt-2">
                                    <p className="text-[#525252] leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-[#525252] mb-4">Still have questions?</p>
                    <button className="px-8 py-3 bg-[#0F62FE] text-white font-semibold rounded-full hover:bg-[#0043CE] transition-all hover:shadow-lg hover:scale-105">
                        Contact Support
                    </button>
                </div>
            </div>
        </section>
    );
}
