'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface TradeProItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

const tradeProItems: TradeProItem[] = [
  {
    id: 1,
    title: "Trade Like Pro",
    subtitle: "Professional Trading Excellence",
    description: "Master advanced trading strategies with professional-grade tools and insights that separate successful traders from the rest.",
    image: "https://images.pexels.com/photos/7172830/pexels-photo-7172830.jpeg",
    imageAlt: "Professional trader analyzing financial charts"
  },
  {
    id: 2,
    title: "Analyze like Nobody Else",
    subtitle: "Cutting-Edge Market Analysis",
    description: "Unlock deep market insights with sophisticated analysis tools and techniques that give you a competitive edge in every trade.",
    image: "https://images.pexels.com/photos/5716001/pexels-photo-5716001.jpeg",
    imageAlt: "Advanced financial analysis and data visualization"
  }
];

export default function TradeProSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === tradeProItems.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextItem = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === tradeProItems.length - 1 ? 0 : prevIndex + 1
    );
    setIsAutoPlaying(false);
  };

  const prevItem = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? tradeProItems.length - 1 : prevIndex - 1
    );
    setIsAutoPlaying(false);
  };

  const goToItem = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const currentItem = tradeProItems[currentIndex];

  return (
    <section className="py-4 relative overflow-hidden">
      <div className="mx-auto max-w-4xl px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white dark:text-neutral-100 mb-2">
            Trade Like Pro, Analyze like Nobody Else
          </h2>
          <p className="text-sm text-neutral-300 dark:text-neutral-200 max-w-xl mx-auto">
            Elevate your trading game with professional-grade tools and analysis
          </p>
        </div>

        {/* Main Content Area */}
        <div className="relative bg-gradient-to-r from-white/5 to-blue-500/10 dark:from-neutral-800/50 dark:to-blue-900/20 backdrop-blur border border-white/10 dark:border-neutral-700 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] group">
          {/* Navigation Arrows */}
          <button
            onClick={prevItem}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/20 hover:bg-black/50 transition-all duration-200 group z-10 backdrop-blur opacity-0 group-hover:opacity-100"
            aria-label="Previous item"
          >
            <ChevronLeft className="h-4 w-4 text-white hover:text-blue-300" />
          </button>

          <button
            onClick={nextItem}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/20 hover:bg-black/50 transition-all duration-200 group z-10 backdrop-blur opacity-0 group-hover:opacity-100"
            aria-label="Next item"
          >
            <ChevronRight className="h-4 w-4 text-white hover:text-blue-300" />
          </button>

          {/* Content */}
          <div className="grid lg:grid-cols-2 gap-4 items-center p-4 lg:p-6">
            {/* Text Content */}
            <div className="space-y-3">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white dark:text-neutral-100 mb-2 transition-all duration-300 group-hover:text-blue-300">
                  {currentItem.title}
                </h3>
                <p className="text-sm text-blue-300 dark:text-blue-400 font-medium mb-2">
                  {currentItem.subtitle}
                </p>
                <p className="text-sm text-neutral-300 dark:text-neutral-200 leading-relaxed">
                  {currentItem.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-semibold rounded-lg transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-blue-500/25">
                  Get Started Today
                </button>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-500">
                <Image
                  src={currentItem.image}
                  alt={currentItem.imageAlt}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-110 cursor-pointer"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent group-hover:from-black/10 transition-all duration-300" />

                {/* Interactive Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-white text-xs bg-black/50 px-2 py-1 rounded">
                    Click to {isAutoPlaying ? 'pause' : 'play'}
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-20 animate-pulse group-hover:animate-spin" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-gradient-to-br from-green-500 to-blue-500 rounded-full opacity-30 animate-bounce group-hover:animate-ping" />
            </div>
          </div>
        </div>

        {/* Enhanced Dots Navigation */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {tradeProItems.map((_, index) => (
            <button
              key={index}
              onClick={() => goToItem(index)}
              className={`h-2 rounded-full transition-all duration-300 hover:scale-125 ${
                index === currentIndex
                  ? 'bg-blue-500 w-8 shadow-lg shadow-blue-500/50'
                  : 'bg-white/30 hover:bg-white/60 w-2'
              }`}
              aria-label={`Go to item ${index + 1}`}
            />
          ))}

          {/* Auto-play indicator */}
          <div className="ml-3 flex items-center gap-1">
            <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
              isAutoPlaying ? 'bg-green-400 animate-pulse' : 'bg-gray-500'
            }`} />
            <span className="text-xs text-neutral-400">
              {isAutoPlaying ? 'Auto' : 'Manual'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
