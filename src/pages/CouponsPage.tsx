import React, { useEffect, useState } from 'react';
import { Check, Copy, Gift, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, updateDocumentMeta } from '../lib/format';

export const CouponsPage: React.FC = () => {
  const { guestCoupons, canSpin, setSpinWheelOpen, notify, navigate } = useStore();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    updateDocumentMeta('My Coupons – Tara Imitation Jewelry');
  }, []);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      notify(`Coupon ${code} copied.`);
      window.setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      notify('Copy code: ' + code);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-3 sm:px-6 py-7 sm:py-11">
      <div className="mb-8 pb-5 border-b border-[#D8B66A]/35 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase">Guest Rewards</p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8F0]">
            My Coupons
          </h1>
        </div>
        {canSpin && (
          <button
            type="button"
            onClick={() => setSpinWheelOpen(true)}
            className="self-start sm:self-auto px-5 py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] inline-flex items-center gap-2 transition-colors shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Privilege Wheel</span>
          </button>
        )}
      </div>

      {guestCoupons.length === 0 ? (
        <div className="rounded-2xl bg-[#F8F0E7] border border-[#D8B66A]/55 p-10 sm:p-12 text-center shadow-[0_12px_32px_rgba(24,5,11,0.3)]">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#F1DDE0] border border-[#D8B66A]/50 flex items-center justify-center text-[#6B1F35] mb-4">
            <Gift className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#481322]">
            {canSpin ? 'Unlock a Guest Privilege Coupon' : 'No Active Coupons'}
          </h2>
          <p className="text-sm text-[#59443D] mt-2 mb-6 max-w-md mx-auto">
            {canSpin
              ? 'Try the Tara Privilege Wheel as our guest to win a single-use 5%, 7%, or 10% discount code.'
              : 'You have already used your guest spin. Watch for upcoming seasonal collections from Tara Imitation Jewelry.'}
          </p>
          {canSpin ? (
            <button
              type="button"
              onClick={() => setSpinWheelOpen(true)}
              className="px-6 py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors"
            >
              Spin &amp; Win
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors"
            >
              Continue Shopping
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {guestCoupons.map((coupon) => {
            const expired = new Date(coupon.expiresAt).getTime() < Date.now();
            const statusText = coupon.used
              ? 'Redeemed'
              : !coupon.active
                ? 'Inactive'
                : expired
                  ? 'Expired'
                  : 'Available';
            const usable = statusText === 'Available';

            return (
              <div
                key={coupon.code}
                className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_28px_rgba(24,5,11,0.28)] ${
                  usable
                    ? 'bg-[#F8F0E7] border-[#D8B66A]'
                    : 'bg-[#F1DDE0]/85 border-[#D8B66A]/40 opacity-80'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#59443D]">
                    <span className="font-bold text-[#6B1F35]">{coupon.discountPercent}% OFF</span>
                    <span aria-hidden="true">·</span>
                    <span>{statusText}</span>
                    {coupon.singleUse && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Single Use</span>
                      </>
                    )}
                  </div>
                  <p className="font-mono text-xl font-bold tracking-wider text-[#481322]">
                    {coupon.code}
                  </p>
                  <p className="text-xs text-[#59443D]">
                    Valid until {new Date(coupon.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    {coupon.minOrderAmount > 0 && ` · Min. order ${formatINR(coupon.minOrderAmount)}`}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    disabled={!usable}
                    onClick={() => void handleCopy(coupon.code)}
                    className="px-4 py-2 rounded-lg bg-[#481322] text-[#FFF8F0] border border-[#D8B66A]/65 text-xs font-semibold hover:bg-[#35101D] disabled:opacity-40 inline-flex items-center gap-1.5"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D8B66A]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#D8B66A]" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                  {usable && (
                    <button
                      type="button"
                      onClick={() => navigate('/cart')}
                      className="px-4 py-2 rounded-lg bg-[#D8B66A] text-[#481322] text-xs font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors"
                    >
                      Use in Cart
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
};
