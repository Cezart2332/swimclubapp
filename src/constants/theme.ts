// Modern Color Palette for Swim Club App
export const COLORS = {
  // Primary Colors - Ocean Gradient
  primary: {
    aquaBlue: '#0077B6',
    lightMarine: '#0096C7',
    softCyan: '#00B4D8',
    gradient: ['#023E8A', '#0077B6', '#00B4D8'],
  },
  // Secondary Colors
  secondary: {
    lightGray: '#F8FAFC',
    deepNavy: '#023E8A',
    navy: '#034078',
  },
  // Accent Colors
  accent: {
    electricAqua: '#90E0EF',
    lightAqua: '#CAF0F8',
    coral: '#FF6B6B',
    mint: '#38D9A9',
    purple: '#845EF7',
    gold: '#FFD43B',
  },
  // Background Colors
  background: {
    main: '#F0F4F8',
    card: '#FFFFFF',
    elevated: '#FFFFFF',
    overlay: 'rgba(2, 62, 138, 0.6)',
    blur: 'rgba(255, 255, 255, 0.95)',
  },
  // Glassmorphism
  glass: {
    white: 'rgba(255, 255, 255, 0.85)',
    dark: 'rgba(0, 0, 0, 0.1)',
    border: 'rgba(255, 255, 255, 0.3)',
  },
  // Common Colors
  white: '#FFFFFF',
  black: '#1A1D29',
  gray: '#6B7280',
  lightGray: '#E5E7EB',
  darkGray: '#374151',
  danger: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  info: '#3B82F6',
  // Text Colors
  text: {
    primary: '#1A1D29',
    secondary: '#6B7280',
    muted: '#9CA3AF',
    inverse: '#FFFFFF',
  },
};

export const GRADIENTS = {
  primary: ['#0077B6', '#00B4D8', '#48CAE4'],
  ocean: ['#023E8A', '#0077B6', '#00B4D8'],
  sunset: ['#FF6B6B', '#FF8E53', '#FFD43B'],
  mint: ['#38D9A9', '#69DB7C', '#8CE99A'],
  purple: ['#845EF7', '#5C7CFA', '#4DABF7'],
  dark: ['#1A1D29', '#2D3142', '#4A4E69'],
  card: ['#FFFFFF', '#F8FAFC'],
};

export const FONTS = {
  // Using system fonts with proper weights for modern look
  light: 'System',
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 26,
    xxxl: 34,
    display: 44,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
  massive: 64,
};

export const BORDER_RADIUS = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  round: 999,
};

export const SHADOWS = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  soft: {
    shadowColor: '#023E8A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  small: {
    shadowColor: '#023E8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  medium: {
    shadowColor: '#023E8A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  large: {
    shadowColor: '#023E8A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 28,
    elevation: 8,
  },
  glow: {
    shadowColor: '#00B4D8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  button: {
    shadowColor: '#0077B6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 5,
  },
};

// Animation Durations
export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 400,
  spring: {
    damping: 15,
    stiffness: 150,
  },
};

// Icon sizes for consistency
export const ICON_SIZES = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 48,
  xxl: 64,
};
