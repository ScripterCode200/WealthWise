import React from 'react';
import Link from 'next/link';
import FinanceStrip from '@/components/FinanceStrip';
import QuickToolsGrid from '@/components/QuickToolsGrid';
import FinancialHealthCard from '@/components/FinancialHealthCard';
import NewsletterForm from '@/components/NewsletterForm';
import PortfolioSnapshot from '@/components/PortfolioSnapshot';
import GoalTracker from '@/components/GoalTracker';
import EducationalResources from '@/components/EducationalResources';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  return (
    <>
      <link href="https://fonts.googleapis.com" rel="preconnect" />
      <link crossOrigin="" href="https://fonts.gstatic.com" rel="preconnect" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
      <style dangerouslySetInnerHTML={{
        __html: `
        body { font-family: 'Inter', system-ui, sans-serif; }
        .font-display { font-family: 'Poppins', sans-serif; }
        .font-secondary { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}} />

      <div className="bg-[#FAFAFA] min-h-screen flex flex-col pt-20">
        {/* Finance Strip */}
        <FinanceStrip />

        {/* Hero Section */}
        <section className="bg-transparent">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 lg:py-24 text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-5xl md:text-7xl font-bold text-[#161616] mb-6 leading-tight tracking-tight">
                Master Your Finances with <span className="text-[#0F62FE]">WealthWise</span>
              </h1>
              <p className="text-xl text-[#525252] mb-10 leading-relaxed max-w-2xl mx-auto">
                Intelligent tools and insights to help you plan, save, and grow your wealth. Simple, powerful, and free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/calculators" className="px-8 py-4 bg-[#161616] text-white text-lg font-semibold rounded-full hover:bg-[#262626] transition-all hover:scale-105 shadow-lg shadow-black/20">
                  Explore Calculators
                </Link>
                <button className="px-8 py-4 bg-white border border-[#E0E0E0] text-[#161616] text-lg font-semibold rounded-full hover:border-[#C6C6C6] hover:bg-gray-50 transition-all">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Dashboard Content */}
        <div className="flex-grow">

          {/* Section 1: Quick Actions & Health */}
          <section className="px-6 md:px-12 py-12 max-w-[1440px] mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left: Tools */}
              <div className="lg:col-span-2 space-y-8">
                <QuickToolsGrid />

                {/* Feature Highlights */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-[#C6C6C6] shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-[#D0E2FF] rounded-xl flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-[#0F62FE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#161616] mb-2">Growth Projections</h3>
                    <p className="text-sm text-[#525252] leading-relaxed">
                      Visualize your wealth growth over time with interactive charts.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-[#C6C6C6] shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-[#A7F0D4] rounded-xl flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-[#00855A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#161616] mb-2">Expert Insights</h3>
                    <p className="text-sm text-[#525252] leading-relaxed">
                      Access curated articles to improve your financial literacy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Health Card */}
              <div className="h-full">
                <FinancialHealthCard />
              </div>
            </div>
          </section>

          {/* Section 2: Financial Overview (Portfolio & Goals) */}
          <section className="px-6 md:px-12 py-12 bg-white border-y border-[#E0E0E0]">
            <div className="max-w-[1440px] mx-auto">
              <div className="mb-10">
                <h2 className="font-display text-3xl font-semibold text-[#161616] mb-2">Your Financial Overview</h2>
                <p className="text-[#525252]">Track your assets and progress towards your life goals.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="h-full">
                  <PortfolioSnapshot />
                </div>
                <div className="h-full">
                  <GoalTracker />
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Education */}
          <EducationalResources />

          {/* Section 4: FAQ */}
          <FAQSection />

        </div>
      </div>
    </>
  );
}
