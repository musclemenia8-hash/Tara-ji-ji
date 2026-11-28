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
          'Discover Royal Indian Imitation Jewellery.',
          'Handpicked Heritage Designs for Every Celebration.',
          'Timeless Bridal Craftsmanship & Antique Gold Finish.',
          'Explore Our Latest Curated Jewellery Collections.',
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

  const scrollToSection = (sectionId: string) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const desktopNavItems: Array<{ label: string; isActive: boolean; onClick: () => void }> = [
    { label: 'Home', isActive: pathname === '/', onClick: () => navigate('/') },
    {
      label: 'Shop',
      isActive: pathname.startsWith('/product/'),
      onClick: () => scrollToSection('explore-all-products'),
    },
    {
      label: 'Categories',
      isActive: pathname.startsWith('/category/'),
      onClick: () => scrollToSection('shop-by-categories'),
    },
    {
      label: 'Best Sellers',
      isActive: false,
      onClick: () => scrollToSection('best-sellers'),
    },
    {
      label: 'About Us',
      isActive: false,
      onClick: () => scrollToSection('craftsmanship-film'),
    },
    {
      label: 'Contact',
      isActive: pathname === '/contact',
      onClick: () => navigate('/contact'),
    },
  ];

  return (
    <>
      {/* Slim Top Announcement Strip — Dark Wine */}
      <div className="bg-[#35101D] text-[#E8C9CE] border-b border-[#D8B66A]/25">
        <div className="max-w-7xl mx-auto px-4 h-7 sm:h-8 flex items-center justify-center overflow-hidden">
          <p
            className={`text-[11px] sm:text-xs tracking-[0.08em] text-center truncate transition-opacity duration-300 ${
              fadeIn ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {announcements[announceIdx % announcements.length]}
          </p>
        </div>
      </div>

      {/* Sticky Main Navigation Bar — Deep Burgundy with Antique Champagne Gold Accents */}
      <header className="sticky top-0 z-40 bg-[#481322]/96 backdrop-blur-md border-b border-[#D8B66A]/35 shadow-[0_6px_24px_rgba(24,5,11,0.34)] transition-shadow">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-15 sm:h-[66px] flex items-center justify-between gap-3">
          {/* Left: Hamburger Menu + Original Circular Logo + Brand Name */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 -ml-1.5 rounded-full flex items-center justify-center text-[#D8B66A] hover:bg-[#6B1F35]/80 hover:text-[#FFF8F0] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8B66A]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 sm:gap-3 text-left min-w-0 group focus-visible:outline-2 focus-visible:outline-[#D8B66A] rounded-lg"
              aria-label="Tara Imitation Jewelry Home"
            >
              <BrandLogoMark logoUrl={settings.logoUrl} size="md" />
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-serif text-lg sm:text-[23px] font-semibold tracking-[0.16em] text-[#D8B66A] group-hover:text-[#E7CB8D] transition-colors whitespace-nowrap">
                  TARA
                </span>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.22em] text-[#F1DDE0] mt-0.5 whitespace-nowrap">
                  IMITATION JEWELRY
                </span>
              </div>
            </button>
          </div>

          {/* Center: Clean Single-Line Desktop Navigation Links */}
          {!pathname.startsWith('/admin') && (
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-7"
            >
              {desktopNavItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className={`relative py-1 text-[13.5px] font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#D8B66A] after:transition-all after:duration-200 ${
                    item.isActive
                      ? 'text-[#D8B66A] after:w-full'
                      : 'text-[#FFF8F0]/95 hover:text-[#E7CB8D] after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}

          {/* Right: Wishlist Heart, Shopping Bag, Search Icons in Champagne Gold */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/wishlist')}
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#D8B66A] hover:bg-[#6B1F35]/80 hover:text-[#FFF8F0] transition-colors focus-visible:outline-2 focus-visible:outline-[#D8B66A]"
            >
              <Heart
                className="w-[19px] h-[19px]"
                strokeWidth={1.7}
                fill={pathname === '/wishlist' ? '#D8B66A' : 'none'}
              />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#F8F0E7] text-[#481322] text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#D8B66A] hover:bg-[#6B1F35]/80 hover:text-[#FFF8F0] transition-colors focus-visible:outline-2 focus-visible:outline-[#D8B66A]"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.7} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#D8B66A] text-[#481322] text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#D8B66A] hover:bg-[#6B1F35]/80 hover:text-[#FFF8F0] transition-colors focus-visible:outline-2 focus-visible:outline-[#D8B66A]"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      {/* Category Icon Strip — Subtle Wine Burgundy Band with Champagne Ivory Medallions */}
      {showCategoryStrip && activeCategories.length > 0 && (
        <nav
          aria-label="Jewellery categories"
          className="bg-gradient-to-r from-[#59182C] via-[#6B1F35] to-[#59182C] border-b border-[#D8B66A]/25"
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
                    className={`group flex flex-col items-center justify-center min-w-[74px] sm:min-w-[88px] px-1.5 py-1 rounded-lg transition-colors duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8B66A] ${
                      isActive ? 'text-[#E7CB8D]' : 'text-[#FFF8F0]/95 hover:text-[#E7CB8D]'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 group-hover:-translate-y-0.5 ${
                        isActive
                          ? 'bg-[#FFF0B3] border-[#FFF8F0] ring-2 ring-[#D8B66A] text-[#481322] shadow-[0_4px_12px_rgba(32,6,15,0.35)]'
                          : 'bg-[#FFF0B3] border-[#D8B66A]/75 text-[#481322] group-hover:border-[#FFF8F0] group-hover:bg-[#FFF5C8]'
                      }`}
                    >
                      <CategoryJewelryIcon iconKey={cat.iconKey} className="w-[18px] h-[18px]" />
                    </span>
                    <span
                      className={`mt-1 text-[11px] leading-tight text-center whitespace-nowrap max-w-[86px] truncate ${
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
