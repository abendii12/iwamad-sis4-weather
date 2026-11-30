import { Platform, useColorScheme } from 'react-native';

export type Theme = {
  colors: {
    background: string;
    card: string;
    text: string;
    muted: string;
    primary: string;
    onPrimary: string;
    border: string;
    error: string;
  };
  font: {
    family: string;
    small: number;
    body: number;
    title: number;
    huge: number;
  };
  radius: number;
};

const fontFamily = Platform.select({
  ios: 'Gill Sans',
  android: 'sans-serif-condensed',
  default: 'Gill Sans, Gill Sans MT, Calibri, Segoe UI, sans-serif',
});

const font = {
  family: fontFamily,
  small: 14,
  body: 16,
  title: 28,
  huge: 72,
};

export const lightTheme: Theme = {
  colors: {
    background: '#EEF6F2',
    card: '#FFFFFF',
    text: '#10302A',
    muted: '#4A645C',
    primary: '#0F766E',
    onPrimary: '#FFFFFF',
    border: '#B7D3C8',
    error: '#B3261E',
  },
  font,
  radius: 18,
};

export const darkTheme: Theme = {
  colors: {
    background: '#0B1A17',
    card: '#132723',
    text: '#E4F2EC',
    muted: '#9BB8AE',
    primary: '#4FD1B8',
    onPrimary: '#06201B',
    border: '#2A4740',
    error: '#FF9B8F',
  },
  font,
  radius: 18,
};

export function useTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}
