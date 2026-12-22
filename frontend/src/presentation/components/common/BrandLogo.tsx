import { useTheme } from '@presentation/hooks/useTheme';
import { useTranslation } from '@presentation/hooks/useTranslation';

export type BrandLogoVariant = 'wordmark' | 'emblem' | 'squircle' | 'colored' | 'mascot';

export interface BrandLogoProps {
  readonly variant?: BrandLogoVariant;
  readonly height?: number;
  readonly className?: string;
}

const ASSET_BASE = '/assets/logo';

export function BrandLogo({ variant = 'wordmark', height = 28, className }: BrandLogoProps) {
  const { theme } = useTheme();
  const { t } = useTranslation();

  let src = theme === 'dark' ? `${ASSET_BASE}/livacord-dark.svg` : `${ASSET_BASE}/livacord-light.svg`;
  if (variant === 'emblem' || variant === 'squircle') {
    src = `${ASSET_BASE}/livacord-amblem.png`;
  } else if (variant === 'colored') {
    src = `${ASSET_BASE}/livacord-colored.png`;
  } else if (variant === 'mascot') {
    src = `${ASSET_BASE}/livacord-maskod.png`;
  }

  const wrapperClass = [
    'lc-brand-logo',
    variant === 'squircle' ? 'lc-brand-logo--squircle' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={wrapperClass}>
      <img
        src={src}
        alt={t('common.brandName')}
        className="lc-brand-logo__img"
        style={{ height: variant === 'squircle' ? 28 : height, width: 'auto' }}
      />
    </span>
  );
}
