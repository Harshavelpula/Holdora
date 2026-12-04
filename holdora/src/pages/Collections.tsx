import { Link } from 'react-router-dom';
import { collections, productsIn } from '../data/products';
import { PageHero, Reveal } from '../components/common';
import { ProductVisual } from '../components/ProductVisual';

export function Collections() {
  return (
    <>
      <PageHero
        eyebrow="Collections"
        title="Six collections, six distinct identities."
        body="Pick the character that fits you. Every collection shares the same HOLDORA quality, with its own form language and colour story."
      />
      <div className="container-x space-y-24 py-20 lg:space-y-32 lg:py-28">
        {collections.map((c, i) => {
          const items = productsIn(c.slug);
          const flip = i % 2 === 1;
          return (
            <section key={c.slug} className={`grid items-center gap-12 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <Reveal>
                <div
                  className="relative aspect-[5/4] overflow-hidden rounded-[2.5rem] shadow-[0_30px_70px_-35px_rgba(10,26,79,0.5)]"
                  style={{ background: `linear-gradient(135deg, ${c.palette.from}, ${c.palette.to})` }}
                >
                  <ProductVisual product={{ name: c.name, collection: c.slug }} className="h-full w-full" showLabel={false} />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow mb-4">0{i + 1} · {c.tagline}</p>
                <h2 className="text-4xl font-bold text-navy sm:text-5xl">{c.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-navy/65">{c.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2 text-sm text-navy/70">
                  {items.map((p) => (
                    <li key={p.id}>
                      <Link to={`/product/${p.id}`} className="inline-block rounded-full border border-navy/12 px-4 py-1.5 transition hover:border-royal hover:text-royal">
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to={`/shop?collection=${c.slug}`} className="btn-primary mt-8">
                  Shop {c.name.replace(' Collection', '')}
                </Link>
              </Reveal>
            </section>
          );
        })}
      </div>
    </>
  );
}
