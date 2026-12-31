import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { INDUSTRIES_LIST } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const IndustriesPage: React.FC = () => {
  useDocumentTitle(
    'Industries Served | ARKO Multimet Private Limited',
    'Industrial applications of non-ferrous metal castings across automotive, electrical, industrial machinery, engineering, and infrastructure.'
  );

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Industrial Applications"
        title="SECTORS POWERED BY NON-FERROUS CASTINGS"
        accentWord="NON-FERROUS"
        subtitle="Non-ferrous alloys enable lightweight strength, electrical conductivity, and wear resistance across demanding industrial sectors."
        image="/images/industry-machinery.jpg"
        imageAlt="Industrial machinery and non-ferrous cast components"
      />

      <section className="w-full bg-transparent">
        {INDUSTRIES_LIST.map((ind, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={ind.id}
              className={`border-b border-white/10 ${isEven ? 'bg-[rgba(18,16,19,0.76)] backdrop-blur-sm' : 'bg-[rgba(18,16,19,0.76)] backdrop-blur-sm'}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`media-frame lg:col-span-5 relative min-h-[300px] lg:min-h-[420px] overflow-hidden ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    src={ind.image}
                    alt={ind.name}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B090C]/80 via-transparent to-transparent" />
                </div>

                <div
                  className={`lg:col-span-7 edge-container py-14 lg:py-20 flex flex-col justify-center space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <Reveal>
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F36B21]">
                      Sector 0{idx + 1}
                    </span>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                      {ind.name}
                    </h2>
                  </Reveal>

                  <Reveal delay={0.08}>
                    <p className="text-[#B7B7B7] text-base leading-relaxed max-w-2xl">
                      {ind.description}
                    </p>
                  </Reveal>

                  <Reveal delay={0.14}>
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                        Representative Component Domains
                      </h3>
                      <div className="flex flex-wrap gap-2.5">
                        {ind.applications.map((app) => (
                          <span
                            key={app}
                            className="text-xs bg-[#1A1B1D] border border-white/15 px-3.5 py-2 text-[#B7B7B7]"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>

                  <div className="pt-2">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(ind.name)}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F36B21] hover:text-white transition-colors"
                    >
                      <span>Discuss Sector Requirements</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <CtaBanner />
    </PageWrapper>
  );
};
