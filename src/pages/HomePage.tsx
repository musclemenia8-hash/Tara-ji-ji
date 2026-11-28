import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquarePlus, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HeroCarousel } from '../components/HeroCarousel';
import { PromoBanner } from '../components/PromoBanner';
import { ProductCard } from '../components/ProductCard';
import { LuxuryVideoPlayer } from '../components/LuxuryVideoPlayer';
import { isSafeMediaUrl, updateDocumentMeta } from '../lib/format';

export const HomePage: React.FC = () => {
  const { categories, products, reviews, settings, navigate, submitReview } = useStore();

  // Initially 6 categories
  const [visibleCategoryCount, setVisibleCategoryCount] = useState(6);
  // Initially 6 Best Sellers
  const [visibleBestCount, setVisibleBestCount] = useState(6);
  // Explore All Products filter + initially 6 products
  const [selectedFilterCatId, setSelectedFilterCatId] = useState<string>('ALL');
  const [visibleAllCount, setVisibleAllCount] = useState(6);

  // Customer Review submission modal
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    updateDocumentMeta(
      'Tara Imitation Jewelry – Premium Indian Artificial Jewellery',
      'Explore handcrafted Temple, Kundan, Polki, Rani Haar, Choker, Bangles, and American Diamond imitation jewellery by Tara Imitation Jewelry.'
    );
  }, []);

  const activeCategories = useMemo(
    () => categories.filter((c) => c.active).sort((a, b) => a.sortOrder - b.sortOrder),
    [categories]
  );

  const activeProducts = useMemo(
    () => products.filter((p) => p.active).sort((a, b) => a.sortOrder - b.sortOrder),
    [products]
  );

  const bestSellers = useMemo(
    () => activeProducts.filter((p) => p.isBestSeller),
    [activeProducts]
  );

  const filteredAllProducts = useMemo(() => {
    if (selectedFilterCatId === 'ALL') return activeProducts;
    return activeProducts.filter((p) => p.categoryId === selectedFilterCatId);
  }, [activeProducts, selectedFilterCatId]);

  const approvedReviews = useMemo(() => reviews.filter((r) => r.approved), [reviews]);

  // Video Placement A (Above Reviews): strictly uses the first Hero video (different from Footer video)
  const showcaseVideo = useMemo(() => {
    const validVideos = (settings.heroVideos || [])
      .filter((v) => isSafeMediaUrl(v.url))
      .sort((a, b) => a.sortOrder - b.sortOrder);
    return validVideos[0] || null;
  }, [settings.heroVideos]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewerName.trim().length < 2 || reviewComment.trim().length < 5) return;
    setSubmittingReview(true);
    try {
      await submitReview({
        productId: null,
        customerName: reviewerName.trim(),
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      setReviewerName('');
      setReviewRating(5);
      setReviewComment('');
      setReviewFormOpen(false);
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <main>
      {/* Hero Section: Video Slider + Model/Editorial Images */}
      <HeroCarousel />

      {/* First Promotional Banner — Wine Burgundy & Primary Gold */}
      <PromoBanner slotIndex={1} />

      {/* SHOP BY CATEGORIES — Royal Burgundy Canvas with Champagne Ivory Cards */}
      <section id="shop-by-categories" className="scroll-mt-20 max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase">
            Curated Collections
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8F0]">
            Shop by Categories
          </h2>
          <div className="mt-3 mx-auto w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#D8B66A] to-transparent" aria-hidden="true" />
        </div>

        {/* 2 cards per row on mobile, 3 per row on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {activeCategories.slice(0, visibleCategoryCount).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigate(`/category/${cat.id}`)}
              className="group relative rounded-xl overflow-hidden bg-[#F8F0E7] border border-[#D8B66A]/50 text-left shadow-[0_10px_28px_rgba(32,6,15,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D8B66A] hover:shadow-[0_18px_38px_rgba(24,5,11,0.42)] focus-visible:outline-2 focus-visible:outline-[#D8B66A]"
            >
              <div className="aspect-[4/4] sm:aspect-[4/3] bg-[#FFF8F0] overflow-hidden border-b border-[#D8B66A]/25">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-3 sm:p-4 bg-[#F8F0E7]">
                <p className="text-[11px] font-semibold text-[#6B1F35] tracking-[0.06em] tabular-nums">
                  {cat.code}
                </p>
                <h3 className="mt-0.5 font-serif text-base sm:text-xl font-semibold text-[#481322] group-hover:text-[#6B1F35] leading-snug transition-colors">
                  {cat.name}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {activeCategories.length > visibleCategoryCount && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setVisibleCategoryCount((prev) => prev + 6)}
              className="px-7 py-3 rounded-lg bg-[#481322] text-[#FFF8F0] border border-[#D8B66A] text-sm font-semibold hover:bg-[#35101D] hover:text-[#E7CB8D] transition-colors shadow-sm"
            >
              Load More Categories
            </button>
          </div>
        )}
      </section>

      {/* Second Promotional Banner — Soft Rose / Blush Luxury Contrast */}
      <PromoBanner slotIndex={2} />

      {/* BEST SELLERS — Subtle Wine Burgundy Tonal Band for Distinct Section Rhythm */}
      <section
        id="best-sellers"
        className="scroll-mt-20 bg-[#54162A]/75 border-y border-[#D8B66A]/25 py-10 sm:py-14 my-4"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
            <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase">
              Signature Pieces
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#FFF8F0]">
              Best Sellers
            </h2>
            <div className="mt-3 mx-auto w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#D8B66A] to-transparent" aria-hidden="true" />
          </div>

          {bestSellers.length === 0 ? (
            <div className="rounded-xl bg-[#F8F0E7] border border-[#D8B66A]/50 p-10 text-center">
              <p className="font-serif text-xl text-[#481322]">Owner-Curated Best Sellers Coming Soon</p>
              <p className="text-sm text-[#59443D] mt-1">
                Mark your favourite designs as Best Sellers in the Admin Dashboard to feature them here.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
                {bestSellers.slice(0, visibleBestCount).map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>

              {bestSellers.length > visibleBestCount && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleBestCount((prev) => prev + 6)}
                    className="px-7 py-3 rounded-lg bg-[#F8F0E7] text-[#6B1F35] text-sm font-semibold hover:bg-[#E8C9CE] transition-colors shadow-sm"
                  >
                    Load More Best Sellers
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Third Promotional Banner — Deep Burgundy & Champagne Ivory CTA */}
      <PromoBanner slotIndex={3} />

      {/* EXPLORE ALL PRODUCTS — Royal Burgundy Canvas with Interactive Gold/Wine Filter Strip */}
      <section id="explore-all-products" className="scroll-mt-20 max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
          <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase">
            Complete Catalogue
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8F0]">
            Explore All Products
          </h2>
          <div className="mt-3 mx-auto w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#D8B66A] to-transparent" aria-hidden="true" />
        </div>

        {/* Horizontal Scrollable Category Filter Strip */}
        <div className="mb-7 sm:mb-9">
          <div className="flex items-center md:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => {
                setSelectedFilterCatId('ALL');
                setVisibleAllCount(6);
              }}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                selectedFilterCatId === 'ALL'
                  ? 'bg-[#D8B66A] text-[#481322] shadow-sm'
                  : 'bg-[#481322]/75 text-[#F1DDE0] border border-[#D8B66A]/35 hover:border-[#D8B66A] hover:text-[#FFF8F0]'
              }`}
            >
              All ({activeProducts.length})
            </button>

            {activeCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedFilterCatId(cat.id);
                  setVisibleAllCount(6);
                }}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedFilterCatId === cat.id
                    ? 'bg-[#D8B66A] text-[#481322] shadow-sm'
                    : 'bg-[#481322]/75 text-[#F1DDE0] border border-[#D8B66A]/35 hover:border-[#D8B66A] hover:text-[#FFF8F0]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredAllProducts.length === 0 ? (
          <div className="rounded-xl bg-[#F8F0E7] border border-[#D8B66A]/50 p-10 text-center">
            <p className="font-serif text-xl text-[#481322]">No pieces in this collection yet</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
              {filteredAllProducts.slice(0, visibleAllCount).map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>

            {filteredAllProducts.length > visibleAllCount && (
              <div className="mt-9 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleAllCount((prev) => prev + 6)}
                  className="px-7 py-3 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors shadow-[0_8px_22px_rgba(28,5,13,0.3)]"
                >
                  Load More Designs ({filteredAllProducts.length - visibleAllCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Video Placement A – Featured Craftsmanship Film Above Customer Reviews */}
      {showcaseVideo && (
        <motion.section
          id="craftsmanship-film"
          aria-label="Featured Craftsmanship Film"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-20 max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12"
        >
          <div className="rounded-2xl overflow-hidden border border-[#D8B66A]/50 bg-[#35101D] text-[#FFF8F0] shadow-[0_18px_46px_rgba(24,5,11,0.42)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 bg-[#220912] flex items-center justify-center">
                <LuxuryVideoPlayer
                  src={showcaseVideo.url}
                  poster={showcaseVideo.posterUrl}
                  title={showcaseVideo.title || 'Tara Imitation Jewelry Showcase Film'}
                  autoPlay
                  muted
                  loop
                  lazyLoad
                  showNativeControls
                  preload="metadata"
                  className="w-full"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-gradient-to-br from-[#481322] via-[#3F101E] to-[#35101D] border-t lg:border-t-0 lg:border-l border-[#D8B66A]/25 space-y-4">
                <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase">
                  Craftsmanship in Motion
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#FFF8F0] leading-snug">
                  Jewellery Designed to Glow Under Every Light
                </h2>
                <p className="text-sm text-[#F1DDE0] leading-relaxed">
                  From carved temple motifs and uncut Polki stones to radiant American Diamond artistry and pearl accents, every piece is crafted for enduring grace.
                </p>
                {showcaseVideo.title && (
                  <p className="text-xs text-[#E7CB8D] pt-0.5">
                    Featured Film · {showcaseVideo.title}
                  </p>
                )}
                {showcaseVideo.productId && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${showcaseVideo.productId}`)}
                      className="px-5 py-2.5 rounded-lg bg-[#35101D] border border-[#D8B66A] text-[#FFF8F0] text-xs font-semibold hover:bg-[#D8B66A] hover:text-[#481322] transition-colors"
                    >
                      View Featured Jewellery
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* WHAT OUR CUSTOMERS SAY — Champagne Ivory & Soft Rose Review Cards on Royal Burgundy */}
      <section aria-label="Customer Reviews" className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase">
              Genuine Voices
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8F0]">
              What Our Customers Say
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setReviewFormOpen((prev) => !prev)}
            className="self-start sm:self-auto px-4 py-2.5 rounded-lg bg-[#F8F0E7] text-[#6B1F35] text-xs sm:text-sm font-semibold hover:bg-[#E8C9CE] transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#6B1F35]" />
            <span>Share Your Experience</span>
          </button>
        </div>

        {/* Review Submission Form (Pending Owner Approval) */}
        {reviewFormOpen && (
          <form
            onSubmit={handleSubmitReview}
            className="mb-8 p-5 sm:p-6 rounded-2xl bg-[#F8F0E7] border border-[#D8B66A]/65 max-w-2xl space-y-4 shadow-[0_14px_34px_rgba(24,5,11,0.34)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-xl font-semibold text-[#481322]">Write a Customer Review</h3>
              <span className="text-xs text-[#59443D]">Published after owner verification</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#481322] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8F0] border border-[#D8B66A]/55 text-sm text-[#3B2923] placeholder:text-[#59443D]/60 focus:outline-none focus:border-[#6B1F35]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#481322] mb-1">Rating</label>
                <div className="flex items-center gap-1.5 py-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setReviewRating(n)}
                      aria-label={`Rate ${n} stars`}
                      className="p-1"
                    >
                      <Star
                        className="w-5 h-5"
                        fill={n <= reviewRating ? '#D8B66A' : 'none'}
                        color="#B99146"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#481322] mb-1">Your Review</label>
              <textarea
                required
                minLength={5}
                maxLength={800}
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your honest experience with Tara Imitation Jewelry..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8F0] border border-[#D8B66A]/55 text-sm text-[#3B2923] placeholder:text-[#59443D]/60 focus:outline-none focus:border-[#6B1F35]"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={submittingReview}
                className="px-5 py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] disabled:opacity-50 transition-colors"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
              <button
                type="button"
                onClick={() => setReviewFormOpen(false)}
                className="px-4 py-2 text-sm text-[#59443D] hover:text-[#481322] font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {approvedReviews.length === 0 ? (
          <div className="rounded-2xl bg-[#F8F0E7] border border-[#D8B66A]/55 px-6 py-11 text-center shadow-[0_12px_32px_rgba(24,5,11,0.3)]">
            <div className="flex items-center justify-center gap-1 mb-3 text-[#B99146]">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4" fill="#D8B66A" color="#B99146" />
              ))}
            </div>
            <p className="font-serif text-2xl sm:text-[26px] font-semibold text-[#481322]">
              Verified Customer Reviews Will Appear Here
            </p>
            <p className="mt-2.5 text-sm text-[#59443D] max-w-lg mx-auto leading-relaxed">
              At Tara Imitation Jewelry, we publish only genuine customer feedback supplied or approved by our store. Have you shopped with us? We would love to hear your thoughts.
            </p>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
            {approvedReviews.map((rev, idx) => (
              <article
                key={rev.id}
                className={`min-w-[280px] sm:min-w-[340px] max-w-[360px] snap-start p-5 sm:p-6 rounded-2xl border border-[#D8B66A]/55 shadow-[0_10px_28px_rgba(24,5,11,0.28)] flex flex-col justify-between gap-4 ${
                  idx % 2 === 1 ? 'bg-[#F1DDE0]' : 'bg-[#F8F0E7]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        fill={i < rev.rating ? '#D8B66A' : 'none'}
                        color="#B99146"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#3B2923] leading-relaxed">“{rev.comment}”</p>
                </div>
                <p className="text-xs font-semibold text-[#481322] pt-3 border-t border-[#D8B66A]/35">
                  {rev.customerName}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
