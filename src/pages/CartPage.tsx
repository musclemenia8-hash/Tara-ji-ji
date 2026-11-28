import React, { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getPrimaryProductImage } from '../data/initialCatalog';
import { formatINR, updateDocumentMeta } from '../lib/format';

export const CartPage: React.FC = () => {
  const {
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

  useEffect(() => {
    updateDocumentMeta('My Shopping Cart – Tara Imitation Jewelry');
  }, []);

  const enrichedItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = products.find((p) => p.id === item.productId);
          return product ? { item, product } : null;
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [cart, products]
  );

  const subtotal = useMemo(
    () => enrichedItems.reduce((sum, { item, product }) => sum + (product.price ?? 0) * item.quantity, 0),
    [enrichedItems]
  );

  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const usableGuestCoupons = guestCoupons.filter(
    (c) => c.active && !c.used && new Date(c.expiresAt).getTime() > Date.now()
  );

  const handleApply = async (codeOverride?: string) => {
    const code = (codeOverride ?? couponInput).trim();
    if (!code) return;
    setCouponError(null);
    setApplying(true);
    const res = await applyCouponCode(code, cart);
    setApplying(false);
    if (!res.ok) setCouponError(res.error || 'Could not apply coupon.');
    else setCouponInput('');
  };

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-7 sm:py-11">
      <div className="mb-8 pb-5 border-b border-[#D8B66A]/35">
        <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase">Shopping Bag</p>
        <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8F0]">My Cart</h1>
      </div>

      {enrichedItems.length === 0 ? (
        <div className="rounded-2xl bg-[#F8F0E7] border border-[#D8B66A]/55 p-12 text-center shadow-[0_12px_32px_rgba(24,5,11,0.3)]">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#F1DDE0] border border-[#D8B66A]/50 flex items-center justify-center text-[#6B1F35] mb-4">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#481322]">Your Cart is Empty</h2>
          <p className="text-sm text-[#59443D] mt-2 mb-6">
            Add your preferred jewellery sets to review them here and place your order directly via WhatsApp.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-6 py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            {enrichedItems.map(({ item, product }) => {
              const img = getPrimaryProductImage(product);
              return (
                <div
                  key={product.id}
                  className="p-4 rounded-2xl bg-[#F8F0E7] border border-[#D8B66A]/50 flex gap-4 shadow-[0_10px_26px_rgba(24,5,11,0.28)]"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="w-24 h-28 rounded-xl overflow-hidden bg-[#FFF8F0] shrink-0"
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
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#59443D] tabular-nums">
                          {product.code} · {product.categoryName}
                        </p>
                        <button
                          type="button"
                          onClick={() => navigate(`/product/${product.id}`)}
                          className="mt-0.5 text-left font-serif text-lg sm:text-xl font-semibold text-[#3B2923] hover:text-[#6B1F35]"
                        >
                          {product.name}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#59443D] hover:text-[#6B1F35] p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
                      <div className="flex items-center border border-[#D8B66A]/60 rounded-lg bg-[#FFF8F0]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#481322] hover:bg-[#F1DDE0] rounded-l-lg"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-sm font-bold text-[#3B2923] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#481322] hover:bg-[#F1DDE0] rounded-r-lg"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-right tabular-nums">
                        {product.price !== null ? (
                          <>
                            <p className="text-base font-bold text-[#6B1F35]">
                              {formatINR(product.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-[#59443D]">{formatINR(product.price)} each</p>
                            )}
                          </>
                        ) : (
                          <p className="text-xs font-semibold text-[#8A611C]">Price Coming Soon</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4 rounded-2xl bg-[#F8F0E7] border border-[#D8B66A]/55 p-5 sm:p-6 space-y-5 lg:sticky lg:top-24 shadow-[0_14px_34px_rgba(24,5,11,0.32)]">
            <h2 className="font-serif text-2xl font-semibold text-[#481322]">Order Summary</h2>

            {/* Apply Coupon */}
            <div>
              <label className="block text-xs font-semibold text-[#481322] mb-1.5">
                Have a Privilege Coupon?
              </label>
              {appliedCoupon ? (
                <div className="p-3 rounded-xl bg-[#FFF8F0] border border-[#D8B66A] flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-[#481322]">
                    <Tag className="w-3.5 h-3.5 text-[#6B1F35]" />
                    {appliedCoupon.code} ({appliedCoupon.discountPercent}% OFF)
                  </span>
                  <button
                    type="button"
                    onClick={removeAppliedCoupon}
                    className="underline font-semibold text-[#6B1F35]"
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
                      className="flex-1 px-3 py-2 rounded-lg bg-[#FFF8F0] border border-[#D8B66A]/55 text-xs text-[#3B2923] focus:outline-none focus:border-[#6B1F35]"
                    />
                    <button
                      type="button"
                      disabled={applying || !couponInput.trim()}
                      onClick={() => void handleApply()}
                      className="px-4 py-2 rounded-lg bg-[#481322] text-[#FFF8F0] border border-[#D8B66A]/65 text-xs font-semibold hover:bg-[#35101D] disabled:opacity-50"
                    >
                      {applying ? '...' : 'Apply'}
                    </button>
                  </div>
                  {couponError && <p className="text-xs text-[#8A1C2E] font-medium">{couponError}</p>}
                  {usableGuestCoupons.length > 0 && (
                    <div className="text-xs text-[#59443D] flex flex-wrap gap-2">
                      <span>Saved:</span>
                      {usableGuestCoupons.map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => void handleApply(c.code)}
                          className="underline font-semibold text-[#6B1F35]"
                        >
                          {c.code} ({c.discountPercent}% OFF)
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2 text-sm pt-2 border-t border-[#D8B66A]/35">
              <div className="flex justify-between text-[#59443D]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#6B1F35] font-semibold">
                  <span>You Save</span>
                  <span className="tabular-nums">− {formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold text-[#481322] pt-2 border-t border-[#D8B66A]/35">
                <span>Final Amount</span>
                <span className="tabular-nums text-[#6B1F35]">{formatINR(finalTotal)}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => startBuyNowCart()}
                className="w-full py-3 rounded-xl bg-[#D8B66A] text-[#481322] text-sm font-bold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors shadow-sm"
              >
                Proceed to Buy Now
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="w-full py-2.5 rounded-xl bg-[#FFF8F0] border border-[#6B1F35]/35 text-[#6B1F35] text-sm font-semibold hover:bg-[#E8C9CE] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
};
