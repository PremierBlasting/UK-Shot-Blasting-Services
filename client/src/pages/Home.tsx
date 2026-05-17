/**
 * Premier Blasting — Home Page
 * Design: Dark Authority with Warm Accents
 * Sections: Hero, Trust Bar, Services, Before/After, Why Choose, About, Process, Stats, Testimonials, Portfolio, CTA, FAQs
 */

import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { Phone, Star, Shield, Wrench, Sparkles, DollarSign, ChevronDown, ChevronUp, ArrowRight, CheckCircle } from 'lucide-react';
import { SERVICES, TESTIMONIALS, FAQS, PROCESS_STEPS, STATS, PORTFOLIO_ITEMS, SITE } from '@/lib/siteData';
import QuoteForm from '@/components/QuoteForm';

// Intersection observer hook for scroll animations
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll('.fade-up');
    // Set initial state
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

// Count-up animation for stats
function CountUp({ target, suffix = '' }: { target: string; suffix?: string }) {
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true;
        const num = parseFloat(target.replace(/[^0-9.]/g, ''));
        const isFloat = target.includes('.');
        const duration = 1500;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = num * eased;
          setDisplay(isFloat ? current.toFixed(1) : Math.floor(current).toString());
          if (progress < 1) requestAnimationFrame(tick);
          else setDisplay(target.replace(/[^0-9.★+%]/g, '') === target ? target : target);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useFadeIn();
  const whyRef = useFadeIn();
  const aboutRef = useFadeIn();
  const processRef = useFadeIn();
  const testimonialsRef = useFadeIn();
  const portfolioRef = useFadeIn();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Reset scroll on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const serviceIcons = [
    <svg key="beam" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="4" rx="1"/><path d="M4 11v6M8 11v6M12 11v6M16 11v6M20 11v6"/></svg>,
    <svg key="stair" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 20h4v-4h4v-4h4v-4h4V4"/></svg>,
    <svg key="brick" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="4" rx="0.5"/><rect x="2" y="10" width="9" height="4" rx="0.5"/><rect x="13" y="10" width="9" height="4" rx="0.5"/><rect x="2" y="16" width="20" height="4" rx="0.5"/></svg>,
    <svg key="floor" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="14" width="20" height="6" rx="1"/><path d="M6 14V8M10 14V6M14 14V8M18 14V10"/></svg>,
    <svg key="fire" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2c0 6-6 8-6 14a6 6 0 0012 0c0-6-6-8-6-14z"/><path d="M12 12c0 3-2 4-2 6a2 2 0 004 0c0-2-2-3-2-6z"/></svg>,
    <svg key="steel" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="6" width="20" height="12" rx="1"/><path d="M8 6V4M16 6V4M8 18v2M16 18v2"/></svg>,
  ];

  return (
    <div className="min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section
        ref={heroRef}
        className="relative min-h-[90vh] flex items-center"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/hero-blasting-CxLgsCsnbayi3X8FFwT59C.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(26,51,65,0.92) 0%, rgba(26,51,65,0.75) 55%, rgba(26,51,65,0.5) 100%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div>
              <div className="section-label mb-4">Specialist Blasting Services</div>
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", lineHeight: '1.1' }}>
                Strip 100 Years of Paint in a Day—Without Damaging Your Oak Beams
              </h1>
              <p className="text-lg mb-8" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif", lineHeight: '1.75' }}>
                Precision soda &amp; sandblasting for homeowners restoring period features and contractors preparing steel, brick, and concrete surfaces.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link href="/get-a-quote" className="btn-primary">
                  Get Your Free Quote
                </Link>
                <a href={SITE.phoneHref} className="btn-outline-white flex items-center gap-2">
                  <Phone size={16} />
                  Or Call {SITE.phone}
                </a>
              </div>
              {/* Trust badges */}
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

            {/* Hero Form */}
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

      {/* ===== SERVICES SECTION ===== */}
      <section id="services" className="py-20 md:py-28 bg-white" ref={servicesRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">What We Do</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              Our Precision Blasting Services
            </h2>
            <span className="accent-rule-center" />
            <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif", lineHeight: '1.75' }}>
              From delicate oak beam restoration to heavy-duty steel container prep, our precision techniques protect what matters.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="service-card fade-up block no-underline group">
                <div className="w-12 h-12 rounded-sm flex items-center justify-center mb-5 transition-colors duration-200"
                  style={{ backgroundColor: 'rgba(38,73,92,0.08)', color: '#26495c' }}>
                  {serviceIcons[i]}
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

      {/* ===== BEFORE/AFTER SECTION ===== */}
      <section id="our-work" className="py-20 md:py-28" style={{ backgroundColor: '#f5f2ed' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-3">Visual Proof</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              View Our Stunning Transformations
            </h2>
            <span className="accent-rule-center" />
            <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
              Visual proof of our precision and passion. Witness surfaces restored to their original beauty.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Before/After 1 */}
            <div className="rounded-sm overflow-hidden shadow-lg">
              <div className="relative">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src="https://premierblasting.co.uk/media/yootheme/cache/63/Before%20After%20Shot%20Sandblasting-631ba879.jpeg"
                      alt="Before sandblasting" className="w-full h-64 object-cover" />
                    <div className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif" }}>Before</div>
                  </div>
                  <div className="relative">
                    <img src="https://premierblasting.co.uk/media/yootheme/cache/ea/Very%20Large%20Building%20SB%20Whole%20After%201-eaf6c05e.jpeg"
                      alt="After sandblasting" className="w-full h-64 object-cover" />
                    <div className="absolute top-3 right-3 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif", backgroundColor: '#d4a843', color: '#1a1a1a' }}>After</div>
                  </div>
                </div>
                <div className="p-4" style={{ backgroundColor: '#1a3341' }}>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>Building Exterior Restoration</p>
                </div>
              </div>
            </div>
            {/* Before/After 2 */}
            <div className="rounded-sm overflow-hidden shadow-lg">
              <div className="relative">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/oak-beams-hero-H3uAe9YKdEa2PC7k9MtJoe.webp"
                      alt="Before oak beam restoration" className="w-full h-64 object-cover" />
                    <div className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif" }}>Before</div>
                  </div>
                  <div className="relative">
                    <img src="https://premierblasting.co.uk/media/yootheme/cache/fd/Sandblasting%20Barn%20Before%20And%20After-fdec7738.png"
                      alt="After oak beam restoration" className="w-full h-64 object-cover" />
                    <div className="absolute top-3 right-3 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif", backgroundColor: '#d4a843', color: '#1a1a1a' }}>After</div>
                  </div>
                </div>
                <div className="p-4" style={{ backgroundColor: '#1a3341' }}>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>Oak Beam Restoration</p>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link href="/our-work" className="btn-primary">
              View More Transformations
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 md:py-28 bg-white" ref={whyRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">Why Premier Blasting</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              Why Choose Premier Blasting?
            </h2>
            <span className="accent-rule-center" />
            <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
              Experience the difference that expertise, technology, and commitment make.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Wrench size={24} />, title: 'Micro-blasting Precision', desc: 'We use advanced equipment for precise, controlled blasting, ensuring superior results without damaging your surfaces.' },
              { icon: <Shield size={24} />, title: 'Fully Insured Experts', desc: 'Complete peace of mind with comprehensive public liability and employer\'s liability insurance for every project.' },
              { icon: <Sparkles size={24} />, title: 'Spotless Site Cleanup', desc: 'We leave your property spotless. Our commitment to cleanliness means a comprehensive cleanup after every job.' },
              { icon: <DollarSign size={24} />, title: 'Transparent, Fixed Quotes', desc: 'Exceptional quality and meticulous attention to detail, delivered with transparent and competitive pricing.' },
            ].map((item) => (
              <div key={item.title} className="fade-up text-center p-8 rounded-sm" style={{ backgroundColor: '#f5f2ed' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: '#26495c', color: '#d4a843' }}>
                  {item.icon}
                </div>
                <h3 className="text-base font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section id="about" className="py-20 md:py-28" style={{ backgroundColor: '#26495c' }} ref={aboutRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-up">
              <div className="section-label mb-3">About Us</div>
              <h2 className="section-heading text-3xl md:text-4xl mb-4 text-white">
                About Premier Blasting
              </h2>
              <span className="accent-rule" />
              <p className="text-base leading-relaxed mb-5" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                Restore oak beams, brick, stone &amp; steel to their original beauty. Premier Blasting uses micro-blasting technology for precise paint, varnish &amp; coating removal across the UK. Whether it's the original oak beams in a country farmhouse, the Victorian brickwork of a city terrace, or the structural steel of a commercial building, there's beauty hidden beneath years of paint, grime and neglect.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                Our team of specialist blasting technicians brings that beauty back to life using cutting-edge micro-blasting technology that's precise enough for delicate timber yet powerful enough for industrial steel. We're fully insured, obsessively thorough with cleanup, and committed to delivering premium results on every project — residential or commercial, large or small.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/about" className="btn-primary">
                  Learn More About Us
                </Link>
                <Link href="/get-a-quote" className="btn-outline-white">
                  Get a Quote
                </Link>
              </div>
            </div>
            <div className="fade-up grid grid-cols-3 gap-4">
              {[
                { value: 'UK-Wide', label: 'Coverage' },
                { value: '1,000+', label: 'Projects Completed' },
                { value: 'Fully', label: 'Insured' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-6 rounded-sm" style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(212,168,67,0.2)' }}>
                  <div className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: '#d4a843' }}>{stat.value}</div>
                  <div className="text-xs" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>{stat.label}</div>
                </div>
              ))}
              <div className="col-span-3">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/about-team-QHFckZW4wgPzvcqhb3PFyK.webp"
                  alt="Premier Blasting team at work"
                  className="w-full h-56 object-cover rounded-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROCESS SECTION ===== */}
      <section id="process" className="py-20 md:py-28 bg-white" ref={processRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">How It Works</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              Our Simple 4-Step Process
            </h2>
            <span className="accent-rule-center" />
            <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
              From initial enquiry to sparkling clean surfaces, we make restoration effortless.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="fade-up relative">
                <div className="process-step-number mb-3">{step.number}</div>
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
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
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              What Our Clients Say
            </h2>
            <span className="accent-rule-center" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <div key={t.name} className="testimonial-card fade-up">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#d4a843" style={{ color: '#d4a843' }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-5 italic" style={{ color: '#3d4f5a', fontFamily: "'Montserrat', sans-serif" }}>
                  {t.text}
                </p>
                <div>
                  <div className="font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>{t.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#777', fontFamily: "'Montserrat', sans-serif" }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO SECTION ===== */}
      <section id="portfolio" className="py-20 md:py-28 bg-white" ref={portfolioRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14 fade-up">
            <div className="section-label mb-3">Our Work</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              Our Work: Transformations You Can See
            </h2>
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
            <Link href="/our-work" className="btn-primary">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 md:py-28 relative" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="section-label mb-3">Get Started Today</div>
              <h2 className="section-heading text-3xl md:text-4xl mb-4 text-white">
                Get Your Free Quote Today
              </h2>
              <span className="accent-rule" />
              <p className="text-base leading-relaxed mb-6" style={{ color: '#c8dde6', fontFamily: "'Montserrat', sans-serif" }}>
                Ready to reveal the beauty beneath? Get your free, no-obligation quote today. We'll respond within 24 hours with a clear price and timeline for your project.
              </p>
              <div className="space-y-3 mb-8">
                {['Same-day response guaranteed', 'No obligation — no hard sell', 'Clear, fixed-price quotes', 'UK-wide coverage'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={16} style={{ color: '#d4a843' }} />
                    <span className="text-sm font-medium text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <a href={SITE.phoneHref} className="btn-primary flex items-center gap-2">
                  <Phone size={16} />
                  Call {SITE.phone}
                </a>
              </div>
            </div>
            <div>
              <QuoteForm variant="full" className="bg-white p-8 rounded-sm shadow-lg" />
              {/* Full form variant handles its own styling */}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQs ===== */}
      <section id="faq" className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="section-label mb-3">Common Questions</div>
            <h2 className="section-heading text-3xl md:text-4xl mb-4" style={{ color: '#1a3341' }}>
              Frequently Asked Questions
            </h2>
            <span className="accent-rule-center" />
          </div>
          <div className="space-y-3">
            {FAQS.slice(0, 6).map((faq, i) => (
              <div key={i} className="border rounded-sm overflow-hidden" style={{ borderColor: '#e5e7eb' }}>
                <button
                  className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors duration-150"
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
                  <div className="px-6 py-4 border-t" style={{ borderColor: '#e5e7eb', backgroundColor: '#fafafa' }}>
                    <p className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/faqs" className="btn-primary">
              View All FAQs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
