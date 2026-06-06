/**
 * UK Shot Blasting Services — About Us Page
 * 100% Shot Blasting Services focused
 */

import { useEffect } from 'react';
import { Link } from 'wouter';
import { Shield, Star, CheckCircle, Award } from 'lucide-react';
import { TESTIMONIALS, STATS, SITE } from '@/lib/siteData';

export default function About() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        className="relative py-24 md:py-32"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/about-team-QHFckZW4wgPzvcqhb3PFyK.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,51,65,0.93) 0%, rgba(26,51,65,0.7) 60%, rgba(26,51,65,0.4) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="section-label mb-3">Our Story</div>
          <h1 className="section-heading text-4xl md:text-5xl text-white mb-4 max-w-2xl">About UK Shot Blasting Services</h1>
          <span className="accent-rule" />
          <p className="text-base max-w-xl mt-4" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif", lineHeight: '1.75' }}>
            Specialist shot blasting contractors serving commercial, industrial and construction clients across the UK.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label mb-3">Who We Are</div>
              <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
                Precision, Expertise &amp; Commitment
              </h2>
              <span className="accent-rule" />
              <div className="space-y-4 mt-6">
                <p className="text-base leading-relaxed" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>
                  UK Shot Blasting Services is a specialist shot blasting company with over 15 years of experience preparing surfaces for commercial, industrial and construction clients across the UK. We prepare floors, structural steel, masonry and industrial structures to the exact surface profiles required for coatings, linings and protective finishes to perform as specified.
                </p>
                <p className="text-base leading-relaxed" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>
                  We operate a fleet of purpose-built shot blasting machines — from compact units for confined spaces to large self-propelled models capable of covering thousands of square metres. Every machine is fitted with integrated dust collection to keep your site clean and operations running.
                </p>
                <p className="text-base leading-relaxed" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>
                  We're fully insured, committed to clean working practices, and focused on delivering the right surface profile, on programme, every time. That's why flooring contractors, facilities managers, construction companies and industrial clients across the UK trust UK Shot Blasting Services with their surface preparation requirements.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/hero-blasting-CxLgsCsnbayi3X8FFwT59C.webp"
                alt="UK Shot Blasting Services shot blasting operation"
                className="w-full h-80 object-cover rounded-sm shadow-lg"
                loading="lazy"
              />
            </div>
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

      {/* Values */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#f5f2ed' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-3">Our Values</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>What Sets Us Apart</h2>
            <span className="accent-rule-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Award size={24} />, title: 'Specialist Expertise', desc: 'Over 15 years of dedicated shot blasting experience across industrial, commercial and construction sectors.' },
              { icon: <Shield size={24} />, title: 'Fully Insured', desc: 'Comprehensive public liability and employer\'s liability insurance on every project.' },
              { icon: <Star size={24} />, title: '4.9★ Rated', desc: '16 five-star Google reviews from clients across the UK — consistent quality, every time.' },
              { icon: <CheckCircle size={24} />, title: 'Clean Operation', desc: 'Integrated dust collection on all machines. We leave your site clean and ready for the next trade.' },
            ].map((item) => (
              <div key={item.title} className="text-center p-8 bg-white rounded-sm shadow-sm">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: '#26495c', color: '#d4a843' }}>
                  {item.icon}
                </div>
                <h3 className="text-base font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-3">Client Reviews</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>What Our Clients Say</h2>
            <span className="accent-rule-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="#d4a843" style={{ color: '#d4a843' }} />)}
                </div>
                <p className="text-sm leading-relaxed mb-5 italic" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>{t.text}</p>
                <div>
                  <div className="font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>{t.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#777', fontFamily: "'Montserrat', sans-serif" }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="section-heading text-2xl md:text-3xl text-white mb-4">Ready to Work With Us?</h2>
          <p className="text-base mb-8" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
            Get a free, no-obligation quote for your shot blasting project today.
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
