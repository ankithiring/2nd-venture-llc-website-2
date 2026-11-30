import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Users,
  Globe2,
  UserCheck
} from 'lucide-react';

export const Hero = ({ hero, company }) => {
  return (
    <section id="home" className="relative pt-24 pb-14 sm:pt-28 sm:pb-18 md:pt-32 md:pb-20 overflow-hidden bg-base">
      {/* Background dynamic ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[750px] h-[400px] bg-blue-600/15 blur-[150px] rounded-full transition-colors duration-500" />
        <div className="absolute top-40 -left-20 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full transition-colors duration-500" />
        <div className="absolute top-48 -right-20 w-96 h-96 bg-cyan-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Grand Hero Stage with the Futuristic Team & Holographic Globe Visual */}
        <div className="relative rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-surface/30 backdrop-blur-md shadow-2xl overflow-hidden group min-h-[640px] sm:min-h-[700px] lg:min-h-[740px] flex flex-col justify-between">
          
          {/* Background Image Layer (Authentic Enterprise Tech Staffing & Consultation) */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <img
              src={hero.heroImage || "/images/hero-technical-staffing.jpg"}
              alt={hero.heroImageAlt || "2nd Venture technical staffing and recruitment professionals"}
              className="w-full h-full object-cover object-center select-none transform group-hover:scale-[1.01] transition-transform duration-1000 filter brightness-100 dark:brightness-90 contrast-[1.02]"
              loading="eager"
            />

            {/* Center Legibility Mask */}
            <div className="absolute inset-0 bg-radial-center-hero pointer-events-none" />

            {/* Quad Edge Gradient Dissolves to merge seamlessly with section */}
            <div className="absolute inset-x-0 bottom-0 h-16 sm:h-28 bg-gradient-to-t from-base via-base/40 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-14 sm:h-20 bg-gradient-to-b from-base/50 via-base/15 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-6 sm:w-14 bg-gradient-to-r from-base/30 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-6 sm:w-14 bg-gradient-to-l from-base/30 to-transparent pointer-events-none" />
          </div>

          {/* Top Bar: Technical Staffing & Workforce Solutions Pill */}
          <div className="relative z-20 flex items-center justify-center sm:justify-start p-4 sm:p-6 pb-0">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 text-[11px] sm:text-xs font-semibold text-slate-800 dark:text-slate-100 shadow-sm">
              <Globe2 className="w-3.5 h-3.5 text-blue-500 animate-pulse flex-shrink-0" />
              <span>Technical Staffing, Direct-Hire Recruitment & Workforce Solutions</span>
            </div>
          </div>

          {/* Foreground Text Content */}
          <div className="relative z-10 text-center max-w-4xl mx-auto px-4 pt-3 pb-8 sm:pt-6 sm:pb-12 md:pb-14 my-auto">
            {/* Top Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-blue-400/40 dark:border-blue-500/40 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-bold uppercase tracking-wider mb-5 sm:mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 animate-pulse" />
              <span>{hero.preTitle || "IT Staffing & Workforce Solutions"}</span>
            </div>

            {/* High-Impact Staffing Headline */}
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-5 leading-[1.15] drop-shadow-sm">
              <span className="text-slate-900 dark:text-white font-extrabold block sm:inline mr-2">
                {hero.headlinePrimary}
              </span>
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 dark:from-blue-400 dark:via-cyan-300 dark:to-indigo-300 bg-clip-text text-transparent font-black block sm:inline">
                {hero.headlineSecondary}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-700 dark:text-slate-200 mb-8 sm:mb-9 leading-relaxed max-w-2xl mx-auto font-body font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
              {hero.subtitle}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-7 sm:mb-8 w-full max-w-md sm:max-w-none mx-auto">
              <a
                href={hero.ctaLink}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm sm:text-base font-bold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-full shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-200 group cursor-pointer"
              >
                <span>{hero.ctaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={hero.secondaryCtaLink}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm sm:text-base font-bold text-slate-800 dark:text-white bg-white/95 dark:bg-slate-900/95 backdrop-blur-md hover:bg-white dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-500/40 rounded-full transition-all duration-200 shadow-sm cursor-pointer"
              >
                <span>{hero.secondaryCtaText}</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-3.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors cursor-pointer"
              >
                <span>Contact Recruitment Team →</span>
              </a>
            </div>

            {/* Trust Highlights Row */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm text-text-primary">
              {hero.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 px-3.5 py-1.5 rounded-full shadow-sm text-xs font-semibold text-slate-800 dark:text-slate-100"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Squad Pills (Positioned over the Left & Right Desks) */}
          <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 sm:p-6 pt-0">
            {/* Left Squad (Vetted Technical Talent) */}
            <div className="flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/50 dark:border-slate-800/80 shadow-xl max-w-[210px] sm:max-w-[230px] transition-all duration-300 hover:scale-105">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                <UserCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs font-bold text-text-primary font-heading flex items-center gap-1.5">
                  <span>Vetted IT Talent</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="text-[10px] text-text-muted truncate">Full-Stack & Cloud Engineers</div>
              </div>
            </div>

            {/* Right Squad (Staffing Partnerships) */}
            <div className="flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/50 dark:border-slate-800/80 shadow-xl max-w-[210px] sm:max-w-[230px] transition-all duration-300 hover:scale-105">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs font-bold text-text-primary font-heading flex items-center gap-1.5">
                  <span>Flexible Models</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                </div>
                <div className="text-[10px] text-text-muted truncate">Direct Hire & Augmentation</div>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Metrics Bar below Hero */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {company.stats.map((s, idx) => (
            <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-surface border border-theme text-left hover:border-brand-red/40 transition group shadow-sm">
              <div className="font-heading font-black text-2xl sm:text-3xl text-gradient-accent mb-1 group-hover:scale-105 transition-transform origin-left">
                {s.value}
              </div>
              <div className="font-semibold text-xs sm:text-sm text-text-primary mb-0.5">{s.label}</div>
              <div className="text-[11px] text-text-muted">{s.highlight}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
