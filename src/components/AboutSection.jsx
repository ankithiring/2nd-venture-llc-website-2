import React from 'react';
import { Award, Compass, ShieldCheck, Check, Sparkles, UserCheck } from 'lucide-react';

export const AboutSection = ({ aboutUs }) => {
  return (
    <section id="about" className="py-16 md:py-24 relative bg-base border-t border-theme/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-theme text-brand-red text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{aboutUs.badge}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight mb-4">
            {aboutUs.title}
          </h2>
          <p className="font-body text-base sm:text-lg text-text-muted leading-relaxed">
            {aboutUs.lead}
          </p>
        </div>

        {/* 4 Clean Cards focused on Staffing, Candidate Sourcing, Vetting, and Partnerships */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: 6 Years Experience */}
          <div className="surface-card p-8 rounded-2xl border border-theme relative overflow-hidden flex flex-col justify-between shadow-sm hover:border-brand-red/40 transition-colors">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none font-heading text-9xl font-black text-brand-red select-none">
              6
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red mb-6">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-heading text-5xl font-extrabold text-text-primary tracking-tight">
                  {aboutUs.experienceYears || "6 Years"}
                </span>
                <span className="text-sm font-bold text-brand-red uppercase tracking-wider">
                  Established Staffing Practice
                </span>
              </div>
              <h3 className="font-heading text-xl font-bold text-text-primary mb-3">
                {aboutUs.experience?.title || "6 Years of Staffing Excellence"}
              </h3>
              <p className="about-card-desc text-text-muted text-sm sm:text-base leading-relaxed">
                {aboutUs.experience?.description}
              </p>
            </div>
            <div className="relative z-10 mt-6 pt-6 border-t border-theme flex items-center gap-4 text-xs font-medium text-text-muted">
              <span className="flex items-center gap-1.5 text-brand-red">
                <Check className="w-4 h-4" /> Vetted Candidates
              </span>
              <span className="flex items-center gap-1.5 text-trust-blue">
                <Check className="w-4 h-4" /> Coast-to-Coast Reach
              </span>
            </div>
          </div>

          {/* Card 2: Recruitment Mission */}
          <div className="surface-card p-8 rounded-2xl border border-theme relative overflow-hidden flex flex-col justify-between shadow-sm hover:border-brand-red/40 transition-colors">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-trust-blue/10 border border-trust-blue/30 flex items-center justify-center text-trust-blue mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-text-primary mb-4">
                {aboutUs.mission?.title || "Recruitment Mission"}
              </h3>
              <p className="text-text-primary text-base sm:text-lg leading-relaxed italic border-l-2 border-brand-red pl-4 py-1">
                "{aboutUs.mission?.statement}"
              </p>
            </div>
            <p className="about-card-desc text-text-muted text-sm mt-6 pt-6 border-t border-theme relative z-10 leading-relaxed">
              We empower hiring managers by eliminating recruiting friction, shortening time-to-fill, and delivering candidates ready to contribute immediately.
            </p>
          </div>

          {/* Card 3: Technical Talent Specialization */}
          <div className="surface-card p-8 rounded-2xl border border-theme relative overflow-hidden shadow-sm hover:border-brand-red/40 transition-colors">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-text-primary mb-3">
                {aboutUs.specialization?.title || "Technical Talent Specialization"}
              </h3>
              <p className="about-card-desc text-text-muted text-sm sm:text-base leading-relaxed mb-6">
                {aboutUs.specialization?.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {(aboutUs.specialization?.tags || []).map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-semibold text-text-primary bg-surface-subtle border border-theme rounded-lg hover:border-brand-red/40 transition-colors shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 4: Vetting Rigor & Confidentiality */}
          <div className="surface-card p-8 rounded-2xl border border-theme relative overflow-hidden flex flex-col justify-between shadow-sm hover:border-brand-red/40 transition-colors">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-text-primary mb-3">
                {aboutUs.security?.title || "Vetting Rigor & Confidentiality"}
              </h3>
              <p className="about-card-desc text-text-muted text-sm sm:text-base leading-relaxed mb-6">
                {aboutUs.security?.description}
              </p>
            </div>
            <div className="relative z-10 pt-4 border-t border-theme space-y-2 text-xs text-text-muted">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Multi-stage technical screening and qualification reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Bilateral NDAs protecting client intellectual property & roadmaps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
