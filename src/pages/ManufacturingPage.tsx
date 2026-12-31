import React, { useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { MANUFACTURING_WORKFLOW } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const ManufacturingPage: React.FC = () => {
  useDocumentTitle(
    'Manufacturing Process | ARKO Multimet Private Limited',
    'Overview of the non-ferrous metal casting workflow from material selection and melting to solidification, finishing, and inspection.'
  );
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 70%'],
  });
  const active = MANUFACTURING_WORKFLOW[activeStep];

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
      <section className="section-charcoal w-full">
        <div className="edge-container py-5 flex items-start sm:items-center gap-3">
          <Info className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0 text-[#ff7626]" />
          <p className="text-xs sm:text-sm font-semibold">
            The 8-stage workflow below outlines standard non-ferrous metal casting methodology and
            process discipline.
          </p>
        </div>
      </section>

      {/* Interactive Stage Selector */}
      <section className="section-paper w-full">
        <div className="edge-container py-16 lg:py-28 space-y-10">
          <Reveal className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a83f00]">
              Interactive Process Explorer
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase">
              EIGHT STAGES OF <span className="text-[#c94d00]">CASTING PRECISION</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-4 lg:grid-cols-8 gap-1.5">
            {MANUFACTURING_WORKFLOW.map((item, index) => (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(index)}
                aria-pressed={activeStep === index}
                className={`flex flex-col items-start gap-1 border-t-8 px-3 py-3 text-left transition-colors ${
                  index <= activeStep ? 'border-[#ff7626]' : 'border-[#17161a]/15'
                } ${activeStep === index ? 'bg-[#17161a] text-white' : 'hover:bg-white'}`}
              >
                <span className="font-mono-tech text-xs font-bold">{item.step}</span>
                <span className="font-display text-base sm:text-lg font-bold uppercase leading-tight">
                  {item.title}
                </span>
              </button>
            ))}
          </div>

          <motion.div
            key={activeStep}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#17161a] text-white p-8 sm:p-12 rounded-br-[6rem]"
          >
            <span className="lg:col-span-4 font-display text-[9rem] sm:text-[13rem] font-extrabold leading-[0.8] outline-text">
              {active.step}
            </span>
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8a2a]">
                {active.summary}
              </p>
              <h3 className="font-display text-4xl sm:text-6xl font-extrabold uppercase">
                {active.title}
              </h3>
              <p className="text-base sm:text-lg text-[#C2C5C9] leading-relaxed">{active.detail}</p>
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) =>
                      prev === 0 ? MANUFACTURING_WORKFLOW.length - 1 : prev - 1
                    )
                  }
                  className="ui-button ui-button-secondary text-xs font-bold uppercase tracking-[0.16em] px-5 py-3"
                >
                  Previous Stage
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => (prev + 1) % MANUFACTURING_WORKFLOW.length)
                  }
                  className="ui-button ui-button-primary text-xs font-bold uppercase tracking-[0.16em] px-6 py-3"
                >
                  Next Stage
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline: the channel fills with "metal" as the page scrolls */}
      <section className="w-full">
        <div className="edge-container py-16 lg:py-28 space-y-12">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase text-white lg:text-center">
              COMPLETE PROCESS <span className="text-[#F36B21]">TIMELINE</span>
            </h2>
          </Reveal>

          <div ref={timelineRef} className="relative">
            <div className="absolute top-0 bottom-0 left-4 lg:left-[calc(50%-4px)] w-2 rounded-full bg-white/10">
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#ffd08a] to-[#ff5d0a] shadow-[0_0_18px_4px_rgba(255,106,19,0.6)]"
              />
            </div>

            <ol className="space-y-8">
              {MANUFACTURING_WORKFLOW.map((step, i) => {
                const onLeft = i % 2 === 0;
                return (
                  <li
                    key={step.step}
                    className={`relative pl-14 lg:w-1/2 ${onLeft ? 'lg:pl-0 lg:pr-14' : 'lg:ml-auto lg:pl-14'}`}
                  >
                    <span
                      className={`absolute top-8 left-2 w-6 h-6 rotate-45 bg-[#ff7626] border-4 border-[#090A0C] ${
                        onLeft ? 'lg:left-auto lg:-right-3' : 'lg:-left-3'
                      }`}
                      aria-hidden="true"
                    />
                    <Reveal direction={onLeft ? 'left' : 'right'}>
                      <div
                        className={`bg-[#191a1f] p-7 space-y-3 border-[#ff7626] ${
                          onLeft
                            ? 'border-l-8 lg:border-l-0 lg:border-r-8 rounded-l-3xl'
                            : 'border-l-8 rounded-r-3xl'
                        }`}
                      >
                        <span className="font-mono-tech text-sm font-bold text-[#F36B21]">
                          {step.step}
                        </span>
                        <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                          {step.title}
                        </h3>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff8a2a]">
                          {step.summary}
                        </p>
                        <p className="text-sm text-[#C2C5C9] leading-relaxed">{step.detail}</p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageWrapper>
  );
};
