import { Globe } from 'lucide-react';
import { Button, type ComponentSize } from 'truncgil-uxigl/core';
import { useLocale } from '@presentation/hooks/useLocale';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface LocaleToggleProps {
  readonly size?: ComponentSize;
}

export function LocaleToggle({ size = 'sm' }: LocaleToggleProps) {
  const { locale, toggleLocale } = useLocale();
  const { t } = useTranslation();

  const label = locale === 'tr' ? t('common.locale.switchToEn') : t('common.locale.switchToTr');

  return (
    <Button
      variant="glass"
      size={size}
      pill
      leadingIcon={<Globe size={14} aria-hidden="true" />}
      onClick={toggleLocale}
      aria-label={label}
      title={label}
      className="lc-locale-toggle"
    >
      {t('common.locale.code')}
    </Button>
  );
}
