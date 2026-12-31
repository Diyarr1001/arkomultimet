import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { CinematicHeroBackground } from '../components/CinematicHeroBackground';
import { PageWrapper, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { ArkoLogo } from '../components/ArkoLogo';
import { ProductCard } from '../components/ProductCard';
import {
  AlloyGlyph,
  CaliperGlyph,
  CheckFlowGlyph,
  Embers,
  Marquee,
  MeltGlyph,
} from '../components/Visuals';
import { COMPANY_INFO } from '../data/company';
import { Product, getFeaturedPublishedProducts } from '../data/productStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const HEADLINE = ['ENGINEERING', 'STRENGTH.', 'CASTING', 'PRECISION.'];

const CAPABILITIES = [
  {
    title: 'Controlled Melting',
    desc: 'Disciplined furnace thermal management and melt treatment for clean, low-porosity non-ferrous alloys.',
    Glyph: MeltGlyph,
    tile: 'cap-melt',
    span: 'lg:col-span-7',
  },
  {
    title: 'Alloy Versatility',
    desc: 'Focused industrial supply across CRC grades and copper-based non-ferrous casting requirements.',
    Glyph: AlloyGlyph,
    tile: 'cap-alloy',
    span: 'lg:col-span-5',
  },
  {
    title: 'Dimensional Focus',
    desc: 'Attention to mould alignment, gating design, and finishing tolerances aligned with engineering drawings.',
    Glyph: CaliperGlyph,
    tile: 'cap-blueprint',
    span: 'lg:col-span-5',
  },
  {
    title: 'Process Integrity',
    desc: 'Stage-by-stage verification principles from incoming charge selection to final visual and dimensional checks.',
    Glyph: CheckFlowGlyph,
    tile: 'cap-process',
    span: 'lg:col-span-7',
  },
];

const COMMITMENTS = [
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
];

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

  const rise = (delay: number) => ({
    initial: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
  });

  return (
    <PageWrapper>
      {/* 1. CINEMATIC HERO */}
      <section className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden">
        <CinematicHeroBackground />
        <Embers count={30} />

        <div className="relative z-10 w-full edge-container pt-32 pb-16 sm:pb-20 lg:pb-24">
          <div className="max-w-5xl space-y-6">
            <motion.div {...rise(0)} className="inline-flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F36B16]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F36B16]">
                Non-Ferrous Metal Casting • Kagal, Kolhapur
              </span>
            </motion.div>

            <h1 className="font-display text-6xl sm:text-8xl lg:text-[7rem] font-extrabold uppercase leading-[0.9] text-white">
              {HEADLINE.map((line, i) => (
                <React.Fragment key={line}>
                  <span className="block overflow-hidden pt-1">
                    <motion.span
                      className={`block ${line === 'CASTING' ? 'outline-text outline-text-accent' : ''}`}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '105%' }}
                      animate={{ opacity: 1, y: '0%' }}
                      transition={{ duration: 0.9, delay: 0.15 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {line}
                    </motion.span>
                  </span>{' '}
                </React.Fragment>
              ))}
            </h1>

            <motion.p
              {...rise(0.75)}
              className="text-base sm:text-lg lg:text-xl text-[#D5D5D5] max-w-2xl leading-relaxed"
            >
              Driving industrial excellence through precision-focused non-ferrous metal casting and
              manufacturing solutions.
            </motion.p>

            <motion.div {...rise(0.9)} className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="ui-button ui-button-primary inline-flex items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] px-8 py-4"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="ui-button ui-button-secondary inline-flex items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] px-8 py-4"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Our Team</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          ...featuredProducts.map((product) => product.name),
          'Non-Ferrous Metal Casting',
          'Five Star MIDC, Kagal',
        ]}
      />

      {/* 2. ABOUT */}
      <section id="about-arko" className="section-paper w-full">
        <div className="edge-container py-16 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Reveal direction="left">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a83f00]">
                About ARKO Multimet
              </p>
              <h2 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95]">
                BUILT FOR DISCIPLINED <span className="text-[#c94d00]">NON-FERROUS</span> METALLURGY
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="text-base sm:text-xl text-[#47444c] leading-relaxed max-w-2xl border-l-4 border-[#ff7626] pl-5">
                {COMPANY_INFO.name} is established at Five Star MIDC, Kagal, Kolhapur, with a
                dedicated focus on non-ferrous metal casting and industrial alloy supply.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <Link to="/about" className="ui-link">
                <span>Read Corporate Profile</span>
                <i>
                  <ArrowUpRight className="w-4 h-4" />
                </i>
              </Link>
            </Reveal>
          </div>

          <Reveal direction="right" className="lg:col-span-5">
            <div className="relative overflow-hidden flex flex-col items-center text-center gap-5 bg-[#17161a] text-white px-10 py-16 rounded-t-full">
              <ArkoLogo variant="main" className="w-48 sm:w-60 h-auto" tone="silver" />
              <div className="h-1 w-20 bg-[#F36B16]" />
              <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#C2C5C9]">
                Five Star MIDC, Kagal, Kolhapur
              </p>
              <span className="molten-rule" aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. PRODUCTS */}
      <section className="w-full">
        <div className="edge-container py-16 lg:py-28 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff8a2a]">
                Product Catalogue
              </p>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase text-white">
                OUR <span className="outline-text">PRODUCTS</span>
              </h2>
            </Reveal>

            <Reveal>
              <Link to="/products" className="ui-link text-white">
                <span>View All Products</span>
                <i>
                  <ArrowRight className="w-4 h-4" />
                </i>
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. CAPABILITIES */}
      <section className="w-full border-t border-white/10">
        <div className="edge-container py-16 lg:py-28 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff8a2a]">
                Manufacturing Capabilities
              </p>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase text-white">
                OUR <span className="text-[#F36B16]">CAPABILITIES</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/manufacturing" className="ui-link text-white">
                <span>Explore Casting Process</span>
                <i>
                  <ArrowUpRight className="w-4 h-4" />
                </i>
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {CAPABILITIES.map(({ title, desc, Glyph, tile, span }) => (
              <StaggerItem key={title} className={span}>
                <div className={`cap ${tile}`}>
                  <Glyph />
                  <div className="space-y-3">
                    <h3 className="font-display text-3xl font-extrabold uppercase">{title}</h3>
                    <p className="text-sm leading-relaxed opacity-80 max-w-lg">{desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. WHY CHOOSE ARKO */}
      <section className="section-paper w-full">
        <div className="edge-container py-16 lg:py-28 space-y-12">
          <Reveal className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a83f00]">
              The ARKO Commitment
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase">
              WHY CHOOSE <span className="text-[#c94d00]">ARKO MULTIMET</span>
            </h2>
          </Reveal>

          <div>
            {COMMITMENTS.map((item, i) => (
              <Reveal key={item.num} delay={i * 0.1} direction="left">
                <div className="commit-row grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-8 md:px-6">
                  <span className="md:col-span-2 font-display text-7xl lg:text-8xl font-extrabold leading-none text-[#e05a05]">
                    {item.num}
                  </span>
                  <h3 className="md:col-span-5 font-display text-3xl lg:text-4xl font-bold uppercase">
                    {item.title}
                  </h3>
                  <p className="md:col-span-5 text-sm sm:text-base leading-relaxed opacity-80">
                    {item.desc}
                  </p>
                </div>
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
