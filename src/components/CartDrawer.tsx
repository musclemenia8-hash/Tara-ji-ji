import React, { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getPrimaryProductImage } from '../data/initialCatalog';
import { formatINR } from '../lib/format';

export const CartDrawer: React.FC = () => {
  const {
    cartDrawerOpen,
    setCartDrawerOpen,
    cart,
    products,
    updateCartQty,
    removeFromCart,
    appliedCoupon,
    applyCouponCode,
    removeAppliedCoupon,
    guestCoupons,
    startBuyNowCart,
    navigate,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  const enrichedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { item, product };
      })
      .filter((x): x is { item: { productId: string; quantity: number }; product: NonNullable<typeof x>['product'] } => Boolean(x));
  }, [cart, products]);

  const subtotal = useMemo(
    () => enrichedItems.reduce((sum, { item, product }) => sum + (product.price ?? 0) * item.quantity, 0),
    [enrichedItems]
  );

  // Re-validate applied coupon on backend if cart subtotal changes
  useEffect(() => {
    if (appliedCoupon && cart.length > 0 && appliedCoupon.subtotal !== subtotal) {
      void applyCouponCode(appliedCoupon.code, cart).then((res) => {
        if (!res.ok) removeAppliedCoupon();
      });
    } else if (appliedCoupon && cart.length === 0) {
      removeAppliedCoupon();
    }
  }, [subtotal, cart, appliedCoupon, applyCouponCode, removeAppliedCoupon]);

  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const availableGuestCoupons = guestCoupons.filter(
    (c) => c.active && !c.used && new Date(c.expiresAt).getTime() > Date.now()
  );

  if (!cartDrawerOpen) return null;

  const handleApply = async (codeToApply?: string) => {
    const code = (codeToApply ?? couponInput).trim();
    if (!code) return;
    setCouponError(null);
    setApplying(true);
    const res = await applyCouponCode(code, cart);
    setApplying(false);
    if (!res.ok) {
      setCouponError(res.error || 'Invalid coupon code.');
    } else {
      setCouponInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="fixed inset-0 bg-[#220912]/65 backdrop-blur-[2px]"
        onClick={() => setCartDrawerOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md h-full bg-[#F8F0E7] border-l border-[#D8B66A]/45 shadow-2xl flex flex-col">
        {/* Header — Deep Burgundy */}
        <div className="px-5 py-4 border-b border-[#D8B66A]/35 flex items-center justify-between bg-[#481322]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D8B66A]" />
            <h2 className="font-serif text-xl font-semibold text-[#FFF8F0]">Your Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#D8B66A] hover:bg-[#6B1F35] hover:text-[#FFF8F0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {enrichedItems.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F1DDE0] border border-[#D8B66A]/45 flex items-center justify-center text-[#6B1F35] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-serif text-xl font-semibold text-[#481322] mb-1">Your bag is currently empty</p>
              <p className="text-sm text-[#59443D] mb-6">
                Explore our handcrafted Temple, Kundan, Polki, and bridal collections.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/');
                }}
                className="px-6 py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            enrichedItems.map(({ item, product }) => {
              const img = getPrimaryProductImage(product);
              return (
                <div
                  key={product.id}
                  className="flex gap-3.5 p-3 rounded-xl bg-[#FFF8F0] border border-[#D8B66A]/40 shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="w-20 h-24 rounded-lg overflow-hidden bg-[#F8F0E7] shrink-0"
                  >
                    {img && (
                      <img
                        src={img}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => navigate(`/product/${product.id}`)}
                          className="text-left text-sm font-semibold text-[#3B2923] hover:text-[#6B1F35] line-clamp-2 leading-snug"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#59443D] hover:text-[#6B1F35] p-1 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#59443D] mt-0.5 tabular-nums">{product.code}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-bold text-[#6B1F35] tabular-nums">
                        {product.price !== null ? formatINR(product.price * item.quantity) : 'Price Coming Soon'}
                      </span>
                      <div className="flex items-center border border-[#D8B66A]/60 rounded-lg bg-[#F8F0E7]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#481322] hover:bg-[#F1DDE0] rounded-l-lg"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-[#3B2923] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#481322] hover:bg-[#F1DDE0] rounded-r-lg"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Summary & Coupon */}
        {enrichedItems.length > 0 && (
          <div className="p-5 border-t border-[#D8B66A]/40 bg-[#F1DDE0]/70 space-y-4">
            {/* Apply Coupon */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#FFF8F0] border border-[#D8B66A] text-xs">
                  <div className="flex items-center gap-2 text-[#481322]">
                    <Tag className="w-3.5 h-3.5 text-[#6B1F35]" />
                    <span>
                      <strong>{appliedCoupon.code}</strong> ({appliedCoupon.discountPercent}% OFF applied)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={removeAppliedCoupon}
                    className="text-[#6B1F35] font-semibold underline hover:text-[#481322]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      className="flex-1 px-3 py-2 rounded-lg bg-[#FFF8F0] border border-[#D8B66A]/55 text-xs text-[#3B2923] placeholder:text-[#59443D]/70 focus:outline-none focus:border-[#6B1F35]"
                    />
                    <button
                      type="button"
                      disabled={applying || !couponInput.trim()}
                      onClick={() => void handleApply()}
                      className="px-4 py-2 rounded-lg bg-[#481322] text-[#FFF8F0] border border-[#D8B66A]/65 text-xs font-semibold hover:bg-[#35101D] disabled:opacity-50 transition-colors"
                    >
                      {applying ? 'Checking...' : 'Apply'}
                    </button>
                  </div>
                  {couponError && <p className="text-xs text-[#8A1C2E] font-medium">{couponError}</p>}
                  {availableGuestCoupons.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#59443D]">
                      <span>Your saved coupon:</span>
                      {availableGuestCoupons.slice(0, 2).map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => void handleApply(c.code)}
                          className="underline font-semibold text-[#6B1F35] hover:text-[#481322]"
                        >
                          {c.code} ({c.discountPercent}% OFF)
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#59443D]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#6B1F35] font-semibold">
                  <span>Coupon Savings</span>
                  <span className="tabular-nums">− {formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#481322] pt-2 border-t border-[#D8B66A]/45">
                <span>Total Amount</span>
                <span className="tabular-nums text-[#6B1F35]">{formatINR(finalTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/cart');
                }}
                className="py-2.5 rounded-lg bg-[#FFF8F0] border border-[#6B1F35]/40 text-[#6B1F35] text-xs font-semibold hover:bg-[#E8C9CE] transition-colors"
              >
                View Full Cart
              </button>
              <button
                type="button"
                onClick={() => startBuyNowCart()}
                className="py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-xs font-bold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors"
              >
                Proceed to Buy Now
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
