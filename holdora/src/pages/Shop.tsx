import { useMemo, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { collections, getCollection, products, type CollectionSlug } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { PageHero } from '../components/common';
import { useWishlist } from '../lib/wishlist';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name';

const sorts: { value: Sort; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name A–Z' },
];

export function Shop() {
  const [params, setParams] = useSearchParams();
  const wishlist = useWishlist();

  const q = params.get('q') ?? '';
  const collection = (params.get('collection') ?? '') as CollectionSlug | '';
  const category = params.get('category') ?? '';
  const sort = (params.get('sort') as Sort) ?? 'featured';
  const onlyWishlist = params.get('wishlist') === '1';

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), []);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = products.filter((p) => {
      if (collection && p.collection !== collection) return false;
      if (category && p.category !== category) return false;
      if (onlyWishlist && !wishlist.has(p.id)) return false;
      if (term) {
        const hay = `${p.name} ${p.category} ${p.shortDescription} ${p.description}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, collection, category, sort, onlyWishlist, wishlist.ids]);

  const activeCollection = collection ? getCollection(collection) : undefined;
  const heading = onlyWishlist ? 'Your wishlist' : activeCollection ? activeCollection.name : 'Shop All';

  return (
    <>
      <PageHero
        eyebrow="Shop"
        title={heading}
        body={activeCollection?.description ?? 'Uniquely designed ID card holders, 3D printed. Browse by collection, category or search.'}
      />

      <section className="container-x py-12 lg:py-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by collection">
            <FilterChip active={!collection} onClick={() => setParam('collection', '')}>
              All collections
            </FilterChip>
            {collections.map((c) => (
              <FilterChip key={c.slug} active={collection === c.slug} onClick={() => setParam('collection', c.slug)}>
                {c.name.replace(' Collection', '')}
              </FilterChip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="sr-only" htmlFor="shop-search">Search products</label>
            <input
              id="shop-search"
              type="search"
              value={q}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder="Search products"
              className="w-56 rounded-full border border-navy/12 bg-white px-4 py-2.5 text-sm outline-none focus:border-royal focus:ring-4 focus:ring-royal/15"
            />
            <label className="sr-only" htmlFor="shop-category">Category</label>
            <select
              id="shop-category"
              value={category}
              onChange={(e) => setParam('category', e.target.value)}
              className="rounded-full border border-navy/12 bg-white px-4 py-2.5 text-sm outline-none focus:border-royal"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="shop-sort">Sort by</label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setParam('sort', e.target.value === 'featured' ? '' : e.target.value)}
              className="rounded-full border border-navy/12 bg-white px-4 py-2.5 text-sm outline-none focus:border-royal"
            >
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-navy/60" aria-live="polite">
          <span>
            {results.length} {results.length === 1 ? 'product' : 'products'}
          </span>
          {onlyWishlist && <FilterChip active onClick={() => setParam('wishlist', '')}>Wishlist only ×</FilterChip>}
          {(q || collection || category || onlyWishlist) && (
            <button
              type="button"
              onClick={() => setParams(new URLSearchParams(), { replace: true })}
              className="font-semibold text-royal underline-offset-4 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        <AnimatePresence mode="popLayout">
          {results.length > 0 ? (
            <motion.div layout className="mt-10 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ProductCard product={p} index={i} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-14 rounded-3xl border border-dashed border-navy/15 p-12 text-center"
            >
              <p className="font-display text-2xl font-semibold text-navy">No products match those filters.</p>
              <p className="mt-2 text-navy/60">Try a different search or browse all collections.</p>
              <Link to="/shop" className="btn-primary mt-6">
                Shop All
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active ? 'bg-navy text-white shadow-lg shadow-navy/20' : 'border border-navy/12 bg-white text-navy hover:border-royal hover:text-royal'
      }`}
    >
      {children}
    </button>
  );
}
