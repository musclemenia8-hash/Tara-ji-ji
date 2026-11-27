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
    <main className="max-w-4xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
      <div className="mb-8 pb-5 border-b border-[#DCCBB1] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8C6A34]">Guest Rewards</p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#49392C]">
            My Coupons
          </h1>
        </div>
        {canSpin && (
          <button
            type="button"
            onClick={() => setSpinWheelOpen(true)}
            className="self-start sm:self-auto px-5 py-2.5 rounded-lg bg-[#695441] text-[#F6EFE3] text-sm font-medium hover:bg-[#554233] inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#C3A477]" />
            <span>Open Privilege Wheel</span>
          </button>
        )}
      </div>

      {guestCoupons.length === 0 ? (
        <div className="rounded-2xl bg-[#F6EFE3] border border-[#DCCBB1] p-10 sm:p-12 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#E4D4BC] flex items-center justify-center text-[#695441] mb-4">
            <Gift className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl text-[#49392C]">
            {canSpin ? 'Unlock a Guest Privilege Coupon' : 'No Active Coupons'}
          </h2>
          <p className="text-sm text-[#796750] mt-2 mb-6 max-w-md mx-auto">
            {canSpin
              ? 'Try the Tara Privilege Wheel as our guest to win a single-use 5%, 7%, or 10% discount code.'
              : 'You have already used your guest spin. Watch for upcoming seasonal collections from Tara Imitation Jewelry.'}
          </p>
          {canSpin ? (
            <button
              type="button"
              onClick={() => setSpinWheelOpen(true)}
              className="px-6 py-2.5 rounded-lg bg-[#695441] text-[#F6EFE3] text-sm font-medium"
            >
              Spin &amp; Win
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-2.5 rounded-lg bg-[#695441] text-[#F6EFE3] text-sm font-medium"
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
                className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  usable
                    ? 'bg-[#F6EFE3] border-[#C3A477]'
                    : 'bg-[#F1E8D9]/70 border-[#DCCBB1] opacity-75'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#796750]">
                    <span className="font-semibold text-[#8C6A34]">{coupon.discountPercent}% OFF</span>
                    <span aria-hidden="true">·</span>
                    <span>{statusText}</span>
                    {coupon.singleUse && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Single Use</span>
                      </>
                    )}
                  </div>
                  <p className="font-mono text-xl font-bold tracking-wider text-[#49392C]">
                    {coupon.code}
                  </p>
                  <p className="text-xs text-[#796750]">
                    Valid until {new Date(coupon.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    {coupon.minOrderAmount > 0 && ` · Min. order ${formatINR(coupon.minOrderAmount)}`}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    disabled={!usable}
                    onClick={() => void handleCopy(coupon.code)}
                    className="px-4 py-2 rounded-lg bg-[#695441] text-[#F6EFE3] text-xs font-medium hover:bg-[#554233] disabled:opacity-40 inline-flex items-center gap-1.5"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                  {usable && (
                    <button
                      type="button"
                      onClick={() => navigate('/cart')}
                      className="px-4 py-2 rounded-lg border border-[#695441] text-[#695441] text-xs font-medium hover:bg-[#E4D4BC]"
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
