'use client';

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [aiTradingOpen, setAiTradingOpen] = useState(false);

  const aboutLinks = [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" }
  ];

  const aiTradingLinks = [
    { name: "AI Crypto Trading", href: "/ai-crypto-trading" },
    { name: "AI Forex Trading", href: "/ai-forex-trading" },
    { name: "AI Stock Trading", href: "/ai-stock-trading" }
  ];

  return (
    <nav className="flex items-center gap-2">
      <Link href="/" className="rounded-md px-4 py-2 text-sm text-white hover:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/20">
        Home
      </Link>
      <Link href="/pricing" className="rounded-md px-4 py-2 text-sm text-white hover:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/20">
        Pricing
      </Link>
      {/* About Dropdown */}
      <div 
        className="relative"
        onMouseEnter={() => setAboutOpen(true)}
        onMouseLeave={() => setAboutOpen(false)}
      >
        <button className="rounded-md px-4 py-2 text-sm text-white hover:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/20 flex items-center gap-1">
          About
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {aboutOpen && (
          <div className="absolute top-full left-0 mt-1 w-48 bg-[#0b0b0e]/95 backdrop-blur border border-neutral-800 rounded-md shadow-lg z-50">
            {aboutLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-white/10 transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* AI Trading Dropdown */}
      <div 
        className="relative"
        onMouseEnter={() => setAiTradingOpen(true)}
        onMouseLeave={() => setAiTradingOpen(false)}
      >
        <button className="rounded-md px-4 py-2 text-sm text-white hover:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/20 flex items-center gap-1">
          AI Trading
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {aiTradingOpen && (
          <div className="absolute top-full left-0 mt-1 w-48 bg-[#0b0b0e]/95 backdrop-blur border border-neutral-800 rounded-md shadow-lg z-50">
            {aiTradingLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-white/10 transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
