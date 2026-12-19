import { useCallback, useEffect, useState } from 'react';
import type { ThemeMode } from '@domain/entities/LandingContent';
import { appContainer } from '@infrastructure/di/container';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    appContainer.toggleThemeUseCase.getInitialTheme(),
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => appContainer.toggleThemeUseCase.toggle(prev));
  }, []);

  return { theme, toggleTheme };
}
