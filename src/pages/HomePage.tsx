import React, { useEffect, useState } from 'react';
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
import { Product, getFeaturedPublishedProducts } from '../data/productStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const HomePage: React.FC = () => {
  useDocumentTitle(
    'ARKO Multimet Private Limited | Non-Ferrous Metal Casting & Engineering',
    'ARKO Multimet Private Limited — Precision non-ferrous metal casting and industrial manufacturing solutions from Five Star MIDC, Kagal, Kolhapur, Maharashtra.'
  );
  const prefersReduced = useReducedMotion();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(() =>
    getFeaturedPublishedProducts()
  );

  useEffect(() => {
    const sync = () => setFeaturedProducts(getFeaturedPublishedProducts());
    window.addEventListener('arko-products-updated', sync);
    return () => window.removeEventListener('arko-products-updated', sync);
  }, []);

  return (
    <PageWrapper>
      {/* 1. CINEMATIC HERO */}
      <section className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden border-b border-white/10">
        <CinematicHeroBackground />

        <div className="relative z-10 w-full edge-container pt-32 pb-16 sm:pb-20 lg:pb-24">
          <div className="max-w-4xl space-y-6">
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[2px] w-10 bg-[#F36B16]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F36B16]">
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
              <span className="text-[#F36B16]">CASTING</span>
              <br />
              PRECISION.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="text-base sm:text-lg lg:text-xl text-[#B7B7B7] max-w-2xl leading-relaxed"
            >
              Driving industrial excellence through precision-focused non-ferrous metal casting and
              manufacturing solutions.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-3 bg-[#F36B16] hover:bg-[#FF8A24] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-white/25 hover:border-[#F36B16] bg-[#171419]/75 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
              >
                <span>Contact Our Team</span>
              </Link>
            </motion.div>
          </div>
        </div>

        <a
          href="#about-arko"
          aria-label="Scroll to About ARKO"
          className="relative z-10 w-full border-t border-white/10 bg-[#0B090C]/70 backdrop-blur-sm py-3 px-6 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#B7B7B7] hover:text-white transition-colors"
        >
          <span>Precision • Strength • Innovation • Reliability</span>
          <span className="inline-flex items-center gap-2 text-[#F36B16]">
            <span>Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </span>
        </a>
      </section>

      {/* 2. SHORT ABOUT ARKO INTRODUCTION */}
      <section id="about-arko" className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="ambient" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 edge-container py-16 lg:py-24 flex flex-col justify-center space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B16]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B16]">
                  About ARKO Multimet
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-[1.02] text-white">
                BUILT FOR DISCIPLINED{' '}
                <span className="text-[#F36B16]">NON-FERROUS</span> METALLURGY
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg text-[#B7B7B7] leading-relaxed max-w-2xl">
                {COMPANY_INFO.name} is established at Five Star MIDC, Kagal, Kolhapur, with a
                dedicated focus on non-ferrous metal casting and industrial alloy supply.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F36B16] hover:text-white transition-colors"
                >
                  <span>Read Corporate Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-[rgba(18,16,19,0.68)] backdrop-blur-sm border-t lg:border-t-0 lg:border-l border-white/10 flex items-center justify-center p-10 lg:p-14 overflow-hidden">
            <div className="absolute inset-0 industrial-grid-bg opacity-80" />
            <Reveal direction="right" className="relative z-10 flex flex-col items-center text-center space-y-5">
              <ArkoLogo variant="main" className="w-48 sm:w-56 h-auto" tone="silver" />
              <div className="h-px w-20 bg-[#F36B16]/60" />
              <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#B7B7B7]">
                Five Star MIDC, Kagal, Kolhapur
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. OUR PRODUCTS (Dynamic Featured Published Products) */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="ambient" />
        <div className="relative z-10 edge-container py-16 lg:py-24 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B16]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B16]">
                  Product Catalogue
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                OUR <span className="text-[#F36B16]">PRODUCTS</span>
              </h2>
            </Reveal>

            <Reveal>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white border border-white/20 hover:border-[#F36B16] px-5 py-3 transition-colors"
              >
                <span>View All Products</span>
                <ArrowRight className="w-4 h-4 text-[#F36B16]" />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <StaggerItem
                key={product.id}
                className="border border-white/10 bg-[rgba(18,16,19,0.78)] backdrop-blur-sm flex flex-col justify-between overflow-hidden group hover:border-[#F36B16]/60 transition-colors"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#0B090C]">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-[#F36B16] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#B7B7B7] line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                  <Link
                    to={`/products/${product.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 border border-white/20 hover:border-[#F36B16] text-white text-xs font-semibold uppercase tracking-[0.1em] px-3 py-2.5 transition-colors"
                  >
                    <span>View Details</span>
                  </Link>
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#F36B16] hover:bg-[#FF8A24] text-white text-xs font-semibold uppercase tracking-[0.1em] px-3 py-2.5 transition-colors"
                  >
                    <span>Enquire Now</span>
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. OUR CAPABILITIES */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="factory" />
        <div className="relative z-10 edge-container py-16 lg:py-24 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B16]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B16]">
                  Manufacturing Capabilities
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                OUR <span className="text-[#F36B16]">CAPABILITIES</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/manufacturing"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F36B16] hover:text-white transition-colors"
              >
                <span>Explore Casting Process</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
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
                desc: 'Focused industrial supply across CRC grades and copper-based non-ferrous casting requirements.',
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
                className="border border-white/10 bg-[rgba(18,16,19,0.76)] backdrop-blur-sm p-8 lg:p-9 flex flex-col justify-between space-y-6 hover:border-[#F36B16]/60 hover:bg-[rgba(24,21,26,0.84)] transition-colors group"
              >
                <div className="w-11 h-11 flex items-center justify-center border border-white/15 bg-[#171419] text-[#F36B16] group-hover:border-[#F36B16] transition-colors">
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

      {/* 5. WHY CHOOSE ARKO */}
      <section className="relative w-full bg-transparent border-b border-white/10 overflow-hidden">
        <SectionBackdrop variant="molten" />
        <div className="relative z-10 edge-container py-16 lg:py-24 space-y-12">
          <Reveal className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#F36B16]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B16]">
                The ARKO Commitment
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              WHY CHOOSE <span className="text-[#F36B16]">ARKO MULTIMET</span>
            </h2>
          </Reveal>

          <SectionDivider />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Dedicated Non-Ferrous Focus',
                desc: 'Focused exclusively on non-ferrous metal casting and industrial grades without diluting attention across unrelated lines.',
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
              <Reveal
                key={item.num}
                className="space-y-4 bg-[rgba(18,16,19,0.74)] backdrop-blur-sm border border-white/10 p-7"
              >
                <span className="font-mono-tech text-sm font-semibold text-[#F36B16]">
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

      {/* 6. CONTACT CTA */}
      <CtaBanner />
    </PageWrapper>
  );
};
