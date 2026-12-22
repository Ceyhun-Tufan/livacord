import { useCallback, useEffect, useRef, useState } from 'react';
import { useOptionalTheme } from 'truncgil-uxigl';
import type { ThemeMode } from '@domain/entities/LandingContent';
import { appContainer } from '@infrastructure/di/container';

export function useTheme() {
  const uxiglTheme = useOptionalTheme();
  const uxiRef = useRef(uxiglTheme);
  uxiRef.current = uxiglTheme;

  const [theme, setTheme] = useState<ThemeMode>(() =>
    appContainer.toggleThemeUseCase.getInitialTheme(),
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (uxiRef.current && uxiRef.current.resolvedMode !== theme) {
      uxiRef.current.setMode(theme);
    }

    const remeasureGlass = () => {
      document.querySelectorAll<HTMLElement>('[data-glass-host]').forEach((host) => {
        host.dispatchEvent(new Event('glass-measure'));
      });
    };

    const frameId = requestAnimationFrame(remeasureGlass);
    const timerId = window.setTimeout(remeasureGlass, 360);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
    };
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => appContainer.toggleThemeUseCase.toggle(prev));
  }, []);

  return { theme, toggleTheme };
}
