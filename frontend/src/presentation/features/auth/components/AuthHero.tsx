import { BrandLogo } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';
import { AuthFeatureGrid } from './AuthFeatureGrid';

export function AuthHero() {
  const { t } = useTranslation();

  return (
    <section className="lc-auth-hero" aria-label={t('auth.aria.hero')}>
      <BrandLogo variant="wordmark" height={40} />

      <div className="lc-auth-hero__intro">
        <div className="lc-auth-hero__copy">
          <span className="lc-auth-hero__badge">
            <span className="lc-auth-hero__badge-dot" aria-hidden="true" />
            {t('auth.hero.badge')}
          </span>
          <h1 className="lc-auth-hero__title">
            {t('auth.hero.titleLead')}{' '}
            <span className="lc-text-gradient">{t('auth.hero.titleAccent')}</span>
          </h1>
        </div>
        <BrandLogo variant="mascot" height={220} className="lc-auth-hero__mascot" />
      </div>

      <AuthFeatureGrid />
    </section>
  );
}
