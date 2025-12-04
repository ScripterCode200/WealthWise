export default function LearnPage() {
    const categories = [
        {
            title: 'Investing Basics',
            description: 'Learn the fundamentals of investing and building wealth',
            articles: [
                { title: 'What is Investing?', duration: '5 min read', link: 'https://www.investopedia.com/terms/i/investing.asp' },
                { title: 'Understanding Risk and Return', duration: '7 min read', link: 'https://www.investopedia.com/terms/r/riskreturntradeoff.asp' },
                { title: 'Diversification Explained', duration: '6 min read', link: 'https://www.fidelity.com/learning-center/investment-products/mutual-funds/diversification' },
                { title: 'Long-term vs Short-term Investing', duration: '8 min read', link: 'https://www.schwab.com/learn/story/power-of-long-term-investing' },
            ],
        },
        {
            title: 'Stock Market',
            description: 'Master the art of stock market investing',
            articles: [
                { title: 'How Stock Markets Work', duration: '10 min read', link: 'https://www.investopedia.com/terms/s/stockmarket.asp' },
                { title: 'Reading Stock Charts', duration: '12 min read', link: 'https://stockcharts.com/school/doku.php?id=chart_school' },
                { title: 'Fundamental Analysis Basics', duration: '15 min read', link: 'https://www.investopedia.com/terms/f/fundamentalanalysis.asp' },
                { title: 'Technical Analysis Introduction', duration: '14 min read', link: 'https://www.investopedia.com/terms/t/technicalanalysis.asp' },
            ],
        },
        {
            title: 'Mutual Funds & ETFs',
            description: 'Explore pooled investment vehicles',
            articles: [
                { title: 'What are Mutual Funds?', duration: '6 min read', link: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-1' },
                { title: 'ETFs vs Mutual Funds', duration: '8 min read', link: 'https://investor.vanguard.com/investor-resources-education/etfs/etf-vs-mutual-fund' },
                { title: 'Index Funds Explained', duration: '7 min read', link: 'https://www.nerdwallet.com/article/investing/what-is-an-index-fund' },
                { title: 'Choosing the Right Fund', duration: '10 min read', link: 'https://www.morningstar.com/funds/how-to-pick-mutual-fund' },
            ],
        },
        {
            title: 'Personal Finance',
            description: 'Build a strong financial foundation',
            articles: [
                { title: 'Creating a Budget', duration: '5 min read', link: 'https://www.nerdwallet.com/article/finance/nerdwallet-budget-calculator' },
                { title: 'Emergency Fund Essentials', duration: '6 min read', link: 'https://investor.vanguard.com/investor-resources-education/emergency-fund' },
                { title: 'Debt Management Strategies', duration: '9 min read', link: 'https://www.investopedia.com/articles/pf/12/get-out-of-debt.asp' },
                { title: 'Tax Planning Basics', duration: '11 min read', link: 'https://www.investopedia.com/terms/t/tax-planning.asp' },
            ],
        },
        {
            title: 'Retirement Planning',
            description: 'Secure your financial future',
            articles: [
                { title: 'When to Start Planning', duration: '7 min read', link: 'https://www.fidelity.com/viewpoints/retirement/start-saving-for-retirement' },
                { title: 'Retirement Accounts Overview', duration: '10 min read', link: 'https://www.investopedia.com/articles/retirement/05/011005.asp' },
                { title: 'Calculating Retirement Needs', duration: '12 min read', link: 'https://www.schwab.com/learn/story/how-much-do-i-need-to-retire' },
                { title: 'Social Security Basics', duration: '8 min read', link: 'https://www.ssa.gov/benefits/retirement/' },
            ],
        },
        {
            title: 'Advanced Topics',
            description: 'Deep dive into complex financial concepts',
            articles: [
                { title: 'Options Trading Basics', duration: '15 min read', link: 'https://www.optionseducation.org/getting-started/options-overview' },
                { title: 'Real Estate Investing', duration: '13 min read', link: 'https://www.investopedia.com/terms/r/realestate.asp' },
                { title: 'Cryptocurrency Fundamentals', duration: '12 min read', link: 'https://www.coindesk.com/learn/what-is-cryptocurrency/' },
                { title: 'Alternative Investments', duration: '14 min read', link: 'https://online.hbs.edu/blog/post/alternative-investments' },
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-16">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="font-display text-4xl md:text-5xl font-bold text-[#161616] mb-4">
                        Learn Finance
                    </h1>
                    <p className="text-lg text-[#525252] max-w-3xl">
                        Master personal finance, investing, and wealth building with our comprehensive guides and articles
                    </p>
                </div>

                {/* Featured Section */}
                <section className="mb-12">
                    <div className="bg-gradient-to-r from-[#0F62FE] to-[#0043CE] rounded-2xl p-8 md:p-12 text-white">
                        <div className="max-w-2xl">
                            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4">
                                Featured Course
                            </span>
                            <h2 className="font-display text-3xl font-bold mb-4">
                                Complete Guide to Financial Independence
                            </h2>
                            <p className="text-white/90 mb-6">
                                A comprehensive 10-part series covering everything from budgeting to advanced investing strategies
                            </p>
                            <button className="px-6 py-3 bg-white text-[#0F62FE] font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                                Start Learning
                            </button>
                        </div>
                    </div>
                </section>

                {/* Learning Categories */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category) => (
                        <div key={category.title} className="bg-white rounded-xl border border-[#E0E0E0] p-6">
                            <h3 className="font-display text-xl font-semibold text-[#161616] mb-2">
                                {category.title}
                            </h3>
                            <p className="text-sm text-[#8D8D8D] mb-6">{category.description}</p>
                            <div className="space-y-3">
                                {category.articles.map((article) => (
                                    <a
                                        key={article.title}
                                        href={article.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#F4F4F4] transition-colors group"
                                    >
                                        <span className="text-sm font-medium text-[#161616] group-hover:text-[#0F62FE] transition-colors">
                                            {article.title}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-[#8D8D8D]">{article.duration}</span>
                                            <svg className="w-4 h-4 text-[#8D8D8D] group-hover:text-[#0F62FE] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <section className="mt-16 text-center">
                    <div className="bg-white rounded-2xl border border-[#E0E0E0] p-12">
                        <h2 className="font-display text-3xl font-bold text-[#161616] mb-4">
                            Ready to Master Your Finances?
                        </h2>
                        <p className="text-lg text-[#525252] mb-8 max-w-2xl mx-auto">
                            Join thousands of learners building their financial knowledge and securing their future
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-[#0F62FE] text-white font-semibold rounded-lg hover:bg-[#0043CE] transition-colors">
                                Browse All Courses
                            </button>
                            <button className="px-8 py-4 border-2 border-[#E0E0E0] text-[#161616] font-semibold rounded-lg hover:border-[#C6C6C6] transition-colors">
                                Download Study Guide
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
