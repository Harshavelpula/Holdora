import { Link } from 'react-router-dom';
import { Reveal } from '../components/common';

export function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-24 text-center">
      <Reveal>
        <p className="eyebrow mb-4">Page not found</p>
        <h1 className="text-4xl font-bold text-navy sm:text-5xl">This page has slipped out of its holder.</h1>
        <p className="mx-auto mt-4 max-w-md text-navy/60">The link may be out of date. Try the shop or return home.</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/" className="btn-primary">Back to home</Link>
          <Link to="/shop" className="btn-ghost">Shop All</Link>
        </div>
      </Reveal>
    </section>
  );
}
