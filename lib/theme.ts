// Theme configuration for consistent design across the application

export const theme = {
  colors: {
    cardinal: '#D91D18',          // Primary / Cardinal (buttons, links, active states)
    deepCardinal: '#9C1B17',      // Primary Hover / Deep Cardinal (button hover, emphasis)
    ink: '#000E0D',               // Ink (near-black) - headings, body text
    cream: '#FFF6EE',             // Surface / Cream (page background)
    elevatedCream: '#FFFBF4',     // Elevated Surface (cards, modals)
    mutedBorder: '#F2E4DE',       // Muted Border (dividers, subtle outlines)
    brick: '#9F4C49',             // Brick Accent (badges, secondary CTAs)
    rose: '#CCA09C',              // Rose Tint (soft fills, tags)
    
    // Legacy color structure for compatibility
    primary: {
      50: '#FFF6EE',
      100: '#FFFBF4',
      200: '#F2E4DE',
      300: '#CCA09C',
      400: '#9F4C49',
      500: '#D91D18',
      600: '#9C1B17',
      700: '#9C1B17',
      800: '#9C1B17',
      900: '#000E0D',
    },
    secondary: {
      50: '#FFFBF4',
      100: '#FFF6EE',
      200: '#F2E4DE',
      300: '#CCA09C',
      400: '#9F4C49',
      500: '#9F4C49',
      600: '#9C1B17',
      700: '#9C1B17',
      800: '#000E0D',
      900: '#000E0D',
    },
    background: {
      50: '#FFF6EE',
      100: '#FFF6EE',
      200: '#FFFBF4',
      300: '#F2E4DE',
      400: '#F2E4DE',
      500: '#CCA09C',
      600: '#9F4C49',
      700: '#9C1B17',
      800: '#000E0D',
      900: '#000E0D',
    },
    text: {
      50: '#FFF6EE',
      100: '#FFFBF4',
      200: '#F2E4DE',
      300: '#CCA09C',
      400: '#9F4C49',
      500: '#000E0D',
      600: '#000E0D',
      700: '#000E0D',
      800: '#000E0D',
      900: '#000E0D',
    },
    neutral: {
      50: '#FFF6EE',
      100: '#FFFBF4',
      200: '#F2E4DE',
      300: '#CCA09C',
      400: '#9F4C49',
      500: '#9F4C49',
      600: '#9C1B17',
      700: '#9C1B17',
      800: '#000E0D',
      900: '#000E0D',
    }
  },
  
  gradients: {
    primary: 'bg-gradient-to-r from-[#D91D18] to-[#9C1B17]',
    secondary: 'bg-gradient-to-r from-[#9F4C49] to-[#CCA09C]',
    accent: 'bg-gradient-to-r from-[#D91D18] to-[#9F4C49]',
    hero: 'bg-gradient-to-br from-[#000E0D] via-[#9C1B17] to-[#000E0D]',
    text: {
      primary: 'bg-gradient-to-r from-[#D91D18] to-[#9C1B17] bg-clip-text text-transparent',
      heading: 'bg-gradient-to-r from-[#D91D18] to-[#9F4C49] bg-clip-text text-transparent',
    }
  },

  effects: {
    glass: 'bg-[#FFFBF4]/20 backdrop-blur-sm border border-[#F2E4DE]/40',
    glassHover: 'hover:bg-[#FFFBF4]/30',
    shadow: {
      glow: 'hover:shadow-lg hover:shadow-[#D91D18]/25',
      soft: 'shadow-xl shadow-[#000E0D]/10',
    },
    button: {
      primary: 'bg-[#D91D18] hover:bg-[#9C1B17] text-[#FFF6EE] transition-all duration-300',
      secondary: 'bg-[#9F4C49] hover:bg-[#D91D18] text-[#FFF6EE] hover:text-[#FFF6EE] transition-all duration-300',
    }
  },

  spacing: {
    section: 'py-12 md:py-20',        // 48px mobile → 80px desktop
    container: 'max-w-7xl mx-auto px-4 md:px-6',  // 16px mobile → 24px desktop
    sectionGap: 'space-y-12 md:space-y-16',
    cardPadding: 'p-6 md:p-8',
  },

  // Mobile-first responsive utilities (375px minimum, breakpoint at 768px)
  responsive: {
    // Typography scale (15-20% smaller on mobile)
    typography: {
      h1: 'text-4xl md:text-5xl',      // 36px → 48px (~17% reduction)
      h2: 'text-3xl md:text-4xl',      // 30px → 36px (~17% reduction)
      h3: 'text-2xl md:text-3xl',      // 24px → 30px (~20% reduction)
      h4: 'text-xl md:text-2xl',       // 20px → 24px (~17% reduction)
      body: 'text-base md:text-lg',    // 16px → 18px
      small: 'text-sm md:text-base',   // 14px → 16px
    },

    // Button sizing (48-56px mobile for better touch targets)
    button: {
      sm: 'h-11 md:h-9 px-4 md:px-3',       // 44px → 36px
      default: 'h-12 md:h-10 px-5 md:px-4', // 48px → 40px
      lg: 'h-14 md:h-11 px-6',              // 56px → 44px
    },

    // Layout utilities
    grid: {
      twoCol: 'grid grid-cols-1 md:grid-cols-2',
      threeCol: 'grid grid-cols-1 md:grid-cols-3',
    },

    // Touch-friendly spacing
    touchSpacing: {
      inputPadding: 'px-4 py-4 md:py-3',  // 56px height mobile → 48px desktop
      formGap: 'space-y-6 md:space-y-4',
    },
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