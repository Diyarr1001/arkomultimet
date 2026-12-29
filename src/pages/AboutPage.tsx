import React from 'react';
import { Compass, Shield, Target, Users, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { ArkoLogo } from '../components/ArkoLogo';
import { COMPANY_INFO } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const AboutPage: React.FC = () => {
  useDocumentTitle(
    'About Us | ARKO Multimet Private Limited',
    'Corporate profile, vision, mission, leadership, and non-ferrous metal casting focus of ARKO Multimet Private Limited, Kagal, Kolhapur.'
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

      {/* 1. Brand & Corporate Overview Banner */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 flex flex-col items-start lg:items-center justify-center bg-[rgba(32,35,39,0.78)] backdrop-blur-sm border border-white/10 p-10">
            <ArkoLogo variant="main" className="w-48 sm:w-56 h-auto" tone="silver" />
            <div className="mt-5 h-px w-20 bg-[#FF7626]/70" />
            <p className="mt-3 text-xs font-mono-tech uppercase tracking-[0.18em] text-[#C2C5C9]">
              Five Star MIDC, Kagal
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7626]">
                Who We Are
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
                DEDICATED TO <span className="text-[#FF7626]">NON-FERROUS</span> METALLURGY
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-[#C2C5C9] text-base sm:text-lg leading-relaxed">
                {COMPANY_INFO.name} is headquartered at Five Star MIDC, Kagal, Kolhapur—one of
                western India’s established engineering and foundry hubs. Our focus rests on
                engineering clarity, metallurgical responsibility, and long-term partnerships with
                industrial buyers and OEMs.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Vision, Mission & Philosophy */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem className="bg-[rgba(32,35,39,0.78)] backdrop-blur-sm border border-white/10 p-8 space-y-4">
              <div className="flex items-center justify-between">
                <Target className="w-6 h-6 text-[#FF7626]" />
                <span className="font-mono-tech text-xs text-[#8E939B]">01</span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">Our Vision</h3>
              <p className="text-sm text-[#C2C5C9] leading-relaxed">
                To establish a trusted, engineering-driven non-ferrous metal casting enterprise
                recognized for metallurgical consistency and enduring industrial partnerships.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-[rgba(32,35,39,0.78)] backdrop-blur-sm border border-white/10 p-8 space-y-4">
              <div className="flex items-center justify-between">
                <Compass className="w-6 h-6 text-[#FF7626]" />
                <span className="font-mono-tech text-xs text-[#8E939B]">02</span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">Our Mission</h3>
              <p className="text-sm text-[#C2C5C9] leading-relaxed">
                To deliver precision-focused non-ferrous casting solutions through controlled
                processes, transparent technical collaboration, and continuous operational
                improvement.
              </p>
            </StaggerItem>

            <StaggerItem className="bg-[rgba(32,35,39,0.78)] backdrop-blur-sm border border-white/10 p-8 space-y-4">
              <div className="flex items-center justify-between">
                <Shield className="w-6 h-6 text-[#FF7626]" />
                <span className="font-mono-tech text-xs text-[#8E939B]">03</span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                Business Philosophy
              </h3>
              <p className="text-sm text-[#C2C5C9] leading-relaxed">
                Precision, strength, innovation, and reliability guide every decision—prioritizing
                honest engineering communication and accountable governance.
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Engineering & Manufacturing Focus (Image + Pillars) */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7626]">
                Engineering Approach
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                DRAWING-TO-CASTING ALIGNMENT
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-[#C2C5C9] text-base leading-relaxed">
                Non-ferrous alloys require specialized melting control, degassing discipline, and
                thermal management. We emphasize early technical review of part geometry, alloy
                selection, and inspection criteria before production.
              </p>
            </Reveal>

            <div className="space-y-3 pt-2">
              {[
                'Dedicated focus on non-ferrous metal casting',
                'Structured melt cleanliness and thermal discipline',
                'Collaborative technical review of customer drawings',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3 text-sm text-white">
                  <CheckCircle2 className="w-4 h-4 text-[#FF7626] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 border border-white/10 overflow-hidden bg-[#141619]">
            <img
              src="/images/quality-inspection.jpg"
              alt="Precision engineering and inspection"
              loading="lazy"
              className="w-full h-[320px] sm:h-[380px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. Board of Directors */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 space-y-6">
          <Reveal>
            <div className="inline-flex items-center gap-3">
              <Users className="w-4 h-4 text-[#FF7626]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7626]">
                Leadership
              </span>
            </div>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white">
              BOARD OF DIRECTORS
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COMPANY_INFO.directors.map((director, index) => (
              <Reveal key={director} delay={index * 0.06}>
                <div className="bg-[rgba(32,35,39,0.78)] backdrop-blur-sm border border-white/10 p-5 flex items-center justify-between">
                  <div>
                    <p className="text-base font-semibold text-white">{director}</p>
                    <p className="text-xs uppercase tracking-wider text-[#8E939B] mt-0.5">
                      Director — {COMPANY_INFO.shortName}
                    </p>
                  </div>
                  <span className="font-mono-tech text-xs text-[#FF7626]">0{index + 1}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Corporate Enquiries"
        title="CONNECT WITH OUR LEADERSHIP & ENGINEERING TEAM"
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="View Products"
        secondaryTo="/products"
      />
    </PageWrapper>
  );
};
