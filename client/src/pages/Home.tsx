/**
 * UK Shot Blasting Services — Home Page
 * 100% Shot Blasting Services focused
 * Design: Dark Authority with Warm Accents
 */

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { Phone, Star, Shield, Wrench, Sparkles, DollarSign, ChevronDown, ChevronUp, ArrowRight, CheckCircle } from 'lucide-react';
import { SERVICES, TESTIMONIALS, FAQS, PROCESS_STEPS, STATS, PORTFOLIO_ITEMS, SITE } from '@/lib/siteData';
import QuoteForm from '@/components/QuoteForm';

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll('.fade-up');
    items.forEach((item) => {
      (item as HTMLElement).style.opacity = '0';
      (item as HTMLElement).style.transform = 'translateY(30px)';
      (item as HTMLElement).style.transition = 'opacity 0.6s cubic-bezier(0.23, 1, 0.32, 1), transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    items.forEach((item, i) => {
      (item as HTMLElement).style.transitionDelay = `${i * 80}ms`;
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);
  return ref;
}

const SERVICE_ICONS: Record<string, React.ReactElement> = {
  floor: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="14" width="20" height="6" rx="1"/><path d="M6 14V8M10 14V6M14 14V8M18 14V10"/></svg>,
  steel: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="6" width="20" height="12" rx="1"/><path d="M8 6V4M16 6V4M8 18v2M16 18v2"/></svg>,
  brick: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="4" rx="0.5"/><rect x="2" y="10" width="9" height="4" rx="0.5"/><rect x="13" y="10" width="9" height="4" rx="0.5"/><rect x="2" y="16" width="20" height="4" rx="0.5"/></svg>,
  container: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="6" width="22" height="13" rx="1"/><path d="M1 10h22M8 6v13M16 6v13"/></svg>,
  fire: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2c0 6-6 8-6 14a6 6 0 0012 0c0-6-6-8-6-14z"/><path d="M12 12c0 3-2 4-2 6a2 2 0 004 0c0-2-2-3-2-6z"/></svg>,
  industrial: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 20V8l6-4v4l6-4v4l6-4v16H2z"/><rect x="9" y="14" width="6" height="6"/></svg>,
};

export default function Home() {
  const servicesRef = useFadeIn();
  const whyRef = useFadeIn();
  const aboutRef = useFadeIn();
  const processRef = useFadeIn();
  const testimonialsRef = useFadeIn();
  const portfolioRef = useFadeIn();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">

      {/* ===== HERO ===== */}
      <section
        className="relative min-h-[90vh] flex items-center"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/hero-blasting-CxLgsCsnbayi3X8FFwT59C.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(26,51,65,0.93) 0%, rgba(26,51,65,0.78) 55%, rgba(26,51,65,0.5) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label mb-4">Specialist Shot Blasting Services</div>
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", lineHeight: '1.1' }}>
                Professional Shot Blasting for Floors, Steel &amp; Masonry
              </h1>
              <p className="text-lg mb-8" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif", lineHeight: '1.75' }}>
                Precision shot blasting for industrial floors, structural steel, brick facades, shipping containers and fire-damaged structures — across the UK.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link href="/get-a-quote" className="btn-primary">Get Your Free Quote</Link>
                <a href={SITE.phoneHref} className="btn-outline-white flex items-center gap-2">
                  <Phone size={16} /> Or Call {SITE.phone}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2">
                  <Star size={16} fill="#d4a843" style={{ color: '#d4a843' }} />
                  <span className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>4.9 Google Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={16} style={{ color: '#d4a843' }} />
                  <span className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>Fully Insured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} style={{ color: '#d4a843' }} />
                  <span className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>UK-Wide Coverage</span>
                </div>
              </div>
            </div>
            <div>
              <div className="rounded-sm p-6 md:p-8" style={{ backgroundColor: 'rgba(26,51,65,0.95)', backdropFilter: 'blur(10px)', border: '1px solid rgba(212,168,67,0.2)' }}>
                <QuoteForm variant="hero" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section style={{ backgroundColor: '#26495c' }} className="py-5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {[
              { label: '4.9★ Google Rating', icon: <Star size={16} fill="#d4a843" style={{ color: '#d4a843' }} /> },
              { label: 'CHAS Accredited', icon: <Shield size={16} style={{ color: '#d4a843' }} /> },
              { label: 'SafeContractor Approved', icon: <CheckCircle size={16} style={{ color: '#d4a843' }} /> },
              { label: 'Fully Insured', icon: <Shield size={16} style={{ color: '#d4a843' }} /> },
              { label: 'UK-Wide Coverage', icon: <CheckCircle size={16} style={{ color: '#d4a843' }} /> },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                {item.icon}
                <span className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-20 md:py-28 bg-white" ref={servicesRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">What We Do</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              Our Shot Blasting Services
            </h2>
            <span className="accent-rule-center" />
            <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif", lineHeight: '1.75' }}>
              From industrial floor preparation to structural steel blasting, we deliver the surface profiles and cleanliness required for coatings to perform.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="service-card fade-up block no-underline group">
                <div className="w-12 h-12 rounded-sm flex items-center justify-center mb-5 transition-colors duration-200"
                  style={{ backgroundColor: 'rgba(38,73,92,0.08)', color: '#26495c' }}>
                  {SERVICE_ICONS[service.icon]}
                </div>
                <h3 className="text-lg font-bold mb-3 group-hover:text-[#26495c] transition-colors" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
                  {service.shortDesc}
                </p>
                <span className="flex items-center gap-1 text-sm font-semibold" style={{ color: '#26495c', fontFamily: "'Montserrat', sans-serif" }}>
                  Learn More <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BEFORE/AFTER ===== */}
      <section id="our-work" className="py-20 md:py-28" style={{ backgroundColor: '#f5f2ed' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-3">Visual Proof</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              See the Results
            </h2>
            <span className="accent-rule-center" />
            <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
              Visual proof of our precision and capability. Every surface prepared to specification.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="rounded-sm overflow-hidden shadow-lg">
              <div className="grid grid-cols-2">
                <div className="relative">
                  <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/brick-restoration-m7nq3WTWMwMcxFmCAVNR6o.webp"
                    alt="Before shot blasting" className="w-full h-64 object-cover" />
                  <div className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif" }}>Before</div>
                </div>
                <div className="relative">
                  <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/about-team-QHFckZW4wgPzvcqhb3PFyK.webp"
                    alt="After shot blasting" className="w-full h-64 object-cover" />
                  <div className="absolute top-3 right-3 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif", backgroundColor: '#d4a843', color: '#1a1a1a' }}>After</div>
                </div>
              </div>
              <div className="p-4" style={{ backgroundColor: '#1a3341' }}>
                <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>Commercial Building Facade Restoration</p>
              </div>
            </div>
            <div className="rounded-sm overflow-hidden shadow-lg">
              <div className="grid grid-cols-2">
                <div className="relative">
                  <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/brick-restoration-m7nq3WTWMwMcxFmCAVNR6o.webp"
                    alt="Before brick shot blasting" className="w-full h-64 object-cover" />
                  <div className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif" }}>Before</div>
                </div>
                <div className="relative">
                  <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/steel-blasting-Yr5JYcHiAMDvCSqFgNdoqT.webp"
                    alt="After floor shot blasting" className="w-full h-64 object-cover" />
                  <div className="absolute top-3 right-3 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif", backgroundColor: '#d4a843', color: '#1a1a1a' }}>After</div>
                </div>
              </div>
              <div className="p-4" style={{ backgroundColor: '#1a3341' }}>
                <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>Industrial Floor & Masonry Preparation</p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link href="/our-work" className="btn-primary">View More of Our Work</Link>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 md:py-28 bg-white" ref={whyRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">Why UK Shot Blasting Services</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              Why Choose UK Shot Blasting Services?
            </h2>
            <span className="accent-rule-center" />
            <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
              Experience the difference that specialist expertise, the right equipment, and a commitment to quality make.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Wrench size={24} />, title: 'Specialist Equipment', desc: 'We use purpose-built shot blasting machines — the right tool for every surface type and project scale.' },
              { icon: <Shield size={24} />, title: 'Fully Insured', desc: 'Comprehensive public liability and employer\'s liability insurance on every project, every time.' },
              { icon: <Sparkles size={24} />, title: 'Clean Operation', desc: 'Integrated dust collection on all machines. We leave your site clean and ready for the next trade.' },
              { icon: <DollarSign size={24} />, title: 'Fixed-Price Quotes', desc: 'Clear, transparent pricing with no hidden costs. You know exactly what you\'re paying before we start.' },
            ].map((item) => (
              <div key={item.title} className="fade-up text-center p-8 rounded-sm" style={{ backgroundColor: '#f5f2ed' }}>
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

      {/* ===== ABOUT ===== */}
      <section id="about" className="py-20 md:py-28" style={{ backgroundColor: '#26495c' }} ref={aboutRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-up">
              <div className="section-label mb-3">About Us</div>
              <h2 className="section-heading text-3xl md:text-4xl mb-4 text-white">
                Specialist Shot Blasting Across the UK
              </h2>
              <span className="accent-rule" />
              <p className="text-base leading-relaxed mb-5" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                UK Shot Blasting Services is a specialist shot blasting company serving commercial, industrial and construction clients across the UK. We prepare floors, steel, masonry and industrial structures to the exact surface profiles required for coatings, linings and protective finishes to perform as specified.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                With over 15 years of experience and a fleet of specialist equipment, we handle projects of all scales — from a single container to large industrial complexes. We're fully insured, committed to clean working practices, and focused on delivering the right surface profile, on programme, every time.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/about" className="btn-primary">Learn More About Us</Link>
                <Link href="/get-a-quote" className="btn-outline-white">Get a Quote</Link>
              </div>
            </div>
            <div className="fade-up grid grid-cols-3 gap-4">
              {[
                { value: 'UK-Wide', label: 'Coverage' },
                { value: '500+', label: 'Projects' },
                { value: '15+', label: 'Years Exp.' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-6 rounded-sm" style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(212,168,67,0.2)' }}>
                  <div className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: '#d4a843' }}>{stat.value}</div>
                  <div className="text-xs" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>{stat.label}</div>
                </div>
              ))}
              <div className="col-span-3">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/about-team-QHFckZW4wgPzvcqhb3PFyK.webp"
                  alt="UK Shot Blasting Services team at work"
                  className="w-full h-56 object-cover rounded-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section id="process" className="py-20 md:py-28 bg-white" ref={processRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">How It Works</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              Our Simple 4-Step Process
            </h2>
            <span className="accent-rule-center" />
            <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
              From initial enquiry to a surface ready for coating, we make the process straightforward.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="fade-up">
                <div className="process-step-number mb-3">{step.number}</div>
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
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

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#f5f2ed' }} ref={testimonialsRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">Client Reviews</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>What Our Clients Say</h2>
            <span className="accent-rule-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <div key={t.name} className="testimonial-card fade-up">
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

      {/* ===== PORTFOLIO ===== */}
      <section id="portfolio" className="py-20 md:py-28 bg-white" ref={portfolioRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">Our Work</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>Recent Projects</h2>
            <span className="accent-rule-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PORTFOLIO_ITEMS.map((item) => (
              <div key={item.title} className="gallery-item fade-up h-64">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="gallery-overlay">
                  <h4 className="text-base font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h4>
                  <p className="text-xs text-white/80" style={{ fontFamily: "'Montserrat', sans-serif" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/our-work" className="btn-primary">View Full Portfolio</Link>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="section-label mb-3">Get Started Today</div>
              <h2 className="section-heading text-3xl md:text-4xl mb-4 text-white">Get Your Free Quote Today</h2>
              <span className="accent-rule" />
              <p className="text-base leading-relaxed mb-6" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                Tell us about your project and we'll respond within 24 hours with a clear price and timeline. No obligation, no hard sell.
              </p>
              <div className="space-y-3 mb-8">
                {['Same-day response guaranteed', 'No obligation — no hard sell', 'Clear, fixed-price quotes', 'UK-wide coverage'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={16} style={{ color: '#d4a843' }} />
                    <span className="text-sm font-medium text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>{item}</span>
                  </div>
                ))}
              </div>
              <a href={SITE.phoneHref} className="btn-primary flex items-center gap-2 w-fit">
                <Phone size={16} /> Call {SITE.phone}
              </a>
            </div>
            <div>
              <QuoteForm variant="full" className="bg-white p-8 rounded-sm shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQs ===== */}
      <section id="faq" className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-3">Common Questions</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>Frequently Asked Questions</h2>
            <span className="accent-rule-center" />
          </div>
          <div className="space-y-3">
            {FAQS.slice(0, 6).map((faq, i) => (
              <div key={i} className="border rounded-sm overflow-hidden" style={{ borderColor: '#e5e7eb' }}>
                <button
                  className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors duration-150"
                  style={{ backgroundColor: openFaq === i ? '#26495c' : 'white', fontFamily: "'Montserrat', sans-serif" }}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-sm pr-4" style={{ color: openFaq === i ? 'white' : '#1a3341' }}>{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp size={18} style={{ color: '#d4a843', flexShrink: 0 }} />
                    : <ChevronDown size={18} style={{ color: '#26495c', flexShrink: 0 }} />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-6 py-4 border-t" style={{ borderColor: '#e5e7eb', backgroundColor: '#fafafa' }}>
                    <p className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/faqs" className="btn-primary">View All FAQs</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
