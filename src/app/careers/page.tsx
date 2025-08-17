export default function Careers() {
  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <div className="app-bg-motion" />
      <div className="app-bg-overlay" />
      <div className="app-bg-particles" />
      
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-tight dark:text-white transition-colors duration-300">
              Careers
            </h1>
            <p className="mt-6 text-xl text-neutral-300 dark:text-neutral-200 transition-colors duration-300">
              Join our team and help shape the future of trading
            </p>
          </div>

          <div className="mt-16">
            <div className="bg-white/5 border border-neutral-800 dark:border-neutral-700 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Why Work With Us?</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-8">
                At TradersPool, we're building the next generation of trading technology. Join our innovative team 
                and be part of a revolution that's changing how traders collaborate and learn.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">What We Offer</h2>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-3 mb-8">
                <li>• Competitive salary and equity packages</li>
                <li>• Remote-first work environment</li>
                <li>• Comprehensive health benefits</li>
                <li>• Professional development opportunities</li>
                <li>• Access to cutting-edge AI and trading technologies</li>
                <li>• Collaborative and innovative team culture</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-6">Open Positions</h2>
              <div className="space-y-4">
                <div className="border border-neutral-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Senior Frontend Developer</h3>
                  <p className="text-neutral-300 mb-3">Remote • Full-time</p>
                  <p className="text-neutral-400">
                    Join our frontend team to build intuitive trading interfaces using React, Next.js, and modern web technologies.
                  </p>
                </div>

                <div className="border border-neutral-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">AI/ML Engineer</h3>
                  <p className="text-neutral-300 mb-3">Remote • Full-time</p>
                  <p className="text-neutral-400">
                    Help us develop AI-powered trading analysis tools and improve our machine learning capabilities.
                  </p>
                </div>

                <div className="border border-neutral-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Trading Community Manager</h3>
                  <p className="text-neutral-300 mb-3">Remote • Full-time</p>
                  <p className="text-neutral-400">
                    Manage and grow our trading communities, facilitate discussions, and ensure quality content.
                  </p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-neutral-300 dark:text-neutral-200 mb-4">
                  Don't see a position that fits? We're always looking for talented individuals.
                </p>
                <a
                  href="mailto:careers@traderspool.com"
                  className="inline-block rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-white/20"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
