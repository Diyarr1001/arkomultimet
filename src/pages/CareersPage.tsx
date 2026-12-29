import React, { useState } from 'react';
import { Briefcase, GraduationCap, Wrench, Users, Send, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const CareersPage: React.FC = () => {
  useDocumentTitle(
    'Careers | ARKO Multimet Private Limited',
    'Explore career opportunities, engineering culture, and general career enquiries at ARKO Multimet Private Limited.'
  );
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    discipline: 'Foundry & Metallurgy',
    message: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Please provide your name and email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Careers at ARKO"
        title="BUILD WITH PRECISION AND PURPOSE"
        accentWord="PRECISION"
        subtitle="We value disciplined engineering, shop-floor ownership, and continuous technical growth in non-ferrous metal casting."
        image="/images/hero-furnace.jpg"
        imageAlt="Industrial foundry engineering career environment"
      />

      {/* Culture & Development */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
              Working at ARKO
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
              ENGINEERING &amp; MANUFACTURING <span className="text-[#F36B21]">CULTURE</span>
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Wrench,
                title: 'Hands-On Engineering',
                desc: 'Direct involvement in non-ferrous melting, mould preparation, and casting process discipline.',
              },
              {
                icon: GraduationCap,
                title: 'Professional Development',
                desc: 'Continuous learning across metallurgical control, quality inspection, and industrial safety.',
              },
              {
                icon: Users,
                title: 'Accountable Teamwork',
                desc: 'Collaborative environment where shop-floor precision and engineering clarity go hand in hand.',
              },
              {
                icon: Briefcase,
                title: 'Long-Term Growth',
                desc: 'Opportunity to grow alongside a focused industrial enterprise in Five Star MIDC, Kagal.',
              },
            ].map((item) => (
              <StaggerItem
                key={item.title}
                className="bg-[#171419] border border-white/10 p-7 space-y-4"
              >
                <item.icon className="w-6 h-6 text-[#F36B21]" />
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#B7B7B7] leading-relaxed">{item.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* General Career Enquiry Form */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                Talent Network
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                GENERAL CAREER ENQUIRY
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#B7B7B7] leading-relaxed">
                While specific openings are shared as operational requirements expand, engineers,
                metallurgists, quality specialists, and foundry professionals are welcome to submit
                their profile for future consideration.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 bg-[#0B090C] border border-white/10 p-7 sm:p-10">
            {submitted ? (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-3 text-[#F36B21]">
                  <CheckCircle2 className="w-6 h-6" />
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    Profile Enquiry Received
                  </h3>
                </div>
                <p className="text-sm text-[#B7B7B7]">
                  Thank you, {form.name}. Your career enquiry for {form.discipline} has been noted.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && <p className="text-xs text-[#F36B21]">{error}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#171419] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#171419] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#171419] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white"
                  />
                  <select
                    value={form.discipline}
                    onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                    className="w-full bg-[#171419] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white"
                  >
                    <option>Foundry &amp; Metallurgy</option>
                    <option>Quality &amp; Inspection</option>
                    <option>Production &amp; Operations</option>
                    <option>Maintenance &amp; Engineering</option>
                    <option>Administration &amp; Commercial</option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  placeholder="Brief summary of your background and experience..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#171419] border border-white/15 focus:border-[#F36B21] focus:outline-none px-4 py-3 text-sm text-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[#F36B21] hover:bg-[#FF7E38] text-white text-xs font-semibold uppercase tracking-[0.14em] px-7 py-3.5 transition-colors"
                >
                  <span>Submit Career Enquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
