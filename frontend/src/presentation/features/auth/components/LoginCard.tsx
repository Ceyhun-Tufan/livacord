import { Lock, Mail } from 'lucide-react';
import { Button, Input, useToast } from 'truncgil-uxigl/core';
import type { UserSession } from '@domain/entities/UserSession';
import { BrandLogo } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';
import { useSignInForm } from '../hooks/useSignInForm';
import { AuthProviderButtons } from './AuthProviderButtons';

export interface LoginCardProps {
  readonly onSignedIn: (session: UserSession) => void;
  /** Opens the registration screen; until #11 ships it falls back to a "coming soon" toast. */
  readonly onRequestRegister?: () => void;
}

export function LoginCard({ onSignedIn, onRequestRegister }: LoginCardProps) {
  const { t } = useTranslation();
  const { notify } = useToast();
  const form = useSignInForm(onSignedIn);

  const handleRegisterClick = () => {
    if (onRequestRegister) {
      onRequestRegister();
      return;
    }
    notify({
      title: t('auth.login.providerSoonTitle'),
      description: t('auth.login.providerSoonMessage'),
      tone: 'info',
    });
  };

  return (
    <div className="lc-auth-card">
      <header className="lc-auth-card__header">
        <BrandLogo variant="emblem" height={64} />
        <h2 className="lc-auth-card__title">{t('auth.login.title')}</h2>
        <p className="lc-auth-card__subtitle">{t('auth.login.subtitle')}</p>
      </header>

      {/* uxigl Input does not expose `autoComplete`; the form-level hint plus `name`/`type`
          lets browsers and password managers recognise the email and current-password fields. */}
      <form
        className="lc-auth-form"
        aria-label={t('auth.aria.loginForm')}
        autoComplete="on"
        noValidate
        onSubmit={form.submit}
      >
        <Input
          name="email"
          type="email"
          label={t('auth.login.emailLabel')}
          placeholder={t('auth.login.emailPlaceholder')}
          value={form.email}
          onChange={form.setEmail}
          errorText={form.emailErrorKey ? t(form.emailErrorKey) : undefined}
          validationState={form.emailErrorKey ? 'error' : 'default'}
          leadingIcon={<Mail size={16} aria-hidden="true" />}
          disabled={form.isSubmitting}
          required
          autoFocus
        />
        <Input
          name="password"
          type="password"
          label={t('auth.login.passwordLabel')}
          placeholder={t('auth.login.passwordPlaceholder')}
          value={form.password}
          onChange={form.setPassword}
          errorText={form.passwordErrorKey ? t(form.passwordErrorKey) : undefined}
          validationState={form.passwordErrorKey ? 'error' : 'default'}
          leadingIcon={<Lock size={16} aria-hidden="true" />}
          disabled={form.isSubmitting}
          revealablePassword
          required
        />

        {form.formErrorKey && (
          <p className="lc-auth-form__error" role="alert">
            {t(form.formErrorKey)}
          </p>
        )}

        <Button
          type="submit"
          variant="filled"
          size="lg"
          fullWidth
          className="lc-auth-submit"
          loading={form.isSubmitting}
          loadingText={t('auth.login.submitting')}
        >
          {t('auth.login.submit')}
        </Button>
      </form>

      <AuthProviderButtons isDisabled={form.isSubmitting} />

      <p className="lc-auth-card__footer">
        {t('auth.login.noAccount')}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="lc-auth-link"
          disabled={form.isSubmitting}
          onClick={handleRegisterClick}
        >
          {t('auth.login.registerLink')}
        </Button>
      </p>
    </div>
  );
}
