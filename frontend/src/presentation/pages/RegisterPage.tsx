import { useCallback } from 'react';
import { useToast } from 'truncgil-uxigl/core';
import type { UserSession } from '@domain/entities/UserSession';
import { LocaleToggle, ThemeToggle } from '@presentation/components/common';
import { AuthHero } from '@presentation/features/auth/components/AuthHero';
import { RegisterCard } from '@presentation/features/auth/components/RegisterCard';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface RegisterPageProps {
  readonly onRegistered: (session: UserSession) => void;
  readonly onRequestLogin: () => void;
}

export function RegisterPage({ onRegistered, onRequestLogin }: RegisterPageProps) {
  const { t } = useTranslation();
  const { notify } = useToast();

  const handleRegistered = useCallback(
    (session: UserSession) => {
      notify({
        title: t('auth.register.successTitle'),
        description: t('auth.register.successMessage'),
        tone: 'success',
      });
      onRegistered(session);
    },
    [notify, onRegistered, t],
  );

  return (
    <div className="lc-auth-page">
      <div className="lc-auth-toolbar">
        <LocaleToggle size="xs" />
        <ThemeToggle size="xs" />
      </div>
      <AuthHero />
      <main className="lc-auth-main">
        <RegisterCard onRegistered={handleRegistered} onRequestLogin={onRequestLogin} />
      </main>
    </div>
  );
}
