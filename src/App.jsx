import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InstagramReels from './components/InstagramReels';
import {
  VirtualTourSection,
  ServicesSection,
  IndustriesSection,
} from './components/Sections';
import { PortfolioSection, PricingAndAboutSection } from './components/PortfolioAndPricing';
import {
  FaqSection,
  ContactSection,
  FloatingWhatsApp,
  Footer,
} from './components/FaqContactFooter';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState('Professional (₹1,499)');
  const [selectedCategory, setSelectedCategory] = useState('Restaurants & Cafés');
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const scrollToContact = (pkg, category, message) => {
    if (pkg) setSelectedPackage(pkg);
    if (category) setSelectedCategory(category);
    if (message) setPrefilledMessage(message);
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#1B1B1A] relative">
        {/* Skip to Main Content for Keyboard & Screen Reader Users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#1B1B1A] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar onGetQuote={() => scrollToContact('Professional (₹1,499)')} />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <VirtualTourSection />
          <ServicesSection
            onEnquireService={(svc) =>
              scrollToContact(
                null,
                null,
                `Interested in ${svc.title} (starting ${svc.startingFrom}).`
              )
            }
          />
          <IndustriesSection
            onSelectIndustry={(industryName) => scrollToContact(null, industryName)}
          />
          <PortfolioSection />
          <InstagramReels />
          <PricingAndAboutSection onSelectPackage={(pkg) => scrollToContact(pkg)} />
          <FaqSection />
          <ContactSection
            selectedPackage={selectedPackage}
            selectedCategory={selectedCategory}
            prefilledMessage={prefilledMessage}
          />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
