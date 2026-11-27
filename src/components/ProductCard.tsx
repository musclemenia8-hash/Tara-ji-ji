import React from 'react';
import { Heart, MessageCircle, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getPrimaryProductImage } from '../data/initialCatalog';
import { buildWhatsAppInquiryUrl, formatINR } from '../lib/format';
import type { Product } from '../types/store';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { navigate, isInWishlist, toggleWishlist, addToCart, startBuyNowSingle, settings } = useStore();
  const saved = isInWishlist(product.id);
  const primaryImage = getPrimaryProductImage(product);
  const hasPrice = product.price !== null && product.price > 0;

  return (
    <article className="group bg-[#ECE0CC] border border-[#D4C0A1] rounded-xl overflow-hidden flex flex-col shadow-[0_4px_16px_rgba(73,57,44,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C3A477] hover:shadow-[0_12px_28px_rgba(73,57,44,0.10)]">
      {/* Product Photograph (Strictly Primary: 1. AI Generated -> 2. Real -> 3. Model) */}
      <div className="relative aspect-[4/5] bg-[#E4D4BC] overflow-hidden">
        <button
          type="button"
          onClick={() => navigate(`/product/${product.id}`)}
          className="w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-[#C3A477]"
          aria-label={`View ${product.name}`}
        >
          {primaryImage ? (
            <img
              src={primaryImage}
              alt={product.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#796750]">
              <span className="font-serif text-lg text-[#49392C]">Tara Imitation Jewelry</span>
              <span className="text-xs mt-1">Photo Coming Soon</span>
            </div>
          )}
        </button>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-[#F6EFE3]/90 backdrop-blur-sm border border-[#DCCBB1] flex items-center justify-center text-[#49392C] hover:border-[#C3A477] transition-colors shadow-xs"
        >
          <Heart
            className="w-4 h-4 transition-transform active:scale-90"
            strokeWidth={1.75}
            fill={saved ? '#C3A477' : 'none'}
            color={saved ? '#8C6A34' : '#49392C'}
          />
        </button>
      </div>

      {/* Product Details & Actions */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <p className="text-[11px] text-[#796750] truncate tabular-nums">
            {product.code} <span aria-hidden="true">·</span> {product.categoryName}
          </p>
          <button
            type="button"
            onClick={() => navigate(`/product/${product.id}`)}
            className="mt-1 text-left font-serif text-[16px] sm:text-[18px] font-semibold text-[#49392C] hover:text-[#695441] line-clamp-2 leading-snug transition-colors"
          >
            {product.name}
          </button>
          <div className="mt-1.5">
            {hasPrice ? (
              <p className="text-sm sm:text-[15px] font-semibold text-[#49392C] tabular-nums">
                {formatINR(product.price!)}
              </p>
            ) : (
              <p className="text-xs sm:text-[13px] font-medium text-[#8C6A34]">
                Price Coming Soon
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        {hasPrice ? (
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-1">
            <button
              type="button"
              onClick={() => addToCart(product.id, 1)}
              className="py-2 px-2 rounded-lg border border-[#695441] text-[#695441] text-[11px] sm:text-xs font-medium hover:bg-[#E4D4BC]/80 transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={() => startBuyNowSingle(product.id, 1)}
              className="py-2 px-2 rounded-lg bg-[#695441] text-[#F6EFE3] text-[11px] sm:text-xs font-medium hover:bg-[#49392C] transition-colors whitespace-nowrap"
            >
              Buy Now
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => navigate(`/product/${product.id}`)}
              className="py-2 px-2 rounded-lg border border-[#C3A477] text-[#49392C] text-[11px] sm:text-xs font-medium hover:bg-[#E4D4BC]/80 transition-colors whitespace-nowrap"
            >
              View Details
            </button>
            <a
              href={buildWhatsAppInquiryUrl(product.name, product.code, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-2 rounded-lg bg-[#695441] text-[#F6EFE3] text-[11px] sm:text-xs font-medium hover:bg-[#49392C] transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Ask Price</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
};
