export default function AIStockTrading() {
  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <div className="app-bg-motion" />
      <div className="app-bg-overlay" />
      <div className="app-bg-particles" />
      
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-tight dark:text-white transition-colors duration-300">
              AI Stock Trading
            </h1>
            <p className="mt-6 text-xl text-neutral-300 dark:text-neutral-200 transition-colors duration-300">
              Optimize your equity portfolio with intelligent stock trading algorithms
            </p>
          </div>

          <div className="mt-16">
            <div className="bg-[#0b0b0e]/40 backdrop-blur border border-neutral-900/50 dark:border-neutral-700/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">AI-Driven Stock Analysis</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                TradersPool's AI stock trading platform employs advanced deep learning algorithms to analyze stocks across 
                various sectors, including technology, healthcare, energy, and pharmaceuticals. Our AI evaluates diverse 
                data sources to identify emerging trends and make informed trading decisions.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Comprehensive Data Analysis</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                Our AI system processes vast amounts of market data, including financial statements, earnings reports, 
                analyst ratings, market news, social sentiment, and technical indicators. This comprehensive analysis 
                enables the identification of undervalued stocks and optimal entry and exit points.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Dynamic Risk Management</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                Automated risk management strategies including stops, limits, and hedging are implemented to adjust to 
                dynamic market shifts. Our AI continuously monitors portfolio exposure, sector allocation, and correlation 
                risks to enhance profitability while reducing overall portfolio risk.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Key Features</h2>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-3 mb-8">
                <li>• AI screening of thousands of stocks across global markets</li>
                <li>• Fundamental and technical analysis integration</li>
                <li>• Earnings prediction and impact assessment</li>
                <li>• Sector rotation and momentum analysis</li>
                <li>• Options trading strategies and hedging</li>
                <li>• ESG (Environmental, Social, Governance) factor analysis</li>
                <li>• Dividend optimization strategies</li>
                <li>• Portfolio rebalancing automation</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Market Coverage</h2>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="border border-neutral-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Global Markets</h3>
                  <ul className="text-neutral-400 text-sm space-y-2">
                    <li>• NYSE & NASDAQ (US Markets)</li>
                    <li>• London Stock Exchange (LSE)</li>
                    <li>• Euronext (European Markets)</li>
                    <li>• Tokyo Stock Exchange (TSE)</li>
                    <li>• Hong Kong Stock Exchange</li>
                    <li>• ASX (Australian Securities Exchange)</li>
                  </ul>
                </div>
                <div className="border border-neutral-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Sector Coverage</h3>
                  <ul className="text-neutral-400 text-sm space-y-2">
                    <li>• Technology & Software</li>
                    <li>• Healthcare & Biotechnology</li>
                    <li>• Financial Services</li>
                    <li>• Energy & Utilities</li>
                    <li>• Consumer Goods & Retail</li>
                    <li>• Industrial & Manufacturing</li>
                  </ul>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">AI Trading Strategies</h2>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="border border-neutral-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Growth Investing</h3>
                  <p className="text-neutral-400 text-sm">
                    Identify companies with strong growth potential using AI-powered fundamental analysis.
                  </p>
                </div>
                <div className="border border-neutral-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Value Investing</h3>
                  <p className="text-neutral-400 text-sm">
                    Discover undervalued stocks through comprehensive financial ratio and market analysis.
                  </p>
                </div>
                <div className="border border-neutral-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Momentum Trading</h3>
                  <p className="text-neutral-400 text-sm">
                    Capitalize on market trends and momentum shifts with real-time technical analysis.
                  </p>
                </div>
              </div>

              <div className="text-center">
                <a
                  href="/pricing"
                  className="inline-block rounded-md border border-white/20 px-8 py-4 text-lg font-semibold text-white hover:bg-white/10 transition dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-white/20"
                >
                  Start AI Stock Trading
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
