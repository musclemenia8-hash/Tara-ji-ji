import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { isSafeMediaUrl } from '../lib/format';
import { LuxuryVideoPlayer } from './LuxuryVideoPlayer';
import type { HeroMediaItem } from '../types/store';

export const HeroCarousel: React.FC = () => {
  const { settings, navigate } = useStore();

  const slides: HeroMediaItem[] = useMemo(() => {
    const videos = (settings.heroVideos || [])
      .filter((v) => isSafeMediaUrl(v.url))
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .slice(0, 2);
    const images = (settings.heroImages || [])
      .filter((img) => isSafeMediaUrl(img.url))
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .slice(0, 3);
    return [...videos, ...images];
  }, [settings.heroVideos, settings.heroImages]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvancePaused, setAutoAdvancePaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex >= slides.length && slides.length > 0) {
      setActiveIndex(0);
    }
  }, [slides.length, activeIndex]);

  // Single managed auto-switch timer: ~2.8s per hero video (2–3s interval), ~4.5s per editorial image
  useEffect(() => {
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
    if (slides.length <= 1 || autoAdvancePaused) return;
    const current = slides[activeIndex];
    const duration = current?.type === 'video' ? 2800 : 4500;
    switchTimerRef.current = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, duration);
    return () => {
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
        switchTimerRef.current = null;
      }
    };
  }, [activeIndex, slides, autoAdvancePaused]);

  if (slides.length === 0) return null;

  const activeSlide = slides[activeIndex];
  const nextIndex = slides.length > 1 ? (activeIndex + 1) % slides.length : -1;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section aria-label="Featured Jewellery Campaign" className="max-w-7xl mx-auto px-3 sm:px-6 pt-4 sm:pt-7">
      <div
        className="relative rounded-2xl overflow-hidden border border-[#D8B66A]/45 bg-[#220912] shadow-[0_20px_52px_rgba(26,5,13,0.44)]"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 40) {
            if (delta > 0) goPrev();
            else goNext();
          }
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Editorial Media Stage: Preserves 16:9 aspect ratio for videos with zero distortion or cropping */}
          <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[470px] overflow-hidden bg-[#220912] flex items-center justify-center">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const isNext = idx === nextIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-out ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {slide.type === 'video' ? (
                    <LuxuryVideoPlayer
                      src={slide.url}
                      poster={slide.posterUrl}
                      title={slide.title || 'Tara Imitation Jewelry Campaign Film'}
                      autoPlay={isActive}
                      muted
                      loop
                      showNativeControls
                      isActive={isActive}
                      resetOnActivate
                      preload={isActive || isNext || idx === 0 ? 'auto' : 'metadata'}
                      onUserInteract={() => setAutoAdvancePaused(true)}
                      className="w-full h-full !aspect-auto"
                    />
                  ) : (
                    <img
                      src={slide.url}
                      alt={slide.title || 'Tara Imitation Jewelry Collection'}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover object-top sm:object-center"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>
              );
            })}

            {/* Refined Navigation Arrows */}
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous campaign slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#481322]/85 text-[#FFF8F0] border border-[#D8B66A]/55 hover:bg-[#D8B66A] hover:text-[#481322] flex items-center justify-center transition-colors shadow-md"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next campaign slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#481322]/85 text-[#FFF8F0] border border-[#D8B66A]/55 hover:bg-[#D8B66A] hover:text-[#481322] flex items-center justify-center transition-colors shadow-md"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Carousel Indicators (Top-left to stay clear of native bottom player controls) */}
            {slides.length > 1 && (
              <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#35101D]/80 backdrop-blur-xs border border-[#D8B66A]/40">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'w-5 bg-[#D8B66A]' : 'w-1.5 bg-[#FFF8F0]/55 hover:bg-[#FFF8F0]'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Editorial Copy Panel — Deep Royal Burgundy with Warm Champagne Gold Ambient Glow */}
          <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#481322] via-[#59182C] to-[#35101D] p-6 sm:p-8 lg:p-11 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-[#D8B66A]/30">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#D8B66A]/10 blur-3xl"
            />
            <div className="relative z-10">
              <p className="text-xs font-medium tracking-[0.22em] text-[#D8B66A] uppercase">
                Tara Imitation Jewelry
              </p>
              <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#FFF8F0] leading-[1.1]">
                Timeless Indian Elegance, Crafted for Every Celebration
              </h1>
              <div className="mt-4 w-16 h-[1.5px] bg-gradient-to-r from-[#D8B66A] to-transparent" aria-hidden="true" />
              <p className="mt-4 text-sm sm:text-[15px] text-[#F1DDE0] leading-relaxed max-w-md">
                Explore authentic Temple Lakshmi sets, emerald-rimmed Polki Kundan, multi-strand pearl Rani Haars, and sculpted bridal Kadas showcased with studio, real, and model photography.
              </p>

              {activeSlide?.title && (
                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#E8C9CE] font-medium">
                  <span>
                    Currently Featuring <span aria-hidden="true">·</span> {activeSlide.title}
                  </span>
                  {activeSlide.productId && (
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${activeSlide.productId}`)}
                      className="underline text-[#D8B66A] hover:text-[#FFF8F0] transition-colors"
                    >
                      View Piece
                    </button>
                  )}
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {/* Primary Gold Button */}
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('explore-all-products');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors whitespace-nowrap shadow-[0_8px_20px_rgba(24,5,11,0.35)]"
                >
                  Explore Collection
                </button>
                {/* Dark Luxury Button */}
                <button
                  type="button"
                  onClick={() => navigate('/category/CAT-01')}
                  className="px-5 py-3 rounded-lg bg-[#35101D]/90 border border-[#D8B66A] text-[#FFF8F0] text-sm font-medium hover:bg-[#481322] hover:text-[#E7CB8D] transition-colors whitespace-nowrap"
                >
                  Bridal Temple Edit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
