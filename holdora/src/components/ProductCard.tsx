import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { formatPrice, getCollection, type Product } from '../data/products';
import { ProductVisual } from './ProductVisual';
import { useWishlist } from '../lib/wishlist';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const reduce = useReducedMotion();
  const wishlist = useWishlist();
  const saved = wishlist.has(product.id);
  const collection = getCollection(product.collection);

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-navy/8 bg-white shadow-[0_1px_0_rgba(10,26,79,0.04),0_20px_50px_-30px_rgba(10,26,79,0.25)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(47,107,255,0.45)]"
    >
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden" aria-label={`View ${product.name}`}>
        <motion.div
          className="h-full w-full"
          whileHover={reduce ? undefined : { scale: 1.06 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProductVisual product={product} className="h-full w-full" />
        </motion.div>
        {product.trending && (
          <span className="absolute left-4 top-4 rounded-full bg-navy px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            Trending
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={() => wishlist.toggle(product.id)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full backdrop-blur transition ${
          saved ? 'bg-royal text-white' : 'bg-white/85 text-navy hover:text-royal'
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">{product.category}</span>
          {collection && <span className="text-xs text-navy/50">{collection.name.replace(' Collection', '')}</span>}
        </div>
        <h3 className="text-xl font-semibold text-navy">{product.name}</h3>
        <p className="text-sm leading-relaxed text-navy/65">{product.shortDescription}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-display text-lg font-semibold text-navy" title="Demonstration price">
            {formatPrice(product.price)}
          </span>
          <Link to={`/product/${product.id}`} className="btn-primary shine-btn px-5 py-2.5 text-xs">
            View Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
