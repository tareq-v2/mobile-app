import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = '@theme_preference';

export const lightTheme = {
  dark: false,
  bg:          '#f0f4ff',
  card:        '#ffffff',
  text:        '#1a1a2e',
  subtext:     '#888888',
  border:      '#dde1f0',
  primary:     '#4361ee',
  danger:      '#e63946',
  inputBg:     '#ffffff',
  headerBg:    '#4361ee',
  headerText:  '#ffffff',
  tabBg:       '#ffffff',
  tabActive:   '#4361ee',
  placeholder: '#aaaaaa',
  badge:       '#f0f4ff',
  shadow:      '#000000',
};

export const darkTheme = {
  dark: true,
  bg:          '#0f0f1a',
  card:        '#1e1e2e',
  text:        '#e8e8f0',
  subtext:     '#888899',
  border:      '#2e2e4e',
  primary:     '#4361ee',
  danger:      '#e63946',
  inputBg:     '#1e1e2e',
  headerBg:    '#1e1e2e',
  headerText:  '#e8e8f0',
  tabBg:       '#1e1e2e',
  tabActive:   '#4361ee',
  placeholder: '#555566',
  badge:       '#2a2a3e',
  shadow:      '#000000',
};

const ThemeContext = createContext({
  theme: lightTheme,
  isDark: false,
  toggleTheme: () => {},
  setSystemTheme: () => {},
});

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemScheme === 'dark');
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    loadThemePreference();
  }, []);

  useEffect(() => {
    if (!isManual) setIsDark(systemScheme === 'dark');
  }, [systemScheme]);

  const loadThemePreference = async () => {
    try {
      const saved = await AsyncStorage.getItem(THEME_KEY);
      if (saved !== null) {
        setIsDark(saved === 'dark');
        setIsManual(true);
      }
    } catch (e) {}
  };

  const toggleTheme = async () => {
    const newValue = !isDark;
    setIsDark(newValue);
    setIsManual(true);
    await AsyncStorage.setItem(THEME_KEY, newValue ? 'dark' : 'light');
  };

  const setSystemTheme = async () => {
    setIsManual(false);
    setIsDark(systemScheme === 'dark');
    await AsyncStorage.removeItem(THEME_KEY);
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme, setSystemTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);