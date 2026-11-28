import React, { useEffect, useMemo } from 'react';
import { Heart, MessageCircle, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getPrimaryProductImage } from '../data/initialCatalog';
import { buildWhatsAppInquiryUrl, formatINR, updateDocumentMeta } from '../lib/format';

export const WishlistPage: React.FC = () => {
  const {
    wishlist,
    products,
    settings,
    toggleWishlist,
    addToCart,
    startBuyNowSingle,
    navigate,
  } = useStore();

  useEffect(() => {
    updateDocumentMeta('My Wishlist – Tara Imitation Jewelry');
  }, []);

  const savedProducts = useMemo(
    () =>
      wishlist
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [wishlist, products]
  );

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-7 sm:py-11">
      <div className="mb-8 pb-5 border-b border-[#D8B66A]/35 flex items-end justify-between">
        <div>
          <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase">Saved Designs</p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8F0]">
            My Wishlist
          </h1>
        </div>
        <span className="text-xs font-semibold text-[#E7CB8D] tabular-nums">
          {savedProducts.length} item{savedProducts.length === 1 ? '' : 's'}
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-2xl bg-[#F8F0E7] border border-[#D8B66A]/55 p-12 text-center shadow-[0_12px_32px_rgba(24,5,11,0.3)]">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#F1DDE0] border border-[#D8B66A]/50 flex items-center justify-center text-[#6B1F35] mb-4">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#481322]">Your Wishlist is Empty</h2>
          <p className="text-sm text-[#59443D] mt-2 mb-6 max-w-md mx-auto">
            Tap the heart icon on any necklace, Rani Haar, Polki set, or Kada to save your favourite pieces for later.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-6 py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors"
          >
            Explore Jewellery
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {savedProducts.map((prod) => {
            const img = getPrimaryProductImage(prod);
            const hasPrice = prod.price !== null && prod.price > 0;
            return (
              <article
                key={prod.id}
                className="rounded-xl bg-[#F8F0E7] border border-[#D8B66A]/45 overflow-hidden flex flex-col shadow-[0_10px_28px_rgba(28,5,13,0.3)]"
              >
                <div className="relative aspect-[4/5] bg-[#FFF8F0] border-b border-[#D8B66A]/25">
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${prod.id}`)}
                    className="w-full h-full block"
                  >
                    {img && (
                      <img
                        src={img}
                        alt={prod.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(prod.id)}
                    aria-label={`Remove ${prod.name} from wishlist`}
                    className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-[#481322]/90 border border-[#D8B66A]/55 text-xs font-medium text-[#FFF8F0] hover:bg-[#35101D] flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-[#D8B66A]" />
                    <span>Remove</span>
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[#59443D] tabular-nums">
                      {prod.code} · {prod.categoryName}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${prod.id}`)}
                      className="mt-1 text-left font-serif text-lg font-semibold text-[#3B2923] hover:text-[#6B1F35] line-clamp-2"
                    >
                      {prod.name}
                    </button>
                    <p className="mt-1.5 text-base font-bold text-[#6B1F35] tabular-nums">
                      {hasPrice ? formatINR(prod.price!) : <span className="text-[#8A611C] text-xs">Price Coming Soon</span>}
                    </p>
                  </div>

                  {hasPrice ? (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(prod.id, 1)}
                        className="py-2 px-3 rounded-lg bg-[#FFF8F0] border border-[#6B1F35]/40 text-[#6B1F35] text-xs font-semibold hover:bg-[#E8C9CE] flex items-center justify-center gap-1 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => startBuyNowSingle(prod.id, 1)}
                        className="py-2 px-3 rounded-lg bg-[#481322] text-[#FFF8F0] border border-[#D8B66A]/65 text-xs font-semibold hover:bg-[#6B1F35] transition-colors"
                      >
                        Buy Now
                      </button>
                    </div>
                  ) : (
                    <a
                      href={buildWhatsAppInquiryUrl(prod.name, prod.code, settings.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-lg bg-[#481322] text-[#FFF8F0] border border-[#D8B66A]/65 text-xs font-semibold hover:bg-[#6B1F35] flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#D8B66A]" />
                      <span>Ask Price on WhatsApp</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
};
