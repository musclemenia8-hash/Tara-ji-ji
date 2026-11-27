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
          className="w-full block rounded-2xl overflow-hidden border border-[#DCCBB1] bg-[#F6EFE3] hover:border-[#C3A477] transition-colors focus-visible:outline-2 focus-visible:outline-[#C3A477]"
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

  // Tasteful brand-palette editorial banner until owner uploads custom discount artwork (no invented offers/prices)
  const paletteStyle =
    slotIndex === 1
      ? 'from-[#F1E8D9] via-[#E4D4BC] to-[#F1E8D9] text-[#49392C]'
      : slotIndex === 2
        ? 'from-[#5D4938] via-[#49392C] to-[#5D4938] text-[#F6EFE3]'
        : 'from-[#F6EFE3] via-[#F1E8D9] to-[#E4D4BC] text-[#49392C]';

  const isDark = slotIndex === 2;

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 my-8 sm:my-12">
      <div
        className={`rounded-2xl border shadow-[0_6px_22px_rgba(73,57,44,0.06)] ${
          isDark ? 'border-[#C3A477]/45' : 'border-[#DCCBB1]'
        } bg-gradient-to-r ${paletteStyle} px-6 py-7 sm:px-10 sm:py-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5`}
      >
        <div className="max-w-2xl">
          <p
            className={`text-[11px] font-medium tracking-[0.18em] ${
              isDark ? 'text-[#C3A477]' : 'text-[#8C6A34]'
            }`}
          >
            Tara Imitation Jewelry
          </p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold leading-tight">
            {banner?.title || 'Handcrafted Heritage Collections'}
          </h2>
          <p
            className={`mt-2 text-sm leading-relaxed ${
              isDark ? 'text-[#EDE2CF]/90' : 'text-[#796750]'
            }`}
          >
            {banner?.subtitle || 'Curated designs crafted for weddings, festivities, and cherished moments.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleClick}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors shrink-0 ${
            isDark
              ? 'bg-[#C3A477] text-[#49392C] hover:bg-[#D1B589]'
              : 'bg-[#695441] text-[#F6EFE3] hover:bg-[#49392C]'
          }`}
        >
          <span>Discover Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
