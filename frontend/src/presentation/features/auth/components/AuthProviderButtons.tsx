import { Github, KeyRound, Link2 } from 'lucide-react';
import { Button, useToast } from 'truncgil-uxigl/core';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface AuthProviderButtonsProps {
  readonly isDisabled?: boolean;
}

/** SSO and invite flows are wired to the backend in later milestones. */
export function AuthProviderButtons({ isDisabled = false }: AuthProviderButtonsProps) {
  const { t } = useTranslation();
  const { notify } = useToast();

  const announceComingSoon = () =>
    notify({
      title: t('auth.login.providerSoonTitle'),
      description: t('auth.login.providerSoonMessage'),
      tone: 'info',
    });

  return (
    <div className="lc-auth-providers">
      <div className="lc-auth-divider" role="separator">
        <span>{t('auth.login.divider')}</span>
      </div>

      <div className="lc-auth-providers__row">
        <Button
          type="button"
          variant="outlined"
          fullWidth
          disabled={isDisabled}
          leadingIcon={<KeyRound size={16} aria-hidden="true" />}
          onClick={announceComingSoon}
        >
          {t('auth.login.ssoTruncgil')}
        </Button>
        <Button
          type="button"
          variant="outlined"
          fullWidth
          disabled={isDisabled}
          leadingIcon={<Github size={16} aria-hidden="true" />}
          onClick={announceComingSoon}
        >
          {t('auth.login.ssoGithub')}
        </Button>
      </div>

      <Button
        type="button"
        variant="ghost"
        fullWidth
        disabled={isDisabled}
        className="lc-auth-invite"
        leadingIcon={<Link2 size={16} aria-hidden="true" />}
        onClick={announceComingSoon}
      >
        {t('auth.login.inviteLink')}
      </Button>
    </div>
  );
}
