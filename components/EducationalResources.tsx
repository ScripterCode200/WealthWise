import React from 'react';
import Link from 'next/link';

const articles = [
    {
        title: 'The Power of Compounding',
        category: 'Investing 101',
        readTime: '8 min read',
        gradient: 'from-blue-50 to-blue-100',
        icon: '📈',
        description: 'Learn how small investments can grow exponentially over time with the magic of compound interest.',
        link: 'https://www.investopedia.com/terms/c/compoundinterest.asp',
    },
    {
        title: 'Tax Saving Strategies for 2025',
        category: 'Tax Planning',
        readTime: '8 min read',
        gradient: 'from-green-50 to-emerald-100',
        icon: '💰',
        description: 'Maximize your savings with these smart tax deductions and exemptions available this financial year.',
        link: 'https://cleartax.in/s/how-to-save-income-tax',
    },
    {
        title: 'Emergency Fund: Why & How?',
        category: 'Financial Safety',
        readTime: '6 min read',
        gradient: 'from-orange-50 to-amber-100',
        icon: '🛡️',
        description: 'A step-by-step guide to building a robust financial safety net for life\'s unexpected turns.',
        link: 'https://investor.vanguard.com/investor-resources-education/emergency-fund',
    },
    {
        title: 'Mutual Funds vs Stocks',
        category: 'Market Insights',
        readTime: '6 min read',
        gradient: 'from-purple-50 to-violet-100',
        icon: '📊',
        description: 'Understand the key differences, risks, and rewards to choose the right investment vehicle for you.',
        link: 'https://www.bajajfinserv.in/mutual-funds-vs-stocks',
    },
];

export default function EducationalResources() {
    return (
        <section className="py-20 bg-gradient-to-b from-[#FAFAFA] to-white">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="text-center mb-12">
                    <h2 className="font-display text-4xl font-bold text-[#161616] mb-4">Learn & Grow</h2>
                    <p className="text-lg text-[#525252] max-w-2xl mx-auto">
                        Expert insights and curated resources to help you make smarter financial decisions
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {articles.map((article, index) => (
                        <a
                            key={index}
                            href={article.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl border border-[#E0E0E0] overflow-hidden hover:shadow-xl hover:border-[#0F62FE]/30 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className={`h-40 bg-gradient-to-br ${article.gradient} relative overflow-hidden flex items-center justify-center`}>
                                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                                    {article.icon}
                                </span>
                                <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                                    <svg className="w-4 h-4 text-[#0F62FE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex items-center space-x-2 text-xs font-medium mb-3">
                                    <span className="text-[#0F62FE] bg-blue-50 px-2.5 py-1 rounded-full">{article.category}</span>
                                    <span className="text-[#8D8D8D]">•</span>
                                    <span className="text-[#525252]">{article.readTime}</span>
                                </div>
                                <h3 className="text-lg font-bold text-[#161616] mb-3 group-hover:text-[#0F62FE] transition-colors">
                                    {article.title}
                                </h3>
                                <p className="text-sm text-[#525252] leading-relaxed line-clamp-3 flex-1">
                                    {article.description}
                                </p>
                                <div className="mt-4 flex items-center text-sm font-medium text-[#0F62FE] group-hover:gap-2 transition-all">
                                    <span>Read Article</span>
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="text-center">
                    <Link
                        href="/learn"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-[#0F62FE] text-white font-semibold rounded-full hover:bg-[#0043CE] transition-all hover:shadow-lg hover:scale-105"
                    >
                        Explore All Resources
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
