import React, { useState } from 'react';
import { Check, Copy, Gift, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const WHEEL_SEGMENTS = [
  { label: '5% OFF', sub: 'Privilege', fill: '#E4D4BC', text: '#49392C' },
  { label: 'Try Again', sub: 'One More Turn', fill: '#F6EFE3', text: '#796750' },
  { label: '7% OFF', sub: 'Privilege', fill: '#D5BA8A', text: '#49392C' },
  { label: 'No Discount', sub: 'This Time', fill: '#F1E8D9', text: '#796750' },
  { label: '10% OFF', sub: 'Grand Privilege', fill: '#C3A477', text: '#49392C' },
];

export const SpinWheelModal: React.FC = () => {
  const {
    spinWheelOpen,
    setSpinWheelOpen,
    guestId,
    canSpin,
    guestCoupons,
    refreshGuestCoupons,
    navigate,
    notify,
  } = useStore();

  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [wonCode, setWonCode] = useState<string | null>(null);
  const [wonPercent, setWonPercent] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!spinWheelOpen) return null;

  const latestCoupon = guestCoupons[0] || null;
  const sliceAngle = 360 / WHEEL_SEGMENTS.length;

  const handleSpin = async () => {
    if (spinning || !canSpin) return;
    setErrorMsg(null);
    setResultMsg(null);
    setSpinning(true);

    try {
      const res = await fetch('/api/coupons/spin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guestId }),
      });
      const data = await res.json();

      if (!res.ok) {
        setSpinning(false);
        setErrorMsg(data.error || 'Unable to spin right now.');
        await refreshGuestCoupons();
        return;
      }

      const targetIndex = Number(data.segmentIndex) || 0;
      const segmentCenter = targetIndex * sliceAngle + sliceAngle / 2;
      // Align segment center to top pointer (0 deg / 360 deg) with 5 full rotations
      const extraSpins = 360 * 5;
      const currentMod = rotation % 360;
      const deltaToTop = (360 - segmentCenter - currentMod + 360) % 360;
      const finalRotation = rotation + extraSpins + deltaToTop;

      setRotation(finalRotation);

      window.setTimeout(async () => {
        setSpinning(false);
        if (data.coupon) {
          setWonCode(data.coupon.code);
          setWonPercent(data.coupon.discountPercent);
          setResultMsg(`Congratulations! You unlocked ${data.coupon.discountPercent}% OFF your order.`);
        } else if (data.retry) {
          setResultMsg('Try Again! You have another complimentary spin.');
        } else {
          setResultMsg('No discount this time. Thank you for visiting Tara Imitation Jewelry.');
        }
        await refreshGuestCoupons();
      }, 4200);
    } catch {
      setSpinning(false);
      setErrorMsg('Connection issue while spinning. Please try again.');
    }
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      notify(`Coupon ${code} copied to clipboard.`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      notify('Copy the code manually: ' + code);
    }
  };

  const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Spin and Win Privilege Wheel">
      <div
        className="fixed inset-0 bg-[#49392C]/55 backdrop-blur-[2px]"
        onClick={() => !spinning && setSpinWheelOpen(false)}
      />

      <div className="relative z-10 w-full max-w-md bg-[#F6EFE3] border border-[#C3A477]/60 rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#F1E8D9] border-b border-[#DCCBB1] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-[#8C6A34]" />
            <h2 className="font-serif text-xl font-semibold text-[#49392C]">
              Tara Privilege Wheel
            </h2>
          </div>
          <button
            type="button"
            disabled={spinning}
            onClick={() => setSpinWheelOpen(false)}
            aria-label="Close wheel"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#49392C] hover:bg-[#E4D4BC] disabled:opacity-40"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col items-center text-center">
          <p className="text-xs sm:text-sm text-[#796750] mb-5 max-w-xs">
            Spin once as our guest for a single-use privilege coupon of 5%, 7%, or 10% off your order.
          </p>

          {/* Champagne Gold Wheel */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 mb-5">
            {/* Elegant Top Pointer */}
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20">
              <svg width="24" height="28" viewBox="0 0 24 28" aria-hidden="true">
                <path d="M12 27L2 6C2 3 6 1 12 1C18 1 22 3 22 6L12 27Z" fill="#695441" stroke="#F6EFE3" strokeWidth="1.5" />
                <circle cx="12" cy="7" r="2.5" fill="#C3A477" />
              </svg>
            </div>

            <div
              className="w-full h-full rounded-full p-1.5 bg-gradient-to-br from-[#D4B47B] via-[#C3A477] to-[#8C6A34] shadow-lg"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: spinning ? 'transform 4.1s cubic-bezier(0.12, 0.82, 0.14, 1)' : 'none',
              }}
            >
              <svg viewBox="0 0 240 240" className="w-full h-full rounded-full">
                {WHEEL_SEGMENTS.map((seg, i) => {
                  const startAngle = i * sliceAngle;
                  const endAngle = startAngle + sliceAngle;
                  const start = polarToCartesian(120, 120, 118, startAngle);
                  const end = polarToCartesian(120, 120, 118, endAngle);
                  const largeArc = sliceAngle > 180 ? 1 : 0;
                  const d = `M 120 120 L ${start.x} ${start.y} A 118 118 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
                  const midAngle = startAngle + sliceAngle / 2;
                  const textPos = polarToCartesian(120, 120, 74, midAngle);

                  return (
                    <g key={seg.label}>
                      <path d={d} fill={seg.fill} stroke="#B89A69" strokeWidth="1.2" />
                      <g transform={`translate(${textPos.x}, ${textPos.y}) rotate(${midAngle})`}>
                        <text
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill={seg.text}
                          fontSize="11.5"
                          fontWeight="700"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {seg.label}
                        </text>
                        <text
                          y="13"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill={seg.text}
                          fontSize="7.5"
                          opacity="0.8"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {seg.sub}
                        </text>
                      </g>
                    </g>
                  );
                })}
                {/* Center Medallion */}
                <circle cx="120" cy="120" r="22" fill="#695441" stroke="#F6EFE3" strokeWidth="2.5" />
                <text
                  x="120"
                  y="121"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#F6EFE3"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="Cormorant Garamond, serif"
                >
                  TARA
                </text>
              </svg>
            </div>
          </div>

          {/* Feedback / Result */}
          {errorMsg && <p className="text-xs text-[#7D3B2E] mb-3">{errorMsg}</p>}
          {resultMsg && (
            <p className="text-sm font-medium text-[#49392C] mb-3 leading-snug">{resultMsg}</p>
          )}

          {/* Winning Coupon Box */}
          {(wonCode || (!canSpin && latestCoupon)) && (
            <div className="w-full p-3.5 rounded-xl bg-[#EDE2CF] border border-[#C3A477] mb-4 flex items-center justify-between gap-2">
              <div className="text-left">
                <p className="text-[11px] text-[#796750]">
                  {(wonPercent || latestCoupon?.discountPercent)}% OFF Single-Use Code
                </p>
                <p className="font-mono text-sm font-bold tracking-wider text-[#49392C]">
                  {wonCode || latestCoupon?.code}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleCopy(wonCode || latestCoupon!.code)}
                className="px-3 py-1.5 rounded-lg bg-[#695441] text-[#F6EFE3] text-xs font-medium flex items-center gap-1.5 hover:bg-[#554233] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          )}

          {/* Primary Action */}
          {canSpin ? (
            <button
              type="button"
              disabled={spinning}
              onClick={() => void handleSpin()}
              className="w-full py-3 rounded-xl bg-[#695441] text-[#F6EFE3] text-sm font-semibold hover:bg-[#554233] disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#C3A477]" />
              <span>{spinning ? 'Spinning...' : 'Spin the Wheel'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSpinWheelOpen(false);
                navigate('/coupons');
              }}
              className="w-full py-3 rounded-xl border border-[#695441] text-[#695441] text-sm font-semibold hover:bg-[#E4D4BC]/80 transition-colors"
            >
              View My Saved Coupons
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
