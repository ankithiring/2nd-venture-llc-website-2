import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ACCENT_PALETTES = {
  blue: {
    id: 'blue',
    name: 'Trust Blue',
    colorHex: '#3B82F6',
    rgb: '59 130 246',
    hoverHex: '#2563EB',
    gradientToHex: '#1D4ED8',
    secondaryHex: '#60A5FA',
    secondaryRgb: '96 165 250',
    secondarySubtle: 'rgba(59, 130, 246, 0.12)',
    secondaryBorder: 'rgba(59, 130, 246, 0.35)',
    subtleRgba: 'rgba(59, 130, 246, 0.12)',
    glowRgba: 'rgba(59, 130, 246, 0.45)',
    borderRgba: 'rgba(59, 130, 246, 0.40)',
  }
};

const getSystemTheme = () => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'dark';
};

export const ThemeProvider = ({ children }) => {
  // Appearance strictly follows the user's System Default settings automatically
  const [systemPreference, setSystemPreference] = useState(getSystemTheme);
  const accent = 'blue'; // Locked in to Trust Blue
  const activePalette = ACCENT_PALETTES.blue;
  const resolvedMode = systemPreference;

  // Listen to OS system color scheme changes in real-time
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handler = (e) => {
      setSystemPreference(e.matches ? 'dark' : 'light');
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handler);
      return () => mediaQuery.removeListener(handler);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', resolvedMode);
    root.setAttribute('data-accent', 'blue');

    if (resolvedMode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }

    // Lock in Trust Blue CSS Variables across all interactive elements, active states, buttons & badges
    root.style.setProperty('--accent-primary-rgb', activePalette.rgb);
    root.style.setProperty('--accent-secondary-rgb', activePalette.secondaryRgb);
    root.style.setProperty('--accent-primary', activePalette.colorHex);
    root.style.setProperty('--accent-hover', activePalette.hoverHex);
    root.style.setProperty('--accent-gradient-to', activePalette.gradientToHex);
    root.style.setProperty('--accent-secondary', activePalette.secondaryHex);
    root.style.setProperty('--accent-secondary-subtle', activePalette.secondarySubtle);
    root.style.setProperty('--accent-secondary-border', activePalette.secondaryBorder);
    root.style.setProperty('--accent-subtle', activePalette.subtleRgba);
    root.style.setProperty('--accent-glow', activePalette.glowRgba);
    root.style.setProperty('--accent-border', activePalette.borderRgba);

    if (resolvedMode === 'dark') {
      root.style.setProperty('--bg-base', '#0B0F19');
      root.style.setProperty('--bg-surface', '#111827');
      root.style.setProperty('--bg-surface-subtle', '#1F2937');
      root.style.setProperty('--border-color', '#1F2937');
      root.style.setProperty('--border-hover', '#374151');
      root.style.setProperty('--text-primary', '#F3F4F6');
      root.style.setProperty('--text-muted', '#94A3B8');
      root.style.setProperty('--header-bg', 'rgba(11, 15, 25, 0.88)');
      root.style.setProperty('--card-shadow', '0 12px 28px -6px rgba(0, 0, 0, 0.5)');
      root.style.setProperty('--input-bg', '#0B0F19');
    } else {
      root.style.setProperty('--bg-base', '#F8FAFC');
      root.style.setProperty('--bg-surface', '#FFFFFF');
      root.style.setProperty('--bg-surface-subtle', '#F1F5F9');
      root.style.setProperty('--border-color', '#E2E8F0');
      root.style.setProperty('--border-hover', '#CBD5E1');
      root.style.setProperty('--text-primary', '#0F172A');
      root.style.setProperty('--text-muted', '#334155');
      root.style.setProperty('--header-bg', 'rgba(255, 255, 255, 0.92)');
      root.style.setProperty('--card-shadow', '0 10px 25px -5px rgba(0, 0, 0, 0.06)');
      root.style.setProperty('--input-bg', '#FFFFFF');
    }

    // Clean up any stale manual preference from previous sessions so system default always rules
    localStorage.removeItem('2v_theme_setting');
    localStorage.removeItem('2v_theme_mode');
    localStorage.setItem('2v_accent_color', 'blue');
  }, [resolvedMode]);

  return (
    <ThemeContext.Provider
      value={{
        mode: resolvedMode,
        themeSetting: 'system',
        accent: 'blue',
        palettes: ACCENT_PALETTES,
        activePalette,
        isDark: resolvedMode === 'dark',
        isSystem: true
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
