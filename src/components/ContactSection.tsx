import React, {useEffect, useState} from 'react';
import {CheckCircle2, AlertCircle, Loader2, MapPin, Phone, Mail, Clock} from 'lucide-react';
import {ATELIER_SERVICES, STUDIO_OFFICES} from '../data/studioData';
import {BrandLogoMark} from './ArchitecturalVisuals';

interface ContactSectionProps {
  preselectedService?: string;
  prefilledMessage?: string;
  onNavigateSection: (sectionId: string) => void;
  onOpenPortal: () => void;
}

const BUDGET_BRACKETS = [
  '£80,000 – £150,000',
  '£150,000 – £350,000',
  '£350,000 – £750,000',
  '£750,000+',
  'Advisory / Audit Only',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  prefilledMessage,
  onNavigateSection,
  onOpenPortal,
}) => {
  // Project / Consultation Inquiry State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || ATELIER_SERVICES[0].title);
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState(BUDGET_BRACKETS[1]);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState(prefilledMessage || '');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<{referenceId: string; message: string} | null>(
    null
  );

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterBusy, setNewsletterBusy] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  const activeOffice = STUDIO_OFFICES[0];

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (fullName.trim().length < 2) {
      setFormError('Please provide your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please provide a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setFormError('Please share brief details about your space (minimum 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          type: 'consultation',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          location: location.trim(),
          budget,
          preferredDate,
          message: message.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Submission could not be completed.');
      }

      setFormSuccess({
        referenceId: data.referenceId,
        message: data.message,
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setPreferredDate('');
      setMessage('');
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Unable to submit inquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus(null);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus({kind: 'error', text: 'Please enter a valid email address.'});
      return;
    }

    setNewsletterBusy(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          type: 'newsletter',
          email: newsletterEmail.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to subscribe.');
      }
      setNewsletterStatus({kind: 'success', text: data.message});
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterStatus({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Unable to subscribe right now.',
      });
    } finally {
      setNewsletterBusy(false);
    }
  };

  return (
    <>
      <section
        id="contacts"
        aria-labelledby="contacts-heading"
        className="relative w-full surface-plaster border-t border-white/[0.06] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Studio Contact Information */}
            <div className="lg:col-span-5">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#9b9da3] mb-3">
                Private Commissions
              </p>
              <h2
                id="contacts-heading"
                className="font-serif text-[38px] sm:text-[48px] leading-[1.02] font-normal text-white"
              >
                CONTACTS
              </h2>
              <p className="mt-5 text-[13px] leading-[1.7] text-[#c5c7cc] max-w-[380px]">
                Every residential commission begins with a private consultation at our Chelsea
                studio in London, on site, or via private video review.
              </p>

              <div className="mt-8 p-6 bg-[#1a1b1d]/85 border border-white/10 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#b4b6bb] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-[#9b9da3]">
                      Studio Location
                    </div>
                    <div className="text-[13.5px] text-white mt-0.5">{activeOffice.address}</div>
                    <div className="text-[12px] text-[#9b9da3]">London & Beyond</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#b4b6bb] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-[#9b9da3]">
                      Telephone
                    </div>
                    <a
                      href={`tel:${activeOffice.phone.replace(/\s+/g, '')}`}
                      className="text-[13.5px] text-white hover:underline mt-0.5 inline-block tabular-nums"
                    >
                      {activeOffice.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#b4b6bb] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-[#9b9da3]">Email</div>
                    <a
                      href={`mailto:${activeOffice.email}`}
                      className="text-[13.5px] text-white hover:underline mt-0.5 inline-block"
                    >
                      {activeOffice.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#b4b6bb] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-[#9b9da3]">
                      Studio Hours & Instagram
                    </div>
                    <div className="text-[13px] text-[#d5d7db] mt-0.5">{activeOffice.hours}</div>
                    <div className="text-[12px] text-[#9b9da3] mt-0.5">
                      Instagram {activeOffice.instagram}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Project & Consultation Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 lg:p-10 bg-[#1a1b1d]/90 border border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-white/10">
                  <div>
                    <h3 className="font-serif text-[26px] text-white leading-tight">
                      Request a Private Consultation
                    </h3>
                    <p className="text-[12.5px] text-[#9b9da3] mt-1">
                      Share your property details and preferred date. Fields marked with * are
                      required.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleInquirySubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-[12px] text-[#d5d7db] mb-1.5"
                      >
                        Full Name <span className="text-white">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Victoria Sterling"
                        className="w-full px-3.5 py-2.5 bg-[#131416] border border-white/15 text-[13px] text-white placeholder-[#6f7278] focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-[12px] text-[#d5d7db] mb-1.5"
                      >
                        Email Address <span className="text-white">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.co.uk"
                        className="w-full px-3.5 py-2.5 bg-[#131416] border border-white/15 text-[13px] text-white placeholder-[#6f7278] focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-[12px] text-[#d5d7db] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+44 20 7946 0832"
                        className="w-full px-3.5 py-2.5 bg-[#131416] border border-white/15 text-[13px] text-white placeholder-[#6f7278] focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-location"
                        className="block text-[12px] text-[#d5d7db] mb-1.5"
                      >
                        Project Location & Approx. Area
                      </label>
                      <input
                        id="inquiry-location"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Chelsea, London · 240 m²"
                        className="w-full px-3.5 py-2.5 bg-[#131416] border border-white/15 text-[13px] text-white placeholder-[#6f7278] focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-[12px] text-[#d5d7db] mb-1.5"
                      >
                        Service Required <span className="text-white">*</span>
                      </label>
                      <select
                        id="inquiry-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#131416] border border-white/15 text-[13px] text-white focus:outline-none focus:border-white transition-colors"
                      >
                        {ATELIER_SERVICES.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-budget"
                        className="block text-[12px] text-[#d5d7db] mb-1.5"
                      >
                        Estimated Investment
                      </label>
                      <select
                        id="inquiry-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#131416] border border-white/15 text-[13px] text-white focus:outline-none focus:border-white transition-colors"
                      >
                        {BUDGET_BRACKETS.map((bracket) => (
                          <option key={bracket} value={bracket}>
                            {bracket}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-date"
                        className="block text-[12px] text-[#d5d7db] mb-1.5"
                      >
                        Preferred Consultation Date
                      </label>
                      <input
                        id="inquiry-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#131416] border border-white/15 text-[13px] text-white focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-[12px] text-[#d5d7db] mb-1.5"
                    >
                      Project Details & Timeline <span className="text-white">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the property condition, rooms involved, and your target move-in season."
                      className="w-full px-3.5 py-2.5 bg-[#131416] border border-white/15 text-[13px] text-white placeholder-[#6f7278] focus:outline-none focus:border-white transition-colors resize-y"
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 bg-[#2d1a1a] border border-red-400/35 text-[12.5px] text-red-200"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-300" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {formSuccess && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 p-4 bg-[#1c2620] border border-emerald-400/35 text-[12.5px] text-emerald-100"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-300" />
                      <div>
                        <div className="font-medium text-white">
                          Consultation Request Logged · Ref {formSuccess.referenceId}
                        </div>
                        <p className="mt-1 text-emerald-100/85">{formSuccess.message}</p>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>{submitting ? 'Submitting Inquiry...' : 'Submit Consultation Request'}</span>
                    </button>

                    <span className="text-[11.5px] text-[#9b9da3]">
                      Direct response within 1 business day
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL FOOTER */}
      <footer className="w-full bg-[#161719] border-t border-white/10 py-14">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-4 space-y-4">
              <div className="flex flex-col items-start gap-1">
                <BrandLogoMark className="w-7 h-3.5 text-white" />
                <span className="font-serif text-lg tracking-[0.06em] text-white">
                  ATELIER MAISONNE
                </span>
              </div>
              <p className="text-[12.5px] leading-[1.7] text-[#9b9da3] max-w-[290px]">
                Spaces That Feel Like Home. Designed to Feel Like Art. Luxury interior architecture
                and bespoke residential design by Eleanor Whitmore.
              </p>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-6 text-[12.5px]">
              <div className="space-y-2.5">
                <div className="text-[11px] uppercase tracking-wider text-[#808389]">Studio</div>
                <button
                  type="button"
                  onClick={() => onNavigateSection('about')}
                  className="block text-[#c5c7cc] hover:text-white transition-colors"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('portfolio')}
                  className="block text-[#c5c7cc] hover:text-white transition-colors"
                >
                  Portfolio
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('atelier')}
                  className="block text-[#c5c7cc] hover:text-white transition-colors"
                >
                  Atelier & Services
                </button>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="block text-[#c5c7cc] hover:text-white transition-colors"
                >
                  Client Portal
                </button>
              </div>

              <div className="space-y-2.5">
                <div className="text-[11px] uppercase tracking-wider text-[#808389]">Chelsea</div>
                <div className="text-[#c5c7cc]">
                  Chelsea, London
                  <br />
                  United Kingdom
                </div>
                <div className="text-[#c5c7cc] pt-1">
                  Instagram
                  <br />
                  @atelier.maisonne
                </div>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="text-[11px] uppercase tracking-wider text-[#808389] mb-2">
                Quarterly Architectural Journal
              </div>
              <p className="text-[12.5px] text-[#9b9da3] mb-4">
                Seasonal monographs, material notes, and completed London residential openings.
              </p>
              <form onSubmit={handleNewsletterSubmit} noValidate className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for studio journal
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 min-w-0 px-3 py-2 bg-[#101113] border border-white/15 text-[12.5px] text-white placeholder-[#6f7278] focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  disabled={newsletterBusy}
                  className="px-4 py-2 bg-white text-[#1c1d1f] text-[12px] font-medium rounded-[2px] hover:bg-[#e5e6e8] disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  {newsletterBusy ? 'Saving...' : 'Subscribe'}
                </button>
              </form>
              {newsletterStatus && (
                <p
                  className={`mt-2 text-[11.5px] ${
                    newsletterStatus.kind === 'error' ? 'text-red-300' : 'text-emerald-300'
                  }`}
                >
                  {newsletterStatus.text}
                </p>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11.5px] text-[#808389]">
            <span>© {new Date().getFullYear()} ATELIER MAISONNE · Chelsea, London, United Kingdom</span>
            <span>hello@ateliermaisonne.com · +44 20 7946 0832 · @atelier.maisonne</span>
          </div>
        </div>
      </footer>
    </>
  );
};
