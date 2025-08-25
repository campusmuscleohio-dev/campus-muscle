// Theme configuration for consistent design across the application

export const theme = {
  colors: {
    primary: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#C1272D',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
    },
    secondary: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    background: {
      50: '#ffffff',
      100: '#F8EDE3',
      200: '#f5f0e6',
      300: '#f0ead9',
      400: '#ebe4cc',
      500: '#e6debf',
      600: '#d4c5a0',
      700: '#c2ac81',
      800: '#b09362',
      900: '#9e7a43',
    },
    text: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#333333',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#000000',
    },
    neutral: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    }
  },
  
  gradients: {
    primary: 'bg-gradient-to-r from-red-600 to-red-700',
    secondary: 'bg-gradient-to-r from-gray-600 to-gray-800',
    accent: 'bg-gradient-to-r from-red-500 to-red-600',
    hero: 'bg-gradient-to-br from-red-900 via-black to-red-900',
    text: {
      primary: 'bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent',
      heading: 'bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent',
    }
  },

  effects: {
    glass: 'bg-white/10 backdrop-blur-sm border border-white/20',
    glassHover: 'hover:bg-white/20',
    shadow: {
      glow: 'hover:shadow-lg hover:shadow-red-500/25',
      soft: 'shadow-xl shadow-black/10',
    },
    button: {
      primary: 'bg-red-600 hover:bg-black hover:text-red-500 text-white transition-all duration-300',
      secondary: 'bg-black hover:bg-red-600 text-white hover:text-white transition-all duration-300',
    }
  },

  spacing: {
    section: 'py-20',
    container: 'max-w-7xl mx-auto px-6',
  },

  animations: {
    fadeInUp: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
    },
    fadeInLeft: {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
    },
    fadeInRight: {
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0 },
    },
    scaleOnHover: 'group-hover:scale-110 transition-transform',
    slideRight: 'group-hover:translate-x-1 transition-transform',
  }
} as const;

// Utility functions for theme usage
export const getGradient = (type: keyof typeof theme.gradients) => theme.gradients[type];
export const getColor = (color: keyof typeof theme.colors, shade: number) => 
  theme.colors[color][shade as keyof typeof theme.colors[typeof color]];