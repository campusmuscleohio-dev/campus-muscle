// Theme configuration for consistent design across the application

export const theme = {
  colors: {
    primary: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc',
      500: '#a855f7',
      600: '#9333ea',
      700: '#7c3aed',
      800: '#6b21a8',
      900: '#581c87',
    },
    secondary: {
      50: '#fdf2f8',
      100: '#fce7f3',
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843',
    },
    accent: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#f97316',
      600: '#ea580c',
      700: '#c2410c',
      800: '#9a3412',
      900: '#7c2d12',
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
    primary: 'bg-gradient-to-r from-purple-500 to-pink-500',
    secondary: 'bg-gradient-to-r from-blue-500 to-cyan-500',
    accent: 'bg-gradient-to-r from-green-500 to-emerald-500',
    hero: 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900',
    text: {
      primary: 'bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent',
      rainbow: 'bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent',
    }
  },

  effects: {
    glass: 'bg-white/10 backdrop-blur-sm border border-white/20',
    glassHover: 'hover:bg-white/20',
    shadow: {
      glow: 'hover:shadow-lg hover:shadow-purple-500/25',
      soft: 'shadow-xl shadow-black/10',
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