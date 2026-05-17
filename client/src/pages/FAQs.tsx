/**
 * Premier Blasting — FAQs Page
 */

import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS, SITE } from '@/lib/siteData';

export default function FAQs() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="section-label mb-3">Common Questions</div>
          <h1 className="section-heading text-4xl md:text-5xl text-white mb-4">Frequently Asked Questions</h1>
          <span className="accent-rule-center" />
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
            Everything you need to know about our blasting services. Can't find what you're looking for? Give us a call.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="border rounded-sm overflow-hidden" style={{ borderColor: '#e5e7eb' }}>
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-150"
                  style={{
                    backgroundColor: openFaq === i ? '#26495c' : 'white',
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-sm pr-4" style={{ color: openFaq === i ? 'white' : '#1a3341' }}>
                    {faq.q}
                  </span>
                  {openFaq === i
                    ? <ChevronUp size={18} style={{ color: '#d4a843', flexShrink: 0 }} />
                    : <ChevronDown size={18} style={{ color: '#26495c', flexShrink: 0 }} />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-6 py-5 border-t" style={{ borderColor: '#e5e7eb', backgroundColor: '#fafafa' }}>
                    <p className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16" style={{ backgroundColor: '#f5f2ed' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="section-heading text-2xl md:text-3xl mb-4" style={{ color: '#1a3341' }}>Still Have Questions?</h2>
          <p className="text-base mb-8" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
            Our team is happy to answer any questions about your specific project.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/get-a-quote" className="btn-primary">Get a Free Quote</Link>
            <a href={SITE.phoneHref} className="btn-outline-white" style={{ borderColor: '#26495c', color: '#26495c' }}>
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
