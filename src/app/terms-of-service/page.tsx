export default function TermsOfService() {
  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <div className="app-bg-motion" />
      <div className="app-bg-overlay" />
      <div className="app-bg-particles" />
      
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-tight dark:text-white transition-colors duration-300">
              Terms of Service
            </h1>
            <p className="mt-6 text-xl text-neutral-300 dark:text-neutral-200 transition-colors duration-300">
              Last updated: December 2024
            </p>
          </div>

          <div className="mt-16">
            <div className="bg-white/5 border border-neutral-800 dark:border-neutral-700 rounded-lg p-8 prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Agreement to Terms</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                By accessing and using TradersPool, you accept and agree to be bound by the terms and 
                provision of this agreement.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Use License</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-4">
                Permission is granted to temporarily use TradersPool for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-2 mb-6">
                <li>• Modify or copy the materials</li>
                <li>• Use the materials for any commercial purpose or for any public display</li>
                <li>• Attempt to reverse engineer any software contained on the platform</li>
                <li>• Remove any copyright or other proprietary notations from the materials</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Disclaimer</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                The materials on TradersPool are provided on an 'as is' basis. TradersPool makes no warranties, 
                expressed or implied, and hereby disclaims and negates all other warranties including without 
                limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, 
                or non-infringement of intellectual property or other violation of rights.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Trading Risks</h2>
              <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6 mb-6">
                <p className="text-yellow-200 font-semibold mb-2">⚠️ Important Risk Disclaimer</p>
                <p className="text-neutral-300 dark:text-neutral-200">
                  Trading financial instruments involves substantial risk and may not be suitable for all investors. 
                  Past performance is not indicative of future results. TradersPool provides educational content 
                  and tools but does not provide investment advice. You are solely responsible for your trading decisions.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">User Accounts</h2>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-2 mb-6">
                <li>• You are responsible for safeguarding your account credentials</li>
                <li>• You must provide accurate and complete information</li>
                <li>• You are responsible for all activities under your account</li>
                <li>• We reserve the right to suspend or terminate accounts for violations</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Prohibited Uses</h2>
              <ul className="text-neutral-300 dark:text-neutral-200 space-y-2 mb-6">
                <li>• Violating any applicable laws or regulations</li>
                <li>• Transmitting viruses or malicious code</li>
                <li>• Impersonating another person or entity</li>
                <li>• Interfering with the platform's operation</li>
                <li>• Attempting to gain unauthorized access</li>
              </ul>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Limitations</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                In no event shall TradersPool or its suppliers be liable for any damages (including, without 
                limitation, damages for loss of data or profit, or due to business interruption) arising out of 
                the use or inability to use TradersPool, even if TradersPool or a TradersPool authorized 
                representative has been notified orally or in writing of the possibility of such damage.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Governing Law</h2>
              <p className="text-neutral-300 dark:text-neutral-200 mb-6">
                These terms and conditions are governed by and construed in accordance with the laws and 
                you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
              </p>

              <h2 className="text-2xl font-bold text-white dark:text-neutral-100 mb-4">Contact Information</h2>
              <p className="text-neutral-300 dark:text-neutral-200">
                If you have any questions about these Terms of Service, please contact us at{" "}
                <a href="mailto:legal@traderspool.com" className="text-blue-400 hover:text-blue-300">
                  legal@traderspool.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
