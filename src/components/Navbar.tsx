import React, { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandLogoMark, CategoryJewelryIcon } from './JewelryIcons';

export const Navbar: React.FC = () => {
  const {
    pathname,
    navigate,
    categories,
    settings,
    cartCount,
    wishlistCount,
    setDrawerOpen,
    setCartDrawerOpen,
    setSearchOpen,
  } = useStore();

  const announcements =
    settings.announcements && settings.announcements.length > 0
      ? settings.announcements
      : [
          'Discover Elegant Imitation Jewellery.',
          'Beautiful Designs for Every Occasion.',
          'Premium Style, Timeless Elegance.',
          'Explore Our Latest Jewellery Collection.',
        ];

  const [announceIdx, setAnnounceIdx] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  useEffect(() => {
    if (announcements.length <= 1) return;
    let fadeTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setFadeIn(false);
      fadeTimeout = window.setTimeout(() => {
        setAnnounceIdx((prev) => (prev + 1) % announcements.length);
        setFadeIn(true);
      }, 260);
    }, 4200);
    return () => {
      window.clearInterval(interval);
      if (fadeTimeout !== null) window.clearTimeout(fadeTimeout);
    };
  }, [announcements.length]);

  const activeCategories = categories.filter((c) => c.active);
  const showCategoryStrip = !pathname.startsWith('/admin');

  return (
    <>
      {/* Part 3 – Slim Top Announcement Strip (above navigation bar) */}
      <div className="bg-[#5A4737] text-[#F6EFE3] border-b border-[#C3A477]/30">
        <div className="max-w-7xl mx-auto px-4 h-7 sm:h-8 flex items-center justify-center overflow-hidden">
          <p
            className={`text-[11px] sm:text-xs tracking-[0.06em] text-center truncate transition-opacity duration-300 ${
              fadeIn ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {announcements[announceIdx % announcements.length]}
          </p>
        </div>
      </div>

      {/* Part 4 – Sticky Main Navigation Bar (Exact Left-to-Right Arrangement, #E4D4BC Navigation Surface) */}
      <header className="sticky top-0 z-40 bg-[#E4D4BC]/95 backdrop-blur-md border-b border-[#D2BE9F] shadow-[0_2px_12px_rgba(73,57,44,0.06)] transition-shadow">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-15 sm:h-[68px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Group: 1. Hamburger Menu -> 2. Circular Original Logo -> 3. Brand Name */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 -ml-1.5 rounded-full flex items-center justify-center text-[#49392C] hover:bg-[#D8C5A7]/80 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#C3A477]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 sm:gap-3 text-left min-w-0 group focus-visible:outline-2 focus-visible:outline-[#C3A477] rounded-lg"
              aria-label="Tara Imitation Jewelry Home"
            >
              <BrandLogoMark logoUrl={settings.logoUrl} size="md" />
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-serif text-lg sm:text-[22px] font-semibold tracking-[0.14em] text-[#49392C] group-hover:text-[#695441] transition-colors whitespace-nowrap">
                  TARA
                </span>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.2em] text-[#796750] mt-0.5 whitespace-nowrap">
                  IMITATION JEWELRY
                </span>
              </div>
            </button>
          </div>

          {/* Right Group: 4. Wishlist Heart Icon -> 5. Shopping Bag Icon -> 6. Search Icon */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/wishlist')}
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#49392C] hover:bg-[#D8C5A7]/80 transition-colors focus-visible:outline-2 focus-visible:outline-[#C3A477]"
            >
              <Heart
                className="w-[19px] h-[19px]"
                strokeWidth={1.7}
                fill={pathname === '/wishlist' ? '#C3A477' : 'none'}
              />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#695441] text-[#F6EFE3] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#49392C] hover:bg-[#D8C5A7]/80 transition-colors focus-visible:outline-2 focus-visible:outline-[#C3A477]"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.7} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C3A477] text-[#49392C] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#49392C] hover:bg-[#D8C5A7]/80 transition-colors focus-visible:outline-2 focus-visible:outline-[#C3A477]"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      {/* Part 5 – Small Category Icon Navigation (immediately below main navigation bar, Soft Light Chocolate) */}
      {showCategoryStrip && activeCategories.length > 0 && (
        <nav
          aria-label="Jewellery categories"
          className="bg-gradient-to-r from-[#8A6952] via-[#81614A] to-[#8A6952] border-b border-[#A6876B]/60"
        >
          <div className="max-w-7xl mx-auto px-2 sm:px-6">
            <div className="flex items-center md:justify-center gap-1.5 sm:gap-5 overflow-x-auto no-scrollbar py-2.5">
              {activeCategories.map((cat) => {
                const isActive = pathname === `/category/${cat.id}`;
                const shortLabel = cat.name
                  .replace(' & Long Sets', '')
                  .replace(' & Heritage Necklaces', '')
                  .replace(' Jewellery', '');
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => navigate(`/category/${cat.id}`)}
                    className={`group flex flex-col items-center justify-center min-w-[72px] sm:min-w-[88px] px-1.5 py-1 rounded-lg transition-colors duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-[#F6EFE3] ${
                      isActive ? 'text-[#FFFDF8]' : 'text-[#FAF4EA]/95 hover:text-[#FFFDF8]'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 group-hover:-translate-y-0.5 ${
                        isActive
                          ? 'bg-[#C3A477] border-[#F6EFE3] text-[#3B2B1F] shadow-xs'
                          : 'bg-[#F6EFE3] border-[#D6C3A5] text-[#695441] group-hover:border-[#F6EFE3] group-hover:bg-[#FFFBF4]'
                      }`}
                    >
                      <CategoryJewelryIcon iconKey={cat.iconKey} className="w-[18px] h-[18px]" />
                    </span>
                    <span
                      className={`mt-1 text-[11px] leading-tight text-center whitespace-nowrap max-w-[84px] truncate ${
                        isActive ? 'font-semibold' : 'font-medium'
                      }`}
                    >
                      {shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </>
  );
};
