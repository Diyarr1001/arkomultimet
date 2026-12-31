import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Info } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { MANUFACTURING_WORKFLOW } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const ManufacturingPage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  useDocumentTitle(
    'Manufacturing Process | ARKO Multimet Private Limited',
    'Overview of the non-ferrous metal casting workflow from material selection and melting to solidification, finishing, and inspection.'
  );
  const [activeStep, setActiveStep] = useState(0);

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Process & Metallurgy"
        title="NON-FERROUS CASTING WORKFLOW"
        accentWord="WORKFLOW"
        subtitle="A disciplined, stage-by-stage metallurgical process designed to transform raw non-ferrous alloys into sound industrial castings."
        image="/images/hero-foundry.jpg"
        imageAlt="Molten metal pouring in casting workflow"
      />

      {/* Process Reference Note */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-5 flex items-start sm:items-center gap-3">
          <Info className="w-5 h-5 text-[#F36B21] shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs sm:text-sm text-[#B7B7B7]">
            The 8-stage workflow below outlines standard non-ferrous metal casting methodology and
            process discipline.
          </p>
        </div>
      </section>

      {/* Interactive Stage Selector */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
              Interactive Process Explorer
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
              EIGHT STAGES OF <span className="text-[#F36B21]">CASTING PRECISION</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Step List */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {MANUFACTURING_WORKFLOW.map((item, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`w-full text-left px-5 py-4 border transition-all flex items-center justify-between gap-4 ${
                      isActive
                        ? 'bg-[#1A1B1D] border-[#F36B21] text-white'
                        : 'bg-[#171419] border-white/10 text-[#B7B7B7] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono-tech text-sm font-bold ${
                          isActive ? 'text-[#F36B21]' : 'text-[#7A7D82]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="font-display text-xl uppercase tracking-wide font-semibold">
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? 'bg-[#F36B21]' : 'bg-white/15'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Card */}
            <motion.div
              key={activeStep}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="tech-card lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="font-mono-tech text-4xl sm:text-5xl font-bold text-[#F36B21]">
                    STAGE {MANUFACTURING_WORKFLOW[activeStep].step}
                  </span>
                  <span className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#7A7D82]">
                    {activeStep + 1} / {MANUFACTURING_WORKFLOW.length}
                  </span>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                    {MANUFACTURING_WORKFLOW[activeStep].summary}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                    {MANUFACTURING_WORKFLOW[activeStep].title}
                  </h3>
                  <p className="text-base sm:text-lg text-[#B7B7B7] leading-relaxed pt-2">
                    {MANUFACTURING_WORKFLOW[activeStep].detail}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) =>
                      prev === 0 ? MANUFACTURING_WORKFLOW.length - 1 : prev - 1
                    )
                  }
                  className="ui-button ui-button-secondary text-xs font-semibold uppercase tracking-[0.16em] px-4 py-2.5"
                >
                  Previous Stage
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => (prev + 1) % MANUFACTURING_WORKFLOW.length)
                  }
                  className="ui-button ui-button-primary text-xs font-semibold uppercase tracking-[0.16em] px-5 py-2.5"
                >
                  Next Stage
                </button>
              </div>
              </motion.div>
            </div>
          </div>
      </section>

      {/* Complete Linear Overview Grid */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 space-y-10">
          <Reveal>
            <h2 className="font-display text-3xl font-bold uppercase text-white">
              COMPLETE PROCESS <span className="text-[#F36B21]">TIMELINE</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {MANUFACTURING_WORKFLOW.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.04}>
                <div className="rule-card h-full p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-lg font-bold text-[#F36B21]">
                      {step.step}
                    </span>
                    <span className="h-px flex-1 ml-4 bg-white/10" />
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#B7B7B7] leading-relaxed">{step.detail}</p>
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
