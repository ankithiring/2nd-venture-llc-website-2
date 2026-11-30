import React from 'react';
import { Target, Lock, Zap } from 'lucide-react';

export const CommitmentSection = ({ commitment }) => {
  const points = [
    {
      icon: <Target className="w-6 h-6 text-brand-red" />,
      title: "Client-Centric Execution",
      desc: "Every technical architecture is mapped directly to your fiscal objectives and scalability roadmap."
    },
    {
      icon: <Lock className="w-6 h-6 text-trust-blue" />,
      title: "Security & Governance",
      desc: "Full compliance with enterprise security protocols, zero-trust patterns, and code governance."
    },
    {
      icon: <Zap className="w-6 h-6 text-brand-red" />,
      title: "High-Velocity Delivery",
      desc: "Continuous integration, transparent sprint tracking, and predictable milestone completion."
    }
  ];

  return (
    <section className="py-16 relative z-10 bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-theme bg-surface p-8 sm:p-12 shadow-xl">
          {/* Dynamic glow accent */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 blur-3xl rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-trust-blue/5 blur-3xl rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center mb-12">
            <span className="inline-block px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-red uppercase rounded-full bg-brand-red/10 border border-brand-red/30 mb-4">
              {commitment.badge}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary tracking-tight leading-snug mb-4">
              "{commitment.statement}"
            </h2>
            <p className="commitment-subtext text-text-muted text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {commitment.subtext}
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {points.map((point, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-base border border-theme hover:border-brand-red/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-surface border border-theme flex items-center justify-center mb-4 shadow-sm">
                  {point.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-text-primary mb-2">{point.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
