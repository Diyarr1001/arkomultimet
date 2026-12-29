import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ShieldCheck,
  Flame,
  Layers,
  Crosshair,
  Building2,
  Compass,
} from 'lucide-react';
import { CinematicHeroBackground } from '../components/CinematicHeroBackground';
import { SectionBackdrop } from '../components/SectionBackdrop';
import {
  PageWrapper,
  Reveal,
  StaggerGroup,
  StaggerItem,
  SectionDivider,
} from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { ArkoLogo } from '../components/ArkoLogo';
import { COMPANY_INFO } from '../data/company';
import {
  CASTING_CATEGORIES,
  INDUSTRIES_LIST,
  MANUFACTURING_WORKFLOW,
  QUALITY_PILLARS,
} from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const HomePage: React.FC = () => {
  useDocumentTitle(
    'ARKO Multimet Private Limited | Non-Ferrous Metal Casting & Engineering',
    'ARKO Multimet Private Limited — Precision non-ferrous metal casting and industrial manufacturing solutions from Five Star MIDC, Kagal, Kolhapur, Maharashtra.'
  );
  const prefersReduced = useReducedMotion();

  return (
    <PageWrapper>
      {/* 1. CINEMATIC VIDEO / MOTION HERO SECTION */}
      <section className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden border-b border-white/10">
        <CinematicHeroBackground />

        <div className="relative z-10 w-full edge-container pt-32 pb-16 sm:pb-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-3"
              >
                <span className="h-[2px] w-10 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F36B21]">
                  Non-Ferrous Metal Casting • Kagal, Kolhapur
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-extrabold uppercase tracking-tight leading-[0.92] text-white"
              >
                ENGINEERING
                <br />
                STRENGTH.
                <br />
                <span className="text-[#F36B21]">CASTING</span>
                <br />
                PRECISION.
              </motion.h1>

              <motion.p
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22 }}
                className="text-base sm:text-lg lg:text-xl text-[#B7B7B7] max-w-2xl leading-relaxed"
              >
                Driving industrial excellence through precision-focused non-ferrous metal casting
                and manufacturing solutions.
              </motion.p>

              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32 }}
                className="pt-2 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/products"
                  className="inline-flex items-center gap-3 bg-[#F36B21] hover:bg-[#FF7E38] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 border border-white/25 hover:border-[#F36B21] bg-[#111214]/75 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
                >
                  <span>Contact Our Team</span>
                </Link>
              </motion.div>
            </div>

            {/* Subtle corporate identity tag on hero right */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="lg:col-span-4 hidden lg:flex flex-col items-end text-right space-y-3"
            >
              <div className="bg-[#111214]/80 backdrop-blur-md border border-white/10 p-5 max-w-xs space-y-2">
                <p className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#F36B21]">
                  {COMPANY_INFO.nicCode}
                </p>
                <p className="text-sm font-medium text-white">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-xs text-[#B7B7B7] leading-relaxed">
                  Five Star MIDC, Kagal, Kolhapur, Maharashtra – 416216
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Subtle scroll indicator */}
        <a
          href="#introduction"
          aria-label="Scroll to company introduction"
          className="relative z-10 w-full border-t border-white/10 bg-[#090909]/65 backdrop-blur-sm py-3 px-6 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#B7B7B7] hover:text-white transition-colors"
        >
          <span>Precision • Strength • Innovation • Reliability</span>
          <span className="inline-flex items-center gap-2 text-[#F36B21]">
            <span>Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </span>
        </a>
      </section>

      {/* 2. COMPANY INTRODUCTION (Split Edge-to-Edge Composition) */}
      <section id="introduction" className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="ambient" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 edge-container py-16 lg:py-24 flex flex-col justify-center space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Corporate Profile
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-[1.02] text-white">
                BUILT FOR DISCIPLINED{' '}
                <span className="text-[#F36B21]">NON-FERROUS</span> METALLURGY
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg text-[#B7B7B7] leading-relaxed max-w-2xl">
                {COMPANY_INFO.name} is an unlisted private limited company established at Five Star
                MIDC, Kagal, Kolhapur, with a singular focus on the casting of non-ferrous metals.
                We combine engineering discipline, modern foundry practices, and transparent
                industrial governance to serve OEMs and industrial buyers.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-[rgba(18,16,19,0.76)] backdrop-blur-sm border border-white/10 p-4">
                  <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#7A7D82]">
                    Industry Code
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{COMPANY_INFO.nicCode}</p>
                </div>
                <div className="bg-[rgba(18,16,19,0.76)] backdrop-blur-sm border border-white/10 p-4">
                  <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#7A7D82]">
                    Industrial Zone
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">Five Star MIDC, Kagal</p>
                </div>
                <div className="bg-[rgba(18,16,19,0.76)] backdrop-blur-sm border border-white/10 p-4">
                  <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#7A7D82]">
                    Registration
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{COMPANY_INFO.roc}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F36B21] hover:text-white transition-colors"
                >
                  <span>Read Corporate Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full bg-[rgba(18,16,19,0.68)] backdrop-blur-sm border-t lg:border-t-0 lg:border-l border-white/10 flex items-center justify-center p-10 lg:p-14 overflow-hidden">
            <div className="absolute inset-0 industrial-grid-bg opacity-80" />
            <Reveal direction="right" className="relative z-10 flex flex-col items-center text-center space-y-6">
              <ArkoLogo variant="main" className="w-56 sm:w-64 h-auto" tone="silver" />
              <div className="h-px w-24 bg-[#F36B21]/60" />
              <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B7B7B7]">
                CIN: {COMPANY_INFO.cin}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. MANUFACTURING CAPABILITIES OVERVIEW (Dark Surface Cards) */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="factory" />
        <div className="relative z-10 edge-container py-16 lg:py-24 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Manufacturing Capabilities
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                CORE ENGINEERING <span className="text-[#F36B21]">PILLARS</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-[#B7B7B7] max-w-md">
                Structured around non-ferrous metallurgy, controlled thermal processing, and
                consistent component geometry.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Flame,
                title: 'Controlled Melting',
                desc: 'Disciplined furnace thermal management and melt treatment for clean, low-porosity non-ferrous alloys.',
              },
              {
                icon: Layers,
                title: 'Alloy Versatility',
                desc: 'Focused industry expertise spanning aluminium, brass, bronze, copper, and zinc alloy casting families.',
              },
              {
                icon: Crosshair,
                title: 'Dimensional Focus',
                desc: 'Attention to mould alignment, gating design, and finishing tolerances aligned with engineering drawings.',
              },
              {
                icon: ShieldCheck,
                title: 'Process Integrity',
                desc: 'Stage-by-stage verification principles from incoming charge selection to final visual and dimensional checks.',
              },
            ].map((item) => (
              <StaggerItem
                key={item.title}
                className="border border-white/10 bg-[rgba(18,16,19,0.76)] backdrop-blur-sm p-8 lg:p-9 flex flex-col justify-between space-y-6 hover:border-[#F36B21]/60 hover:bg-[rgba(24,21,26,0.84)] transition-colors group"
              >
                <div className="w-11 h-11 flex items-center justify-center border border-white/15 bg-[#111214] text-[#F36B21] group-hover:border-[#F36B21] transition-colors">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B7B7B7] leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. METAL CASTING EXPERTISE (Asymmetric Image-Led Showcase) */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="ambient" />
        <div className="relative z-10 edge-container py-16 lg:py-24 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Alloy &amp; Material Categories
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                NON-FERROUS <span className="text-[#F36B21]">CASTING</span> SOLUTIONS
              </h2>
            </Reveal>

            <Reveal>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white border border-white/20 hover:border-[#F36B21] px-5 py-3 transition-colors"
              >
                <span>View All Categories</span>
                <ArrowRight className="w-4 h-4 text-[#F36B21]" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CASTING_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 0.06} className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}>
                <Link
                  to={`/products#${cat.id}`}
                  className="group relative block h-full min-h-[320px] overflow-hidden border border-white/10 bg-[#111214]"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-75 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/65 to-transparent" />
                  <div className="relative z-10 h-full p-7 sm:p-8 flex flex-col justify-end space-y-3">
                    <span className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#F36B21]">
                      {cat.subtitle}
                    </span>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white group-hover:text-[#F36B21] transition-colors">
                        {cat.name}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-[#F36B21] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                    <p className="text-sm text-[#B7B7B7] line-clamp-2 max-w-xl">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES SERVED */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="furnace" />
        <div className="relative z-10 edge-container py-16 lg:py-24 space-y-12">
          <Reveal className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#F36B21]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                Application Sectors
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              INDUSTRIES <span className="text-[#F36B21]">WE SERVE</span>
            </h2>
            <p className="text-[#B7B7B7] text-base">
              Non-ferrous metal castings are foundational to high-reliability industrial equipment,
              power distribution, mobility, and fluid control systems.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_LIST.map((ind) => (
              <StaggerItem
                key={ind.id}
                className="border border-white/10 bg-[rgba(18,16,19,0.76)] backdrop-blur-sm p-7 hover:border-[#F36B21]/60 transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {ind.name}
                    </h3>
                    <span className="w-2 h-2 bg-[#F36B21]" />
                  </div>
                  <p className="text-sm text-[#B7B7B7] leading-relaxed">{ind.description}</p>
                </div>
                <ul className="pt-4 border-t border-white/10 space-y-1.5 text-xs text-[#7A7D82]">
                  {ind.applications.map((app) => (
                    <li key={app} className="flex items-center gap-2">
                      <span className="text-[#F36B21]">—</span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F36B21] hover:text-white transition-colors"
            >
              <span>Explore Industry Applications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. MANUFACTURING APPROACH (Horizontal Process Strip) */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="ambient" />
        <div className="relative z-10 edge-container py-16 lg:py-24 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Process Discipline
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                SYSTEMATIC <span className="text-[#F36B21]">CASTING</span> WORKFLOW
              </h2>
            </Reveal>

            <Reveal>
              <Link
                to="/manufacturing"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white border border-white/20 hover:border-[#F36B21] px-5 py-3 transition-colors"
              >
                <span>Full Process Breakdown</span>
                <ArrowRight className="w-4 h-4 text-[#F36B21]" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MANUFACTURING_WORKFLOW.slice(0, 4).map((step, i) => (
              <Reveal key={step.step} delay={i * 0.06}>
                <div className="h-full border border-white/10 bg-[rgba(18,16,19,0.76)] backdrop-blur-sm p-6 space-y-4">
                  <span className="font-mono-tech text-2xl font-bold text-[#F36B21]">
                    {step.step}
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#7A7D82]">
                    {step.summary}
                  </p>
                  <p className="text-sm text-[#B7B7B7] leading-relaxed">{step.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. QUALITY AND PRECISION (Full-Bleed Split Image/Content) */}
      <section className="relative w-full bg-[rgba(18,16,19,0.72)] backdrop-blur-sm border-b border-white/10 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[540px] overflow-hidden">
            <img
              src="/images/quality-inspection.jpg"
              alt="Quality and dimensional inspection of non-ferrous castings"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111214]/80 hidden lg:block" />
          </div>

          <div className="lg:col-span-6 edge-container py-16 lg:py-24 flex flex-col justify-center space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Quality &amp; Precision
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                CONSISTENCY AT EVERY <span className="text-[#F36B21]">STAGE</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-[#B7B7B7] text-base leading-relaxed">
                Industrial buyers depend on dimensional repeatability and metallurgical soundness.
                Our quality philosophy centers on process monitoring, incoming alloy verification,
                and systematic inspection aligned with customer specifications.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {QUALITY_PILLARS.slice(0, 4).map((pillar) => (
                <div key={pillar.title} className="border-l-2 border-[#F36B21] pl-4 space-y-1">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#B7B7B7] leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/quality"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F36B21] hover:text-white transition-colors"
              >
                <span>Explore Quality Approach</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INFRASTRUCTURE AND FACILITIES (Full-Width Visual Banner) */}
      <section className="relative w-full min-h-[460px] flex items-center overflow-hidden border-b border-white/10 bg-transparent">
        <img
          src="/images/bg-factory-hero.jpg"
          alt="Illustrative industrial melting and casting infrastructure"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-75 industrial-amber-grade animate-ken-burns"
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.45)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B090C]/90 via-[#0B090C]/55 to-transparent" />

        <div className="relative z-10 edge-container py-20 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Industrial Infrastructure
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                STRATEGICALLY LOCATED IN{' '}
                <span className="text-[#F36B21]">FIVE STAR MIDC, KAGAL</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-[#B7B7B7] text-base sm:text-lg leading-relaxed">
                Positioned within Kolhapur’s established industrial corridor, our registered site at
                Plot No. D-176 is structured for organized material flow, safe melting operations,
                and scalable non-ferrous casting workflows.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <Link
                to="/infrastructure"
                className="inline-flex items-center gap-2.5 bg-[#1A1B1D] hover:bg-[#F36B21] border border-white/20 hover:border-[#F36B21] text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
              >
                <Building2 className="w-4 h-4 text-[#F36B21] group-hover:text-white" />
                <span>View Infrastructure Overview</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE ARKO (Dramatic Molten-Metal Pouring Background) */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="molten" />
        <div className="relative z-10 edge-container py-16 lg:py-24 space-y-12">
          <Reveal className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#F36B21]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                The ARKO Commitment
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              WHY PARTNER WITH <span className="text-[#F36B21]">ARKO MULTIMET</span>
            </h2>
          </Reveal>

          <SectionDivider />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: 'Dedicated Non-Ferrous Focus',
                desc: 'Focused exclusively on non-ferrous metal casting (NIC 24320) without diluting attention across unrelated product lines.',
              },
              {
                num: '02',
                title: 'Engineering-First Communication',
                desc: 'Direct, transparent technical dialogue on alloy selection, casting feasibility, and drawing requirements.',
              },
              {
                num: '03',
                title: 'Long-Term Industrial Integrity',
                desc: 'Built on accountable corporate governance, disciplined shop-floor execution, and reliable delivery commitments.',
              },
            ].map((item) => (
              <Reveal key={item.num} className="space-y-4 bg-[rgba(18,16,19,0.74)] backdrop-blur-sm border border-white/10 p-7">
                <span className="font-mono-tech text-sm font-semibold text-[#F36B21]">
                  / {item.num}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#B7B7B7] leading-relaxed">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. MANUFACTURING SHOWCASE (Split Showcase) */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="ambient" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 edge-container py-16 lg:py-24 flex flex-col justify-center space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  Engineering Showcase
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                FROM MOLTEN ALLOY TO{' '}
                <span className="text-[#F36B21]">FINISHED GEOMETRY</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-[#B7B7B7] text-sm sm:text-base leading-relaxed">
                Every non-ferrous casting balances thermal dynamics, solidification control, and
                dimensional repeatability. Explore our alloy categories and casting workflow to
                evaluate fit for your industrial application.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/manufacturing"
                  className="inline-flex items-center gap-2 bg-[#F36B21] hover:bg-[#FF7E38] text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  <span>Explore Process</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-px bg-white/10">
            <div className="relative min-h-[240px] lg:min-h-[300px] overflow-hidden bg-[#090909]">
              <img
                src="/images/casting-aluminium.jpg"
                alt="Illustrative aluminium cast components"
                loading="lazy"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative min-h-[240px] lg:min-h-[300px] overflow-hidden bg-[#090909]">
              <img
                src="/images/casting-copper.jpg"
                alt="Illustrative copper alloy cast components"
                loading="lazy"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative min-h-[240px] lg:min-h-[300px] overflow-hidden bg-[#090909]">
              <img
                src="/images/casting-zinc.jpg"
                alt="Illustrative zinc alloy cast enclosures"
                loading="lazy"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative min-h-[240px] lg:min-h-[300px] overflow-hidden bg-[#090909]">
              <img
                src="/images/industry-machinery.jpg"
                alt="Illustrative heavy industrial non-ferrous castings"
                loading="lazy"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. BUSINESS PARTNERSHIP CTA */}
      <CtaBanner />
    </PageWrapper>
  );
};
