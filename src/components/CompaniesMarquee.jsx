import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { CompanyLogo } from './CompanyLogos';

export const verifiedCompanies = [
  { id: 'national-grid', name: 'National Grid', category: 'Energy & Utilities' },
  { id: 'innova-solutions', name: 'Innova Solutions', category: 'Digital Transformation' },
  { id: 'jetblue', name: 'JetBlue Airways', category: 'Aviation & Travel' },
  { id: 'nike', name: 'Nike', category: 'Athletic & Technology' },
  { id: 'cvs-pharmacy', name: 'CVS Pharmacy', category: 'Healthcare & Retail' },
  { id: 'toyota', name: 'Toyota', category: 'Automotive & Mobility' },
  { id: 'the-maxis-group', name: 'The Maxis Group', category: 'IT Staffing & Consulting' },
  { id: 'abbvie', name: 'AbbVie', category: 'Biopharmaceuticals' },
  { id: 'mckesson', name: 'McKesson', category: 'Healthcare Tech' },
  { id: 'geico', name: 'GEICO', category: 'Insurance Services' },
  { id: 'emids', name: 'eMids', category: 'Digital Health Solutions' },
  { id: 'bank-of-america', name: 'Bank of America', category: 'Financial Services' },
  { id: 'mitchell-martin', name: 'Mitchell Martin', category: 'Workforce Solutions' },
  { id: 'nextgen', name: 'NextGen', category: 'Digital Solutions' },
  { id: 'kroger', name: 'Kroger', category: 'Retail & Distribution' },
  { id: 'west-coast-llc', name: 'West Coast LLC', category: 'Technology Services' },
  { id: 'amn-healthcare', name: 'AMN Healthcare', category: 'Healthcare Staffing' },
  { id: 'irs', name: 'IRS - Internal Revenue Service', category: 'Federal & Public Sector' },
];

export const CompaniesMarquee = () => {
  return (
    <section id="partners" className="py-14 sm:py-18 relative bg-base overflow-hidden border-y border-theme/60">
      {/* Dynamic ambient background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-brand-red/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-trust-blue/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-8 sm:mb-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-theme text-brand-red text-xs font-semibold uppercase tracking-wider mb-3 shadow-sm">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
          <span>Trusted Partnerships</span>
        </div>

        {/* Section Heading */}
        <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight mb-2">
          Companies We Work With
        </h3>
        <p className="font-body text-xs sm:text-sm md:text-base text-text-muted max-w-2xl mx-auto">
          Collaborating with industry leaders, enterprise organizations, and growing engineering teams across nationwide markets.
        </p>
      </div>

      {/* Infinite Horizontal Marquee Container */}
      <div className="relative w-full overflow-hidden marquee-container py-3">
        {/* Left & Right Gradient Dissolves for Smooth Entry / Exit */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-base via-base/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-base via-base/80 to-transparent z-20 pointer-events-none" />

        {/* Moving Strip with Seamless Duplication */}
        <div className="animate-marquee flex items-center gap-4 sm:gap-6 pl-4">
          {/* Primary Sequence */}
          {verifiedCompanies.map((company, idx) => (
            <div
              key={`logo-1-${company.id}-${idx}`}
              className="flex items-center justify-center px-5 py-3 rounded-2xl bg-surface/90 dark:bg-surface/75 border border-theme/80 backdrop-blur-md shadow-sm hover:border-brand-red/50 hover:shadow-md hover:scale-[1.03] transition-all duration-300 min-w-[150px] sm:min-w-[170px] h-16 flex-shrink-0 group cursor-default"
              title={`${company.name} — ${company.category}`}
            >
              <CompanyLogo id={company.id} />
            </div>
          ))}

          {/* Duplicated Sequence (Guarantees Seamless Right-to-Left Continuous Loop) */}
          {verifiedCompanies.map((company, idx) => (
            <div
              key={`logo-2-${company.id}-${idx}`}
              className="flex items-center justify-center px-5 py-3 rounded-2xl bg-surface/90 dark:bg-surface/75 border border-theme/80 backdrop-blur-md shadow-sm hover:border-brand-red/50 hover:shadow-md hover:scale-[1.03] transition-all duration-300 min-w-[150px] sm:min-w-[170px] h-16 flex-shrink-0 group cursor-default"
              title={`${company.name} — ${company.category}`}
              aria-hidden="true"
            >
              <CompanyLogo id={company.id} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
