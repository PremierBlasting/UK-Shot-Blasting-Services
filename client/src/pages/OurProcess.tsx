/**
 * Premier Blasting — Our Process Page
 */

import { useEffect } from 'react';
import { Link } from 'wouter';
import { CheckCircle } from 'lucide-react';
import { PROCESS_STEPS, STATS, SITE } from '@/lib/siteData';

export default function OurProcess() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="section-label mb-3">How We Work</div>
          <h1 className="section-heading text-4xl md:text-5xl text-white mb-4">Our Simple 4-Step Process</h1>
          <span className="accent-rule-center" />
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
            From initial enquiry to sparkling clean surfaces, we make restoration effortless.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="space-y-16">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.number} className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="process-step-number mb-3">{step.number}</div>
                  <h2 className="section-heading text-2xl md:text-3xl mb-4" style={{ color: '#1a3341' }}>{step.title}</h2>
                  <span className="accent-rule" />
                  <p className="text-base leading-relaxed mt-4" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>
                    {step.desc}
                  </p>
                </div>
                <div className={`rounded-sm overflow-hidden ${i % 2 === 1 ? 'md:order-1' : ''}`}
                  style={{ backgroundColor: '#f5f2ed', minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem' }}>
                  <div className="text-center">
                    <div className="text-8xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: '#26495c', opacity: 0.15 }}>{step.number}</div>
                    <div className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: '#26495c' }}>{step.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16" style={{ backgroundColor: '#1a3341' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="stat-number text-4xl md:text-5xl mb-2">{stat.value}</div>
                <div className="text-sm font-medium" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#f5f2ed' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-3">Our Commitment</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              What to Expect on Every Project
            </h2>
            <span className="accent-rule-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Clear Communication', desc: 'You\'ll always know what\'s happening, when, and why. We keep you informed at every stage.' },
              { title: 'Punctual Arrival', desc: 'We respect your time. Our team arrives when we say we will and works efficiently throughout.' },
              { title: 'Surface Protection', desc: 'We protect all surrounding surfaces before any blasting begins. Your property is treated with care.' },
              { title: 'Precision Technique', desc: 'The right method and media for every surface. We never take a one-size-fits-all approach.' },
              { title: 'Thorough Cleanup', desc: 'Every project ends with a comprehensive cleanup. We remove all debris, dust and media.' },
              { title: 'Final Inspection', desc: 'We walk through the completed work with you before we leave to ensure you\'re completely satisfied.' },
            ].map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-sm shadow-sm flex gap-4">
                <CheckCircle size={20} className="flex-shrink-0 mt-0.5" style={{ color: '#d4a843' }} />
                <div>
                  <h3 className="font-bold text-sm mb-2" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="section-heading text-2xl md:text-3xl text-white mb-4">Ready to Get Started?</h2>
          <p className="text-base mb-8" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
            Step 1 is easy — just tell us about your project.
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
