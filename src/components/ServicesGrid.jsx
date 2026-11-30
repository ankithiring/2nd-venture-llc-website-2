import React, { useState } from 'react';
import {
  Users,
  UserCheck,
  Briefcase,
  Layers,
  Sparkles,
  RotateCw,
  CheckCircle2,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { ServiceModal } from './ServiceModal';

const serviceIconMap = {
  Users: Users,
  UserCheck: UserCheck,
  Briefcase: Briefcase,
  Layers: Layers,
};

export const ServicesGrid = ({ services, onSelectServiceForContact }) => {
  const [selectedService, setSelectedService] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [flippedServices, setFlippedServices] = useState({});

  const categories = services.categories || [
    'All',
    'Technical Staffing',
    'Talent Acquisition',
    'Direct-Hire Recruitment',
    'IT Team Augmentation'
  ];

  const filteredItems = activeCategory === 'All'
    ? services.items
    : services.items.filter(item => item.category === activeCategory);

  const toggleFlip = (id, e) => {
    if (e) e.stopPropagation();
    setFlippedServices(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="services" className="py-16 md:py-24 relative bg-base overflow-hidden">
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 right-5 w-96 h-96 bg-blue-600/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-5 w-96 h-96 bg-cyan-600/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-theme text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{services.badge || "Staffing Solutions"}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight mb-3">
            {services.title || "Specialized Technical Staffing Services"}
          </h2>
          <p className="font-body text-sm sm:text-base text-text-muted">
            {services.subtitle || "Flexible, efficient recruitment and workforce solutions designed to meet your project deadlines, skill requirements, and hiring goals."}
          </p>
        </div>

        {/* Dynamic Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25 scale-105'
                    : 'bg-surface text-text-muted hover:text-text-primary border border-theme hover:border-blue-500/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Compact Responsive Grid with 3D Flip Mechanics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredItems.map((item) => {
            const Icon = serviceIconMap[item.icon] || Users;
            const isFlipped = !!flippedServices[item.id];

            return (
              <div
                key={item.id}
                className={`flip-card-3d-wrap min-h-[320px] sm:min-h-[335px] group cursor-pointer ${
                  isFlipped ? 'is-flipped' : ''
                }`}
                onClick={() => toggleFlip(item.id)}
              >
                <div className="flip-card-3d-inner">
                  {/* FRONT OF CARD */}
                  <div className="flip-card-3d-front glass-flip-card p-3.5 sm:p-4 flex flex-col justify-between border border-theme hover:border-blue-500/40 transition-colors">
                    <div>
                      {/* Real-World Photography Container */}
                      <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden mb-3 bg-surface-subtle border border-theme/50 shadow-sm group-hover:border-blue-500/30 transition-colors">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500 filter brightness-95 contrast-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60" />

                        {/* Floating Icon */}
                        <div className="absolute bottom-2 left-2">
                          <div className="w-7 h-7 rounded-md flex items-center justify-center bg-surface/95 backdrop-blur-md border border-white/20 shadow-sm text-blue-600 dark:text-blue-400">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        {/* Category Tag */}
                        <div className="absolute top-2 right-2">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-text-muted bg-surface/95 backdrop-blur-md px-2 py-0.5 rounded-full border border-theme shadow-xs">
                            {item.category.split(' ')[0]}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-heading text-sm sm:text-base font-bold text-text-primary mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                        {item.title}
                      </h3>

                      <p className="text-text-muted text-[11px] sm:text-xs leading-relaxed mb-2.5 line-clamp-2">
                        {item.shortDesc}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-2">
                        {item.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-[9px] font-medium text-text-primary bg-surface-subtle border border-theme px-1.5 py-0.5 rounded shadow-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-theme/60 flex items-center justify-between mt-auto">
                      <button
                        type="button"
                        onClick={(e) => toggleFlip(item.id, e)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline focus:outline-none cursor-pointer"
                      >
                        <RotateCw className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
                        <span>Flip Specs</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedService(item);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-surface-subtle hover:bg-surface border border-theme text-text-primary text-[11px] font-medium transition-colors shadow-xs cursor-pointer"
                        title={`View staffing details for ${item.title}`}
                        aria-label={`View staffing details for ${item.title}`}
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                      </button>
                    </div>
                  </div>

                  {/* BACK OF CARD */}
                  <div className="flip-card-3d-back glass-flip-card p-3.5 sm:p-4 flex flex-col justify-between border border-blue-500/30">
                    <div>
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-theme/60">
                        <div className="flex items-center gap-1.5">
                          <div className="p-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400">
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-text-primary font-heading block leading-tight">
                              Service Blueprint
                            </span>
                            <span className="text-[10px] text-text-muted truncate max-w-[120px] block">
                              {item.title}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => toggleFlip(item.id, e)}
                          className="px-2 py-0.5 rounded text-[9px] font-semibold bg-surface-subtle border border-theme text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                        >
                          ← Front
                        </button>
                      </div>

                      {/* Business Need Addressed */}
                      <div className="mb-2">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block font-heading mb-0.5">
                          Need Addressed
                        </span>
                        <p className="text-[10px] sm:text-[11px] text-text-primary leading-tight line-clamp-2">
                          {item.businessNeed}
                        </p>
                      </div>

                      {/* Vetting & Security */}
                      <div className="mb-2 space-y-1">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-text-muted block font-heading mb-0.5">
                          Quality Standards
                        </span>
                        {item.securityNotes?.slice(0, 2).map((note, nIdx) => (
                          <div key={nIdx} className="flex items-start gap-1 text-[10px] text-text-muted leading-tight">
                            <CheckCircle2 className="w-3 h-3 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                            <span className="truncate">{note}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-theme/60 mt-auto">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedService(item);
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-text-primary bg-surface-subtle hover:bg-surface border border-theme rounded-lg transition-colors shadow-xs cursor-pointer"
                      >
                        <span>Full Staffing Specs</span>
                        <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Structured Service Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onSelectServiceForContact={onSelectServiceForContact}
        />
      )}
    </section>
  );
};

export default ServicesGrid;
