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
    <article className="group bg-[#F8F0E7] border border-[#D8B66A]/45 rounded-xl overflow-hidden flex flex-col shadow-[0_10px_28px_rgba(36,7,17,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D8B66A] hover:shadow-[0_18px_38px_rgba(28,5,13,0.42)]">
      {/* Product Photograph (Strictly Primary: 1. AI Generated -> 2. Real -> 3. Model) */}
      <div className="relative aspect-[4/5] bg-[#FFF8F0] overflow-hidden border-b border-[#D8B66A]/25">
        <button
          type="button"
          onClick={() => navigate(`/product/${product.id}`)}
          className="w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-[#D8B66A]"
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
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#59443D]">
              <span className="font-serif text-lg text-[#481322]">Tara Imitation Jewelry</span>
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
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-[#FFF8F0]/95 backdrop-blur-sm border border-[#D8B66A]/55 flex items-center justify-center text-[#481322] hover:border-[#6B1F35] transition-colors shadow-sm"
        >
          <Heart
            className="w-4 h-4 transition-transform active:scale-90"
            strokeWidth={1.75}
            fill={saved ? '#D8B66A' : 'none'}
            color={saved ? '#6B1F35' : '#481322'}
          />
        </button>
      </div>

      {/* Product Details & Actions — Champagne Ivory Surface */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[11px] text-[#59443D] truncate tabular-nums">
            {product.code} <span aria-hidden="true">·</span> {product.categoryName}
          </p>
          <button
            type="button"
            onClick={() => navigate(`/product/${product.id}`)}
            className="mt-1 text-left font-serif text-[16px] sm:text-[18px] font-semibold text-[#3B2923] hover:text-[#6B1F35] line-clamp-2 leading-snug transition-colors"
          >
            {product.name}
          </button>
          <div className="mt-1.5">
            {hasPrice ? (
              <p className="text-[15px] sm:text-base font-bold text-[#6B1F35] tabular-nums">
                {formatINR(product.price!)}
              </p>
            ) : (
              <p className="text-xs sm:text-[13px] font-semibold text-[#8A611C]">
                Price Coming Soon
              </p>
            )}
          </div>
        </div>

        {/* Actions: Secondary Champagne/Burgundy + Dark Luxury Burgundy */}
        {hasPrice ? (
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-1">
            <button
              type="button"
              onClick={() => addToCart(product.id, 1)}
              className="py-2 px-2 rounded-lg bg-[#FFF8F0] border border-[#6B1F35]/40 text-[#6B1F35] text-[11px] sm:text-xs font-semibold hover:bg-[#E8C9CE] hover:border-[#6B1F35] transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={() => startBuyNowSingle(product.id, 1)}
              className="py-2 px-2 rounded-lg bg-[#481322] text-[#FFF8F0] border border-[#D8B66A]/65 text-[11px] sm:text-xs font-semibold hover:bg-[#6B1F35] transition-colors whitespace-nowrap"
            >
              Buy Now
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => navigate(`/product/${product.id}`)}
              className="py-2 px-2 rounded-lg bg-[#FFF8F0] border border-[#6B1F35]/40 text-[#481322] text-[11px] sm:text-xs font-semibold hover:bg-[#E8C9CE] transition-colors whitespace-nowrap"
            >
              View Details
            </button>
            <a
              href={buildWhatsAppInquiryUrl(product.name, product.code, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-2 rounded-lg bg-[#481322] text-[#FFF8F0] border border-[#D8B66A]/65 text-[11px] sm:text-xs font-semibold hover:bg-[#6B1F35] transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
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
