import { Moon, Sun } from 'lucide-react';
import { Button, type ComponentSize } from 'truncgil-uxigl/core';
import { useTheme } from '@presentation/hooks/useTheme';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface ThemeToggleProps {
  readonly size?: ComponentSize;
}

export function ThemeToggle({ size = 'sm' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  const label = theme === 'dark' ? t('common.theme.toLight') : t('common.theme.toDark');

  return (
    <Button
      variant="glass"
      size={size}
      pill
      iconOnly
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="lc-theme-toggle"
    >
      {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </Button>
  );
}
