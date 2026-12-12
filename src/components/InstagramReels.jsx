import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { reelVideos } from '../config/reelVideos';

function ReelCard({ video, activeInView }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    if (activeInView) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [activeInView]);

  return (
    <div className="shrink-0 w-[210px] sm:w-[235px] lg:w-[250px] aspect-[9/16] rounded-2xl overflow-hidden bg-neutral-900 border border-[#E4DFD5] shadow-lg">
      <video
        ref={videoRef}
        src={video.videoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onCanPlay={(e) => {
          const v = e.currentTarget;
          v.muted = true;
          if (activeInView) v.play().catch(() => {});
        }}
        className="w-full h-full object-cover block"
      />
    </div>
  );
}

export default function InstagramReels({ videos = reelVideos }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [inViewport, setInViewport] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Pause videos and horizontal drift when scrolled off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInViewport(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { rootMargin: '150px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle continuous horizontal scroll when visible & not paused
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !inViewport || isPaused) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (track.scrollWidth > track.clientWidth) {
        track.scrollLeft += 34 * dt;
        // Loop seamlessly back to start of second copy
        const half = track.scrollWidth / 2;
        if (track.scrollLeft >= half) {
          track.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inViewport, isPaused]);

  const scrollByCard = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    setIsPaused(true);
    const amount = dir === 'next' ? 260 : -260;
    track.scrollBy({ left: amount, behavior: 'smooth' });
  };

  if (!Array.isArray(videos) || videos.length === 0) return null;

  // Duplicate list once so horizontal stream loops seamlessly
  const loopItems = [...videos, ...videos];

  return (
    <section
      ref={sectionRef}
      id="instagram-reels"
      className="py-16 sm:py-24 cream-band border-y border-[#E4DFD5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-2">
            360° Reels
          </span>
          <h2 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-bold text-[#1B1B1A] tracking-tight leading-[1.08]">
            Reels in Motion
          </h2>
        </div>

        {/* Accessible Carousel Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume reel stream' : 'Pause reel stream'}
            aria-pressed={isPaused}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white hover:bg-[#1B1B1A] text-[#1B1B1A] hover:text-white border border-[#E4DFD5] transition-colors cursor-pointer"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            aria-label="Previous reel"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white hover:bg-[#1B1B1A] text-[#1B1B1A] hover:text-white border border-[#E4DFD5] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            aria-label="Next reel"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white hover:bg-[#1B1B1A] text-[#1B1B1A] hover:text-white border border-[#E4DFD5] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Responsive Edge-Faded 9:16 Video Carousel */}
      <div className="relative max-w-[1600px] mx-auto">
        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          className="flex items-center gap-4 sm:gap-5 overflow-x-auto px-4 sm:px-8 py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{
            maskImage:
              'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
          }}
          role="region"
          aria-label="9:16 Reels video carousel"
        >
          {loopItems.map((video, idx) => (
            <ReelCard
              key={`${video.id}-${idx}`}
              video={video}
              activeInView={inViewport}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
