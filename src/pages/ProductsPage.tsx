import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { CASTING_CATEGORIES } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const ProductsPage: React.FC = () => {
  useDocumentTitle(
    'Products & Casting Solutions | ARKO Multimet Private Limited',
    'Explore non-ferrous metal casting categories including Aluminium, Brass, Bronze, Copper Alloy, and Zinc Alloy casting solutions.'
  );

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Capabilities & Material Categories"
        title="NON-FERROUS CASTING SOLUTIONS"
        accentWord="CASTING"
        subtitle="Industry-aligned non-ferrous alloy categories engineered for structural, thermal, electrical, and wear-resistant industrial applications."
        image="/images/casting-aluminium.jpg"
        imageAlt="Non-ferrous metal casting components"
      />

      {/* Illustrative Capabilities Notice */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-6 flex items-start sm:items-center gap-4">
          <Info className="w-5 h-5 text-[#F36B21] shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs sm:text-sm text-[#B7B7B7] leading-relaxed">
            <strong className="text-white">Capability Scope Note:</strong> The categories below
            represent standard non-ferrous metal casting industry domains aligned with ARKO
            Multimet Private Limited’s registered activity (NIC 24320). Specific alloy grades,
            dimensions, and production feasibility are evaluated per technical enquiry.
          </p>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <section className="w-full bg-transparent border-b border-white/10 sticky top-[62px] z-30 backdrop-blur-md bg-[#0B090C]/90">
        <div className="edge-container py-3.5 flex items-center gap-3 overflow-x-auto no-scrollbar">
          {CASTING_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] px-4 py-2 border border-white/15 hover:border-[#F36B21] text-[#B7B7B7] hover:text-white transition-colors"
            >
              {cat.name}
            </a>
          ))}
        </div>
      </section>

      {/* Detailed Category Sections */}
      <section className="w-full bg-transparent">
        {CASTING_CATEGORIES.map((cat, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={cat.id}
              id={cat.id}
              className={`border-b border-white/10 ${isEven ? 'bg-[rgba(18,16,19,0.76)] backdrop-blur-sm' : 'bg-[rgba(18,16,19,0.76)] backdrop-blur-sm'}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Image Side */}
                <div
                  className={`lg:col-span-5 relative min-h-[320px] lg:min-h-[480px] overflow-hidden ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={`${cat.name} illustrative industrial components`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B090C]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-5 left-5 font-mono-tech text-xs uppercase tracking-[0.2em] bg-[#0B090C]/85 border border-white/15 px-3 py-1.5 text-[#F36B21]">
                    0{idx + 1} / {cat.name}
                  </span>
                </div>

                {/* Details Side */}
                <div
                  className={`lg:col-span-7 edge-container py-14 lg:py-20 flex flex-col justify-center space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <Reveal>
                    <span className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#F36B21]">
                      {cat.subtitle}
                    </span>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
                      {cat.name}
                    </h2>
                  </Reveal>

                  <Reveal delay={0.08}>
                    <p className="text-[#B7B7B7] text-base leading-relaxed max-w-2xl">
                      {cat.description}
                    </p>
                  </Reveal>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white border-b border-white/10 pb-2">
                        Material Characteristics
                      </h3>
                      <ul className="space-y-2">
                        {cat.characteristics.map((char) => (
                          <li
                            key={char}
                            className="flex items-start gap-2.5 text-sm text-[#B7B7B7]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                            <span>{char}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white border-b border-white/10 pb-2">
                        Typical Industrial Applications
                      </h3>
                      <ul className="space-y-2">
                        {cat.typicalApplications.map((app) => (
                          <li
                            key={app}
                            className="flex items-start gap-2.5 text-sm text-[#B7B7B7]"
                          >
                            <span className="text-[#F36B21] font-bold">›</span>
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(cat.name)}`}
                      className="inline-flex items-center gap-2.5 bg-[#F36B21] hover:bg-[#FF7E38] text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
                    >
                      <span>Submit Technical Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <CtaBanner
        eyebrow="Custom Alloy Enquiries"
        title="HAVE COMPONENT DRAWINGS OR ALLOY REQUIREMENTS?"
        description="Share your part requirements and target alloy family with our team for a structured technical discussion."
      />
    </PageWrapper>
  );
};
