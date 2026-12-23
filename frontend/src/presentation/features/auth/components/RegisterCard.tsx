import { Lock, Mail, UserRound } from 'lucide-react';
import { Button, Checkbox, Input } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { UserSession } from '@domain/entities/UserSession';
import { BrandLogo } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { PasswordStrengthMeter } from './PasswordStrengthMeter';

export interface RegisterCardProps {
  readonly onRegistered: (session: UserSession) => void;
  readonly onRequestLogin: () => void;
}

export function RegisterCard({ onRegistered, onRequestLogin }: RegisterCardProps) {
  const { t } = useTranslation();
  const form = useRegisterForm(onRegistered);
  const errorOf = (key?: TranslationKey) => (key ? t(key) : undefined);
  const stateOf = (key?: TranslationKey) => (key ? 'error' : 'default');
  const { values, fieldErrorKeys: errors } = form;

  return (
    <div className="lc-auth-card">
      <header className="lc-auth-card__header">
        <BrandLogo variant="emblem" height={56} />
        <h2 className="lc-auth-card__title">{t('auth.register.title')}</h2>
        <p className="lc-auth-card__subtitle">{t('auth.register.subtitle')}</p>
      </header>

      <form
        className="lc-auth-form"
        aria-label={t('auth.aria.registerForm')}
        autoComplete="on"
        noValidate
        onSubmit={form.submit}
      >
        <Input
          name="name"
          label={t('auth.register.displayNameLabel')}
          placeholder={t('auth.register.displayNamePlaceholder')}
          value={values.displayName}
          onChange={(next) => form.setField('displayName', next)}
          errorText={errorOf(errors.displayName)}
          validationState={stateOf(errors.displayName)}
          leadingIcon={<UserRound size={16} aria-hidden="true" />}
          disabled={form.isSubmitting}
          required
          autoFocus
        />
        <Input
          name="email"
          type="email"
          label={t('auth.login.emailLabel')}
          placeholder={t('auth.login.emailPlaceholder')}
          value={values.email}
          onChange={(next) => form.setField('email', next)}
          errorText={errorOf(errors.email)}
          validationState={stateOf(errors.email)}
          leadingIcon={<Mail size={16} aria-hidden="true" />}
          disabled={form.isSubmitting}
          required
        />
        <Input
          name="new-password"
          type="password"
          label={t('auth.login.passwordLabel')}
          placeholder={t('auth.register.passwordPlaceholder')}
          value={values.password}
          onChange={(next) => form.setField('password', next)}
          errorText={errorOf(errors.password)}
          validationState={stateOf(errors.password)}
          leadingIcon={<Lock size={16} aria-hidden="true" />}
          disabled={form.isSubmitting}
          revealablePassword
          required
        />
        <PasswordStrengthMeter password={values.password} />
        <Input
          name="confirm-password"
          type="password"
          label={t('auth.register.passwordConfirmationLabel')}
          placeholder={t('auth.register.passwordConfirmationPlaceholder')}
          value={values.passwordConfirmation}
          onChange={(next) => form.setField('passwordConfirmation', next)}
          errorText={errorOf(errors.passwordConfirmation)}
          validationState={stateOf(errors.passwordConfirmation)}
          leadingIcon={<Lock size={16} aria-hidden="true" />}
          disabled={form.isSubmitting}
          revealablePassword
          required
        />
        <div className="lc-auth-terms">
          <Checkbox
            label={t('auth.register.termsLabel')}
            value={values.hasAcceptedTerms}
            onChange={(next) => form.setField('hasAcceptedTerms', next)}
            disabled={form.isSubmitting}
          />
          {/* uxigl Checkbox does not render `errorText`, so the message is shown here. */}
          {errors.hasAcceptedTerms && (
            <p className="lc-auth-field-error" role="alert">
              {t(errors.hasAcceptedTerms)}
            </p>
          )}
        </div>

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
          loadingText={t('auth.register.submitting')}
        >
          {t('auth.register.submit')}
        </Button>
      </form>

      <p className="lc-auth-card__footer">
        {t('auth.register.haveAccount')}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="lc-auth-link"
          disabled={form.isSubmitting}
          onClick={onRequestLogin}
        >
          {t('auth.register.loginLink')}
        </Button>
      </p>
    </div>
  );
}
