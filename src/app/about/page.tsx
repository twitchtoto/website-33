export default function About() {
  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <div className="app-bg-motion" />
      <div className="app-bg-overlay" />
      <div className="app-bg-particles" />
      
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-tight dark:text-white transition-colors duration-300">
              About Us
            </h1>
            <p className="mt-6 text-xl text-neutral-300 dark:text-neutral-200 transition-colors duration-300">
              Learn more about TradersPool and our mission
            </p>
          </div>

          <div className="mt-16 prose prose-invert max-w-none">
            <div className="bg-white/5 border border-neutral-800 dark:border-neutral-700 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Our Mission</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                TradersPool is the first AI-built collaborative platform designed specifically for technical analysis. 
                We're revolutionizing how traders learn, share knowledge, and collaborate in the financial markets.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">What We Do</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                Our platform provides a comprehensive ecosystem where traders can access premium trading resources, 
                educational content, and AI-powered tools to enhance their trading strategies. We bring together 
                the best trading communities and resources in one convenient location.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Our Vision</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                We envision a future where every trader, regardless of their experience level, has access to 
                high-quality education, tools, and community support to succeed in the financial markets.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Key Features</h2>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-3">
                <li>• Access to 1000+ premium trading communities</li>
                <li>• AI-powered technical analysis tools</li>
                <li>• Educational resources and learning materials</li>
                <li>• Collaborative trading environment</li>
                <li>• GPT-5 access for trading questions</li>
                <li>• Active help forum and community support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
