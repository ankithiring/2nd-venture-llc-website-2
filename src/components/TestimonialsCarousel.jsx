import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Sparkles,
  Pause,
  Play,
  Grid,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { CompanyLogo } from './CompanyLogos';

export const TestimonialsCarousel = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' or 'grid'

  const items = testimonials?.items || [];
  const total = items.length;

  // Number of visible cards per page in carousel mode
  // Desktop: 3 cards, Tablet: 2 cards, Mobile: 1 card
  const [cardsPerPage, setCardsPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2);
      } else {
        setCardsPerPage(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.ceil(total / cardsPerPage);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || viewMode === 'grid' || totalPages <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalPages);
    }, 6000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, viewMode, totalPages]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  if (!items.length) return null;

  const visibleItems = items.slice(
    currentIndex * cardsPerPage,
    currentIndex * cardsPerPage + cardsPerPage
  );

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 relative bg-base overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-red/5 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-trust-blue/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-theme text-brand-red text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{testimonials.badge || "Client Success Stories"}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight mb-4">
            {testimonials.title || "What Our Clients Say"}
          </h2>

          <p className="font-body text-base sm:text-lg text-text-muted">
            {testimonials.subtitle || "Hear directly from our client partners about their staffing experience and the results they've achieved with our technical recruitment services."}
          </p>

          {/* View Mode Switcher: Carousel Showcase vs All Reviews Grid */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('carousel')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                viewMode === 'carousel'
                  ? 'bg-brand-red text-white shadow-sm shadow-brand-red/30'
                  : 'bg-surface text-text-muted hover:text-text-primary border border-theme'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Featured Slider</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                viewMode === 'grid'
                  ? 'bg-brand-red text-white shadow-sm shadow-brand-red/30'
                  : 'bg-surface text-text-muted hover:text-text-primary border border-theme'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>View All ({items.length} Reviews)</span>
            </button>
          </div>
        </div>

        {/* Testimonials Display */}
        {viewMode === 'carousel' ? (
          <div>
            {/* Multi-Card Carousel Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleItems.map((item) => (
                <div
                  key={item.id}
                  className="relative rounded-2xl bg-surface border border-theme p-6 sm:p-7 shadow-lg hover:border-brand-red/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  {/* Watermark Quote Icon */}
                  <div className="absolute top-5 right-5 text-brand-red/10 dark:text-brand-red/15 group-hover:text-brand-red/20 transition-colors pointer-events-none">
                    <Quote className="w-10 h-10 -rotate-12" />
                  </div>

                  <div>
                    {/* Star Rating Strip */}
                    <div className="flex items-center gap-1 mb-4 text-amber-400">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Testimonial Quote */}
                    <blockquote className="font-body text-xs sm:text-sm text-text-primary leading-relaxed mb-6 font-normal">
                      "{item.quote}"
                    </blockquote>
                  </div>

                  {/* Client Identification Footer (Logo, Company Name, Industry) */}
                  <div className="pt-4 border-t border-theme/60 flex items-center justify-between gap-3 mt-auto">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex-shrink-0">
                        <CompanyLogo id={item.logoId} />
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <span className="text-[10px] sm:text-[11px] font-medium text-text-muted block truncate max-w-[130px]">
                        {item.role}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Controls: Autoplay Pill, Pagination Dots, Arrows */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 px-2">
              <button
                type="button"
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary bg-surface px-3 py-1.5 rounded-full border border-theme transition-colors shadow-sm"
                title={isAutoPlaying ? "Pause autoplay" : "Resume autoplay"}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3 h-3 text-brand-red" />
                    <span>Autoplay Active</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-emerald-400" />
                    <span>Autoplay Paused</span>
                  </>
                )}
              </button>

              {/* Pagination Dots */}
              <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`transition-all duration-300 rounded-full ${
                      idx === currentIndex
                        ? 'w-8 h-2 bg-brand-red shadow-sm shadow-brand-red/50'
                        : 'w-2 h-2 bg-slate-400 dark:bg-slate-700 hover:bg-brand-red/60'
                    }`}
                    aria-label={`Go to review group ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="p-2.5 rounded-xl bg-surface hover:bg-surface-subtle border border-theme hover:border-brand-red text-text-muted hover:text-text-primary transition-colors focus:outline-none shadow-sm cursor-pointer"
                  aria-label="Previous review group"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="p-2.5 rounded-xl bg-surface hover:bg-surface-subtle border border-theme hover:border-brand-red text-text-muted hover:text-text-primary transition-colors focus:outline-none shadow-sm cursor-pointer"
                  aria-label="Next review group"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Full Grid View (All Verified Reviews from Screenshots) */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl bg-surface border border-theme p-5 sm:p-6 shadow-md hover:border-brand-red/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 mb-3 text-amber-400">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="font-body text-xs sm:text-[13px] text-text-primary leading-relaxed mb-5 font-normal">
                    "{item.quote}"
                  </blockquote>
                </div>

                {/* Footer */}
                <div className="pt-3 border-t border-theme/60 flex items-center justify-between gap-2 mt-auto">
                  <div className="flex-shrink-0">
                    <CompanyLogo id={item.logoId} />
                  </div>
                  <span className="text-[10px] text-text-muted truncate max-w-[110px]">
                    {item.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Trust Badging Footer */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-text-muted text-xs sm:text-sm">
            <ShieldCheck className="w-4 h-4 text-brand-red" />
            <span>All client reviews verified from authentic technical staffing engagements.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
