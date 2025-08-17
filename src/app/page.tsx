import Image from "next/image";
import TestimonialsCarousel from "../components/TestimonialsCarousel";
import SocialMediaLinks from "../components/SocialMediaLinks";
import Disclaimer from "../components/Disclaimer";
import TradeProSection from "../components/TradeProSection";
import PoweredByAI from "../components/PoweredByAI";
import Footer from "../components/Footer";
import PremiumServicesCarousel from "../components/PremiumServicesCarousel";

export default function Home() {
  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:py-12">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl leading-tight md:text-[50px] md:font-extrabold dark:text-white transition-colors duration-300">
              <p>
                TRADERSPOOL- FIRST AI INBUILT COLLBORATIVE PLATFORM FOR
                TECHNICAL ANALYSIS
              </p>
            </h1>
            <p className="mt-7 text-xl text-neutral-300 max-w-2xl dark:text-neutral-200 transition-colors duration-300">
              One-stop solution for evertything.
            </p>
            <div className="mt-10 flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-4">
                <span className="text-neutral-300 dark:text-neutral-200 text-sm font-medium">Follow us:</span>
                <SocialMediaLinks size="lg" />
              </div>
              <a
                href="#get-started"
                className="ml-auto rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-white/20"
              >
                Get Started
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { label: "Total Traders", value: "1K+ traders" },
                { label: "Trades Taken", value: "100+ Learning Resources" },
                { label: "Matches Completed", value: "GPT-5 access to ask questions" },
                { label: "Tournaments Held", value: "Help Forum" },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 dark:border-neutral-700 dark:bg-neutral-800/50 transition-colors duration-300">
                  <div className="text-2xl font-semibold text-white dark:text-neutral-100 transition-colors duration-300">{s.value}</div>
                </div>
              ))}
            </div>

            {/* Powered by AI Section */}
            <PoweredByAI />
          </div>
        </div>
      </section>

      {/* Trade Pro Section */}
      <TradeProSection />

      {/* Testimonials Section */}
      <TestimonialsCarousel />

      <PremiumServicesCarousel />

      <Footer />

      <Disclaimer />
    </main>
  );
}
