import React, { useState } from 'react';
import { ChevronDown, Sparkles, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export const FaqSection = ({ faq }) => {
  // Start with item 5 open as shown in reference Screenshot 3, or item 1
  const [openId, setOpenId] = useState(faq?.items[4]?.id || faq?.items[0]?.id || null);

  const items = faq?.items || [];

  const toggleAccordion = (id) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 md:py-28 relative bg-base">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (Exact Match to Screenshot 3) */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{faq?.badge || "Frequently Asked Questions"}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight mb-3">
            {faq?.title || "Frequently Asked Questions"}
          </h2>

          <p className="font-body text-base sm:text-lg text-text-muted">
            {faq?.subtitle || "Get answers to common questions about our services."}
          </p>
        </div>

        {/* Polished Accordion Item Stack */}
        <div className="space-y-3.5">
          {items.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-surface border-brand-red shadow-md shadow-brand-red/10 ring-1 ring-brand-red/30'
                    : 'bg-surface border-theme hover:border-brand-red/40 shadow-sm'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-heading font-bold text-sm sm:text-base transition-colors duration-200 ${
                      isOpen ? 'text-brand-red' : 'text-text-primary group-hover:text-brand-red'
                    }`}>
                      {item.question}
                    </span>
                  </div>

                  <div
                    className={`p-1.5 rounded-lg bg-base border border-theme text-text-muted transition-all duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-brand-red border-brand-red/40 bg-brand-red/10' : 'group-hover:text-text-primary'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion Content */}
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-theme/60 animate-fadeIn font-body">
                    <div className="p-4 rounded-xl bg-surface-subtle/50 border border-theme/40 text-text-muted text-xs sm:text-sm leading-relaxed">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Contact Help Box */}
        <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-surface border border-theme hover:border-brand-red/30 transition-all flex flex-col sm:flex-row items-center justify-between gap-5 shadow-sm">
          <div>
            <h4 className="font-heading font-bold text-base sm:text-lg text-text-primary mb-1">
              Have another question about our technical staffing process?
            </h4>
            <p className="text-xs sm:text-sm text-text-muted">
              Our recruitment specialists are here to answer your questions and discuss your hiring needs.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-bold text-white glow-btn-red rounded-xl shadow-md transition-all"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
