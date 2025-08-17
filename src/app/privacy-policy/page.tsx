export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <div className="app-bg-motion" />
      <div className="app-bg-overlay" />
      <div className="app-bg-particles" />
      
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-tight dark:text-white transition-colors duration-300">
              Privacy Policy
            </h1>
            <p className="mt-6 text-xl text-neutral-300 dark:text-neutral-200 transition-colors duration-300">
              Last updated: December 2024
            </p>
          </div>

          <div className="mt-16">
            <div className="bg-white/5 border border-neutral-800 dark:border-neutral-700 rounded-lg p-8 prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Introduction</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                TradersPool ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you use our platform.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Information We Collect</h2>
              <h3 className="text-lg font-semibold text-white mb-3">Personal Information</h3>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-2 mb-6">
                <li>• Name and email address</li>
                <li>• Account credentials</li>
                <li>• Profile information</li>
                <li>• Payment information (processed securely by third-party providers)</li>
              </ul>

              <h3 className="text-lg font-semibold text-white mb-3">Usage Information</h3>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-2 mb-6">
                <li>• Platform usage data</li>
                <li>• Trading preferences and activity</li>
                <li>• Device and browser information</li>
                <li>• IP address and location data</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">How We Use Your Information</h2>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-2 mb-6">
                <li>• To provide and maintain our services</li>
                <li>• To personalize your trading experience</li>
                <li>• To communicate with you about updates and features</li>
                <li>• To improve our platform and develop new features</li>
                <li>• To comply with legal obligations</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Information Sharing</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                We do not sell, trade, or otherwise transfer your personal information to third parties without 
                your consent, except as described in this policy. We may share information with:
              </p>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-2 mb-6">
                <li>• Service providers who assist in our operations</li>
                <li>• Legal authorities when required by law</li>
                <li>• Business partners with your explicit consent</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Data Security</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                We implement appropriate security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
                over the internet is 100% secure.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Your Rights</h2>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-2 mb-6">
                <li>• Access your personal information</li>
                <li>• Correct inaccurate data</li>
                <li>• Request deletion of your data</li>
                <li>• Opt-out of marketing communications</li>
                <li>• Data portability</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Contact Us</h2>
              <p className="text-neutral-300 dark:text-neutral-200">
                If you have questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:privacy@traderspool.com" className="text-blue-400 hover:text-blue-300">
                  privacy@traderspool.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
