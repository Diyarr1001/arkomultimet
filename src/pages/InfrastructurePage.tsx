import React from 'react';
import { Info, MapPin, Layers, ShieldAlert, Truck, Flame } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageWrapper, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { COMPANY_INFO } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const InfrastructurePage: React.FC = () => {
  useDocumentTitle(
    'Infrastructure & Facilities | ARKO Multimet Private Limited',
    'Overview of ARKO Multimet Private Limited’s industrial location in Five Star MIDC, Kagal, Kolhapur and non-ferrous casting environment.'
  );

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Industrial Infrastructure"
        title="STRUCTURED FOR NON-FERROUS CASTING"
        accentWord="NON-FERROUS"
        subtitle="Located at Plot No. D-176, Five Star MIDC, Kagal, Kolhapur—an established industrial zone engineered for manufacturing connectivity."
        image="/images/hero-furnace.jpg"
        imageAlt="Illustrative industrial melting and casting environment"
      />

      {/* Illustrative Visuals Notice */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-5 flex items-start sm:items-center gap-3">
          <Info className="w-5 h-5 text-[#F36B21] shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs sm:text-sm text-[#B7B7B7]">
            <strong className="text-white">Visual Note:</strong> Photographs displayed on this page
            are illustrative industrial visuals representing non-ferrous foundry environments.
          </p>
        </div>
      </section>

      {/* Facility Overview & Location */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                Facility Overview
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
                FIVE STAR MIDC, <span className="text-[#F36B21]">KAGAL</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-[#B7B7B7] text-base leading-relaxed">
                Five Star MIDC in Kagal, Kolhapur is one of Maharashtra’s premier planned
                industrial estates, offering direct access to highway freight corridors, industrial
                power infrastructure, and a skilled regional metallurgical workforce.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="bg-[#171419] border border-white/10 p-6 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#F36B21] shrink-0 mt-1" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-white">Registered Site Address</p>
                  <p className="text-[#B7B7B7]">{COMPANY_INFO.address.full}</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal direction="right">
              <div className="media-frame rounded-tl-[6rem]">
                <img
                  src="/images/hero-foundry.jpg"
                  alt="Illustrative molten metal casting bay"
                  loading="lazy"
                  className="w-full h-[340px] sm:h-[400px] object-cover"
                />
                <span className="molten-rule" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Functional Zones */}
      <section className="w-full bg-transparent border-b border-white/10">
        <div className="edge-container py-16 lg:py-24 space-y-12">
          <Reveal className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
              Operational Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
              KEY FOUNDRY <span className="text-[#F36B21]">FUNCTIONAL AREAS</span>
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Flame,
                title: 'Melting & Holding Zone',
                desc: 'Dedicated space structured for non-ferrous alloy melting, temperature monitoring, and melt treatment prior to pouring.',
              },
              {
                icon: Layers,
                title: 'Moulding & Casting Bay',
                desc: 'Organized floor layout separating pattern preparation, mould assembly, and controlled molten metal pouring.',
              },
              {
                icon: ShieldAlert,
                title: 'Fettling & Inspection',
                desc: 'Post-solidification runner removal, surface dressing, and dimensional verification before dispatch.',
              },
              {
                icon: Truck,
                title: 'Material Handling & Dispatch',
                desc: 'Structured raw ingot storage, segregated alloy handling, and protected finished-goods staging.',
              },
            ].map((zone, i) => (
              <StaggerItem key={zone.title}>
                <div className="cap cap-blueprint text-white">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center w-16 h-16 rounded-full border-2 border-dashed border-[#9cc7ff] text-[#9cc7ff]">
                      <zone.icon className="w-7 h-7" />
                    </span>
                    <span className="font-display text-6xl font-extrabold text-[#9cc7ff]/40">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-display text-2xl font-extrabold uppercase">{zone.title}</h3>
                    <p className="text-sm text-[#d5e4f7] leading-relaxed">{zone.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBanner />
    </PageWrapper>
  );
};
