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

  // Part 8: Initially 6 categories
  const [visibleCategoryCount, setVisibleCategoryCount] = useState(6);
  // Part 10: Initially 6 Best Sellers
  const [visibleBestCount, setVisibleBestCount] = useState(6);
  // Part 12: Explore All Products filter + initially 6 products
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
      {/* Part 6 – Hero Section: Video Slider + Model/Editorial Images */}
      <HeroCarousel />

      {/* Part 7 – First Discount / Promotional Banner */}
      <PromoBanner slotIndex={1} />

      {/* Part 8 – SHOP BY CATEGORIES */}
      <section id="shop-by-categories" className="scroll-mt-20 max-w-7xl mx-auto px-3 sm:px-6 py-7 sm:py-10">
        <div className="text-center max-w-xl mx-auto mb-7 sm:mb-9">
          <p className="text-xs tracking-[0.18em] text-[#8C6A34] font-medium">Curated Collections</p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-4xl font-semibold text-[#49392C]">
            Shop by Categories
          </h2>
        </div>

        {/* 2 cards per row on mobile (3 rows = 6 cards), 3 per row on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {activeCategories.slice(0, visibleCategoryCount).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigate(`/category/${cat.id}`)}
              className="group relative rounded-xl overflow-hidden bg-[#F6EFE3] border border-[#DCCBB1] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C3A477] hover:shadow-[0_10px_28px_rgba(73,57,44,0.09)] focus-visible:outline-2 focus-visible:outline-[#C3A477]"
            >
              <div className="aspect-[4/4] sm:aspect-[4/3] bg-[#E4D4BC] overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-3 sm:p-4 bg-[#F6EFE3]">
                <p className="text-[11px] text-[#8C6A34] tabular-nums">{cat.code}</p>
                <h3 className="mt-0.5 font-serif text-base sm:text-xl font-semibold text-[#49392C] leading-snug">
                  {cat.name}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {activeCategories.length > visibleCategoryCount && (
          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={() => setVisibleCategoryCount((prev) => prev + 6)}
              className="px-7 py-2.5 rounded-lg border border-[#695441] text-[#695441] text-sm font-medium hover:bg-[#695441] hover:text-[#F6EFE3] transition-colors"
            >
              Load More Categories
            </button>
          </div>
        )}
      </section>

      {/* Part 9 – Second Discount / Promotional Banner */}
      <PromoBanner slotIndex={2} />

      {/* Part 10 – BEST SELLERS */}
      <section id="best-sellers" className="scroll-mt-20 max-w-7xl mx-auto px-3 sm:px-6 py-7 sm:py-10">
        <div className="text-center max-w-xl mx-auto mb-7 sm:mb-9">
          <p className="text-xs tracking-[0.18em] text-[#8C6A34] font-medium">Signature Pieces</p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-4xl font-semibold text-[#49392C]">
            Best Sellers
          </h2>
        </div>

        {bestSellers.length === 0 ? (
          <div className="rounded-xl bg-[#F6EFE3] border border-[#DCCBB1] p-10 text-center">
            <p className="font-serif text-xl text-[#49392C]">Owner-Curated Best Sellers Coming Soon</p>
            <p className="text-sm text-[#796750] mt-1">
              Mark your favourite designs as Best Sellers in the Admin Dashboard to feature them here.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {bestSellers.slice(0, visibleBestCount).map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>

            {bestSellers.length > visibleBestCount && (
              <div className="mt-7 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleBestCount((prev) => prev + 6)}
                  className="px-7 py-2.5 rounded-lg border border-[#695441] text-[#695441] text-sm font-medium hover:bg-[#695441] hover:text-[#F6EFE3] transition-colors"
                >
                  Load More Best Sellers
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Part 11 – Third Promotional Banner */}
      <PromoBanner slotIndex={3} />

      {/* Part 12 – EXPLORE ALL PRODUCTS */}
      <section id="explore-all-products" className="scroll-mt-20 max-w-7xl mx-auto px-3 sm:px-6 py-7 sm:py-10">
        <div className="text-center max-w-xl mx-auto mb-5 sm:mb-7">
          <p className="text-xs tracking-[0.18em] text-[#8C6A34] font-medium">Complete Catalogue</p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-4xl font-semibold text-[#49392C]">
            Explore All Products
          </h2>
        </div>

        {/* 12.1 Horizontal Scrollable Category Filter Strip */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center md:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => {
                setSelectedFilterCatId('ALL');
                setVisibleAllCount(6);
              }}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedFilterCatId === 'ALL'
                  ? 'bg-[#695441] text-[#F6EFE3]'
                  : 'bg-[#F6EFE3] text-[#796750] border border-[#DCCBB1] hover:border-[#C3A477] hover:text-[#49392C]'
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
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedFilterCatId === cat.id
                    ? 'bg-[#695441] text-[#F6EFE3]'
                    : 'bg-[#F6EFE3] text-[#796750] border border-[#DCCBB1] hover:border-[#C3A477] hover:text-[#49392C]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* 12.2 Product Grid (6 initially, 2 per row mobile, 3 desktop) */}
        {filteredAllProducts.length === 0 ? (
          <div className="rounded-xl bg-[#F6EFE3] border border-[#DCCBB1] p-10 text-center">
            <p className="font-serif text-xl text-[#49392C]">No pieces in this collection yet</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {filteredAllProducts.slice(0, visibleAllCount).map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>

            {filteredAllProducts.length > visibleAllCount && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleAllCount((prev) => prev + 6)}
                  className="px-7 py-2.5 rounded-lg bg-[#695441] text-[#F6EFE3] text-sm font-medium hover:bg-[#554233] transition-colors"
                >
                  Load More Designs ({filteredAllProducts.length - visibleAllCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Video Placement A – Premium Jewellery Film Immediately Above Customer Reviews */}
      {showcaseVideo && (
        <motion.section
          aria-label="Featured Craftsmanship Film"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-7xl mx-auto px-3 sm:px-6 py-7 sm:py-10"
        >
          <div className="rounded-2xl overflow-hidden border border-[#C9B393] bg-[#3A2C22] text-[#F6EFE3] shadow-[0_12px_34px_rgba(73,57,44,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 bg-[#1A1410] flex items-center justify-center">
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
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-gradient-to-br from-[#49392C] via-[#3E2F24] to-[#32251C] space-y-3.5">
                <p className="text-xs tracking-[0.18em] text-[#C3A477] font-medium">
                  Craftsmanship in Motion
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#F6EFE3] leading-snug">
                  Jewellery Designed to Glow Under Every Light
                </h2>
                <p className="text-sm text-[#EDE2CF]/85 leading-relaxed">
                  From carved temple motifs and uncut Polki stones to radiant American Diamond artistry and pearl accents, every piece is crafted for enduring grace.
                </p>
                {showcaseVideo.title && (
                  <p className="text-xs text-[#C3A477] pt-0.5">
                    Featured Film · {showcaseVideo.title}
                  </p>
                )}
                {showcaseVideo.productId && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${showcaseVideo.productId}`)}
                      className="px-4 py-2 rounded-lg border border-[#C3A477] text-[#F6EFE3] text-xs font-medium hover:bg-[#C3A477] hover:text-[#2D221A] transition-colors"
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

      {/* Part 14 – WHAT OUR CUSTOMERS SAY (Zero Fake Testimonials) */}
      <section aria-label="Customer Reviews" className="max-w-7xl mx-auto px-3 sm:px-6 py-7 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8C6A34] font-medium">Genuine Voices</p>
            <h2 className="mt-1 font-serif text-2xl sm:text-4xl font-semibold text-[#49392C]">
              What Our Customers Say
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setReviewFormOpen((prev) => !prev)}
            className="self-start sm:self-auto px-4 py-2 rounded-lg border border-[#B89A69] text-[#49392C] text-xs sm:text-sm font-medium hover:bg-[#E4D4BC] transition-colors inline-flex items-center gap-2"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#8C6A34]" />
            <span>Share Your Experience</span>
          </button>
        </div>

        {/* Review Submission Form (Pending Owner Approval) */}
        {reviewFormOpen && (
          <form
            onSubmit={handleSubmitReview}
            className="mb-8 p-5 sm:p-6 rounded-2xl bg-[#F6EFE3] border border-[#C3A477]/60 max-w-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#49392C]">Write a Customer Review</h3>
              <span className="text-xs text-[#796750]">Published after owner verification</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#49392C] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2 rounded-lg bg-[#EDE2CF] border border-[#D4BFA2] text-sm text-[#49392C] focus:outline-none focus:border-[#C3A477]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#49392C] mb-1">Rating</label>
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
                        fill={n <= reviewRating ? '#C3A477' : 'none'}
                        color={n <= reviewRating ? '#B89A69' : '#B89A69'}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#49392C] mb-1">Your Review</label>
              <textarea
                required
                minLength={5}
                maxLength={800}
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your honest experience with Tara Imitation Jewelry..."
                className="w-full px-3.5 py-2 rounded-lg bg-[#EDE2CF] border border-[#D4BFA2] text-sm text-[#49392C] focus:outline-none focus:border-[#C3A477]"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={submittingReview}
                className="px-5 py-2 rounded-lg bg-[#695441] text-[#F6EFE3] text-sm font-medium hover:bg-[#554233] disabled:opacity-50"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
              <button
                type="button"
                onClick={() => setReviewFormOpen(false)}
                className="px-4 py-2 text-sm text-[#796750] hover:text-[#49392C]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {approvedReviews.length === 0 ? (
          <div className="rounded-2xl bg-[#F6EFE3] border border-[#DCCBB1] px-6 py-10 text-center">
            <div className="flex items-center justify-center gap-1 mb-3 text-[#C3A477]">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4" fill="#C3A477" />
              ))}
            </div>
            <p className="font-serif text-xl sm:text-2xl text-[#49392C]">
              Verified Customer Reviews Will Appear Here
            </p>
            <p className="mt-2 text-sm text-[#796750] max-w-lg mx-auto leading-relaxed">
              At Tara Imitation Jewelry, we publish only genuine customer feedback supplied or approved by our store. Have you shopped with us? We would love to hear your thoughts.
            </p>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
            {approvedReviews.map((rev) => (
              <article
                key={rev.id}
                className="min-w-[280px] sm:min-w-[340px] max-w-[360px] snap-start p-5 sm:p-6 rounded-2xl bg-[#F6EFE3] border border-[#DCCBB1] flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C3A477] mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        fill={i < rev.rating ? '#C3A477' : 'none'}
                        color="#B89A69"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#49392C] leading-relaxed">“{rev.comment}”</p>
                </div>
                <p className="text-xs font-semibold text-[#695441] pt-3 border-t border-[#E4D4BC]">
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
