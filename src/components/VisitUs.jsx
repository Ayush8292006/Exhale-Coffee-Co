import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import SplitTextReveal from './ui/SplitTextReveal';

const ENQUIRY_TYPES = [
  'Café Visit / Table',
  'Coffee Beans Order',
  'Wholesale Partnership',
  'Events & General',
];

export default function VisitUs({ prefill }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    enquiryType: ENQUIRY_TYPES[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setSubmitted(false);
    setForm((prev) => ({
      ...prev,
      enquiryType: ENQUIRY_TYPES.includes(prefill.type)
        ? prefill.type
        : prev.enquiryType,
      message: prefill.message || prev.message,
    }));
  }, [prefill]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="visit"
      className="relative bg-[#F5EDE1] py-24 text-[#1B1310] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#B8693A]" />
            <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
              Visit Us &amp; Contact
            </span>
          </div>
          <SplitTextReveal
            as="h2"
            lines={['Find us on', 'Golf Course Road.']}
            className="font-serif text-4xl leading-[1.1] font-light tracking-[-0.02em] text-[#1B1310] sm:text-5xl"
          />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Address, Hours, Contact & Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="grid gap-6 rounded-3xl border border-[#1B1310]/10 bg-[#E6D3BA]/45 p-7 sm:grid-cols-2 sm:p-8">
              {/* Address */}
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-[#B8693A]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Address</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#1B1310]">
                  {SITE_CONFIG.location.addressLine1}
                  <br />
                  {SITE_CONFIG.location.addressLine2}
                </p>
                <a
                  href={SITE_CONFIG.location.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#B8693A] hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Hours */}
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-[#B8693A]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Opening Hours</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-[#1B1310]">
                  {SITE_CONFIG.hours.map((row) => (
                    <li key={row.days} className="flex flex-col">
                      <span className="text-xs text-[#3A261C]/70">{row.days}</span>
                      <span className="font-medium">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Contact */}
              <div className="border-t border-[#1B1310]/10 pt-5 sm:col-span-2">
                <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#1B1310]">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#B8693A]"
                  >
                    <Phone className="h-4 w-4 text-[#B8693A]" />
                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#B8693A]"
                  >
                    <Mail className="h-4 w-4 text-[#B8693A]" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#B8693A]"
                  >
                    <Instagram className="h-4 w-4 text-[#B8693A]" />
                    <span>{SITE_CONFIG.contact.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-[#1B1310]/10 bg-[#E6D3BA] shadow-[0_16px_44px_rgba(27,19,16,0.08)]">
              <iframe
                title="Exhale Coffee Co Location — A1/65, Golf Course Road, Sector 55, Gurugram"
                src={SITE_CONFIG.location.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[300px] w-full border-0 grayscale-[25%] contrast-[1.04] sm:h-[340px]"
              />
            </div>
          </div>

          {/* Right Column: Contact / Wholesale Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="rounded-3xl border border-[#1B1310]/10 bg-[#1B1310] p-7 text-[#F5EDE1] shadow-[0_24px_60px_rgba(27,19,16,0.14)] sm:p-10 lg:col-span-6"
          >
            <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B8693A]">
              Write to the Roastery
            </span>
            <h3 className="mt-2 font-serif text-3xl font-light text-[#F5EDE1]">
              Enquiries &amp; Wholesale
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#E6D3BA]/75">
              Ordering fresh beans, planning a visit, or exploring a wholesale
              supply partnership? Leave us a note and our team will respond
              shortly.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#8A9A7B]/40 bg-[#3A261C]/60 p-7 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#8A9A7B]" />
                <h4 className="mt-4 font-serif text-2xl font-light text-[#F5EDE1]">
                  Thank you, {form.name || 'friend'}.
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#E6D3BA]/80">
                  We have received your{' '}
                  <span className="text-[#F5EDE1]">{form.enquiryType}</span>{' '}
                  enquiry. Our team at Sector 55 will get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      phone: '',
                      email: '',
                      enquiryType: ENQUIRY_TYPES[0],
                      message: '',
                    });
                  }}
                  className="mt-6 rounded-full border border-[#E6D3BA]/30 px-6 py-2.5 text-xs tracking-[0.16em] uppercase text-[#E6D3BA] transition-colors hover:border-[#B8693A] hover:text-[#F5EDE1]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#E6D3BA]/75"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-xl border border-[#F5EDE1]/15 bg-[#251A15] px-4 py-3 text-sm text-[#F5EDE1] placeholder:text-[#E6D3BA]/35 focus:border-[#B8693A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#E6D3BA]/75"
                    >
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-2 w-full rounded-xl border border-[#F5EDE1]/15 bg-[#251A15] px-4 py-3 text-sm text-[#F5EDE1] placeholder:text-[#E6D3BA]/35 focus:border-[#B8693A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#E6D3BA]/75"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-[#F5EDE1]/15 bg-[#251A15] px-4 py-3 text-sm text-[#F5EDE1] placeholder:text-[#E6D3BA]/35 focus:border-[#B8693A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#E6D3BA]/75"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="contact-type"
                      name="enquiryType"
                      value={form.enquiryType}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-xl border border-[#F5EDE1]/15 bg-[#251A15] px-4 py-3 text-sm text-[#F5EDE1] focus:border-[#B8693A] focus:outline-none"
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#1B1310]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] tracking-[0.18em] uppercase text-[#E6D3BA]/75"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your preferred beans, weekly volume, or visit..."
                    className="mt-2 w-full resize-none rounded-xl border border-[#F5EDE1]/15 bg-[#251A15] px-4 py-3 text-sm text-[#F5EDE1] placeholder:text-[#E6D3BA]/35 focus:border-[#B8693A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#B8693A] py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F5EDE1] transition-all duration-300 hover:bg-[#a35a30] hover:shadow-[0_10px_28px_rgba(184,105,58,0.35)]"
                >
                  <span>Send Enquiry</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
