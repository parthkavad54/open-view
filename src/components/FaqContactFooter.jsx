import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  MessageCircle,
  ArrowUpRight,
  Check,
  Copy,
  X,
} from 'lucide-react';
import AnimatedLikeButton from '@/components/ui/button-20';
import { siteConfig } from '../config/siteConfig';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-y border-[#E4DFD5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#5C5B57] mb-3">
            FAQ
          </span>
          <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] font-bold text-[#1B1B1A] tracking-tight mb-4">
            Frequently asked questions
          </h2>
          <p className="text-[#4A4945] text-sm sm:text-base leading-relaxed">
            Quick answers to the questions we get the most.
            <br />
            Can&apos;t find yours? Write to{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-[#1B1B1A] underline decoration-[#E4DFD5] underline-offset-4 hover:decoration-[#1B1B1A] transition-colors"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
          {siteConfig.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="min-h-[56px] w-full py-5 flex items-center justify-between text-left gap-4 cursor-pointer group"
                >
                  <span className="font-medium text-[#1B1B1A] group-hover:text-[#2563EB] transition-colors text-base sm:text-[17px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C5B57] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#1B1B1A]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-5 text-sm sm:text-base text-[#4A4945] leading-relaxed pr-8"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Validate Indian mobile numbers (10 digits starting 6-9, optional +91/0 prefix) */
function isValidIndianPhone(raw) {
  const digits = raw.replace(/[\s\-().+]/g, '');
  if (/^[6-9]\d{9}$/.test(digits)) return true;
  if (/^91[6-9]\d{9}$/.test(digits)) return true;
  if (/^0[6-9]\d{9}$/.test(digits)) return true;
  return false;
}

function isValidEmail(raw) {
  if (!raw.trim()) return true; // Optional
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function ContactSection({ selectedPackage, selectedCategory, prefilledMessage }) {
  const [copiedField, setCopiedField] = useState(null);
  const [errors, setErrors] = useState({});
  const [submittedNote, setSubmittedNote] = useState('');
  const [cooldown, setCooldown] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    businessName: '',
    phone: '',
    email: '',
    location: '',
    category: selectedCategory || 'Restaurants & Cafés',
    pkg: selectedPackage || 'Professional (₹1,499)',
    message: '',
  });

  useEffect(() => {
    if (selectedPackage) {
      setForm((prev) => ({ ...prev, pkg: selectedPackage }));
    }
  }, [selectedPackage]);

  useEffect(() => {
    if (selectedCategory) {
      setForm((prev) => ({ ...prev, category: selectedCategory }));
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (prefilledMessage) {
      setForm((prev) => ({ ...prev, message: prefilledMessage }));
    }
  }, [prefilledMessage]);

  const copyValue = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1600);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (form.businessName.trim().length < 2) {
      next.businessName = 'Please enter your business name.';
    }
    if (!isValidIndianPhone(form.phone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number (e.g. 9925177306 or +91 99251 77306).';
    }
    if (!isValidEmail(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.location.trim().length < 2) {
      next.location = 'Please enter your city or area in Gujarat.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cooldown) return;
    if (!validate()) return;

    const clean = (s) => s.trim().slice(0, 500);
    const lines = [
      `*New 360° Virtual Tour Enquiry — ${siteConfig.brand.name}*`,
      `• *Name:* ${clean(form.fullName)}`,
      `• *Business:* ${clean(form.businessName)}`,
      `• *Phone:* ${clean(form.phone)}`,
      `• *Email:* ${form.email.trim() || 'Not provided'}`,
      `• *Location:* ${clean(form.location)}`,
      `• *Category:* ${form.category}`,
      `• *Package:* ${form.pkg}`,
      `• *Message:* ${clean(form.message) || 'Please share demo & available shoot slots.'}`,
    ];
    const encoded = encodeURIComponent(lines.join('\n'));
    window.open(
      `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`,
      '_blank',
      'noopener,noreferrer'
    );

    setCooldown(true);
    setSubmittedNote(
      `WhatsApp opened with your enquiry for ${form.pkg}. Send the pre-filled message in WhatsApp to complete your booking.`
    );
    setTimeout(() => setCooldown(false), 3000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 pb-6 border-b border-[#E4DFD5]">
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-2">
              Book a Shoot
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.8vw,3rem)] font-bold text-[#1B1B1A]">
              Schedule Your 360° Shoot
            </h2>
          </div>
          <p className="text-[#4A4945] text-base sm:text-lg max-w-md">
            Submit your details below to open WhatsApp with your complete enquiry ready to send.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Info Panel — Clean Light Editorial Card */}
          <div className="lg:col-span-5">
            <div className="h-full surface-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B1B1A]">
                    Direct Contact
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Available
                  </span>
                </div>
                <p className="text-sm text-[#4A4945] leading-relaxed mb-8">
                  On-site 360° shoots across Rajkot, Ahmedabad, Surat, Vadodara, and Gandhinagar.
                </p>

                <div className="divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
                  <div className="py-4 flex items-center justify-between gap-3 group">
                    <a
                      href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, '')}`}
                      className="min-w-0 flex-1"
                    >
                      <span className="block text-[11px] uppercase tracking-widest text-[#5C5B57] mb-0.5">
                        Call / WhatsApp
                      </span>
                      <span className="font-display text-base sm:text-lg font-semibold text-[#1B1B1A] group-hover:text-[#2563EB] transition-colors">
                        {siteConfig.contact.phoneDisplay}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue('phone', siteConfig.contact.phoneDisplay)}
                      aria-label="Copy phone number"
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#5C5B57] hover:text-[#1B1B1A] hover:bg-[#E4DFD5] transition-colors cursor-pointer"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div className="py-4 flex items-center justify-between gap-3 group">
                    <a href={`mailto:${siteConfig.contact.email}`} className="min-w-0 flex-1">
                      <span className="block text-[11px] uppercase tracking-widest text-[#5C5B57] mb-0.5">
                        Email
                      </span>
                      <span className="font-display text-base sm:text-lg font-semibold text-[#1B1B1A] group-hover:text-[#2563EB] transition-colors truncate block">
                        {siteConfig.contact.email}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue('email', siteConfig.contact.email)}
                      aria-label="Copy email address"
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#5C5B57] hover:text-[#1B1B1A] hover:bg-[#E4DFD5] transition-colors cursor-pointer"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-widest text-[#5C5B57] mb-0.5">
                        Studio Address
                      </span>
                      <span className="font-display text-base font-semibold text-[#1B1B1A] group-hover:text-[#2563EB] transition-colors">
                        {siteConfig.contact.address}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#5C5B57] group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </a>

                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between gap-3 group"
                  >
                    <div>
                      <span className="block text-[11px] uppercase tracking-widest text-[#5C5B57] mb-0.5">
                        Instagram
                      </span>
                      <span className="font-display text-base font-semibold text-[#1B1B1A] group-hover:text-[#2563EB] transition-colors">
                        Watch latest 360° shoots
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#5C5B57] group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </a>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4DFD5] flex items-center justify-between text-xs text-[#5C5B57]">
                <span>Instant WhatsApp reply</span>
                <span className="font-semibold text-[#1B1B1A]">48h Tour Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Booking Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-9 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="block text-xs font-semibold text-[#1B1B1A] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="contact-fullName"
                  required
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  placeholder="e.g. Aarav Patel"
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E4DFD5] text-[#1B1B1A] text-sm placeholder:text-[#5C5B57]/70 focus:outline-none focus:border-[#2563EB] focus:bg-white"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-businessName"
                  className="block text-xs font-semibold text-[#1B1B1A] mb-1.5"
                >
                  Business Name *
                </label>
                <input
                  id="contact-businessName"
                  required
                  type="text"
                  name="businessName"
                  autoComplete="organization"
                  value={form.businessName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.businessName)}
                  placeholder="e.g. Courtyard Café"
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E4DFD5] text-[#1B1B1A] text-sm placeholder:text-[#5C5B57]/70 focus:outline-none focus:border-[#2563EB] focus:bg-white"
                />
                {errors.businessName && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.businessName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold text-[#1B1B1A] mb-1.5"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="contact-phone"
                  required
                  type="tel"
                  inputMode="tel"
                  name="phone"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  placeholder="+91 99251 77306"
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E4DFD5] text-[#1B1B1A] text-sm placeholder:text-[#5C5B57]/70 focus:outline-none focus:border-[#2563EB] focus:bg-white"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#1B1B1A] mb-1.5"
                >
                  Email (Optional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  inputMode="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@business.com"
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E4DFD5] text-[#1B1B1A] text-sm placeholder:text-[#5C5B57]/70 focus:outline-none focus:border-[#2563EB] focus:bg-white"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-location"
                  className="block text-xs font-semibold text-[#1B1B1A] mb-1.5"
                >
                  Business Location (City, Gujarat) *
                </label>
                <input
                  id="contact-location"
                  required
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.location)}
                  placeholder="e.g. Rajkot / Ahmedabad / Surat"
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E4DFD5] text-[#1B1B1A] text-sm placeholder:text-[#5C5B57]/70 focus:outline-none focus:border-[#2563EB] focus:bg-white"
                />
                {errors.location && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.location}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-xs font-semibold text-[#1B1B1A] mb-1.5"
                >
                  Business Category
                </label>
                <select
                  id="contact-category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E4DFD5] text-[#1B1B1A] text-sm focus:outline-none focus:border-[#2563EB] focus:bg-white"
                >
                  <option>Restaurants &amp; Cafés</option>
                  <option>Hotels &amp; Resorts</option>
                  <option>Salons &amp; Spas</option>
                  <option>Gyms &amp; Fitness Centres</option>
                  <option>Real Estate Properties</option>
                  <option>Showrooms &amp; Retail Stores</option>
                  <option>Schools &amp; Colleges</option>
                  <option>Banquet Halls</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-pkg"
                className="block text-xs font-semibold text-[#1B1B1A] mb-1.5"
              >
                Selected Package
              </label>
              <select
                id="contact-pkg"
                name="pkg"
                value={form.pkg}
                onChange={handleChange}
                className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E4DFD5] text-[#1B1B1A] text-sm focus:outline-none focus:border-[#2563EB] focus:bg-white"
              >
                <option>Starter (₹699)</option>
                <option>Professional (₹1,499)</option>
                <option>Premium (₹2,499)</option>
                <option>Custom Quote</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#1B1B1A] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your space size or preferred shoot date..."
                className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E4DFD5] text-[#1B1B1A] text-sm placeholder:text-[#5C5B57]/70 focus:outline-none focus:border-[#2563EB] focus:bg-white"
              />
            </div>

            <AnimatedLikeButton
              type="submit"
              mode="action"
              label={cooldown ? 'Opening WhatsApp...' : 'Send Enquiry on WhatsApp'}
              wrapperClassName="w-full"
              className="w-full min-h-[50px] py-4 h-auto rounded-xl bg-[#1B1B1A] hover:bg-[#2563EB] border-[#1B1B1A] text-white font-semibold text-sm sm:text-base shadow-lg transition-colors"
            />

            {submittedNote && (
              <p
                role="status"
                className="text-xs text-[#1B1B1A] bg-[#E4DFD5]/60 border border-[#E4DFD5] rounded-xl px-4 py-3"
              >
                {submittedNote}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export function FloatingWhatsApp() {
  const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappDefaultMessage
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with OpenView on WhatsApp"
      className="fixed bottom-[4.75rem] right-3 md:bottom-5 md:right-5 z-40 min-w-[44px] min-h-[44px] flex items-center gap-2 px-3.5 py-2.5 md:px-4 md:py-3 rounded-full bg-[#1B1B1A] hover:bg-[#2563EB] text-white font-semibold text-sm shadow-xl hover:scale-105 transition-all"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden md:inline">WhatsApp Us</span>
    </a>
  );
}

export function Footer() {
  const [legalModal, setLegalModal] = useState(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  const closeLegalModal = () => {
    setLegalModal(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    if (!legalModal) return;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') closeLegalModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [legalModal]);

  return (
    <footer className="border-t border-[#E4DFD5] bg-[#E4DFD5] pt-16 sm:pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14">
          {/* Left Column: Description, Live Availability, Copyright & Email */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-5 max-w-sm">
              <div>
                <span className="font-display font-bold text-xl text-[#1B1B1A]">
                  {siteConfig.brand.name}
                </span>
                <p className="text-xs text-[#5C5B57] mt-0.5">{siteConfig.brand.tagline}</p>
              </div>
              <p className="text-sm text-[#4A4945] leading-relaxed">
                {siteConfig.brand.shortDescription}
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1B1B1A]">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Booking 360° shoots across Gujarat</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5C5B57]">
              <span>{siteConfig.brand.copyrightText}</span>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:text-[#1B1B1A] transition-colors"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>

          {/* Right Columns: 3 Clean Link Lists */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            {/* Column 1: Explore */}
            <div>
              <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-[#5C5B57] mb-4">
                Explore
              </h4>
              <ul className="space-y-3 text-[#444]">
                {[
                  ['Home', '#home'],
                  ['Virtual Tours', '#virtual-tours'],
                  ['Portfolio', '#portfolio'],
                  ['Pricing', '#pricing'],
                  ['Reels in Motion', '#instagram-reels'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-[#2563EB] transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Agency */}
            <div>
              <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-[#5C5B57] mb-4">
                Agency
              </h4>
              <ul className="space-y-3 text-[#444]">
                {[
                  ['Services', '#services'],
                  ['About Us', '#about'],
                  ['FAQ', '#faq'],
                  ['Contact', '#contact'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-[#2563EB] transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
                <li className="text-xs text-[#5C5B57] pt-1">
                  {siteConfig.contact.phoneDisplay}
                </li>
                <li className="text-xs text-[#5C5B57]">{siteConfig.contact.address}</li>
              </ul>
            </div>

            {/* Column 3: Legal & Social */}
            <div>
              <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-[#5C5B57] mb-4">
                Connect &amp; Legal
              </h4>
              <ul className="space-y-3 text-[#444]">
                <li>
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    Google Maps
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setLegalModal('privacy');
                    }}
                    className="hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    Privacy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setLegalModal('terms');
                    }}
                    className="hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    Terms
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Faded Oversized Wordmark */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden select-none pointer-events-none pt-2 pb-16 md:pb-0 flex justify-center"
      >
        <span className="font-display font-bold tracking-[-0.04em] leading-[0.82] text-[20vw] sm:text-[18vw] lg:text-[210px] bg-gradient-to-b from-[#1B1B1A]/22 via-[#1B1B1A]/10 to-transparent bg-clip-text text-transparent translate-y-3 sm:translate-y-5">
          {siteConfig.brand.name}
        </span>
      </div>

      {/* Accessible Legal Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLegalModal();
          }}
        >
          <div className="max-w-lg w-full bg-white rounded-2xl p-6 border border-[#E4DFD5] shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-display text-lg font-bold text-[#1B1B1A]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h4>
              <button
                ref={closeRef}
                type="button"
                onClick={closeLegalModal}
                aria-label="Close modal"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#5C5B57] hover:text-[#1B1B1A] hover:bg-[#E4DFD5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#4A4945] leading-relaxed">
              {legalModal === 'privacy'
                ? `${siteConfig.brand.name} respects your privacy. Details entered in the booking form are formatted directly into a WhatsApp message to our team and are not stored on external tracking servers or sold to third parties.`
                : `All 360° photography shoots are scheduled by mutual agreement in Gujarat. Final tour delivery occurs within 48–72 hours of capture. Google Maps publishing is subject to Google Business Profile eligibility and guidelines.`}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
