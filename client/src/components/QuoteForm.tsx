/**
 * UK Shot Blasting Services — Quote Form Component
 * 100% Shot Blasting Services focused
 */

import { useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';

const PROJECT_TYPES = [
  { value: 'concrete-floor', label: 'Concrete Floor Shot Blasting' },
  { value: 'steel-structural', label: 'Steel & Structural Shot Blasting' },
  { value: 'brick-stone', label: 'Brick & Stone Shot Blasting' },
  { value: 'container-plant', label: 'Container & Plant Shot Blasting' },
  { value: 'fire-damage', label: 'Fire Damage Shot Blasting' },
  { value: 'industrial-floor', label: 'Industrial Floor Preparation' },
  { value: 'other', label: 'Other / Not Sure' },
];

interface QuoteFormProps {
  variant?: 'hero' | 'full';
  className?: string;
  hideTitle?: boolean;
}

export default function QuoteForm({ variant = 'hero', className = '', hideTitle = false }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    message: '',
    consent: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const target = e.target;
    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm(prev => ({ ...prev, [target.name]: target.checked }));
    } else {
      setForm(prev => ({ ...prev, [target.name]: target.value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className={`flex flex-col items-center justify-center text-center py-12 px-6 ${className}`}>
        <CheckCircle size={48} className="mb-4" style={{ color: '#d4a843' }} />
        <h3 className="text-xl font-bold mb-2 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Thank You!</h3>
        <p className="text-sm" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
          We've received your enquiry and will respond within 24 hours.
        </p>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`${className}`}>
        {!hideTitle && (
          <>
            <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              Get Your Free Quote
            </h3>
            <p className="text-xs mb-5" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
              Same-day response guaranteed
            </p>
          </>
        )}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold mb-1.5 text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Full Name <span style={{ color: '#d4a843' }}>*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Smith"
              required
              className="form-input"
              style={{ backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5 text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Phone Number <span style={{ color: '#d4a843' }}>*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="07123 456789"
              required
              className="form-input"
              style={{ backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5 text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Project Type <span style={{ color: '#d4a843' }}>*</span>
            </label>
            <select
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
              required
              className="form-input"
              style={{ backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.2)', color: form.projectType ? 'white' : 'rgba(255,255,255,0.5)' }}
            >
              <option value="" disabled>Select Project Type</option>
              {PROJECT_TYPES.map(t => (
                <option key={t.value} value={t.value} style={{ color: '#1a1a1a', backgroundColor: 'white' }}>{t.label}</option>
              ))}
            </select>
          </div>
          <div className="flex items-start gap-2 pt-1">
            <input
              type="checkbox"
              name="consent"
              id="hero-consent"
              checked={form.consent}
              onChange={handleChange}
              required
              className="mt-0.5 w-4 h-4 rounded-sm flex-shrink-0"
              style={{ accentColor: '#d4a843' }}
            />
            <label htmlFor="hero-consent" className="text-xs leading-relaxed" style={{ color: '#9bb3bf', fontFamily: "'Montserrat', sans-serif" }}>
              I agree to the{' '}
              <a href="/privacy-policy" className="underline hover:text-yellow-400 transition-colors">Privacy Policy</a>
              {' '}and consent to being contacted about my enquiry.
            </label>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : null}
            {loading ? 'Sending...' : 'Request Your Free Quote'}
          </button>
        </form>
      </div>
    );
  }

  // Full variant
  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: "'Montserrat', sans-serif", color: '#1a3341' }}>
            Name <span style={{ color: '#d4a843' }}>*</span>
          </label>
          <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="John Smith" required className="form-input" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: "'Montserrat', sans-serif", color: '#1a3341' }}>
            Email <span style={{ color: '#d4a843' }}>*</span>
          </label>
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john.smith@example.com" required className="form-input" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: "'Montserrat', sans-serif", color: '#1a3341' }}>
            Phone <span style={{ color: '#d4a843' }}>*</span>
          </label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="07123 456789" required className="form-input" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: "'Montserrat', sans-serif", color: '#1a3341' }}>
            Project Type
          </label>
          <select name="projectType" value={form.projectType} onChange={handleChange} className="form-input">
            <option value="">Select Project Type</option>
            {PROJECT_TYPES.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: "'Montserrat', sans-serif", color: '#1a3341' }}>
          Tell us about your project <span style={{ color: '#d4a843' }}>*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Surface type, approximate area, existing condition, what you're preparing for..."
          required
          rows={5}
          className="form-input resize-none"
        />
      </div>
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          name="consent"
          id="full-consent"
          checked={form.consent}
          onChange={handleChange}
          required
          className="mt-0.5 w-4 h-4 rounded-sm flex-shrink-0"
          style={{ accentColor: '#d4a843' }}
        />
        <label htmlFor="full-consent" className="text-sm leading-relaxed" style={{ color: '#555', fontFamily: "'Montserrat', sans-serif" }}>
          I agree to the{' '}
          <a href="/privacy-policy" className="underline hover:text-[#26495c] transition-colors">Privacy Policy</a>
          {' '}and consent to being contacted about my enquiry.
        </label>
      </div>
      <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center gap-2">
        {loading ? <Loader2 size={16} className="animate-spin" /> : null}
        {loading ? 'Sending...' : 'Send My Enquiry'}
      </button>
    </form>
  );
}
