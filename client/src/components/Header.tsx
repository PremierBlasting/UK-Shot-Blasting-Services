/**
 * UK Shot Blasting Services — Header Component
 * Design: Dark Authority with Warm Accents
 * Two-tier sticky header: top utility bar (dark navy) + main nav (white)
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Phone, Mail, Star, Menu, X, Facebook, Instagram, Linkedin } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/lib/siteData';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="w-full py-2 text-center text-xs font-medium text-white" style={{ backgroundColor: '#26495c' }}>
        <p><span className="text-yellow-400 mr-1">★</span>
        4.9 Rated on Google | Specialist Shot Blasting Services — Get Your Free Quote Today!</p>
      </div>

      {/* Main Header */}
      <header
        className="sticky top-0 z-50 w-full"
        style={{
          boxShadow: scrolled ? '0 2px 20px rgba(26,51,65,0.15)' : 'none',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        {/* Top Utility Bar */}
        <div className="py-2 px-4 md:px-8 flex flex-col md:flex-row items-center justify-between text-white text-sm" style={{ backgroundColor: '#1a3341' }}>
          <div className="flex items-center gap-4 mb-1 md:mb-0">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="text-white hover:text-yellow-400 transition-colors" aria-label="Facebook">
              <Facebook size={14} />
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-white hover:text-yellow-400 transition-colors" aria-label="Instagram">
              <Instagram size={14} />
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-white hover:text-yellow-400 transition-colors" aria-label="LinkedIn">
              <Linkedin size={14} />
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <a href={SITE.phoneHref} className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors font-medium">
              <Phone size={12} />
              {SITE.phone}
            </a>
            <a href={SITE.emailHref} className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
              <Mail size={12} />
              {SITE.email}
            </a>
            <span className="flex items-center gap-1 text-yellow-400">
              <Star size={12} fill="currentColor" />
              <span className="text-white">{SITE.rating} Rated | {SITE.reviewCount} Reviews</span>
            </span>
            <span className="text-white/70">Covering All UK Regions</span>
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 no-underline">
              <span className="font-bold text-xl" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#26495c' }}>
                UK Shot Blasting Services
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium transition-colors rounded-sm hover:text-[#26495c] ${
                    location === link.href ? 'text-[#26495c]' : 'text-gray-600'
                  }`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link href="/get-a-quote" className="btn-primary text-sm">
                Get Your Free Quote
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 rounded-sm text-gray-600 hover:text-[#26495c] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-gray-100 shadow-lg">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 text-sm font-medium rounded-sm transition-colors ${
                    location === link.href
                      ? 'bg-[#26495c] text-white'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-[#26495c]'
                  }`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <Link href="/get-a-quote" className="btn-primary w-full text-center block">
                  Get Your Free Quote
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
