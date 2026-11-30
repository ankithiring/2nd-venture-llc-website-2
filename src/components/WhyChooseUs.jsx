import React, { useState } from 'react';
import {
  UserCheck,
  Zap,
  Sliders,
  HeartHandshake,
  MessageSquare,
  Users,
  Sparkles,
  CheckCircle2,
  RotateCw,
  ShieldCheck
} from 'lucide-react';

const iconComponentMap = {
  QualityIcon: UserCheck,
  EfficiencyIcon: Zap,
  FlexibleIcon: Sliders,
  ClientCentricIcon: HeartHandshake,
  TransparencyIcon: MessageSquare,
  PartnershipIcon: Users,
};

export const WhyChooseUs = ({ whyChooseUs }) => {
  const [selectedPillarId, setSelectedPillarId] = useState(whyChooseUs.pillars[0]?.id);
  const [flippedPillars, setFlippedPillars] = useState({});

  const selectedPillar = whyChooseUs.pillars.find(p => p.id === selectedPillarId) || whyChooseUs.pillars[0];

  const toggleFlip = (id, e) => {
    if (e) e.stopPropagation();
    setFlippedPillars(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="why-choose-us" className="py-16 md:py-24 bg-base relative overflow-hidden border-t border-theme/60">
      {/* Subtle ambient lighting */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-600/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-theme text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{whyChooseUs.badge}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight mb-3">
            {whyChooseUs.title}
          </h2>
          <p className="font-body text-sm sm:text-base text-text-muted">
            {whyChooseUs.subtitle}
          </p>
        </div>

        {/* 6 Interactive 3D Flip Pillars Grid — Sleek & Compact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-10">
          {whyChooseUs.pillars.map((pillar) => {
            const Icon = iconComponentMap[pillar.icon] || ShieldCheck;
            const isSelected = selectedPillarId === pillar.id;
            const isFlipped = !!flippedPillars[pillar.id];

            return (
              <div
                key={pillar.id}
                className={`flip-card-3d-wrap min-h-[305px] sm:min-h-[320px] group cursor-pointer ${
                  isFlipped ? 'is-flipped' : ''
                }`}
                onClick={() => {
                  setSelectedPillarId(pillar.id);
                  toggleFlip(pillar.id);
                }}
              >
                <div className="flip-card-3d-inner">
                  {/* FRONT OF CARD */}
                  <div
                    className={`flip-card-3d-front glass-flip-card p-3 sm:p-3.5 flex flex-col justify-between transition-all duration-200 ${
                      isSelected
                        ? 'border-blue-600 ring-1 ring-blue-500/40 shadow-md shadow-blue-500/10'
                        : 'border-theme hover:border-blue-500/40'
                    }`}
                  >
                    <div>
                      {/* Photo Container */}
                      <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden mb-2.5 bg-surface-subtle border border-theme/50 shadow-sm group-hover:border-blue-500/30 transition-colors">
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500 filter brightness-95 contrast-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                        {/* Duotone Vector Icon */}
                        <div className="absolute bottom-2 left-2">
                          <div className="w-6 h-6 rounded-md flex items-center justify-center bg-surface/95 backdrop-blur-md border border-white/20 shadow-sm text-blue-600 dark:text-blue-400">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        {/* Verified Focus Metric Tag */}
                        <div className="absolute top-2 right-2">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-text-muted bg-surface/95 backdrop-blur-md px-2 py-0.5 rounded-full border border-theme shadow-xs">
                            {pillar.metric}
                          </span>
                        </div>
                      </div>

                      <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-0.5 block">
                        {pillar.tagline}
                      </span>

                      <h3 className="font-heading text-sm sm:text-base font-bold text-text-primary mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                        {pillar.title}
                      </h3>

                      <p className="text-text-muted text-[11px] sm:text-xs leading-relaxed mb-1.5 line-clamp-2">
                        {pillar.description}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-2 border-t border-theme/60 flex items-center justify-between mt-auto">
                      <button
                        type="button"
                        onClick={(e) => toggleFlip(pillar.id, e)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline focus:outline-none cursor-pointer"
                      >
                        <RotateCw className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
                        <span>Flip Details</span>
                      </button>

                      <div className="flex items-center gap-1 text-[10px] text-text-muted font-medium">
                        <ShieldCheck className="w-3 h-3 text-emerald-500" />
                        <span>{pillar.compliance}</span>
                      </div>
                    </div>
                  </div>

                  {/* BACK OF CARD */}
                  <div className="flip-card-3d-back glass-flip-card p-3 sm:p-3.5 flex flex-col justify-between border border-blue-500/30">
                    <div>
                      <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-theme/60">
                        <div className="flex items-center gap-1.5">
                          <div className="p-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400">
                            <Icon className="w-3 h-3" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-text-primary font-heading block leading-tight">
                              Staffing Standards
                            </span>
                            <span className="text-[10px] text-text-muted truncate max-w-[120px] block">
                              {pillar.title}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => toggleFlip(pillar.id, e)}
                          className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-surface-subtle border border-theme text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                        >
                          ← Front
                        </button>
                      </div>

                      <div className="space-y-1 mb-2">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-text-muted block font-heading mb-0.5">
                          Delivery Verification Protocols
                        </span>
                        {pillar.specs.slice(0, 3).map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-start gap-1 text-[10px] sm:text-[11px] text-text-primary leading-tight">
                            <CheckCircle2 className="w-3 h-3 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                            <span className="truncate">{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-theme/60 mt-auto">
                      <div className="flex items-center justify-between text-[10px] text-text-muted">
                        <span>Model: {pillar.metric}</span>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">2nd Venture Standard</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Pillar Detailed Spotlight Banner — Compact */}
        <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-theme shadow-md relative overflow-hidden transition-all duration-200">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 blur-3xl pointer-events-none rounded-full" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5">
                {React.createElement(iconComponentMap[selectedPillar.icon] || ShieldCheck, { className: "w-5 h-5" })}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Active Pillar Spotlight
                  </span>
                  <span className="text-xs text-text-muted">•</span>
                  <span className="text-xs font-semibold text-text-primary">
                    {selectedPillar.metric}
                  </span>
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-extrabold text-text-primary mb-1">
                  {selectedPillar.title}: {selectedPillar.tagline}
                </h3>
                <p className="pillar-spotlight-desc text-text-muted text-xs sm:text-sm max-w-2xl leading-relaxed">
                  {selectedPillar.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
