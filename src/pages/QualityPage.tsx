import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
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
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
              Quality Framework
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
              SIX PILLARS OF <span className="text-[#F36B21]">MANUFACTURING QUALITY</span>
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {QUALITY_PILLARS.map((pillar, i) => (
              <StaggerItem
                key={pillar.title}
                className="bg-[#171419] border border-white/10 p-8 space-y-4 hover:border-[#F36B21]/60 transition-colors"
              >
                <span className="font-mono-tech text-xs text-[#F36B21]">0{i + 1}</span>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#B7B7B7] leading-relaxed">{pillar.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Stage-Gate Verification */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                Inspection Principles
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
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

          <div className="lg:col-span-6 space-y-4">
            {[
              'Incoming alloy & raw material verification',
              'Thermal & melt cleanliness monitoring during furnace operation',
              'In-process visual inspection of moulds, cores, and gating',
              'Post-fettling surface soundness and dimensional conformance checks',
            ].map((point) => (
              <Reveal key={point}>
                <div className="bg-[#0B090C] border border-white/10 p-5 flex items-center gap-4">
                  <CheckCircle2 className="w-5 h-5 text-[#F36B21] shrink-0" />
                  <span className="text-sm sm:text-base text-white">{point}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageWrapper>
  );
};
