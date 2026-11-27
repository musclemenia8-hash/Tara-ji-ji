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
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-[#796750] mb-5 flex items-center gap-2">
        <button type="button" onClick={() => navigate('/')} className="hover:text-[#49392C]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#49392C] font-medium">
          {mode === 'new-arrivals' ? 'New Arrivals' : category?.name || 'Collection'}
        </span>
      </nav>

      <div className="mb-8 pb-6 border-b border-[#DCCBB1] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          {category && (
            <p className="text-xs tracking-[0.18em] text-[#8C6A34] font-medium tabular-nums">
              {category.code}
            </p>
          )}
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#49392C]">
            {mode === 'new-arrivals' ? 'New Arrivals' : category?.name || 'Collection Not Found'}
          </h1>
          {category?.description && (
            <p className="mt-2 text-sm text-[#796750] max-w-2xl">{category.description}</p>
          )}
        </div>
        <p className="text-xs text-[#796750] tabular-nums shrink-0">
          {items.length} design{items.length === 1 ? '' : 's'}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl bg-[#F6EFE3] border border-[#DCCBB1] p-12 text-center">
          <p className="font-serif text-2xl text-[#49392C]">No designs found in this collection</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-5 px-6 py-2.5 rounded-lg bg-[#695441] text-[#F6EFE3] text-sm font-medium"
          >
            Browse All Collections
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {items.slice(0, visibleCount).map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>

          {items.length > visibleCount && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-7 py-2.5 rounded-lg bg-[#695441] text-[#F6EFE3] text-sm font-medium hover:bg-[#554233] transition-colors"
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
