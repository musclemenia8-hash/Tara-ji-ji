import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, Instagram, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_CONTACT } from '../data/initialCatalog';
import { BrandLogoMark } from './JewelryIcons';

export const SideDrawer: React.FC = () => {
  const {
    drawerOpen,
    setDrawerOpen,
    navigate,
    categories,
    products,
    settings,
    cartCount,
    wishlistCount,
    guestCoupons,
    isAdmin,
  } = useStore();

  const [categoriesExpanded, setCategoriesExpanded] = useState(false);
  const [policiesExpanded, setPoliciesExpanded] = useState(false);

  const hasNewArrivals = products.some((p) => p.active && p.isNewArrival);
  const activeCategories = categories.filter((c) => c.active);
  const activeCouponsCount = guestCoupons.filter(
    (c) => c.active && !c.used && new Date(c.expiresAt).getTime() > Date.now()
  ).length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;

  const goSection = (path: string, hash?: string) => {
    if (hash) {
      setDrawerOpen(false);
      if (window.location.pathname !== path) {
        navigate(path);
        window.setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Main Menu">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#220912]/65 backdrop-blur-[2px] transition-opacity"
        onClick={() => setDrawerOpen(false)}
      />

      {/* Drawer Panel — Champagne Ivory Interior with Deep Burgundy Header */}
      <aside className="relative z-10 w-[84vw] max-w-[340px] h-full bg-[#F8F0E7] text-[#481322] border-r border-[#D8B66A]/45 shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#D8B66A]/35 flex items-center justify-between bg-[#481322]">
          <div className="flex items-center gap-3">
            <BrandLogoMark logoUrl={settings.logoUrl} size="sm" />
            <div className="leading-none">
              <p className="font-serif text-lg font-semibold tracking-[0.14em] text-[#D8B66A]">TARA</p>
              <p className="text-[9px] tracking-[0.2em] text-[#F1DDE0] mt-0.5">IMITATION JEWELRY</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#D8B66A] hover:bg-[#6B1F35] hover:text-[#FFF8F0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1 text-sm">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
          >
            <span>Home</span>
            <ChevronRight className="w-4 h-4 text-[#B99146]" />
          </button>

          <button
            type="button"
            onClick={() => goSection('/', 'explore-all-products')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
          >
            <span>All Products</span>
            <ChevronRight className="w-4 h-4 text-[#B99146]" />
          </button>

          {/* Shop by Category accordion */}
          <div>
            <button
              type="button"
              onClick={() => setCategoriesExpanded((prev) => !prev)}
              className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
            >
              <span>Shop by Category</span>
              <ChevronDown
                className={`w-4 h-4 text-[#B99146] transition-transform ${categoriesExpanded ? 'rotate-180' : ''}`}
              />
            </button>
            {categoriesExpanded && (
              <div className="pl-4 pr-2 py-1 space-y-1">
                {activeCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => navigate(`/category/${cat.id}`)}
                    className="w-full text-left px-3 py-2 rounded-md text-[#59443D] hover:text-[#481322] hover:bg-[#F1DDE0]/70 transition-colors flex items-center justify-between text-[13px]"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[11px] font-semibold text-[#6B1F35] tabular-nums">{cat.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => goSection('/', 'best-sellers')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
          >
            <span>Best Sellers</span>
            <ChevronRight className="w-4 h-4 text-[#B99146]" />
          </button>

          {hasNewArrivals && (
            <button
              type="button"
              onClick={() => navigate('/new-arrivals')}
              className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
            >
              <span>New Arrivals</span>
              <ChevronRight className="w-4 h-4 text-[#B99146]" />
            </button>
          )}

          <div className="my-2 border-t border-[#D8B66A]/35" />

          <button
            type="button"
            onClick={() => navigate('/wishlist')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
          >
            <span>Wishlist</span>
            <span className="text-xs font-semibold text-[#6B1F35] tabular-nums">{wishlistCount}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/cart')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
          >
            <span>My Cart</span>
            <span className="text-xs font-semibold text-[#6B1F35] tabular-nums">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/coupons')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
          >
            <span>My Coupons</span>
            <span className="text-xs text-[#6B1F35] font-semibold tabular-nums">
              {activeCouponsCount > 0 ? `${activeCouponsCount} active` : 'Spin & Win'}
            </span>
          </button>

          <div className="my-2 border-t border-[#D8B66A]/35" />

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
          >
            <span>Contact Us</span>
            <ChevronRight className="w-4 h-4 text-[#B99146]" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/faqs')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
          >
            <span>FAQs</span>
            <ChevronRight className="w-4 h-4 text-[#B99146]" />
          </button>

          {/* Policies accordion */}
          <div>
            <button
              type="button"
              onClick={() => setPoliciesExpanded((prev) => !prev)}
              className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-[#3B2923] hover:bg-[#F1DDE0] hover:text-[#481322] transition-colors flex items-center justify-between"
            >
              <span>Policies</span>
              <ChevronDown
                className={`w-4 h-4 text-[#B99146] transition-transform ${policiesExpanded ? 'rotate-180' : ''}`}
              />
            </button>
            {policiesExpanded && (
              <div className="pl-4 pr-2 py-1 space-y-1 text-[13px] text-[#59443D]">
                {[
                  { label: 'Shipping Policy', slug: 'shipping' },
                  { label: 'Privacy Policy', slug: 'privacy' },
                  { label: 'Terms & Conditions', slug: 'terms' },
                  { label: 'Return Policy', slug: 'return' },
                  { label: 'Exchange Policy', slug: 'exchange' },
                ].map((pol) => (
                  <button
                    key={pol.slug}
                    type="button"
                    onClick={() => navigate(`/policy/${pol.slug}`)}
                    className="w-full text-left px-3 py-2 rounded-md hover:text-[#481322] hover:bg-[#F1DDE0]/70 transition-colors"
                  >
                    {pol.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Footer inside Drawer: Social & Owner Admin Portal */}
        <div className="px-4 py-3.5 border-t border-[#D8B66A]/35 bg-[#F1DDE0]/60 space-y-1.5">
          <a
            href={`https://www.instagram.com/${encodeURIComponent(
              ((settings.instagramHandle || '').trim() || BRAND_CONTACT.instagramHandle).replace(/^@/, '')
            )}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-3 py-2 rounded-lg text-xs font-semibold text-[#481322] hover:bg-[#E8C9CE] transition-colors flex items-center justify-between"
          >
            <span className="flex items-center gap-2 truncate">
              <Instagram className="w-4 h-4 text-[#6B1F35] shrink-0" />
              <span className="truncate">
                @{((settings.instagramHandle || '').trim() || BRAND_CONTACT.instagramHandle).replace(/^@/, '')}
              </span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#6B1F35]" />
          </a>
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="w-full px-3 py-2 rounded-lg text-xs font-semibold text-[#6B1F35] hover:bg-[#E8C9CE] transition-colors flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#6B1F35]" />
              {isAdmin ? 'Admin Dashboard (Signed In)' : 'Owner Admin Portal'}
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    </div>
  );
};
