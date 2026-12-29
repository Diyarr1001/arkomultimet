import React from 'react';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import { COMPANY_INFO } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const PrivacyPolicyPage: React.FC = () => {
  useDocumentTitle(
    'Privacy Policy | ARKO Multimet Private Limited',
    'Privacy Policy explaining how ARKO Multimet Private Limited handles enquiry information and website data.'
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
              PRIVACY POLICY
            </h1>
            <p className="text-xs font-mono-tech text-[#7A7D82]">
              {COMPANY_INFO.name} • Effective Year: 2026
            </p>
          </Reveal>

          <div className="space-y-8 text-sm sm:text-base text-[#B7B7B7] leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                1. Information Collection
              </h2>
              <p>
                This corporate website collects personal or business information only when
                voluntarily submitted through our Contact or Career enquiry forms—such as your
                name, company name, email address, phone number, and enquiry message.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                2. How We Use Submitted Information
              </h2>
              <p>
                Information provided through our forms is used solely to respond to business,
                technical, or career enquiries, evaluate potential commercial collaborations, and
                maintain necessary communication records. We do not sell, rent, or trade contact
                details to third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                3. Data Protection &amp; Retention
              </h2>
              <p>
                We apply reasonable administrative and technical safeguards to protect submitted
                enquiry data against unauthorized access or disclosure. Information is retained only
                for as long as needed to address your enquiry or fulfill applicable legal obligations.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                4. Cookies &amp; Third-Party Services
              </h2>
              <p>
                This website does not deploy invasive advertising trackers. Essential browser
                functionality and embedded external map services (such as OpenStreetMap) may load
                standard technical assets subject to their respective service policies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                5. Your Rights &amp; Contact
              </h2>
              <p>
                You may request access to, correction of, or deletion of enquiry information you
                have shared with us by contacting {COMPANY_INFO.name} at{' '}
                {COMPANY_INFO.contactPlaceholders.email} or by writing to our registered address at{' '}
                {COMPANY_INFO.address.full}
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
