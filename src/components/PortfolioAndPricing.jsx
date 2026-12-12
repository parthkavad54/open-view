import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, MapPin, Check, X, ArrowRight, SlidersHorizontal } from 'lucide-react';
import ErrorBoundary from './ErrorBoundary';
import { siteConfig } from '../config/siteConfig';

const PanoramaViewer = lazy(() => import('./PanoramaViewer'));

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const triggerBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All'
      ? siteConfig.portfolioProjects
      : siteConfig.portfolioProjects.filter((p) => p.category === activeCategory);

  const closeModal = () => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      triggerBtnRef.current?.focus();
    });
  };

  // Modal Escape key, body scroll lock, and initial close focus
  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#E4DFD5]">
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-2">
              04 / Portfolio
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-bold text-[#1B1B1A] tracking-tight leading-[1.08]">
              Interactive Demo Tours
            </h2>
          </div>
          <p className="text-[#4A4945] text-base sm:text-lg max-w-md">
            Filter by business category and open any sample demonstration in the 360° viewer.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12"
          role="tablist"
          aria-label="Filter portfolio by category"
        >
          {siteConfig.portfolioCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1B1B1A] text-white shadow-sm'
                    : 'bg-white border border-[#E4DFD5] text-[#4A4945] hover:text-[#1B1B1A] hover:border-[#1B1B1A]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="group surface-card rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-400 transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} — ${project.category} 360° demonstration`}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = '/panoramas/hotel_room_thumb.jpg';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-black/20" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-white/95 text-[11px] font-semibold text-[#1B1B1A] shadow-sm">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#E4DFD5]/95 border border-[#1B1B1A]/15 text-[10px] font-bold uppercase tracking-wider text-[#1B1B1A]">
                      {project.badge}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-xl font-bold text-[#1B1B1A] mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#4A4945] flex items-center gap-1.5 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    <span>{project.location}</span>
                  </p>
                  <p className="text-sm text-[#4A4945] leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      triggerBtnRef.current = e.currentTarget;
                      setActiveProject(project);
                    }}
                    className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1B1B1A] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    <span>Explore in 360°</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Accessible 360° Tour Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} 360° Tour`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-6xl bg-white rounded-3xl border border-[#E4DFD5] overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E4DFD5]">
              <div className="min-w-0 pr-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-[#1B1B1A]">
                    {activeProject.title}
                  </h3>
                  <span className="px-2 py-0.5 rounded-md bg-[#E4DFD5] border border-[#1B1B1A]/15 text-[10px] font-bold text-[#1B1B1A] uppercase">
                    {activeProject.badge}
                  </span>
                </div>
                <p className="text-xs text-[#4A4945] truncate">{activeProject.location}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close 360° tour"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#E4DFD5] hover:bg-[#E4DFD5] text-[#1B1B1A] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ErrorBoundary
              fallback={
                <img
                  src={activeProject.thumbnail}
                  alt={activeProject.title}
                  className="w-full h-[60vh] object-cover"
                />
              }
            >
              <Suspense
                fallback={
                  <img
                    src={activeProject.thumbnail}
                    alt={`Loading ${activeProject.title} 360° tour`}
                    className="w-full h-[60vh] object-cover"
                  />
                }
              >
                <PanoramaViewer
                  scenes={activeProject.scenes || siteConfig.featuredTour.scenes}
                  initialSceneId={activeProject.initialSceneId}
                  autoRotateDefault={true}
                  className="w-full h-[62vh] sm:h-[72vh]"
                />
              </Suspense>
            </ErrorBoundary>
          </div>
        </div>
      )}
    </section>
  );
}

export function PricingAndAboutSection({ onSelectPackage }) {
  const [spotCount, setSpotCount] = useState(6);

  const recommendedPackage =
    spotCount <= 3
      ? siteConfig.pricingPackages[0]
      : spotCount <= 8
        ? siteConfig.pricingPackages[1]
        : siteConfig.pricingPackages[2];

  return (
    <>
      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-24 bg-white border-y border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-2.5">
              Pricing
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.8vw,3rem)] font-bold text-[#1B1B1A] tracking-tight mb-4">
              Clear, One-Time Packages
            </h2>
            <p className="text-[#4A4945] text-base sm:text-lg">
              Pay once for the photoshoot and tour setup. No mandatory monthly subscriptions.
            </p>
          </div>

          {/* Interactive Location Estimator */}
          <div className="max-w-2xl mx-auto mb-12 p-5 sm:p-6 rounded-2xl bg-[#F7F5F0] border border-[#E4DFD5]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <label
                htmlFor="location-estimator"
                className="flex items-center gap-2 text-sm font-semibold text-[#1B1B1A]"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>How many rooms or spots do you want to capture?</span>
              </label>
              <span className="px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-bold">
                {spotCount} {spotCount === 20 ? '+ Locations' : 'Locations'}
              </span>
            </div>
            <input
              id="location-estimator"
              type="range"
              min={1}
              max={20}
              value={spotCount}
              onChange={(e) => setSpotCount(Number(e.target.value))}
              className="w-full h-3 accent-[#2563EB] cursor-pointer"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A4945] mt-2">
              <span>Small Shop (1–3)</span>
              <span>
                Recommended:{' '}
                <strong className="text-[#2563EB]">
                  {recommendedPackage.name} ({recommendedPackage.price})
                </strong>
              </span>
              <span>Large Venue (9–20)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {siteConfig.pricingPackages.map((pkg, idx) => {
              const isHighlighted = recommendedPackage.id === pkg.id;
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`rounded-3xl p-7 sm:p-8 flex flex-col relative transition-all ${
                    isHighlighted
                      ? 'bg-white border-2 border-[#2563EB] shadow-2xl shadow-blue-600/10'
                      : 'bg-[#F7F5F0] border border-[#E4DFD5] hover:border-[#1B1B1A]/30'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#2563EB] text-white text-xs font-bold shadow-md">
                      Most Popular
                    </span>
                  )}

                  <h3 className="font-display text-2xl font-bold text-[#1B1B1A] mb-1">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-[#4A4945] mb-6">{pkg.description}</p>

                  <div className="mb-6 pb-6 border-b border-[#E4DFD5]">
                    <span className="font-display text-4xl sm:text-5xl font-bold text-[#1B1B1A]">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#5C5B57] ml-2 uppercase tracking-wider font-semibold">
                      {pkg.period}
                    </span>
                  </div>

                  <ul className="space-y-3.5 mb-8 flex-1">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-[#1B1B1A]">
                        <span className="w-5 h-5 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5 border border-blue-200">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(`${pkg.name} (${pkg.price})`)}
                    className={`min-h-[48px] w-full py-3.5 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                      isHighlighted
                        ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-lg shadow-blue-600/20'
                        : 'bg-[#1B1B1A] hover:bg-[#2563EB] text-white'
                    }`}
                  >
                    {pkg.ctaText}
                  </button>
                </motion.div>
              );
            })}
          </div>

          <p className="text-center text-xs text-[#5C5B57] mt-6">
            Outstation shoots beyond Rajkot / Ahmedabad / Surat may include nominal travel costs,
            confirmed upfront before booking.
          </p>

          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => onSelectPackage('Custom Quote')}
              className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E4DFD5] hover:bg-[#E4DFD5] border border-[#E4DFD5] text-[#1B1B1A] text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Need 20+ locations or multiple branches? Request Custom Quote</span>
              <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="surface-card rounded-3xl p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-3">
                About Us
              </span>
              <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#1B1B1A] mb-5 leading-tight">
                {siteConfig.about.title}
              </h2>
              <div className="space-y-4 text-[#4A4945] leading-relaxed text-base">
                {siteConfig.about.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                {siteConfig.brand.serviceAreas.map((city) => (
                  <span
                    key={city}
                    className="px-3 py-1 rounded-lg bg-[#E4DFD5] border border-[#E4DFD5] text-xs font-medium text-[#1B1B1A]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
              {siteConfig.about.highlights.map((item, idx) => (
                <div
                  key={item.label}
                  className="py-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xs font-bold text-[#5C5B57]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#4A4945]">{item.label}</span>
                  </div>
                  <span className="font-display font-bold text-[#1B1B1A] text-base">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
