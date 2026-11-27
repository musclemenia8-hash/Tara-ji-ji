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
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
      <div className="mb-8 pb-5 border-b border-[#DCCBB1] flex items-end justify-between">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8C6A34]">Saved Designs</p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#49392C]">
            My Wishlist
          </h1>
        </div>
        <span className="text-xs text-[#796750] tabular-nums">
          {savedProducts.length} item{savedProducts.length === 1 ? '' : 's'}
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-2xl bg-[#F6EFE3] border border-[#DCCBB1] p-12 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#E4D4BC] flex items-center justify-center text-[#695441] mb-4">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl text-[#49392C]">Your Wishlist is Empty</h2>
          <p className="text-sm text-[#796750] mt-2 mb-6 max-w-md mx-auto">
            Tap the heart icon on any necklace, Rani Haar, Polki set, or Kada to save your favourite pieces for later.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-6 py-2.5 rounded-lg bg-[#695441] text-[#F6EFE3] text-sm font-medium hover:bg-[#554233] transition-colors"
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
                className="rounded-xl bg-[#ECE0CC] border border-[#D4C0A1] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-[#E4D4BC]">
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
                    className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-[#F6EFE3]/90 border border-[#DCCBB1] text-xs font-medium text-[#49392C] hover:bg-[#E4D4BC] flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[#796750] tabular-nums">
                      {prod.code} · {prod.categoryName}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${prod.id}`)}
                      className="mt-1 text-left font-serif text-lg font-semibold text-[#49392C] hover:text-[#695441] line-clamp-2"
                    >
                      {prod.name}
                    </button>
                    <p className="mt-1.5 text-sm font-semibold text-[#49392C] tabular-nums">
                      {hasPrice ? formatINR(prod.price!) : <span className="text-[#8C6A34]">Price Coming Soon</span>}
                    </p>
                  </div>

                  {hasPrice ? (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(prod.id, 1)}
                        className="py-2 px-3 rounded-lg border border-[#695441] text-[#695441] text-xs font-medium hover:bg-[#E4D4BC] flex items-center justify-center gap-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => startBuyNowSingle(prod.id, 1)}
                        className="py-2 px-3 rounded-lg bg-[#695441] text-[#F6EFE3] text-xs font-medium hover:bg-[#554233]"
                      >
                        Buy Now
                      </button>
                    </div>
                  ) : (
                    <a
                      href={buildWhatsAppInquiryUrl(prod.name, prod.code, settings.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-lg bg-[#695441] text-[#F6EFE3] text-xs font-medium hover:bg-[#554233] flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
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
