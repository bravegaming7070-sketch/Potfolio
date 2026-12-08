export interface CardShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export interface ThemePalette {
  mode: 'light' | 'dark';
  white: string;
  canvas: string;
  surfaceSoft: string;
  surfaceTint: string;
  cardBg: string;
  cardInnerBg: string;
  navbarBg: string;

  borderLight: string;
  borderMedium: string;

  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textOnAccent: string;

  bluePrimary: string;
  blueBright: string;
  blueSky: string;
  blueSoftBg: string;
  blueSoftText: string;

  // Distinct Button Colors (Amber-Orange contrast against White/Dark & Blue)
  buttonPrimary: string;
  buttonPrimaryHover: string;
  buttonText: string;
  buttonSecondaryBg: string;
  buttonSecondaryHover: string;
  buttonSecondaryBorder: string;
  buttonSecondaryText: string;

  // Status / Copy confirmation accents
  emeraldBg: string;
  emeraldBorder: string;
  emeraldText: string;
  emeraldDot: string;

  toggleBg: string;
  toggleBorder: string;
  toggleText: string;

  shadowCard: CardShadowStyle;
  shadowCardHover: CardShadowStyle;
}

export const LIGHT_THEME: ThemePalette = {
  mode: 'light',
  white: '#FFFFFF',
  canvas: '#FFFFFF',
  surfaceSoft: '#F5F9FF',
  surfaceTint: '#EAF2FF',
  cardBg: '#FFFFFF',
  cardInnerBg: '#F4F8FF',
  navbarBg: 'rgba(255, 255, 255, 0.72)',

  borderLight: '#DCE8FA',
  borderMedium: '#B9D1F7',

  textPrimary: '#0A1E3F',
  textSecondary: '#3E5578',
  textMuted: '#657C9E',
  textOnAccent: '#FFFFFF',

  bluePrimary: '#1D63ED',
  blueBright: '#2563EB',
  blueSky: '#0EA5E9',
  blueSoftBg: '#E6F0FF',
  blueSoftText: '#1652CC',

  buttonPrimary: '#F97316',
  buttonPrimaryHover: '#EA580C',
  buttonText: '#FFFFFF',
  buttonSecondaryBg: '#FFF4ED',
  buttonSecondaryHover: '#FFE7D6',
  buttonSecondaryBorder: '#FDBA74',
  buttonSecondaryText: '#C2410C',

  emeraldBg: '#ECFDF5',
  emeraldBorder: '#A7F3D0',
  emeraldText: '#047857',
  emeraldDot: '#10B981',

  toggleBg: '#F1F5FB',
  toggleBorder: '#B9D1F7',
  toggleText: '#0A1E3F',

  shadowCard: {
    shadowColor: '#0F2E6E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  shadowCardHover: {
    shadowColor: '#1D63ED',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.16,
    shadowRadius: 28,
    elevation: 8,
  },
};

export const DARK_THEME: ThemePalette = {
  mode: 'dark',
  white: '#FFFFFF',
  canvas: '#060F22',
  surfaceSoft: '#0B1833',
  surfaceTint: '#102246',
  cardBg: '#0E1E3E',
  cardInnerBg: '#12264E',
  navbarBg: 'rgba(11, 24, 51, 0.62)',

  borderLight: '#1D376B',
  borderMedium: '#2B4E91',

  textPrimary: '#F8FBFF',
  textSecondary: '#B9CCE8',
  textMuted: '#88A2CB',
  textOnAccent: '#FFFFFF',

  bluePrimary: '#3B82F6',
  blueBright: '#60A5FA',
  blueSky: '#38BDF8',
  blueSoftBg: 'rgba(59, 130, 246, 0.18)',
  blueSoftText: '#93C5FD',

  buttonPrimary: '#F97316',
  buttonPrimaryHover: '#FB923C',
  buttonText: '#FFFFFF',
  buttonSecondaryBg: 'rgba(249, 115, 22, 0.16)',
  buttonSecondaryHover: 'rgba(249, 115, 22, 0.26)',
  buttonSecondaryBorder: '#FB923C',
  buttonSecondaryText: '#FDBA74',

  emeraldBg: 'rgba(16, 185, 129, 0.16)',
  emeraldBorder: 'rgba(52, 211, 153, 0.42)',
  emeraldText: '#6EE7B7',
  emeraldDot: '#34D399',

  toggleBg: '#12264E',
  toggleBorder: '#2B4E91',
  toggleText: '#F8FBFF',

  shadowCard: {
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 5,
  },
  shadowCardHover: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.24,
    shadowRadius: 28,
    elevation: 9,
  },
};

export const SHADOWS = {
  buttonPrimary: {
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 6,
  },
  navbar: {
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 4,
  },
} as const;

export const SPACING = {
  maxContentWidth: 1120,
  sectionVerticalDesktop: 76,
  sectionVerticalMobile: 52,
  horizontalDesktop: 32,
  horizontalMobile: 18,
} as const;
