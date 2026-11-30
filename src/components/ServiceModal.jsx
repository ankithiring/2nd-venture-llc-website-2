import React from 'react';
import { X, CheckCircle2, ArrowRight, Layers, Sparkles, Target, RefreshCw, UserCheck } from 'lucide-react';

export const ServiceModal = ({ service, onClose, onSelectServiceForContact }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Dismiss backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-surface border border-theme rounded-2xl shadow-2xl p-6 sm:p-8 overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Glow ambient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 blur-3xl pointer-events-none rounded-full" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-text-muted hover:text-text-primary bg-base border border-theme hover:border-brand-red transition-colors focus:outline-none shadow-sm cursor-pointer"
          aria-label="Close service details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 text-xs font-semibold text-brand-red bg-brand-red/10 border border-brand-red/30 rounded-full">
            Staffing Solution
          </span>
          <span className="text-xs text-text-muted flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-brand-red" />
            2nd Venture LLC Practice
          </span>
        </div>

        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary mb-3">
          {service.title}
        </h3>

        {/* 1. What the Service Offers */}
        <div className="mb-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-1.5 font-heading">
            What This Service Offers
          </h4>
          <p className="text-text-muted text-sm sm:text-base leading-relaxed">
            {service.shortDesc}
          </p>
        </div>

        {/* 2. Business Need Addressed */}
        <div className="mb-5 p-4 rounded-xl bg-base border border-theme">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red mb-1.5 font-heading">
            <Target className="w-4 h-4 text-brand-red" />
            <span>Which Business Need It Addresses</span>
          </div>
          <p className="text-text-primary text-xs sm:text-sm leading-relaxed">
            {service.businessNeed}
          </p>
        </div>

        {/* 3. How the Recruitment Process Works */}
        <div className="mb-5 p-4 rounded-xl bg-base border border-theme">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-trust-blue mb-1.5 font-heading">
            <RefreshCw className="w-4 h-4 text-trust-blue" />
            <span>How the Recruitment Process Works</span>
          </div>
          <p className="text-text-primary text-xs sm:text-sm leading-relaxed">
            {service.recruitmentProcess}
          </p>
        </div>

        {/* 4. What Clients Can Expect */}
        <div className="mb-5 p-4 rounded-xl bg-base border border-theme">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-500 mb-1.5 font-heading">
            <UserCheck className="w-4 h-4 text-emerald-500" />
            <span>What Clients Can Expect</span>
          </div>
          <p className="text-text-primary text-xs sm:text-sm leading-relaxed">
            {service.clientExpectations}
          </p>
        </div>

        {/* Key Deliverables Checklist */}
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-3 flex items-center gap-2 font-heading">
            <Layers className="w-4 h-4 text-brand-red" />
            <span>Key Engagement Scope</span>
          </h4>
          <div className="space-y-2">
            {service.details?.map((detail, index) => (
              <div key={index} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-base border border-theme">
                <CheckCircle2 className="w-4 h-4 text-brand-red mt-0.5 flex-shrink-0" />
                <span className="text-xs text-text-primary leading-tight">{detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 5. How to Contact the Recruitment Team (Action Footer) */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-theme">
          <button
            onClick={() => {
              if (onSelectServiceForContact) onSelectServiceForContact(service.title);
              onClose();
            }}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white glow-btn-red rounded-xl transition-all shadow-md cursor-pointer"
          >
            <span>Contact Our Recruitment Team</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-text-muted hover:text-text-primary bg-base border border-theme rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
