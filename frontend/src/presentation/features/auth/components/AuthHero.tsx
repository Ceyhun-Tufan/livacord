import { BrandLogo } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';
import { AuthFeatureGrid } from './AuthFeatureGrid';

export function AuthHero() {
  const { t } = useTranslation();

  return (
    <section className="lc-auth-hero" aria-label={t('auth.aria.hero')}>
      <div className="lc-auth-hero__intro">
        <div className="lc-auth-hero__copy">
          <BrandLogo variant="wordmark" height={40} />
          <span className="lc-auth-hero__badge">
            <span className="lc-auth-hero__badge-dot" aria-hidden="true" />
            {t('auth.hero.badge')}
          </span>
          <h1 className="lc-auth-hero__title">
            <span className="lc-auth-hero__title-lead">{t('auth.hero.titleLead')}</span>{' '}
            <span className="lc-text-gradient">{t('auth.hero.titleAccent')}</span>
          </h1>
        </div>
        <BrandLogo variant="mascot" height={200} className="lc-auth-hero__mascot" />
      </div>

      <AuthFeatureGrid />
    </section>
  );
}
