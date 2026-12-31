import React from 'react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { DrawCheck } from '../components/Visuals';
import { QUALITY_PILLARS } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const QualityPage: React.FC = () => {
  useDocumentTitle(
    'Quality & Precision | ARKO Multimet Private Limited',
    'Quality-oriented non-ferrous casting approach, material consistency, process monitoring, and dimensional inspection principles.'
  );

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Quality Philosophy"
        title="PRECISION DRIVEN BY PROCESS DISCIPLINE"
        accentWord="DISCIPLINE"
        subtitle="Our quality approach focuses on material consistency, controlled melting, dimensional accuracy, and systematic verification."
        image="/images/quality-inspection.jpg"
        imageAlt="Dimensional inspection of non-ferrous cast component"
      />

      {/* Core Quality Pillars */}
      <section className="section-paper w-full">
        <div className="edge-container py-16 lg:py-28 space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a83f00]">
              Quality Framework
            </p>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase">
              SIX PILLARS OF <span className="text-[#c94d00]">MANUFACTURING QUALITY</span>
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {QUALITY_PILLARS.map((pillar, i) => (
              <StaggerItem key={pillar.title}>
                <div className="inspection-tag space-y-4">
                  <DrawCheck
                    delay={0.2 + i * 0.15}
                    className="absolute top-4 right-4 w-14 h-14 text-[#e05a05]"
                  />
                  <span className="font-mono-tech text-xs font-bold text-[#a83f00]">0{i + 1}</span>
                  <h3 className="font-display text-3xl font-extrabold uppercase">{pillar.title}</h3>
                  <p className="text-sm text-[#47444c] leading-relaxed">{pillar.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Stage-Gate Verification */}
      <section className="w-full">
        <div className="edge-container py-16 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-28">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F36B21]">
                Inspection Principles
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
                PREVENTIVE CONTROL FROM CHARGE TO DISPATCH
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-[#B7B7B7] text-base leading-relaxed">
                Quality in non-ferrous casting cannot be inspected in at the end alone—it is built
                through disciplined charge preparation, melt temperature control, clean pouring
                practice, and dimensional verification against customer drawings.
              </p>
            </Reveal>
          </div>

          <ol className="lg:col-span-6">
            {[
              'Incoming alloy & raw material verification',
              'Thermal & melt cleanliness monitoring during furnace operation',
              'In-process visual inspection of moulds, cores, and gating',
              'Post-fettling surface soundness and dimensional conformance checks',
            ].map((point, i, all) => (
              <li key={point} className="relative pl-20 pb-10 last:pb-0">
                {i < all.length - 1 && (
                  <span
                    className="absolute left-[1.45rem] top-12 bottom-0 w-1 bg-[#ff7626]/40"
                    aria-hidden="true"
                  />
                )}
                <DrawCheck delay={i * 0.2} className="absolute left-0 top-0 w-12 h-12 text-[#ff7626]" />
                <Reveal direction="right" delay={i * 0.1}>
                  <p className="pt-2 font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                    {point}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner />
    </PageWrapper>
  );
};
