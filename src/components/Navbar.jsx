import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LiquidNavbar, NimbusIcons } from '@/components/ui/liquid-glass-navbar';

const NAV_ITEMS = [
  { label: 'Home', target: '#home', icon: NimbusIcons.home, fx: 'glow' },
  { label: 'Services', target: '#services', icon: NimbusIcons.globe, fx: 'spin' },
  { label: 'Pricing', target: '#pricing', icon: NimbusIcons.drop, fx: 'drop' },
  { label: 'About Us', target: '#about', icon: NimbusIcons.user, fx: 'wave' },
];

const DRAWER_LINKS = [
  { label: 'Home', target: '#home' },
  { label: '360° Virtual Tour', target: '#virtual-tours' },
  { label: 'Services', target: '#services' },
  { label: 'Industries', target: '#industries' },
  { label: 'Portfolio', target: '#portfolio' },
  { label: 'Reels in Motion', target: '#instagram-reels' },
  { label: 'Pricing', target: '#pricing' },
  { label: 'About Us', target: '#about' },
  { label: 'FAQ', target: '#faq' },
  { label: 'Contact', target: '#contact' },
];

export default function Navbar({ onGetQuote }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef(null);

  // Sync active pill with scroll position
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.target));
    const onScroll = () => {
      const scrollPos = window.scrollY + 180;
      let currentIdx = 0;
      sections.forEach((sec, idx) => {
        if (sec && sec.offsetTop <= scrollPos) {
          currentIdx = idx;
        }
      });
      setActiveIndex(currentIdx);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll & close mobile drawer on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const scrollToTarget = (selector) => {
    setDrawerOpen(false);
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavChange = (index) => {
    setActiveIndex(index);
    const item = NAV_ITEMS[index];
    if (item) scrollToTarget(item.target);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E4DFD5]/80 py-2.5 sm:py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Brand Name & Tagline */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#home');
              setActiveIndex(0);
            }}
            className="flex flex-col leading-none shrink-0 py-1"
          >
            <span className="font-display font-bold text-xl sm:text-[26px] tracking-tight text-[#1B1B1A]">
              OpenView
            </span>
            <span className="text-[11px] sm:text-xs text-[#4A4945] font-medium mt-0.5">
              Open Your Doors Digitally
            </span>
          </a>

          {/* Desktop Liquid Glass Navbar */}
          <div className="hidden md:block">
            <LiquidNavbar
              tone="light"
              active={activeIndex}
              onChange={handleNavChange}
              sound={false}
              items={NAV_ITEMS.map(({ label, icon, fx }) => ({ label, icon, fx }))}
            />
          </div>

          {/* Right Action: Get a Quote (Desktop) & Drawer Trigger (Mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (onGetQuote) onGetQuote();
                else scrollToTarget('#contact');
              }}
              className="hidden sm:inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 rounded-full bg-[#1B1B1A] hover:bg-[#2563EB] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border border-[#E4DFD5] text-[#1B1B1A] cursor-pointer"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Section Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="md:hidden fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setDrawerOpen(false);
              menuBtnRef.current?.focus();
            }
          }}
        >
          <nav
            aria-label="Mobile navigation"
            className="w-[82vw] max-w-xs h-full bg-[#F7F5F0] border-l border-[#E4DFD5] p-5 flex flex-col justify-between overflow-y-auto shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E4DFD5]">
                <div>
                  <span className="font-display font-bold text-lg text-[#1B1B1A]">OpenView</span>
                  <p className="text-[11px] text-[#4A4945]">Open Your Doors Digitally</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border border-[#E4DFD5] text-[#1B1B1A] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="space-y-1">
                {DRAWER_LINKS.map((link) => (
                  <li key={link.target}>
                    <a
                      href={link.target}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToTarget(link.target);
                      }}
                      className="min-h-[44px] px-3 py-2.5 rounded-xl flex items-center justify-between text-sm font-medium text-[#1B1B1A] hover:bg-[#E4DFD5] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#5C5B57]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                if (onGetQuote) onGetQuote();
                else scrollToTarget('#contact');
              }}
              className="mt-6 w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1B1B1A] text-white text-sm font-semibold cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </nav>
        </div>
      )}

      {/* Mobile Floating Bottom Navbar (Safe-area aware) */}
      <div
        className="md:hidden fixed left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
        style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <LiquidNavbar
          tone="light"
          active={activeIndex}
          onChange={handleNavChange}
          sound={false}
          items={NAV_ITEMS.map(({ label, icon, fx }) => ({ label, icon, fx }))}
        />
      </div>
    </>
  );
}
