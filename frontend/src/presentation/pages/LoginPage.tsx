import { useCallback } from 'react';
import { useToast } from 'truncgil-uxigl/core';
import type { UserSession } from '@domain/entities/UserSession';
import { LocaleToggle, ThemeToggle } from '@presentation/components/common';
import { AuthHero } from '@presentation/features/auth/components/AuthHero';
import { LoginCard } from '@presentation/features/auth/components/LoginCard';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface LoginPageProps {
  readonly onSignedIn: (session: UserSession) => void;
  readonly onRequestRegister?: () => void;
}

export function LoginPage({ onSignedIn, onRequestRegister }: LoginPageProps) {
  const { t } = useTranslation();
  const { notify } = useToast();

  const handleSignedIn = useCallback(
    (session: UserSession) => {
      notify({
        title: t('auth.login.successTitle'),
        description: t('auth.login.successMessage'),
        tone: 'success',
      });
      onSignedIn(session);
    },
    [notify, onSignedIn, t],
  );

  return (
    <div className="lc-auth-page">
      <div className="lc-auth-toolbar">
        <LocaleToggle size="xs" />
        <ThemeToggle size="xs" />
      </div>
      <AuthHero />
      <main className="lc-auth-main">
        <LoginCard onSignedIn={handleSignedIn} onRequestRegister={onRequestRegister} />
      </main>
    </div>
  );
}
