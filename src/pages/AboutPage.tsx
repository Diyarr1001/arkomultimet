import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Target, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ClipReveal,
  PageWrapper,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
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

      <section className="section-paper w-full">
        <div className="edge-container py-16 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-4">
            <div className="flex flex-col items-center bg-[#17161a] text-white px-10 py-16 rounded-t-full">
              <ArkoLogo variant="main" className="w-48 sm:w-56 h-auto" tone="silver" />
              <div className="mt-5 h-1 w-20 bg-[#FF7626]" />
              <p className="mt-3 text-xs font-mono-tech uppercase tracking-[0.18em] text-[#C2C5C9]">
                Five Star MIDC, Kagal
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8 space-y-6">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a83f00]">
                Who We Are
              </p>
              <h2 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95]">
                DEDICATED TO <span className="text-[#c94d00]">NON-FERROUS</span> METALLURGY
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-[#47444c] text-base sm:text-xl leading-relaxed border-l-4 border-[#ff7626] pl-5">
                {COMPANY_INFO.name} is headquartered at Five Star MIDC, Kagal, Kolhapur—one of
                western India’s established engineering and foundry hubs. Our focus rests on
                engineering clarity, metallurgical responsibility, and long-term partnerships with
                industrial buyers and OEMs.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Philosophy */}
      <section className="w-full">
        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-12">
          <StaggerItem className="section-charcoal lg:col-span-7 p-8 sm:p-14 space-y-5">
            <Target className="w-14 h-14 text-[#ff7626]" />
            <h3 className="font-display text-4xl sm:text-5xl font-extrabold uppercase">Our Vision</h3>
            <p className="text-lg sm:text-2xl font-medium leading-relaxed">
              To establish a trusted, engineering-driven non-ferrous metal casting enterprise
              recognized for metallurgical consistency and enduring industrial partnerships.
            </p>
          </StaggerItem>

          <StaggerItem className="section-paper lg:col-span-5 p-8 sm:p-14 space-y-5">
            <Compass className="w-14 h-14 text-[#c94d00]" />
            <h3 className="font-display text-4xl sm:text-5xl font-extrabold uppercase">
              Our Mission
            </h3>
            <p className="text-base sm:text-lg text-[#47444c] leading-relaxed">
              To deliver precision-focused non-ferrous casting solutions through controlled
              processes, transparent technical collaboration, and continuous operational
              improvement.
            </p>
          </StaggerItem>

          <StaggerItem className="lg:col-span-12 bg-[#17161a] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <h3 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white">
                Business Philosophy
              </h3>
              <p className="text-base sm:text-lg text-[#C2C5C9] leading-relaxed">
                Precision, strength, innovation, and reliability guide every decision—prioritizing
                honest engineering communication and accountable governance.
              </p>
            </div>
            <ul className="font-display text-5xl sm:text-7xl font-extrabold uppercase leading-none">
              {['Precision', 'Strength', 'Innovation', 'Reliability'].map((word, i) => (
                <motion.li
                  key={word}
                  initial={{ opacity: 0, x: 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.18 }}
                  className={i % 2 ? 'outline-text' : 'text-white'}
                >
                  {word}
                </motion.li>
              ))}
            </ul>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Engineering & Manufacturing Focus */}
      <section className="w-full">
        <div className="edge-container py-16 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#FF7626]">
                Engineering Approach
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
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
              ].map((point, i) => (
                <Reveal key={point} delay={i * 0.12} direction="left">
                  <div className="flex items-center gap-4 border-l-4 border-[#ff7626] bg-white/5 px-5 py-4 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#FF7626] shrink-0" />
                    <span>{point}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <ClipReveal className="lg:col-span-6">
            <div className="media-frame rounded-tl-[6rem]">
              <img
                src="/images/quality-inspection.jpg"
                alt="Precision engineering and inspection"
                loading="lazy"
                className="w-full h-[360px] sm:h-[460px] object-cover"
              />
              <span className="scan-line" aria-hidden="true" />
            </div>
          </ClipReveal>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="w-full border-t border-white/10">
        <div className="edge-container py-16 lg:py-28 space-y-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#FF7626]">
              Leadership
            </p>
            <h3 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
              BOARD OF DIRECTORS
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {COMPANY_INFO.directors.map((director, index) => (
              <Reveal key={director} delay={index * 0.12}>
                <div className="name-plate">
                  <span
                    className="grid place-items-center w-20 h-20 shrink-0 rounded-full bg-white text-[#17161a] font-display text-3xl font-extrabold"
                    aria-hidden="true"
                  >
                    {director
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-white">{director}</p>
                    <p className="text-xs uppercase tracking-wider text-[#8E939B] mt-1">
                      Director — {COMPANY_INFO.shortName}
                    </p>
                  </div>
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
