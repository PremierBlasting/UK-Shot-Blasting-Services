/**
 * UK Shot Blasting Services — Services Listing Page
 * 100% Shot Blasting Services focused
 */

import { useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { SERVICES, SITE } from '@/lib/siteData';

export default function Services() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="section-label mb-3">What We Do</div>
          <h1 className="section-heading text-4xl md:text-5xl text-white mb-4">Our Shot Blasting Services</h1>
          <span className="accent-rule-center" />
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif", lineHeight: '1.75' }}>
            From industrial floor preparation to structural steel blasting, we deliver the surface profiles and cleanliness required for coatings to perform as specified.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.slug} className="service-card flex flex-col">
                <div className="h-48 overflow-hidden rounded-sm mb-5 -mx-8 -mt-8">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                </div>
                <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>
                  {service.title}
                </h2>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
                  {service.fullDesc}
                </p>
                <Link href={`/services/${service.slug}`} className="flex items-center gap-2 text-sm font-semibold mt-auto" style={{ color: '#26495c', fontFamily: "'Montserrat', sans-serif" }}>
                  Find Out More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: '#1a3341' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="section-heading text-2xl md:text-3xl text-white mb-4">Not Sure Which Service You Need?</h2>
          <p className="text-base mb-8" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
            Tell us about your project and we'll recommend the best approach — free of charge.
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
