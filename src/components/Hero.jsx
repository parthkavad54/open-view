import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Move } from 'lucide-react';
import ErrorBoundary from './ErrorBoundary';
import { siteConfig } from '../config/siteConfig';

const PanoramaViewer = lazy(() => import('./PanoramaViewer'));

function AnimatedCounter({ value, suffix, displayOverride }) {
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (displayOverride) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(value);
      return;
    }

    let start = 0;
    const duration = 800;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;
    setCount(0);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [value, displayOverride]);

  if (displayOverride) return <span>{displayOverride}</span>;

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const heroScenes = siteConfig.featuredTour.scenes.slice(0, 1);
  const posterImg = heroScenes[0]?.thumbnail || '/panoramas/hotel_room_thumb.jpg';

  return (
    <section
      id="home"
      className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[#F7F5F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Fluid Typography & CTAs */}
          <div className="lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-display text-[clamp(2.4rem,6vw,4.25rem)] font-bold tracking-[-0.04em] text-[#1B1B1A] leading-[0.98] mb-5"
            >
              Your Business.{' '}
              <span className="accent-text">Beyond Boundaries.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="text-[clamp(1rem,1.4vw,1.25rem)] text-[#4A4945] max-w-xl leading-relaxed mb-7"
            >
              {siteConfig.hero.subheading}
            </motion.p>

            {/* Accessible Pill Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8 sm:mb-10"
            >
              <button
                type="button"
                onClick={() => scrollTo('#virtual-tours')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1B1B1A] hover:bg-[#2563EB] text-white font-semibold text-base shadow-lg transition-colors cursor-pointer"
              >
                <PlayCircle className="w-5 h-5 shrink-0" />
                <span>{siteConfig.hero.primaryCta}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-[#E4DFD5] border border-[#E4DFD5] text-[#1B1B1A] font-semibold text-base transition-colors cursor-pointer"
              >
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowRight className="w-5 h-5 text-[#2563EB] shrink-0" />
              </button>
            </motion.div>

            {/* Compact Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {siteConfig.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl p-3.5 border border-[#E4DFD5] text-left"
                >
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#1B1B1A] leading-tight">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      displayOverride={stat.displayOverride}
                    />
                  </p>
                  <p className="text-[11px] text-[#4A4945] font-medium mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: One Simple Interactive 360° View with Instant Poster Fallback */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#E4DFD5] shadow-xl bg-slate-900 aspect-[4/3] sm:aspect-auto sm:h-[450px] lg:h-[470px]">
              <ErrorBoundary
                fallback={
                  <img
                    src={posterImg}
                    alt="Interactive 360° Luxury Hotel Suite tour preview"
                    className="w-full h-full object-cover"
                  />
                }
              >
                <Suspense
                  fallback={
                    <img
                      src={posterImg}
                      alt="Loading interactive 360° hotel suite tour"
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                  }
                >
                  <PanoramaViewer
                    scenes={heroScenes}
                    heroMode={true}
                    autoRotateDefault={true}
                    className="w-full h-full"
                  />
                </Suspense>
              </ErrorBoundary>

              <div className="pointer-events-none absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E4DFD5] text-xs font-semibold text-[#1B1B1A] shadow-sm">
                <Move className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                <span>Drag to look around 360°</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
