/**
 * Premier Blasting — Our Work / Portfolio Page
 */

import { useEffect } from 'react';
import { Link } from 'wouter';
import { PORTFOLIO_ITEMS, SITE } from '@/lib/siteData';

const EXTENDED_PORTFOLIO = [
  ...PORTFOLIO_ITEMS,
  {
    title: 'Victorian Terrace Restoration',
    desc: 'Removing decades of pollution from a Victorian terrace facade.',
    image: 'https://premierblasting.co.uk/media/yootheme/cache/63/Before%20After%20Shot%20Sandblasting-631ba879.jpeg',
  },
  {
    title: 'Commercial Floor Prep',
    desc: 'Shot blasting a warehouse floor for epoxy coating application.',
    image: 'https://premierblasting.co.uk/media/yootheme/cache/dc/Sand%20Blasting%20Near%20Me%20After-dc8bddc2.png',
  },
  {
    title: 'Farmhouse Beam Restoration',
    desc: 'Revealing original oak grain in a 17th century farmhouse.',
    image: 'https://premierblasting.co.uk/media/yootheme/cache/88/Great%20Oak%20Beams%20Before%20And%20After-881771f9.png',
  },
];

export default function OurWork() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="section-label mb-3">Portfolio</div>
          <h1 className="section-heading text-4xl md:text-5xl text-white mb-4">Our Work: Transformations You Can See</h1>
          <span className="accent-rule-center" />
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
            Visual proof of our precision and passion. Every project is a testament to the skill and care our team brings to each surface.
          </p>
        </div>
      </section>

      {/* Before/After Feature */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-3">Before &amp; After</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              See the Difference
            </h2>
            <span className="accent-rule-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                before: 'https://premierblasting.co.uk/media/yootheme/cache/63/Before%20After%20Shot%20Sandblasting-631ba879.jpeg',
                after: 'https://premierblasting.co.uk/media/yootheme/cache/ea/Very%20Large%20Building%20SB%20Whole%20After%201-eaf6c05e.jpeg',
                title: 'Building Exterior Restoration',
              },
              {
                before: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/oak-beams-hero-H3uAe9YKdEa2PC7k9MtJoe.webp',
                after: 'https://premierblasting.co.uk/media/yootheme/cache/fd/Sandblasting%20Barn%20Before%20And%20After-fdec7738.png',
                title: 'Oak Beam Restoration',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-sm overflow-hidden shadow-lg">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src={item.before} alt={`Before — ${item.title}`} className="w-full h-72 object-cover" loading="lazy" />
                    <div className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif" }}>Before</div>
                  </div>
                  <div className="relative">
                    <img src={item.after} alt={`After — ${item.title}`} className="w-full h-72 object-cover" loading="lazy" />
                    <div className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif", backgroundColor: '#d4a843', color: '#1a1a1a' }}>After</div>
                  </div>
                </div>
                <div className="p-4" style={{ backgroundColor: '#1a3341' }}>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>{item.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="text-center mb-10">
            <div className="section-label mb-3">Project Gallery</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              More of Our Work
            </h2>
            <span className="accent-rule-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXTENDED_PORTFOLIO.map((item) => (
              <div key={item.title} className="gallery-item h-64">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="gallery-overlay">
                  <h4 className="text-base font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h4>
                  <p className="text-xs text-white/80" style={{ fontFamily: "'Montserrat', sans-serif" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: '#1a3341' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="section-heading text-2xl md:text-3xl text-white mb-4">Ready to Transform Your Property?</h2>
          <p className="text-base mb-8" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
            Get a free, no-obligation quote for your project today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/get-a-quote" className="btn-primary">Get Your Free Quote</Link>
            <a href={SITE.phoneHref} className="btn-outline-white">Call {SITE.phone}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
