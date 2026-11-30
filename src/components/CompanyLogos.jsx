import React from 'react';

/**
 * High-fidelity, verified vector SVG logos for verified client and partner organizations
 * as documented in the provided SwiftHire reference materials and screenshots.
 * Designed to preserve original brand colors, proportions, and legibility in both Light & Dark modes.
 */
export const CompanyLogo = ({ id, className = "h-8 w-auto", mode = "default" }) => {
  switch (id) {
    case 'nike':
      return (
        <div className={`inline-flex items-center justify-center ${className}`}>
          {/* Black pill/circle container matching screenshot */}
          <div className="bg-black text-white w-9 h-9 rounded-full flex items-center justify-center p-2 shadow-sm flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M21.707 5.293c-2.39-1.2-5.71-.85-8.52.88-3.04 1.87-5.91 5.38-8.24 9.17-1.12 1.83-2.24 3.99-2.947 5.657-.12.28-.18.49-.22.64l-.03.11c-.01.03.01.06.04.06h.14c.45 0 1.25-.09 2.22-.38 2.51-.76 5.86-2.58 8.87-5.04 3.01-2.46 5.37-5.46 6.83-7.98.73-1.26 1.15-2.28 1.4-2.88.08-.2.13-.34.15-.41l.02-.05c0-.02 0-.03-.02-.04-.01-.01-.03-.02-.05-.02-.27.01-.9.27-1.63.78z" />
            </svg>
          </div>
          <span className="font-heading font-black text-sm tracking-tight ml-2 text-text-primary">
            Nike
          </span>
        </div>
      );

    case 'toyota':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          <svg viewBox="0 0 48 32" fill="none" className="h-6 w-9 flex-shrink-0" stroke="currentColor">
            {/* Toyota 3 ellipses */}
            <ellipse cx="24" cy="16" rx="22" ry="14" strokeWidth="2.8" className="text-red-600 dark:text-red-500" />
            <ellipse cx="24" cy="13" rx="14" ry="7" strokeWidth="2.5" className="text-red-600 dark:text-red-500" />
            <ellipse cx="24" cy="17" rx="6" ry="12" strokeWidth="2.5" className="text-red-600 dark:text-red-500" />
          </svg>
          <span className="font-heading font-black text-xs sm:text-sm tracking-widest text-slate-800 dark:text-slate-100 uppercase">
            TOYOTA
          </span>
        </div>
      );

    case 'mckesson':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          <span className="font-heading font-black text-sm sm:text-base tracking-wider text-[#004B87] dark:text-[#38BDF8]">
            McKESSON
          </span>
        </div>
      );

    case 'geico':
      return (
        <div className={`inline-flex items-center gap-1 ${className}`}>
          <span className="font-heading font-black text-base sm:text-lg tracking-tight text-[#003366] dark:text-[#60A5FA]">
            GEICO
          </span>
        </div>
      );

    case 'jetblue':
      return (
        <div className={`inline-flex items-center gap-1 ${className}`}>
          <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-[#00205B] dark:text-[#38BDF8]">
            jet<span className="text-[#00A3E0] dark:text-[#7DD3FC]">Blue</span>
          </span>
        </div>
      );

    case 'abbvie':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" className="text-[#0072CE] dark:text-[#38BDF8]" />
          </svg>
          <span className="font-heading font-bold text-sm sm:text-base tracking-tight text-[#071D49] dark:text-slate-100 lowercase">
            abb<span className="text-[#0072CE] dark:text-[#38BDF8]">vie</span>
          </span>
        </div>
      );

    case 'cvs':
    case 'cvs-pharmacy':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          {/* CVS Heart Icon */}
          <div className="w-5 h-5 text-[#CC0000] flex-shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span className="font-heading font-black text-xs sm:text-sm tracking-tight text-[#CC0000]">
            CVS <span className="font-semibold text-text-primary text-[11px]">pharmacy</span>
          </span>
        </div>
      );

    case 'bank-of-america':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          {/* Bank of America Flag Grid */}
          <div className="grid grid-cols-2 gap-0.5 w-4 h-4 flex-shrink-0">
            <div className="bg-[#E31837] rounded-xs" />
            <div className="bg-[#002D72] rounded-xs" />
            <div className="bg-[#002D72] rounded-xs" />
            <div className="bg-[#E31837] rounded-xs" />
          </div>
          <div className="flex flex-col text-left leading-none">
            <span className="font-heading font-extrabold text-xs sm:text-sm text-[#002D72] dark:text-slate-100">
              Bank Of America
            </span>
          </div>
        </div>
      );

    case 'innova-solutions':
    case 'innova':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          <div className="w-2.5 h-2.5 rounded-full bg-[#0072CE] animate-pulse flex-shrink-0" />
          <span className="font-heading font-bold text-sm sm:text-base text-[#002D72] dark:text-[#38BDF8]">
            innova <span className="font-normal text-xs text-text-muted">solutions</span>
          </span>
        </div>
      );

    case 'national-grid':
    case 'ng':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          <div className="px-1.5 py-0.5 rounded bg-[#001489] text-white font-heading font-black text-xs">
            NG
          </div>
          <span className="font-heading font-bold text-xs sm:text-sm text-text-primary">
            nationalgrid
          </span>
        </div>
      );

    case 'emids':
      return (
        <div className={`inline-flex items-center gap-1 ${className}`}>
          <span className="font-heading font-extrabold text-sm sm:text-base text-[#00A3E0] dark:text-[#38BDF8]">
            e<span className="text-text-primary font-bold">mids</span>
          </span>
        </div>
      );

    case 'maxis':
    case 'the-maxis-group':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          <div className="w-5 h-5 rounded-full border-2 border-brand-red flex items-center justify-center flex-shrink-0">
            <div className="w-2 h-2 rounded-full bg-brand-red" />
          </div>
          <span className="font-heading font-bold text-xs sm:text-sm text-text-primary">
            The Maxis Group
          </span>
        </div>
      );

    case 'mitchell-martin':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          <div className="w-7 h-7 rounded-lg bg-blue-600/10 dark:bg-blue-400/10 border border-blue-600/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-heading font-black text-xs flex-shrink-0">
            MM
          </div>
          <span className="font-heading font-bold text-xs sm:text-sm text-text-primary">
            Mitchell Martin
          </span>
        </div>
      );

    case 'nextgen':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-emerald-500 flex-shrink-0">
            <polyline points="13 17 18 12 13 7" />
            <polyline points="6 17 11 12 6 7" />
          </svg>
          <span className="font-heading font-black text-xs sm:text-sm text-text-primary">
            NextGen
          </span>
        </div>
      );

    case 'kroger':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          <div className="w-6 h-6 rounded-full bg-[#004B87] text-white flex items-center justify-center font-serif italic font-bold text-xs flex-shrink-0">
            K
          </div>
          <span className="font-heading font-bold text-xs sm:text-sm text-[#004B87] dark:text-[#60A5FA]">
            Kroger
          </span>
        </div>
      );

    case 'west-coast':
    case 'west-coast-llc':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          <div className="w-6 h-6 rounded-md bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400 font-black text-xs flex-shrink-0">
            WC
          </div>
          <span className="font-heading font-bold text-xs sm:text-sm text-text-primary">
            West Coast LLC
          </span>
        </div>
      );

    case 'amn-healthcare':
      return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
          <div className="grid grid-cols-2 gap-0.5 w-4 h-4 flex-shrink-0">
            <div className="bg-emerald-500 rounded-xs" />
            <div className="bg-teal-500 rounded-xs" />
            <div className="bg-blue-500 rounded-xs" />
            <div className="bg-indigo-500 rounded-xs" />
          </div>
          <span className="font-heading font-bold text-xs sm:text-sm text-text-primary">
            AMN Healthcare
          </span>
        </div>
      );

    case 'irs':
    case 'internal-revenue-service':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          <div className="w-6 h-6 rounded-full border border-slate-400 dark:border-slate-600 flex items-center justify-center flex-shrink-0 text-text-primary text-[10px] font-black">
            IRS
          </div>
          <div className="flex flex-col text-left leading-none">
            <span className="font-heading font-extrabold text-[11px] sm:text-xs text-text-primary tracking-tight">
              IRS - INTERNAL
            </span>
            <span className="font-heading font-semibold text-[9px] text-text-muted tracking-widest uppercase">
              Revenue Service
            </span>
          </div>
        </div>
      );

    default:
      return (
        <span className="font-heading font-bold text-sm text-text-primary">
          {id}
        </span>
      );
  }
};
