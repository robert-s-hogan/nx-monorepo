'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeColors = {
  'primary-color': string;
  'secondary-color': string;
  'accent-color': string;
  'bg-color': string;
  'surface-color': string;
  'text-color': string;
  'text-on-primary-color': string;
  'text-on-secondary-color': string;
  'primary-fill': string;
  'primary-stroke': string;
  'secondary-fill': string;
  'secondary-stroke': string;
  'success-color': string;
  'error-color': string;
  'warning-color': string;
  'info-color': string;
  'border-color': string;
  'hover-color': string;
  'active-color': string;
  'hover-secondary-color': string;
  'active-secondary-color': string;
  'disabled-color': string;
  'sun-icon-color': string;
  'moon-icon-color': string;
  'bg-opacity-color': string;
  sound: string;
};

export type ThemeType = {
  name: 'light' | 'dark';
  colors: ThemeColors;
  fadeClass?: string;
};

interface ThemeContextType {
  theme: ThemeType | string;
  toggleTheme: () => void;
  fadeClass?: string;
  isToggleLocked: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface Themes {
  light: ThemeColors;
  dark: ThemeColors;
}

interface ThemeProviderProps {
  children: React.ReactNode;
  themes: Themes;
  initialThemeName?: 'light' | 'dark';
}

export const ThemeProvider = ({
  children,
  themes,
  initialThemeName = 'light',
}: ThemeProviderProps) => {
  const [themeName, setThemeName] = useState<'light' | 'dark'>(
    initialThemeName
  );
  const [fadeClass, setFadeClass] = useState('');
  const [isToggleLocked, setIsToggleLocked] = useState(false);

  const playSound = (soundPath: string) => {
    const unlock = () => setIsToggleLocked(false);
    const sound = new Audio(soundPath);
    sound.addEventListener('ended', unlock, { once: true });
    sound.addEventListener(
      'error',
      () => {
        console.error('@with-nx/theme: failed to load sound', soundPath);
        unlock();
      },
      { once: true }
    );
    // play() rejects when the browser blocks autoplay; don't leave the toggle locked.
    sound.play().catch((err: unknown) => {
      // A failed load also rejects play(); the 'error' listener already logged it.
      const isLoadFailure =
        err instanceof DOMException && err.name === 'NotSupportedError';
      if (!isLoadFailure) {
        console.warn('@with-nx/theme: sound did not play', err);
      }
      unlock();
    });
  };

  const toggleTheme = () => {
    setFadeClass('fade-out');
    setIsToggleLocked(true);
    setTimeout(() => {
      setThemeName((prevThemeName) => {
        const newThemeName = prevThemeName === 'light' ? 'dark' : 'light';
        console.log(`@with-nx/theme: Toggled theme to: ${newThemeName}`);

        playSound(themes[newThemeName].sound);

        return newThemeName;
      });
      setFadeClass('');
    }, 300);
  };

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme-name') as
      | 'light'
      | 'dark';
    if (savedTheme) {
      setThemeName(savedTheme);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const themeColors = themes[themeName];

    Object.keys(themeColors).forEach((colorKey) => {
      root.style.setProperty(
        `--${colorKey}`,
        themeColors[colorKey as keyof ThemeColors]
      );
    });
    window.localStorage.setItem('theme-name', themeName);
  }, [themeName, themes]);

  return (
    <ThemeContext.Provider
      value={{
        theme: {
          name: themeName,
          colors: themes[themeName],
          fadeClass,
        },
        toggleTheme,
        isToggleLocked,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
