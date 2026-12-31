import React from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ClipReveal, PageWrapper, Reveal } from '../components/MotionPrimitives';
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

      {INDUSTRIES_LIST.map((ind, idx) => {
        const isDark = idx % 2 === 0;
        return (
          <section key={ind.id} className={`w-full ${isDark ? '' : 'section-paper'}`}>
            <div className="edge-container py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <ClipReveal className={`lg:col-span-5 ${isDark ? '' : 'lg:order-2'}`}>
                <div className={`media-frame ${isDark ? 'rounded-tr-[7rem]' : 'rounded-tl-[7rem]'}`}>
                  <img
                    src={ind.image}
                    alt={ind.name}
                    loading="lazy"
                    className="w-full h-[320px] lg:h-[440px] object-cover"
                  />
                </div>
              </ClipReveal>

              <div
                className={`lg:col-span-7 space-y-6 ${isDark ? 'text-white' : 'lg:order-1 text-[#17161a]'}`}
              >
                <Reveal direction={isDark ? 'right' : 'left'}>
                  <span className="block font-display text-8xl lg:text-9xl font-extrabold leading-[0.85] outline-text">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase">
                    {ind.name}
                  </h2>
                </Reveal>

                <Reveal delay={0.08}>
                  <p className="text-base sm:text-lg leading-relaxed max-w-2xl opacity-80">
                    {ind.description}
                  </p>
                </Reveal>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em]">
                    Representative Component Domains
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {ind.applications.map((app, i) => (
                      <motion.li
                        key={app}
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.12 }}
                        className="chip"
                      >
                        {app}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <Link to={`/contact?subject=${encodeURIComponent(ind.name)}`} className="ui-link">
                  <span>Discuss Sector Requirements</span>
                  <i>
                    <ArrowRight className="w-4 h-4" />
                  </i>
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <CtaBanner />
    </PageWrapper>
  );
};
