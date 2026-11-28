import React, { useEffect, useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { updateDocumentMeta } from '../lib/format';

export const CategoryPage: React.FC<{ categoryId?: string; mode?: 'category' | 'new-arrivals' }> = ({
  categoryId,
  mode = 'category',
}) => {
  const { categories, products, navigate } = useStore();
  const [visibleCount, setVisibleCount] = useState(6);

  const category = useMemo(() => {
    if (mode === 'new-arrivals' || !categoryId) return null;
    return categories.find((c) => c.id === categoryId || c.slug === categoryId) || null;
  }, [categories, categoryId, mode]);

  const items = useMemo(() => {
    const active = products.filter((p) => p.active).sort((a, b) => a.sortOrder - b.sortOrder);
    if (mode === 'new-arrivals') return active.filter((p) => p.isNewArrival);
    if (!category) return [];
    return active.filter((p) => p.categoryId === category.id);
  }, [products, category, mode]);

  useEffect(() => {
    setVisibleCount(6);
    if (mode === 'new-arrivals') {
      updateDocumentMeta('New Arrivals – Tara Imitation Jewelry');
    } else if (category) {
      updateDocumentMeta(
        `${category.name} (${category.code}) – Tara Imitation Jewelry`,
        category.description
      );
    }
  }, [category, mode]);

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-7 sm:py-11">
      <nav aria-label="Breadcrumb" className="text-xs text-[#E8C9CE] mb-5 flex items-center gap-2">
        <button type="button" onClick={() => navigate('/')} className="hover:text-[#D8B66A] transition-colors">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#FFF8F0] font-semibold">
          {mode === 'new-arrivals' ? 'New Arrivals' : category?.name || 'Collection'}
        </span>
      </nav>

      <div className="mb-8 pb-6 border-b border-[#D8B66A]/35 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          {category && (
            <p className="text-xs tracking-[0.22em] text-[#D8B66A] font-semibold uppercase tabular-nums">
              {category.code}
            </p>
          )}
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8F0]">
            {mode === 'new-arrivals' ? 'New Arrivals' : category?.name || 'Collection Not Found'}
          </h1>
          {category?.description && (
            <p className="mt-2.5 text-sm text-[#F1DDE0] max-w-2xl leading-relaxed">{category.description}</p>
          )}
        </div>
        <p className="text-xs font-semibold text-[#E7CB8D] tabular-nums shrink-0">
          {items.length} design{items.length === 1 ? '' : 's'}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl bg-[#F8F0E7] border border-[#D8B66A]/55 p-12 text-center shadow-[0_12px_32px_rgba(24,5,11,0.3)]">
          <p className="font-serif text-2xl font-semibold text-[#481322]">No designs found in this collection</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-5 px-6 py-2.5 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors"
          >
            Browse All Collections
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {items.slice(0, visibleCount).map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>

          {items.length > visibleCount && (
            <div className="mt-9 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-7 py-3 rounded-lg bg-[#D8B66A] text-[#481322] text-sm font-semibold hover:bg-[#B99146] hover:text-[#FFF8F0] transition-colors shadow-sm"
              >
                Load More Designs
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
};
