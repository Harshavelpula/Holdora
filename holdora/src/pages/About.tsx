import { Link } from 'react-router-dom';
import { PageHero, Reveal, SectionHeading } from '../components/common';

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About HOLDORA"
        title="Everyday accessories, made more personal."
        body="HOLDORA is a creative product-design brand built around one simple idea: everyday accessories can be more expressive, innovative and personal."
      />

      <section className="container-x grid gap-12 py-24 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Introduction" title="Worth showing off." />
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-navy/70 lg:col-span-7">
          <Reveal>
            <p>
              Using modern design techniques and 3D printing technology, HOLDORA explores new ways to create unique ID card
              holders that combine functionality with individuality.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              Our goal is to transform an ordinary everyday accessory into something worth showing off.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 lg:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-[2rem] bg-white p-10 shadow-[0_20px_50px_-30px_rgba(10,26,79,0.3)]">
              <p className="eyebrow mb-4">Mission</p>
              <h2 className="text-3xl font-bold text-navy">Make ordinary carry feel considered.</h2>
              <p className="mt-4 leading-relaxed text-navy/65">
                To design ID card holders that are creative, well made and comfortable to use every day, and to make
                personalisation a natural part of the experience.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="h-full rounded-[2rem] bg-navy p-10 text-white">
              <p className="eyebrow mb-4 text-sky">Vision</p>
              <h2 className="text-3xl font-bold">A brand that makes identity visible.</h2>
              <p className="mt-4 leading-relaxed text-white/70">
                A future where the small objects we carry every day express who we are, and where digital design and 3D
                printing make that expression accessible.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24 lg:py-32">
        <SectionHeading eyebrow="Design philosophy" title="Function first. Expression always." body="Every HOLDORA product must do its job well before it is allowed to look striking." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            ['Original', 'We start from original product concepts rather than copying standard templates.'],
            ['Functional', 'Card visibility, comfort and lanyard fit are checked as part of the design, not after it.'],
            ['Personal', 'Colour, character and detail choices let each holder reflect its owner.'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-navy/8 p-8">
                <span className="font-display text-sm font-bold text-royal">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-bold text-navy">{t}</h3>
                <p className="mt-3 leading-relaxed text-navy/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-24 lg:pb-32">
        <div className="grid gap-12 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-royal to-navy p-10 text-white lg:grid-cols-2 lg:p-16">
          <div>
            <p className="eyebrow mb-4 text-sky">Innovation and 3D printing</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Digital design, physical product.</h2>
          </div>
          <div className="space-y-4 text-white/80 leading-relaxed">
            <p>
              3D printing lets us move from an idea to a tangible holder quickly, test sculpted forms that are hard to
              make by hand, and keep the process flexible.
            </p>
            <p>
              Specific materials, finishes and capabilities are confirmed per product and shared on each product page.
            </p>
            <Link to="/technology" className="btn-primary mt-4 bg-white text-navy hover:bg-sky">
              Explore our process
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
