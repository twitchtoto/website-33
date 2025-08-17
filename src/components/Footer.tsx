import Link from "next/link";

export default function Footer() {
  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" }
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" }
  ];

  const aiTradingLinks = [
    { name: "AI Crypto Trading", href: "/ai-crypto-trading" },
    { name: "AI Forex Trading", href: "/ai-forex-trading" },
    { name: "AI Stock Trading", href: "/ai-stock-trading" }
  ];

  return (
    <footer className="border-t border-neutral-900/50 bg-[#0b0b0e]/80 backdrop-blur dark:border-neutral-700 dark:bg-gray-900/80 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Section */}
          <div>
            <h3 className="text-lg font-semibold text-white dark:text-neutral-100 mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white dark:text-neutral-300 dark:hover:text-neutral-100 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Section */}
          <div>
            <h3 className="text-lg font-semibold text-white dark:text-neutral-100 mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white dark:text-neutral-300 dark:hover:text-neutral-100 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Trading Section */}
          <div>
            <h3 className="text-lg font-semibold text-white dark:text-neutral-100 mb-4">
              AI Trading
            </h3>
            <ul className="space-y-3">
              {aiTradingLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white dark:text-neutral-300 dark:hover:text-neutral-100 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-neutral-800 dark:border-neutral-700 mt-6 pt-4">
          <p className="text-center text-neutral-400 dark:text-neutral-300 text-sm">
            © 2024 TradersPool. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
