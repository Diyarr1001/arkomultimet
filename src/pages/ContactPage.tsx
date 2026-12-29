import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Mail, Phone, Send, CheckCircle2, Building2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import { COMPANY_INFO } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const ContactPage: React.FC = () => {
  useDocumentTitle(
    'Contact Us | ARKO Multimet Private Limited',
    'Contact ARKO Multimet Private Limited at Plot No. D-176, Five Star MIDC, Kagal, Kolhapur, Maharashtra – 416216, India.'
  );
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || 'General Business Enquiry';

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    enquiryType: initialSubject,
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) nextErrors.message = 'Please enter your enquiry details.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Get In Touch"
        title="INITIATE AN INDUSTRIAL ENQUIRY"
        accentWord="INDUSTRIAL"
        subtitle="Connect with ARKO Multimet Private Limited for non-ferrous metal casting discussions, corporate enquiries, and partnership opportunities."
        image="/images/quality-inspection.jpg"
        imageAlt="ARKO Multimet technical enquiry"
      />

      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="bg-[#171419] border border-white/10 p-7 sm:p-10 space-y-8">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                    Enquiry Form
                  </span>
                  <h2 className="font-display text-3xl font-bold uppercase text-white">
                    SEND A MESSAGE
                  </h2>
                </div>

                {submitted ? (
                  <div className="bg-[#0B090C] border border-[#F36B21]/60 p-8 space-y-4">
                    <div className="flex items-center gap-3 text-[#F36B21]">
                      <CheckCircle2 className="w-6 h-6" />
                      <h3 className="font-display text-2xl font-bold uppercase text-white">
                        Enquiry Recorded
                      </h3>
                    </div>
                    <p className="text-sm text-[#B7B7B7] leading-relaxed">
                      Thank you, <span className="text-white font-medium">{formData.name}</span>.
                      Your enquiry regarding{' '}
                      <span className="text-white font-medium">{formData.enquiryType}</span> has
                      been logged for review by our team.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          company: '',
                          email: '',
                          phone: '',
                          enquiryType: 'General Business Enquiry',
                          message: '',
                        });
                      }}
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F36B21] hover:text-white transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="name"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7B7B7]"
                        >
                          Full Name <span className="text-[#F36B21]">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#7A7D82]"
                        />
                        {errors.name && <p className="text-xs text-[#F36B21]">{errors.name}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="company"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7B7B7]"
                        >
                          Company Name
                        </label>
                        <input
                          id="company"
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Organization name"
                          className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#7A7D82]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7B7B7]"
                        >
                          Email Address <span className="text-[#F36B21]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#7A7D82]"
                        />
                        {errors.email && <p className="text-xs text-[#F36B21]">{errors.email}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7B7B7]"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 ..."
                          className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#7A7D82]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="enquiryType"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7B7B7]"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="enquiryType"
                        value={formData.enquiryType}
                        onChange={(e) =>
                          setFormData({ ...formData, enquiryType: e.target.value })
                        }
                        className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white"
                      >
                        <option value="General Business Enquiry">General Business Enquiry</option>
                        <option value="Aluminium Casting">Aluminium Casting</option>
                        <option value="Brass Casting">Brass Casting</option>
                        <option value="Bronze Casting">Bronze Casting</option>
                        <option value="Copper Alloy Casting">Copper Alloy Casting</option>
                        <option value="Zinc Alloy Casting">Zinc Alloy Casting</option>
                        <option value="Partnership & Vendor Registration">
                          Partnership &amp; Vendor Registration
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7B7B7]"
                      >
                        Message / Technical Requirements <span className="text-[#F36B21]">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share alloy family, component application, or enquiry details..."
                        className="w-full bg-[#0B090C] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#7A7D82]"
                      />
                      {errors.message && (
                        <p className="text-xs text-[#F36B21]">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 bg-[#F36B21] hover:bg-[#FF7E38] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors"
                    >
                      <span>Submit Enquiry</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>

          {/* Address & Map Column */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={0.1}>
              <div className="bg-[#171419] border border-white/10 p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-[#F36B21]" />
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    {COMPANY_INFO.name}
                  </h3>
                </div>

                <div className="space-y-5 text-sm text-[#B7B7B7]">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#F36B21] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white mb-1">
                        Registered Address
                      </p>
                      <address className="not-italic leading-relaxed">
                        {COMPANY_INFO.address.line1}
                        <br />
                        {COMPANY_INFO.address.line2}
                        <br />
                        {COMPANY_INFO.address.line3}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#F36B21] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white mb-1">
                        Official Email
                      </p>
                      <p className="text-white">{COMPANY_INFO.contactPlaceholders.email}</p>
                      <p className="text-[11px] text-[#7A7D82]">
                        {COMPANY_INFO.contactPlaceholders.emailNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#F36B21] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white mb-1">
                        Telephone
                      </p>
                      <p className="text-white">{COMPANY_INFO.contactPlaceholders.phone}</p>
                      <p className="text-[11px] text-[#7A7D82]">
                        {COMPANY_INFO.contactPlaceholders.phoneNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Location Map Embed */}
            <Reveal delay={0.16}>
              <div className="bg-[#171419] border border-white/10 overflow-hidden">
                <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F36B21]">
                    Location Map • Kagal, Kolhapur
                  </span>
                  <a
                    href="https://maps.google.com/?q=Five+Star+MIDC+Kagal+Kolhapur+Maharashtra+416216"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#B7B7B7] hover:text-white underline"
                  >
                    Open in Maps
                  </a>
                </div>
                <iframe
                  title="Five Star MIDC Kagal Kolhapur Location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=74.29%2C16.56%2C74.37%2C16.62&layer=mapnik"
                  className="w-full h-64 grayscale invert contrast-125 opacity-85 border-0"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
