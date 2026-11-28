import React from 'react';
import { Gift } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { SideDrawer } from './components/SideDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { CartDrawer } from './components/CartDrawer';
import { SpinWheelModal } from './components/SpinWheelModal';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CouponsPage } from './pages/CouponsPage';
import { ContactPage, FaqsPage, PolicyPage } from './pages/InfoPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const StorefrontRouter: React.FC = () => {
  const { pathname, setSpinWheelOpen, toasts } = useStore();

  const renderPage = () => {
    if (pathname === '/' || pathname === '') return <HomePage />;
    if (pathname.startsWith('/product/')) {
      const id = decodeURIComponent(pathname.slice('/product/'.length));
      return <ProductDetailPage productId={id} />;
    }
    if (pathname.startsWith('/category/')) {
      const id = decodeURIComponent(pathname.slice('/category/'.length));
      return <CategoryPage categoryId={id} mode="category" />;
    }
    if (pathname === '/new-arrivals') return <CategoryPage mode="new-arrivals" />;
    if (pathname === '/wishlist') return <WishlistPage />;
    if (pathname === '/cart') return <CartPage />;
    if (pathname === '/checkout') return <CheckoutPage />;
    if (pathname === '/coupons') return <CouponsPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/faqs') return <FaqsPage />;
    if (pathname.startsWith('/policy/')) {
      const slug = decodeURIComponent(pathname.slice('/policy/'.length));
      return <PolicyPage slug={slug} />;
    }
    if (pathname === '/admin') return <AdminDashboardPage />;
    return <HomePage />;
  };

  const hideFloatingWheel = pathname.startsWith('/admin') || pathname === '/checkout';

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[#FFF8F0]">
      <Navbar />

      <div key={pathname} className="flex-1 animate-page-enter">
        {renderPage()}
      </div>

      <Footer />

      {/* Overlays & Drawers */}
      <SideDrawer />
      <SearchOverlay />
      <CartDrawer />
      <SpinWheelModal />

      {/* Non-intrusive Floating Dark Luxury Spin & Win Entry Button (Bottom-Left) */}
      {!hideFloatingWheel && (
        <button
          type="button"
          onClick={() => setSpinWheelOpen(true)}
          aria-label="Open Spin and Win Privilege Wheel"
          className="fixed bottom-[max(1.5rem,calc(env(safe-area-inset-bottom)+1rem))] left-[max(1rem,env(safe-area-inset-left))] sm:bottom-7 sm:left-6 z-40 h-11 sm:h-12 px-4 rounded-full bg-gradient-to-r from-[#481322] to-[#35101D] text-[#FFF8F0] border border-[#D8B66A] shadow-[0_10px_28px_rgba(30,6,14,0.45)] hover:bg-[#35101D] hover:scale-[1.03] transition-all duration-200 flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-[#D8B66A]"
        >
          <Gift className="w-4 h-4 text-[#D8B66A] shrink-0" />
          <span className="text-xs font-semibold tracking-wide whitespace-nowrap">Spin &amp; Win</span>
        </button>
      )}

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 w-[90vw] max-w-sm pointer-events-none"
        >
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-medium shadow-xl border text-center ${
                t.tone === 'error'
                  ? 'bg-[#F8F0E7] border-[#7A3048] text-[#481322]'
                  : 'bg-[#35101D] border-[#D8B66A]/80 text-[#FFF8F0]'
              }`}
            >
              {t.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <StorefrontRouter />
      </StoreProvider>
    </ErrorBoundary>
  );
}
