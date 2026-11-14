/**
 * DrycleanPlus Official Design Tokens
 * Directly aligned with Flutter Mobile App (theme.dart)
 */

export const AppColors = {
  // Brand Blues
  primaryBlue: '#1C61E4',
  primaryBlueLight: '#3282F8',
  primaryBlueDark: '#1245B5',
  primaryBlueDeep: '#0A2C7A',
  backgroundBlue: '#1245B5',
  skyTint: '#D6E8FF',
  skyAccent: '#7DDCFF',

  // Brand Accents
  brandForest: '#042407', // Signature DC pick shape
  brandRed: '#E5262D',    // Signature '+' plus icon
  gold: '#FDE047',
  goldLight: '#FEF08A',
  
  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  ink: '#0B1F5B',
  inkSoft: '#1F3274',
  muted: '#5B6B8C',
  slateDark: '#0F172A',
  slateMuted: '#64748B',
  borderSubtle: '#E2E8F0',
  surfaceLight: '#F8FAFC',
  
  // Functional
  success: '#22C55E',
  successLight: '#DCFCE7',
  error: '#E53935',
  errorLight: '#FEE2E2',

  // Gradients
  bgGradient: 'linear-gradient(180deg, #3282F8 0%, #1C61E4 38%, #1245B5 100%)',
  btnGradient: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
  btnGradientHover: 'linear-gradient(135deg, #3282F8 0%, #1C61E4 100%)',
  heroGradient: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 55%, #0A2C7A 100%)',
  cardGlass: 'rgba(255, 255, 255, 0.95)',
  cardGlassBlue: 'rgba(255, 255, 255, 0.12)',
  borderGlass: 'rgba(255, 255, 255, 0.22)'
};

export const AppRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px'
};

export default {
  AppColors,
  AppRadius
};
