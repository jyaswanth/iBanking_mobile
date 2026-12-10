import {Platform} from 'react-native';

/**
 * Color palette extracted from the CaBank E-mobile Banking design screenshots.
 */
export const colors = {
  primary: '#3629B7',
  primaryDark: '#281C9D',
  primaryLight: '#5655B9',
  primarySoft: '#F2F1F9',
  disabled: '#CAC6EB',
  coral: '#FF4267',
  coralSoft: '#FFE8ED',
  orange: '#FFAF2A',
  orangeSoft: '#FFF4DF',
  blue: '#0890FE',
  blueSoft: '#E3F2FF',
  teal: '#52D5BA',
  tealSoft: '#E5F9F5',
  background: '#F8F9FC',
  white: '#FFFFFF',
  surface: '#FFFFFF',
  textPrimary: '#343434',
  textSecondary: '#898989',
  textMuted: '#B8B8B8',
  border: '#CBCBCB',
  borderLight: '#ECECEC',
  overlay: 'rgba(0, 0, 0, 0.45)',
  success: '#3629B7',
  danger: '#FF4267',
};

export const fonts = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radii = {
  sm: 10,
  md: 15,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const shadows = {
  card: Platform.select({
    ios: {
      shadowColor: '#3629B7',
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.07,
      shadowRadius: 15,
    },
    android: {
      elevation: 3,
    },
    default: {},
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: {width: 0, height: 8},
      shadowOpacity: 0.12,
      shadowRadius: 20,
    },
    android: {
      elevation: 8,
    },
    default: {},
  }),
};

export const theme = {
  colors,
  fonts,
  spacing,
  radii,
  shadows,
};
