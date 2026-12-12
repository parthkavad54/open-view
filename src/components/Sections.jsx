import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  MapPin,
  Camera,
  Code2,
  Building2,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import ErrorBoundary from './ErrorBoundary';
import { siteConfig } from '../config/siteConfig';

const PanoramaViewer = lazy(() => import('./PanoramaViewer'));

function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  if (align === 'split') {
    return (
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 pb-6 border-b border-[#E4DFD5]">
        <div className="max-w-2xl">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-2.5">
            {eyebrow}
          </span>
          <h2 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-bold text-[#1B1B1A] tracking-tight leading-[1.08]">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-[#4A4945] text-base sm:text-lg leading-relaxed max-w-md">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mb-10 sm:mb-12 border-l-2 border-[#2563EB] pl-5">
      <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-2">
        {eyebrow}
      </span>
      <h2 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-bold text-[#1B1B1A] tracking-tight leading-[1.08] mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#4A4945] text-base sm:text-lg leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

export function VirtualTourSection() {
  const poster = siteConfig.featuredTour.scenes[0]?.thumbnail || '/panoramas/hotel_room_thumb.jpg';

  return (
    <section id="virtual-tours" className="py-16 sm:py-24 bg-white border-y border-[#E4DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / Interactive 360° Tour"
          title={siteConfig.featuredTour.title}
          subtitle={siteConfig.featuredTour.subtitle}
          align="split"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl p-2 sm:p-3 bg-[#E4DFD5] border border-[#E4DFD5] shadow-xl"
        >
          <ErrorBoundary
            fallback={
              <img
                src={poster}
                alt="360° virtual tour preview"
                className="w-full h-[380px] sm:h-[560px] object-cover rounded-2xl"
              />
            }
          >
            <Suspense
              fallback={
                <img
                  src={poster}
                  alt="Loading interactive 360° tour"
                  className="w-full h-[380px] sm:h-[560px] object-cover rounded-2xl"
                />
              }
            >
              <PanoramaViewer
                scenes={siteConfig.featuredTour.scenes}
                autoRotateDefault={false}
                className="w-full h-[380px] sm:h-[500px] lg:h-[580px] rounded-2xl"
              />
            </Suspense>
          </ErrorBoundary>
        </motion.div>
      </div>
    </section>
  );
}

export function ServicesSection({ onEnquireService }) {
  const [featured, googleMaps, interior, webEmbed, realEstate, custom] = siteConfig.services;

  return (
    <section id="services" className="py-14 sm:py-20 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / Services"
          title="Everything You Need to Go Virtual"
          subtitle="Simple, end-to-end 360° photography and publishing for Gujarat businesses."
          align="split"
        />

        {/* Compact Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* Card 1: Featured 360° Virtual Tours */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="md:col-span-2 lg:col-span-7 rounded-2xl bg-[#1B1B1A] text-white p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-stretch justify-between shadow-md"
          >
            <div className="flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <Globe className="w-4 h-4" />
                  <span>From {featured.startingFrom}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold mb-2">
                  {featured.title}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                  Walkable multi-room 360° tours with smooth room-to-room hotspots for mobile and desktop.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEnquireService && onEnquireService(featured)}
                className="self-start min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#1B1B1A] hover:bg-blue-500 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Book 360° Tour</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="sm:w-44 md:w-48 aspect-[16/10] sm:aspect-auto rounded-xl overflow-hidden border border-white/15 shrink-0">
              <img
                src="/panoramas/hotel_room_thumb.jpg"
                alt="360° virtual tour interior sample"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.article>

          {/* Card 2: Google Maps & Street View */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.04 }}
            className="md:col-span-2 lg:col-span-5 rounded-2xl cream-band border border-[#E4DFD5] p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <MapPin className="w-4 h-4 text-[#2563EB]" />
                <span className="text-xs font-bold text-[#1B1B1A]">From {googleMaps.startingFrom}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#1B1B1A] mb-1.5">
                {googleMaps.title}
              </h3>
              <p className="text-sm text-[#4A4945] leading-relaxed mb-4">
                Publish verified indoor 360° views directly to your Google Maps listing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnquireService && onEnquireService(googleMaps)}
              className="self-start min-h-[40px] inline-flex items-center gap-1.5 text-xs font-bold text-[#1B1B1A] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <span>Enquire</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.article>

          {/* Cards 3–5: Compact 3-Column Row */}
          {[
            { svc: interior, icon: Camera, short: 'Balanced HDR photography showing natural lighting and clean interiors.', cta: 'Book Shoot' },
            { svc: webEmbed, icon: Code2, short: 'Lightweight embed snippet for WordPress, Wix, Shopify, or custom sites.', cta: 'Add to Site' },
            { svc: realEstate, icon: Building2, short: '24/7 digital walkthroughs for sample flats, villas, and commercial spaces.', cta: 'Get Demo' },
          ].map(({ svc, icon: Icon, short, cta }, idx) => (
            <motion.article
              key={svc.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.06 + idx * 0.03 }}
              className="lg:col-span-4 surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <Icon className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-xs font-bold text-[#1B1B1A]">From {svc.startingFrom}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#1B1B1A] mb-1.5">
                  {svc.title}
                </h3>
                <p className="text-sm text-[#4A4945] leading-relaxed mb-4">{short}</p>
              </div>
              <button
                type="button"
                onClick={() => onEnquireService && onEnquireService(svc)}
                className="self-start min-h-[40px] inline-flex items-center gap-1 text-xs font-bold text-[#1B1B1A] hover:text-[#2563EB] transition-colors cursor-pointer"
              >
                <span>{cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.article>
          ))}

          {/* Card 6: Compact Full-Width Bottom Strip */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="md:col-span-2 lg:col-span-12 rounded-2xl bg-white border border-[#E4DFD5] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
          >
            <div className="flex items-start sm:items-center gap-3.5">
              <Layers className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5 sm:mt-0" />
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1B1B1A]">
                  {custom.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A4945]">
                  Branded UI, clickable menu/price popups, and WhatsApp enquiry links • From {custom.startingFrom}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onEnquireService && onEnquireService(custom)}
              className="self-start sm:self-auto shrink-0 min-h-[42px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1B1B1A] hover:bg-[#2563EB] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Request Custom Walkthrough</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection({ onSelectIndustry }) {
  return (
    <section id="industries" className="py-16 sm:py-24 bg-white border-y border-[#E4DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Industries"
          title="Spaces We Photograph Across Gujarat"
          subtitle="Select your business type below to request a tailored 360° shoot quote."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.industries.map((item, idx) => (
            <motion.button
              type="button"
              key={item.name}
              onClick={() => onSelectIndustry && onSelectIndustry(item.name)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="group relative aspect-[4/3] sm:h-64 sm:aspect-auto rounded-2xl overflow-hidden border border-[#E4DFD5] shadow-sm hover:shadow-xl hover:border-blue-500 transition-all text-left cursor-pointer"
            >
              <img
                src={item.image}
                alt={`${item.name} 360° virtual tour photography`}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = '/panoramas/hotel_room_thumb.jpg';
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
              <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#1B1B1A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-lg font-bold text-white mb-1">{item.name}</h3>
                <p className="text-xs text-slate-200 leading-snug">{item.tagline}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
