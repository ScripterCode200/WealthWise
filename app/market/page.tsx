export default function MarketPage() {
    const indices = [
        { name: 'NIFTY 50', value: '21,456.75', change: '+124.50', changePercent: '+0.58%', positive: true },
        { name: 'SENSEX', value: '71,234.89', change: '+412.30', changePercent: '+0.58%', positive: true },
        { name: 'NIFTY Bank', value: '45,678.90', change: '-234.10', changePercent: '-0.51%', positive: false },
        { name: 'S&P 500', value: '4,567.12', change: '+23.45', changePercent: '+0.52%', positive: true },
    ];

    const topGainers = [
        { name: 'Reliance Industries', price: '₹2,456.30', change: '+3.45%' },
        { name: 'TCS', price: '₹3,567.80', change: '+2.89%' },
        { name: 'HDFC Bank', price: '₹1,678.90', change: '+2.34%' },
        { name: 'Infosys', price: '₹1,456.20', change: '+2.12%' },
    ];

    const topLosers = [
        { name: 'Adani Enterprises', price: '₹2,234.50', change: '-3.21%' },
        { name: 'Tata Motors', price: '₹678.90', change: '-2.87%' },
        { name: 'Bajaj Finance', price: '₹6,789.40', change: '-2.45%' },
        { name: 'Asian Paints', price: '₹3,234.60', change: '-1.98%' },
    ];

    const commodities = [
        { name: 'Gold', price: '₹62,345', change: '+0.45%', positive: true },
        { name: 'Silver', price: '₹74,567', change: '-0.23%', positive: false },
        { name: 'Crude Oil', price: '$78.45', change: '+1.23%', positive: true },
        { name: 'Natural Gas', price: '$2.34', change: '-0.89%', positive: false },
    ];

    return (
        <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-16">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="font-display text-4xl md:text-5xl font-bold text-[#161616] mb-4">
                        Market Overview
                    </h1>
                    <p className="text-lg text-[#525252]">
                        Real-time market data, indices, and commodity prices
                    </p>
                </div>

                {/* Market Indices */}
                <section className="mb-12">
                    <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">Market Indices</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {indices.map((index) => (
                            <div key={index.name} className="bg-white rounded-xl border border-[#E0E0E0] p-6">
                                <h3 className="text-sm font-medium text-[#8D8D8D] mb-2">{index.name}</h3>
                                <p className="text-2xl font-bold text-[#161616] mb-2">{index.value}</p>
                                <div className="flex items-center gap-2">
                                    <span className={`text-sm font-semibold ${index.positive ? 'text-[#00D084]' : 'text-[#FA4D56]'}`}>
                                        {index.change}
                                    </span>
                                    <span className={`text-sm ${index.positive ? 'text-[#00D084]' : 'text-[#FA4D56]'}`}>
                                        {index.changePercent}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Top Gainers & Losers */}
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {/* Top Gainers */}
                    <section>
                        <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">Top Gainers</h2>
                        <div className="bg-white rounded-xl border border-[#E0E0E0] overflow-hidden">
                            {topGainers.map((stock, index) => (
                                <div
                                    key={stock.name}
                                    className={`flex items-center justify-between p-4 ${index !== topGainers.length - 1 ? 'border-b border-[#F4F4F4]' : ''
                                        }`}
                                >
                                    <div>
                                        <p className="font-medium text-[#161616]">{stock.name}</p>
                                        <p className="text-sm text-[#8D8D8D]">{stock.price}</p>
                                    </div>
                                    <span className="text-sm font-semibold text-[#00D084]">{stock.change}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Top Losers */}
                    <section>
                        <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">Top Losers</h2>
                        <div className="bg-white rounded-xl border border-[#E0E0E0] overflow-hidden">
                            {topLosers.map((stock, index) => (
                                <div
                                    key={stock.name}
                                    className={`flex items-center justify-between p-4 ${index !== topLosers.length - 1 ? 'border-b border-[#F4F4F4]' : ''
                                        }`}
                                >
                                    <div>
                                        <p className="font-medium text-[#161616]">{stock.name}</p>
                                        <p className="text-sm text-[#8D8D8D]">{stock.price}</p>
                                    </div>
                                    <span className="text-sm font-semibold text-[#FA4D56]">{stock.change}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Commodities */}
                <section>
                    <h2 className="font-display text-2xl font-semibold text-[#161616] mb-6">Commodities</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {commodities.map((commodity) => (
                            <div key={commodity.name} className="bg-white rounded-xl border border-[#E0E0E0] p-6">
                                <h3 className="text-sm font-medium text-[#8D8D8D] mb-2">{commodity.name}</h3>
                                <p className="text-2xl font-bold text-[#161616] mb-2">{commodity.price}</p>
                                <span className={`text-sm font-semibold ${commodity.positive ? 'text-[#00D084]' : 'text-[#FA4D56]'}`}>
                                    {commodity.change}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
