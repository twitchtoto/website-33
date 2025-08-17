export default function FAQPage() {
  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-4xl font-semibold tracking-tight dark:text-white transition-colors duration-300">Frequently Asked Questions</h1>
        <p className="mt-3 text-neutral-400 dark:text-neutral-200 transition-colors duration-300">Find answers to common questions about our service</p>

        <nav aria-label="Table of contents" className="mt-8 rounded-xl border border-neutral-800 bg-neutral-950/40 p-6 dark:border-neutral-700 dark:bg-neutral-800/50 transition-colors duration-300">
        </nav>

        <h2 id="general" className="mt-12 text-2xl font-medium dark:text-white transition-colors duration-300">General Questions</h2>
        <div className="mt-6 space-y-6">
          <div id="q-crypto-payments" className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-6 dark:border-neutral-700 dark:bg-neutral-800/50 transition-colors duration-300">
            <h3 className="text-lg font-medium dark:text-white transition-colors duration-300">Do you accept cryptocurrency payments?</h3>
            <p className="mt-2 text-neutral-300 dark:text-neutral-200 transition-colors duration-300">Yes, we currently accept cryptocurrency payments exclusively to mitigate piracy risks.</p>
          </div>
          
          <div id="q-discounts" className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-6">
            <h3 className="text-lg font-medium">Do you offer discounts or coupon codes?</h3>
            <p className="mt-2 text-neutral-300">
              Yes, discounted rates are automatically applied to our monthly and yearly subscriptions. 
              We also offer limited-time Yearly Flash Deals - visit our homepage for current offers.
            </p>
          </div>
          
          <div id="q-cancel-subscription" className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-6">
            <h3 className="text-lg font-medium">How does subscriptions work?</h3>
            <p className="mt-2 text-neutral-300">
              Our subscription service operates through automated bot processing, where all premium chats 
              are handled by our proprietary algorithms and custom-coded system.
            </p>
          </div>
          
          <div id="q-invoice" className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-6">
            <h3 className="text-lg font-medium">Do you provide live streaming?</h3>
            <p className="mt-2 text-neutral-300">
              Yes, we enable live streaming through OBS, Streamlabs, and other popular broadcasting 
              tools with full technical support.
            </p>
          </div>
          
          <div id="q-paid-trial" className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-6">
            <h3 className="text-lg font-medium">Can I get a trial before payment?</h3>
            <div className="mt-2 text-neutral-300">
              <p>Yes! We offer a free 30-minute trial so you can preview our content before committing. Here's how to get started:</p>
              <ol className="mt-2 list-decimal pl-5 space-y-1">
                <li>Join our Discord server</li>
                <li>Visit the 'Contact Us' section</li>
                <li>Create a support ticket</li>
                <li>Specify which premium service trial you'd like to test</li>
              </ol>
              <p className="mt-2">This lets you experience our offerings risk-free before making any payment.</p>
            </div>
          </div>
          
          <div id="q-reverse-vat" className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-6">
            <h3 className="text-lg font-medium">What safety measures do you have?</h3>
            <div className="mt-2 text-neutral-300">
              <p>We implement multiple security measures to protect our service:</p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li><strong>Premium Account Redundancy:</strong> We maintain 2-3 premium accounts to ensure uninterrupted access</li>
                <li><strong>Proxy Routing System:</strong> All traffic is securely routed through encrypted proxy networks</li>
                <li><strong>Automated Infrastructure:</strong> Our custom-coded system manages all connections securely</li>
                <li><strong>Payment Protection:</strong> We use cryptocurrency transactions for enhanced privacy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
