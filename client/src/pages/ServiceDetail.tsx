/**
 * Premier Blasting — Service Detail Page
 */

import { useEffect } from 'react';
import { useParams, Link } from 'wouter';
import { CheckCircle, ArrowLeft, Phone } from 'lucide-react';
import { SERVICES, SITE } from '@/lib/siteData';
import QuoteForm from '@/components/QuoteForm';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>Service Not Found</h1>
          <Link href="/services" className="btn-primary">View All Services</Link>
        </div>
      </div>
    );
  }

  const otherServices = SERVICES.filter(s => s.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        className="relative py-24 md:py-32"
        style={{
          backgroundImage: `url(${service.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,51,65,0.92) 0%, rgba(26,51,65,0.7) 60%, rgba(26,51,65,0.4) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm mb-6 hover:text-yellow-400 transition-colors" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
            <ArrowLeft size={14} /> Back to Services
          </Link>
          <div className="section-label mb-3">Our Services</div>
          <h1 className="section-heading text-4xl md:text-5xl text-white mb-4 max-w-2xl">{service.title}</h1>
          <span className="accent-rule" />
          <p className="text-base max-w-xl mt-4" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif", lineHeight: '1.75' }}>
            {service.fullDesc}
          </p>
        </div>
      </section>

      {/* Content + Form */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose max-w-none">
                {service.longDesc.split('\n\n').map((para, i) => (
                  <p key={i} className="text-base leading-relaxed mb-5" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Benefits */}
              <div className="mt-10 p-8 rounded-sm" style={{ backgroundColor: '#f5f2ed' }}>
                <h3 className="text-xl font-bold mb-5" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>
                  Key Benefits
                </h3>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#d4a843' }} />
                      <span className="text-sm" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Other Services */}
              <div className="mt-12">
                <h3 className="text-xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>
                  Other Services
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {otherServices.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="service-card block no-underline">
                      <h4 className="text-sm font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>{s.title}</h4>
                      <p className="text-xs leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>{s.shortDesc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="rounded-sm p-6" style={{ backgroundColor: '#26495c' }}>
                  <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Get a Quote for {service.title}
                  </h3>
                  <p className="text-xs mb-4" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
                    Same-day response guaranteed
                  </p>
                  <QuoteForm variant="hero" hideTitle={true} />
                </div>
                <div className="mt-4 p-4 rounded-sm text-center" style={{ backgroundColor: '#f5f2ed' }}>
                  <p className="text-xs mb-2" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>Prefer to talk?</p>
                  <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 font-bold text-sm" style={{ color: '#26495c', fontFamily: "'Montserrat', sans-serif" }}>
                    <Phone size={14} /> {SITE.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
