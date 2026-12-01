export interface ThemePalette {
  mode: 'light' | 'dark';
  white: string;
  canvas: string;
  surfaceSoft: string;
  surfaceTint: string;
  cardBg: string;
  cardAltBg: string;
  navbarBg: string;
  paymentSectionBg: string;
  paymentSectionBorder: string;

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
  cyanSoftBg: string;
  cyanSoftText: string;

  // Distinct Button Colors (Amber-Orange contrast against White/Dark & Blue)
  buttonPrimary: string;
  buttonPrimaryHover: string;
  buttonText: string;
  buttonSecondaryBg: string;
  buttonSecondaryHover: string;
  buttonSecondaryBorder: string;
  buttonSecondaryText: string;

  emeraldBg: string;
  emeraldBorder: string;
  emeraldText: string;
  emeraldDot: string;

  goldBg: string;
  goldBorder: string;
  goldText: string;
  originCardBg: string;

  toggleBg: string;
  toggleBorder: string;
  toggleText: string;
}

export const LIGHT_THEME: ThemePalette = {
  mode: 'light',
  white: '#FFFFFF',
  canvas: '#FFFFFF',
  surfaceSoft: '#F5F9FF',
  surfaceTint: '#EAF2FF',
  cardBg: '#FFFFFF',
  cardAltBg: '#F5F9FF',
  navbarBg: 'rgba(255, 255, 255, 0.92)',
  paymentSectionBg: '#0B2454',
  paymentSectionBorder: '#163878',

  borderLight: '#DCE8FA',
  borderMedium: '#BBD3F8',

  textPrimary: '#0A1E3F',
  textSecondary: '#3E5578',
  textMuted: '#657C9E',
  textOnAccent: '#FFFFFF',

  bluePrimary: '#1D63ED',
  blueBright: '#2563EB',
  blueSky: '#0EA5E9',
  blueSoftBg: '#E3EEFF',
  blueSoftText: '#144EC4',
  cyanSoftBg: '#E0F4FF',
  cyanSoftText: '#0369A1',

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

  goldBg: '#FFFBEB',
  goldBorder: '#FDE68A',
  goldText: '#B45309',
  originCardBg: '#FFFDF7',

  toggleBg: '#F1F5FB',
  toggleBorder: '#CBDDF7',
  toggleText: '#0A1E3F',
};

export const DARK_THEME: ThemePalette = {
  mode: 'dark',
  white: '#FFFFFF',
  canvas: '#060F22',
  surfaceSoft: '#0B1833',
  surfaceTint: '#11234A',
  cardBg: '#102042',
  cardAltBg: '#0D1B38',
  navbarBg: 'rgba(6, 15, 34, 0.92)',
  paymentSectionBg: '#071229',
  paymentSectionBorder: '#1A3468',

  borderLight: '#1B3363',
  borderMedium: '#2B4C8C',

  textPrimary: '#F8FBFF',
  textSecondary: '#B9CCE8',
  textMuted: '#88A2CB',
  textOnAccent: '#FFFFFF',

  bluePrimary: '#3B82F6',
  blueBright: '#60A5FA',
  blueSky: '#38BDF8',
  blueSoftBg: 'rgba(59, 130, 246, 0.2)',
  blueSoftText: '#93C5FD',
  cyanSoftBg: 'rgba(56, 189, 248, 0.16)',
  cyanSoftText: '#7DD3FC',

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

  goldBg: 'rgba(245, 158, 11, 0.16)',
  goldBorder: 'rgba(251, 191, 36, 0.45)',
  goldText: '#FCD34D',
  originCardBg: '#17233B',

  toggleBg: '#11234A',
  toggleBorder: '#2B4C8C',
  toggleText: '#F8FBFF',
};

export const SHADOWS = {
  card: {
    shadowColor: '#1D63ED',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  cardHover: {
    shadowColor: '#1D63ED',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.16,
    shadowRadius: 32,
    elevation: 8,
  },
  buttonPrimary: {
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 6,
  },
  navbar: {
    shadowColor: '#0A1E3F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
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
