/**
 * Premier Blasting — Footer Component
 * Design: Dark Authority with Warm Accents
 * Dark navy background with amber accents
 */

import { Link } from 'wouter';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, ChevronRight } from 'lucide-react';
import { SITE, SERVICES } from '@/lib/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: '#1a3341', color: '#e8edf0' }}>
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Premier Blasting
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
              Restore oak beams, brick, stone &amp; steel to their original beauty. Premier Blasting uses micro-blasting technology for precise paint, varnish &amp; coating removal across the UK.
            </p>
            <div className="flex items-center gap-3">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d4a843')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}>
                <Facebook size={16} className="text-white" />
              </a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d4a843')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}>
                <Instagram size={16} className="text-white" />
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d4a843')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}>
                <Linkedin size={16} className="text-white" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-5 text-white" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.15em' }}>
              Our Services
            </h4>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}
                    className="flex items-center gap-2 text-sm transition-colors hover:text-yellow-400"
                    style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
                    <ChevronRight size={12} style={{ color: '#d4a843' }} />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-5 text-white" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.15em' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Our Work', href: '/our-work' },
                { label: 'Our Process', href: '/our-process' },
                { label: 'FAQs', href: '/faqs' },
                { label: 'Get a Quote', href: '/get-a-quote' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}
                    className="flex items-center gap-2 text-sm transition-colors hover:text-yellow-400"
                    style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
                    <ChevronRight size={12} style={{ color: '#d4a843' }} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-5 text-white" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.15em' }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a href={SITE.phoneHref}
                  className="flex items-start gap-3 text-sm transition-colors hover:text-yellow-400"
                  style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
                  <Phone size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#d4a843' }} />
                  <span>{SITE.phone}</span>
                </a>
              </li>
              <li>
                <a href={SITE.emailHref}
                  className="flex items-start gap-3 text-sm transition-colors hover:text-yellow-400"
                  style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
                  <Mail size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#d4a843' }} />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
                  <MapPin size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#d4a843' }} />
                  <span>Covering All UK Regions</span>
                </div>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/get-a-quote" className="btn-primary text-xs">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: '#6b8a96', fontFamily: "'Montserrat', sans-serif" }}>
            © {year} Premier Blasting. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="text-xs hover:text-yellow-400 transition-colors" style={{ color: '#6b8a96', fontFamily: "'Montserrat', sans-serif" }}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
