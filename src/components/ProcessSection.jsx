import React from 'react';
import {
  ClipboardCheck,
  Search,
  CheckCircle2,
  UserPlus,
  ArrowRight,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

const iconMap = {
  ClipboardCheck: ClipboardCheck,
  Search: Search,
  CheckCircle: CheckCircle2,
  UserPlus: UserPlus,
};

export const ProcessSection = ({ process }) => {
  if (!process || !process.steps) return null;

  return (
    <section id="process" className="py-16 md:py-24 relative bg-base overflow-hidden border-t border-theme/60">
      {/* Dynamic ambient background glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-brand-red/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-trust-blue/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-theme text-brand-red text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{process.badge || "Our Recruitment Process"}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight mb-4">
            {process.title || "A Structured, 4-Step Staffing Workflow"}
          </h2>

          <p className="font-body text-base sm:text-lg text-text-muted">
            {process.subtitle || "From understanding your exact technical requirements to coordinating final placement, our process ensures quality, speed, and cultural fit."}
          </p>
        </div>

        {/* DESKTOP TIMELINE (Horizontal 4-Step Process) */}
        <div className="hidden lg:block relative mb-14">
          {/* Horizontal Connecting Guide Line */}
          <div className="absolute top-1/2 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-red/40 via-trust-blue/40 to-brand-red/40 -translate-y-24 z-0 pointer-events-none" />

          <div className="grid grid-cols-4 gap-6 relative z-10">
            {process.steps.map((item, idx) => {
              const Icon = iconMap[item.icon] || ClipboardCheck;
              const isEven = idx % 2 === 1;

              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-surface border border-theme p-6 shadow-md hover:border-brand-red/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Step Number Badge & Icon Header */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-surface-subtle border border-theme flex items-center justify-center group-hover:border-brand-red/40 transition-colors shadow-sm">
                        <Icon className={`w-6 h-6 ${isEven ? 'text-trust-blue' : 'text-brand-red'}`} />
                      </div>
                      <span className="font-heading font-black text-2xl tracking-tight text-text-muted/40 group-hover:text-brand-red/80 transition-colors">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-text-primary mb-2.5 group-hover:text-brand-red transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-text-muted text-xs leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Bulleted Sub-Details */}
                  <div className="pt-3 border-t border-theme/60 space-y-1.5 mt-auto">
                    {item.details?.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-1.5 text-[11px] text-text-muted">
                        <div className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${isEven ? 'bg-trust-blue' : 'bg-brand-red'}`} />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MOBILE & TABLET TIMELINE (Vertical Process) */}
        <div className="lg:hidden relative space-y-6 mb-12">
          {/* Vertical Connecting Guide Line */}
          <div className="absolute top-8 bottom-8 left-6 w-0.5 bg-gradient-to-b from-brand-red/40 via-trust-blue/40 to-brand-red/40 z-0 pointer-events-none" />

          {process.steps.map((item, idx) => {
            const Icon = iconMap[item.icon] || ClipboardCheck;
            const isEven = idx % 2 === 1;

            return (
              <div
                key={item.step}
                className="relative z-10 pl-14 sm:pl-16"
              >
                {/* Floating Node Badge */}
                <div className="absolute left-1.5 top-5 w-9 h-9 rounded-full bg-surface border-2 border-brand-red flex items-center justify-center font-heading font-bold text-xs text-text-primary shadow-md">
                  {item.step}
                </div>

                <div className="rounded-2xl bg-surface border border-theme p-5 sm:p-6 shadow-md hover:border-brand-red/40 transition-all">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className={`w-5 h-5 ${isEven ? 'text-trust-blue' : 'text-brand-red'}`} />
                    <h3 className="font-heading text-base sm:text-lg font-bold text-text-primary">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-text-muted text-xs sm:text-sm leading-relaxed mb-3">
                    {item.description}
                  </p>

                  <div className="pt-3 border-t border-theme/60 space-y-1.5">
                    {item.details?.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-1.5 text-[11px] sm:text-xs text-text-muted">
                        <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${isEven ? 'bg-trust-blue' : 'bg-brand-red'}`} />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Assurance Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-theme flex flex-col sm:flex-row items-center gap-5 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-heading font-bold text-base sm:text-lg text-text-primary mb-1">
              Ready to source technical talent for your next milestone?
            </h4>
            <p className="text-xs sm:text-sm text-text-muted">
              Our recruitment specialists are ready to review your skill requirements and present verified candidate profiles within 24 to 48 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
