import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { formatPrice, getCollection, getProduct, products } from '../data/products';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';
import { ShareBar } from '../components/ShareBar';
import { Reveal } from '../components/common';
import { useWishlist } from '../lib/wishlist';
import { NotFound } from './NotFound';

const views = [
  { label: 'Front view', scale: 1, origin: 'center' },
  { label: 'Angled view', scale: 1.15, origin: 'left center' },
  { label: 'Detail view', scale: 1.5, origin: 'center 40%' },
] as const;

export function ProductDetail() {
  const { id = '' } = useParams();
  const product = getProduct(id);
  const reduce = useReducedMotion();
  const wishlist = useWishlist();
  const [view, setView] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);

  if (!product) return <NotFound />;

  const collection = getCollection(product.collection);
  const related = products.filter((p) => p.collection === product.collection && p.id !== product.id).slice(0, 3);
  const fallbackRelated = products.filter((p) => p.id !== product.id && !related.includes(p)).slice(0, 3 - related.length);
  const relatedAll = [...related, ...fallbackRelated];
  const color = product.colors[colorIdx];
  const saved = wishlist.has(product.id);

  return (
    <>
      <nav aria-label="Breadcrumb" className="container-x pt-8 text-sm text-navy/55">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link to="/" className="hover:text-royal">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/shop" className="hover:text-royal">Shop</Link></li>
          {collection && (
            <>
              <li aria-hidden="true">/</li>
              <li><Link to={`/shop?collection=${collection.slug}`} className="hover:text-royal">{collection.name}</Link></li>
            </>
          )}
          <li aria-hidden="true">/</li>
          <li className="text-navy" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <section className="container-x grid gap-12 py-10 lg:grid-cols-12 lg:py-14">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-35px_rgba(10,26,79,0.45)]">
            <motion.div
              key={view}
              className="h-full w-full"
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: views[view].scale }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: views[view].origin }}
            >
              <ProductVisual product={product} className="h-full w-full" />
            </motion.div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3" role="group" aria-label="Concept views">
            {views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setView(i)}
                aria-pressed={view === i}
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl ring-2 transition ${
                  view === i ? 'ring-royal' : 'ring-transparent hover:ring-navy/15'
                }`}
              >
                <ProductVisual product={product} className="h-full w-full" showLabel={false} />
                <span className="absolute inset-x-0 bottom-0 bg-navy/60 py-1 text-center text-[11px] font-semibold text-white">
                  {v.label}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-navy/50">Concept views for presentation. Replace with product photography when available.</p>
        </div>

        {/* Info */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">{product.category}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-navy sm:text-5xl">{product.name}</h1>
            <p className="mt-3 text-sm font-medium text-navy/55">{collection?.name}</p>
            <p className="mt-6 text-base leading-relaxed text-navy/70">{product.description}</p>

            <p className="mt-8 font-display text-3xl font-semibold text-navy" title="Demonstration price">
              {formatPrice(product.price)}
              <span className="ml-3 align-middle text-xs font-medium uppercase tracking-wider text-navy/45">Demo price</span>
            </p>

            <div className="mt-8">
              <p className="text-sm font-semibold text-navy">
                Colour: <span className="font-normal text-navy/65">{color.name}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-label="Colour">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    role="radio"
                    aria-checked={colorIdx === i}
                    aria-label={c.name}
                    onClick={() => setColorIdx(i)}
                    className={`h-10 w-10 rounded-full ring-offset-2 transition ${
                      colorIdx === i ? 'ring-2 ring-royal' : 'ring-1 ring-navy/15'
                    }`}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/contact?product=${encodeURIComponent(product.name)}`} className="btn-primary shine-btn px-7 py-3.5">
                Enquire about this product
              </Link>
              <button
                type="button"
                onClick={() => wishlist.toggle(product.id)}
                aria-pressed={saved}
                className="btn-ghost px-6 py-3.5"
              >
                {saved ? 'Saved to wishlist' : 'Save to wishlist'}
              </button>
            </div>

            <div className="mt-8">
              <ShareBar title={`${product.name} — HOLDORA`} description={product.shortDescription} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Specs */}
      <section className="container-x grid gap-12 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="text-2xl font-bold text-navy">Product details</h2>
            <dl className="mt-6 divide-y divide-navy/10 rounded-3xl border border-navy/10 bg-white">
              <Row label="Collection" value={collection?.name ?? '—'} />
              <Row label="Category" value={product.category} />
              <Row label="Dimensions" value={product.dimensions} />
              <Row label="Material" value={product.material} />
              <Row
                label="Customisation"
                value={product.customisable ? 'Available — confirmed per enquiry' : 'Not currently available for this design'}
              />
              {product.specs.map((s) => (
                <Row key={s.label} label={s.label} value={s.value} />
              ))}
            </dl>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-navy p-8 text-white">
              <h2 className="text-xl font-bold">Need something specific?</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Ask about colours, personalisation or bulk enquiries. Specifications shown here are demonstration values
                until they are confirmed.
              </p>
              <Link to={`/contact?product=${encodeURIComponent(product.name)}`} className="btn-primary mt-6 w-full">
                Send an enquiry
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="bg-mist py-20">
        <div className="container-x">
          <h2 className="text-3xl font-bold text-navy">You may also like</h2>
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedAll.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-3 gap-4 px-6 py-4 text-sm">
      <dt className="font-semibold text-navy">{label}</dt>
      <dd className="col-span-2 text-navy/70">{value}</dd>
    </div>
  );
}
