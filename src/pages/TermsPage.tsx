import React from 'react';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import { COMPANY_INFO } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const TermsPage: React.FC = () => {
  useDocumentTitle(
    'Terms and Conditions | ARKO Multimet Private Limited',
    'Terms and Conditions governing the use of the ARKO Multimet Private Limited corporate website.'
  );

  return (
    <PageWrapper>
      <section className="w-full bg-transparent pt-32 pb-20 border-b border-white/10">
        <div className="edge-container max-w-4xl space-y-10">
          <Reveal className="space-y-3 border-b border-white/10 pb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
              Legal &amp; Compliance
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-white">
              TERMS AND CONDITIONS
            </h1>
            <p className="text-xs font-mono-tech text-[#7A7D82]">
              {COMPANY_INFO.name} • CIN: {COMPANY_INFO.cin}
            </p>
          </Reveal>

          <div className="space-y-8 text-sm sm:text-base text-[#B7B7B7] leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                1. Website Usage
              </h2>
              <p>
                By accessing and browsing this website, you agree to use its content solely for
                lawful informational and commercial evaluation purposes. Unauthorized scraping,
                automated interference, or misuse of site functionality is prohibited.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                2. Intellectual Property
              </h2>
              <p>
                The ARKO Multimet name, official logo, emblem, wordmark, visual layout, and
                original text presented on this website are the intellectual property of{' '}
                {COMPANY_INFO.name} and may not be reproduced or redistributed without prior written
                consent.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                3. Content Accuracy &amp; Illustrative Information
              </h2>
              <p>
                Material categories, non-ferrous casting workflows, and industrial imagery presented
                on this website are provided for general corporate and industry reference. They do
                not constitute a binding commercial offer, specification guarantee, or representation
                of specific production capacities.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                4. Enquiry Submissions &amp; External Links
              </h2>
              <p>
                Submitting an enquiry through this website does not establish a contractual
                relationship. Any external map or third-party links are provided for convenience, and
                {COMPANY_INFO.name} is not responsible for external third-party content.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                5. Limitation of Liability &amp; Updates
              </h2>
              <p>
                {COMPANY_INFO.name} shall not be liable for any indirect or consequential damages
                arising from the use of this website. We may update these Terms and Conditions
                periodically without prior notice.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
