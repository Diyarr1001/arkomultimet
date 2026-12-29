import React from 'react';
import { Compass, Shield, Target, Users, FileCheck2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { ArkoLogo } from '../components/ArkoLogo';
import { COMPANY_INFO } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const AboutPage: React.FC = () => {
  useDocumentTitle(
    'About Us | ARKO Multimet Private Limited',
    'Corporate profile, vision, mission, leadership, and official registration details of ARKO Multimet Private Limited, Kagal, Kolhapur.'
  );

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Corporate Profile"
        title="BUILDING INDUSTRIAL VALUE THROUGH PRECISION AND ENGINEERING."
        accentWord="PRECISION"
        subtitle="ARKO Multimet Private Limited is an industrial enterprise focused on non-ferrous metal casting and disciplined manufacturing relationships."
        image="/images/hero-furnace.jpg"
        imageAlt="Industrial non-ferrous metal melting furnace"
      />

      {/* Company Introduction & Brand Identity */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 edge-container py-16 lg:py-24 space-y-6">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                Who We Are
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
                DEDICATED TO <span className="text-[#F36B21]">NON-FERROUS</span> CASTING EXCELLENCE
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4 text-[#B7B7B7] text-base leading-relaxed">
                <p>
                  Incorporated under the Companies Act, {COMPANY_INFO.name} is registered in the
                  casting of non-ferrous metals ({COMPANY_INFO.nicCode}). Headquartered at Five Star
                  MIDC, Kagal, Kolhapur—one of western India’s established engineering and foundry
                  hubs—the company is structured to build dependable, precision-oriented
                  manufacturing capabilities.
                </p>
                <p>
                  Our focus rests on engineering clarity, metallurgical responsibility, and
                  long-term partnerships with industrial buyers, OEMs, and machinery manufacturers
                  seeking consistent non-ferrous cast components.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 bg-[#171419] border-t lg:border-t-0 lg:border-l border-white/10 p-10 lg:p-14 flex flex-col items-center justify-center text-center space-y-6">
            <Reveal direction="right" className="flex flex-col items-center space-y-5">
              <ArkoLogo variant="main" className="w-52 sm:w-60 h-auto" tone="silver" />
              <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#7A7D82]">
                {COMPANY_INFO.status}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Business Philosophy */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem className="bg-[#0B090C] border border-white/10 p-8 space-y-4">
              <Target className="w-6 h-6 text-[#F36B21]" />
              <h3 className="font-display text-2xl font-bold uppercase text-white">Our Vision</h3>
              <p className="text-sm text-[#B7B7B7] leading-relaxed">
                To establish a trusted, engineering-driven non-ferrous metal casting enterprise
                recognized for metallurgical consistency, disciplined execution, and enduring
                industrial partnerships.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-[#0B090C] border border-white/10 p-8 space-y-4">
              <Compass className="w-6 h-6 text-[#F36B21]" />
              <h3 className="font-display text-2xl font-bold uppercase text-white">Our Mission</h3>
              <p className="text-sm text-[#B7B7B7] leading-relaxed">
                To deliver precision-focused non-ferrous casting solutions through controlled
                processes, transparent technical collaboration, and continuous operational
                improvement.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-[#0B090C] border border-white/10 p-8 space-y-4">
              <Shield className="w-6 h-6 text-[#F36B21]" />
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                Business Philosophy
              </h3>
              <p className="text-sm text-[#B7B7B7] leading-relaxed">
                Precision, strength, innovation, and reliability guide every decision—prioritizing
                honest engineering communication, accountable governance, and sustainable value
                creation.
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Manufacturing Focus & Engineering Approach */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Reveal className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#F36B21]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                Manufacturing Focus
              </span>
            </div>
            <h3 className="font-display text-3xl font-bold uppercase text-white">
              NON-FERROUS METALLURGY
            </h3>
            <p className="text-[#B7B7B7] text-base leading-relaxed">
              Non-ferrous alloys—including aluminium, brass, bronze, copper, and zinc families—require
              specialized melting control, degassing discipline, and thermal management distinct from
              ferrous foundries. Our focus is aligned exclusively with non-ferrous casting
              requirements.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#F36B21]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                Engineering Approach
              </span>
            </div>
            <h3 className="font-display text-3xl font-bold uppercase text-white">
              DRAWING-TO-CASTING ALIGNMENT
            </h3>
            <p className="text-[#B7B7B7] text-base leading-relaxed">
              Every industrial component begins with functional requirements: load, conductivity,
              corrosion resistance, and machinability. We emphasize early technical review of
              part geometry, alloy selection, and inspection criteria before production.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Leadership & Corporate Identity Details */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Board of Directors */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <Users className="w-4 h-4 text-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Leadership
                </span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white">
                BOARD OF DIRECTORS
              </h3>
            </Reveal>

            <div className="space-y-3">
              {COMPANY_INFO.directors.map((director, index) => (
                <Reveal key={director} delay={index * 0.06}>
                  <div className="bg-[#0B090C] border border-white/10 p-5 flex items-center justify-between">
                    <div>
                      <p className="text-base font-semibold text-white">{director}</p>
                      <p className="text-xs uppercase tracking-wider text-[#7A7D82] mt-0.5">
                        Director — {COMPANY_INFO.shortName}
                      </p>
                    </div>
                    <span className="font-mono-tech text-xs text-[#F36B21]">0{index + 1}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Corporate Identity Table */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <FileCheck2 className="w-4 h-4 text-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Verified Registry Information
                </span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white">
                CORPORATE IDENTITY DETAILS
              </h3>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bg-[#0B090C] border border-white/10 divide-y divide-white/10 text-sm">
                {[
                  ['Company Name', COMPANY_INFO.name],
                  ['Corporate Identity Number (CIN)', COMPANY_INFO.cin],
                  ['Company Status', COMPANY_INFO.status],
                  ['Date of Incorporation', COMPANY_INFO.incorporationDate],
                  ['Registrar of Companies', COMPANY_INFO.roc],
                  ['Industry Classification', `${COMPANY_INFO.nicCode} – ${COMPANY_INFO.primaryActivity}`],
                  ['Authorized Capital', COMPANY_INFO.authorizedCapital],
                  ['Paid-up Capital', COMPANY_INFO.paidUpCapital],
                  ['Registered Address', COMPANY_INFO.address.full],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-5 py-3.5"
                  >
                    <span className="sm:col-span-5 text-[#7A7D82] font-medium">{label}</span>
                    <span className="sm:col-span-7 text-white font-mono-tech text-xs sm:text-sm">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Corporate Enquiries"
        title="CONNECT WITH OUR LEADERSHIP & ENGINEERING TEAM"
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="View Capabilities"
        secondaryTo="/products"
      />
    </PageWrapper>
  );
};
