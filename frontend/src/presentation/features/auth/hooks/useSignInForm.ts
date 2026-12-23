import { type FormEvent, useCallback, useState } from 'react';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { UserSession } from '@domain/entities/UserSession';
import { useWorkspaceContext } from '@presentation/hooks/useWorkspaceContext';
import {
  EMAIL_ERROR_KEYS,
  PASSWORD_ERROR_KEYS,
  SIGN_IN_REJECTION_KEYS as REJECTION_KEYS,
} from '../utils/authErrorKeys';

export function useSignInForm(onSignedIn: (session: UserSession) => void) {
  const { container } = useWorkspaceContext();
  const [email, setEmailValue] = useState('');
  const [password, setPasswordValue] = useState('');
  const [emailErrorKey, setEmailErrorKey] = useState<TranslationKey>();
  const [passwordErrorKey, setPasswordErrorKey] = useState<TranslationKey>();
  const [formErrorKey, setFormErrorKey] = useState<TranslationKey>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setEmail = useCallback((next: string) => {
    setEmailValue(next);
    setEmailErrorKey(undefined);
    setFormErrorKey(undefined);
  }, []);

  const setPassword = useCallback((next: string) => {
    setPasswordValue(next);
    setPasswordErrorKey(undefined);
    setFormErrorKey(undefined);
  }, []);

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isSubmitting) {
        return;
      }

      setIsSubmitting(true);
      setFormErrorKey(undefined);

      try {
        const result = await container.signInUseCase.execute({ email, password });

        if (result.status === 'invalid') {
          const { emailError, passwordError } = result.validation;
          setEmailErrorKey(emailError ? EMAIL_ERROR_KEYS[emailError] : undefined);
          setPasswordErrorKey(passwordError ? PASSWORD_ERROR_KEYS[passwordError] : undefined);
          return;
        }

        if (result.status === 'rejected') {
          setFormErrorKey(REJECTION_KEYS[result.reason]);
          return;
        }

        onSignedIn(result.session);
      } catch {
        setFormErrorKey(REJECTION_KEYS.unknown);
      } finally {
        setIsSubmitting(false);
      }
    },
    [container, email, password, isSubmitting, onSignedIn],
  );

  return {
    email,
    password,
    setEmail,
    setPassword,
    emailErrorKey,
    passwordErrorKey,
    formErrorKey,
    isSubmitting,
    submit,
  };
}
