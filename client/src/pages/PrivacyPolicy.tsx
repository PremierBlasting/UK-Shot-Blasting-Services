/**
 * UK Shot Blasting Services — Privacy Policy Page
 */

import { useEffect } from 'react';
import { SITE } from '@/lib/siteData';

export default function PrivacyPolicy() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-20" style={{ backgroundColor: '#26495c' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="section-heading text-3xl md:text-4xl text-white mb-2">Privacy Policy</h1>
          <p className="text-sm" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>Last updated: January 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <div className="space-y-8" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>1. Introduction</h2>
              <p className="text-sm leading-relaxed" style={{ color: '#3d4f5a' }}>
                UK Shot Blasting Services ("we", "our", "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or contact us about our services.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>2. Information We Collect</h2>
              <p className="text-sm leading-relaxed mb-3" style={{ color: '#3d4f5a' }}>
                We may collect the following information when you submit an enquiry or contact us:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm" style={{ color: '#3d4f5a' }}>
                <li>Your name</li>
                <li>Contact details (phone number and email address)</li>
                <li>Details about your project or enquiry</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>3. How We Use Your Information</h2>
              <p className="text-sm leading-relaxed mb-3" style={{ color: '#3d4f5a' }}>
                We use the information you provide solely to:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm" style={{ color: '#3d4f5a' }}>
                <li>Respond to your enquiry and provide a quote</li>
                <li>Communicate with you about your project</li>
                <li>Improve our services</li>
              </ul>
              <p className="text-sm leading-relaxed mt-3" style={{ color: '#3d4f5a' }}>
                We will never sell, rent, or share your personal information with third parties for marketing purposes.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>4. Data Retention</h2>
              <p className="text-sm leading-relaxed" style={{ color: '#3d4f5a' }}>
                We retain your personal data only for as long as necessary to fulfil the purpose for which it was collected, or as required by law. Enquiry data is typically retained for up to 2 years.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>5. Your Rights</h2>
              <p className="text-sm leading-relaxed mb-3" style={{ color: '#3d4f5a' }}>
                Under the UK General Data Protection Regulation (UK GDPR), you have the right to:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm" style={{ color: '#3d4f5a' }}>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Withdraw consent at any time</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>6. Cookies</h2>
              <p className="text-sm leading-relaxed" style={{ color: '#3d4f5a' }}>
                Our website may use cookies to improve your browsing experience. These are small text files stored on your device. You can control cookie settings through your browser preferences.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#1a3341' }}>7. Contact Us</h2>
              <p className="text-sm leading-relaxed" style={{ color: '#3d4f5a' }}>
                If you have any questions about this Privacy Policy or wish to exercise your rights, please contact us:
              </p>
              <div className="mt-3 space-y-1 text-sm" style={{ color: '#3d4f5a' }}>
                <p>Email: <a href={SITE.emailHref} className="underline hover:text-[#26495c]">{SITE.email}</a></p>
                <p>Phone: <a href={SITE.phoneHref} className="underline hover:text-[#26495c]">{SITE.phone}</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
