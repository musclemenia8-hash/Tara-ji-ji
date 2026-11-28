import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { isSafeMediaUrl } from '../lib/format';
import type { BannerSlot } from '../types/store';

export const PromoBanner: React.FC<{ slotIndex: 1 | 2 | 3 }> = ({ slotIndex }) => {
  const { settings, navigate } = useStore();
  const banner: BannerSlot | undefined = settings.banners?.find((b) => b.slotIndex === slotIndex);

  const handleClick = () => {
    if (banner?.linkCategoryId) {
      navigate(`/category/${banner.linkCategoryId}`);
    } else {
      const el = document.getElementById('explore-all-products');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // When the owner has uploaded exact banner artwork, display it without altering text or proportions
  if (banner?.imageUrl && isSafeMediaUrl(banner.imageUrl)) {
    return (
      <section className="max-w-7xl mx-auto px-3 sm:px-6 my-8 sm:my-12">
        <button
          type="button"
          onClick={handleClick}
          className="w-full block rounded-2xl overflow-hidden border border-[#D8B66A]/55 bg-[#481322] hover:border-[#D8B66A] transition-colors shadow-[0_14px_34px_rgba(28,5,13,0.34)] focus-visible:outline-2 focus-visible:outline-[#D8B66A]"
          aria-label={banner.title || `Promotional Banner ${slotIndex}`}
        >
          <img
            src={banner.imageUrl}
            alt={banner.title || `Tara Imitation Jewelry Banner ${slotIndex}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[420px] object-cover block"
          />
        </button>
      </section>
    );
  }

  // Three distinct contrasting brand-palette editorial banners so every section creates visual rhythm
  const isBlushSurface = slotIndex === 2;
  const isDeepSurface = slotIndex === 3;

  const containerStyle = isBlushSurface
    ? 'from-[#F1DDE0] via-[#F8F0E7] to-[#E8C9CE] border-[#D8B66A]/65 text-[#481322]'
    : isDeepSurface
      ? 'from-[#35101D] via-[#481322] to-[#59182C] border-[#D8B66A]/50 text-[#FFF8F0]'
      : 'from-[#7A3048] via-[#6B1F35] to-[#481322] border-[#D8B66A]/55 text-[#FFF8F0]';

  const eyebrowClass = isBlushSurface ? 'text-[#6B1F35]' : 'text-[#D8B66A]';
  const bodyClass = isBlushSurface ? 'text-[#3B2923]' : 'text-[#F1DDE0]';

  // Strategic three-tier button usage across slots: Slot 1 Primary Gold, Slot 2 Dark Luxury, Slot 3 Secondary Ivory
  const buttonClass = isBlushSurface
    ? 'bg-[#481322] text-[#FFF8F0] border border-[#D8B66A] hover:bg-[#35101D]'
    : isDeepSurface
      ? 'bg-[#F8F0E7] text-[#6B1F35] hover:bg-[#E8C9CE]'
      : 'bg-[#D8B66A] text-[#481322] hover:bg-[#B99146] hover:text-[#FFF8F0]';

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 my-9 sm:my-13">
      <div
        className={`relative overflow-hidden rounded-2xl border shadow-[0_14px_36px_rgba(28,5,13,0.34)] bg-gradient-to-r ${containerStyle} px-6 py-8 sm:px-11 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full blur-3xl ${
            isBlushSurface ? 'bg-[#D8B66A]/20' : 'bg-[#D8B66A]/12'
          }`}
        />
        <div className="relative z-10 max-w-2xl">
          <p className={`text-[11px] font-semibold tracking-[0.22em] uppercase ${eyebrowClass}`}>
            Tara Imitation Jewelry
          </p>
          <h2 className="mt-2 font-editorial text-2xl sm:text-[32px] font-semibold leading-tight">
            {banner?.title || 'Handcrafted Heritage Collections'}
          </h2>
          <p className={`mt-2.5 text-sm sm:text-[15px] leading-relaxed ${bodyClass}`}>
            {banner?.subtitle || 'Curated designs crafted for weddings, festivities, and cherished moments.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleClick}
          className={`relative z-10 px-6 py-3 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors shrink-0 shadow-sm ${buttonClass}`}
        >
          <span>Discover Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
