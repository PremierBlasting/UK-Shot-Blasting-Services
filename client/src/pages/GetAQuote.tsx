/**
 * Premier Blasting — Get a Quote Page
 */

import { useEffect } from 'react';
import { Phone, Mail, CheckCircle, Clock, Star } from 'lucide-react';
import { SITE } from '@/lib/siteData';
import QuoteForm from '@/components/QuoteForm';

export default function GetAQuote() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="section-label mb-3">Free, No-Obligation</div>
          <h1 className="section-heading text-4xl md:text-5xl text-white mb-4">Get Your Free Quote Today</h1>
          <span className="accent-rule-center" />
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
            Ready to reveal the beauty beneath? Fill in the form below and we'll respond within 24 hours with a clear price and timeline for your project.
          </p>
        </div>
      </section>

      {/* Form + Contact Info */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="section-heading text-2xl md:text-3xl mb-3" style={{ color: '#1a3341' }}>
                  Tell Us About Your Project
                </h2>
                <span className="accent-rule" />
                <p className="text-sm mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
                  The more detail you can provide, the more accurate our initial estimate will be. We'll follow up to discuss your requirements and, where needed, arrange a free on-site assessment.
                </p>
              </div>
              <QuoteForm variant="full" />
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                {/* Why Choose Us */}
                <div className="p-6 rounded-sm" style={{ backgroundColor: '#f5f2ed' }}>
                  <h3 className="font-bold text-base mb-4" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>
                    Why Get a Quote With Us?
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'Free, no-obligation estimate',
                      'Same-day response guaranteed',
                      'Clear, fixed-price quotes',
                      'No hidden costs',
                      'UK-wide coverage',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <CheckCircle size={16} style={{ color: '#d4a843', flexShrink: 0 }} />
                        <span className="text-sm" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact Details */}
                <div className="p-6 rounded-sm" style={{ backgroundColor: '#26495c' }}>
                  <h3 className="font-bold text-base mb-4 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Prefer to Talk?
                  </h3>
                  <div className="space-y-4">
                    <a href={SITE.phoneHref} className="flex items-center gap-3 hover:text-yellow-400 transition-colors" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                      <Phone size={16} style={{ color: '#d4a843' }} />
                      <span className="text-sm font-medium">{SITE.phone}</span>
                    </a>
                    <a href={SITE.emailHref} className="flex items-center gap-3 hover:text-yellow-400 transition-colors" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                      <Mail size={16} style={{ color: '#d4a843' }} />
                      <span className="text-sm">{SITE.email}</span>
                    </a>
                    <div className="flex items-center gap-3" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                      <Clock size={16} style={{ color: '#d4a843' }} />
                      <span className="text-sm">Mon–Sat: 7am–7pm</span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="p-6 rounded-sm border" style={{ borderColor: '#e5e7eb' }}>
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="#d4a843" style={{ color: '#d4a843' }} />
                    ))}
                  </div>
                  <p className="text-sm font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>
                    4.9 out of 5 on Google
                  </p>
                  <p className="text-xs" style={{ color: '#777', fontFamily: "'Montserrat', sans-serif" }}>
                    Based on {SITE.reviewCount} verified reviews
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
