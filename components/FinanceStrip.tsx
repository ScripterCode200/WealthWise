export default function FinanceStrip() {
    const indicators = [
        { label: 'Market Sentiment', value: 'Neutral', icon: '📊' },
        { label: 'Inflation', value: '5.4%', icon: '📈' },
        { label: 'Gold', value: '₹62,000', icon: '🪙' },
        { label: 'USD/INR', value: '₹83.12', icon: '💱' },
    ];

    return (
        <div className="bg-white border-b border-[#F4F4F4]">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-3">
                <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-sm">
                    {indicators.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <span className="text-lg">{item.icon}</span>
                            <span className="text-[#8D8D8D]">{item.label}:</span>
                            <span className="font-semibold text-[#161616]">{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
