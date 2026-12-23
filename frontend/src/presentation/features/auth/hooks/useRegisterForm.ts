import { type FormEvent, useCallback, useState } from 'react';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import type { UserSession } from '@domain/entities/UserSession';
import type { RegistrationValidationResult } from '@domain/utils/validateRegistration';
import { useWorkspaceContext } from '@presentation/hooks/useWorkspaceContext';
import {
  DISPLAY_NAME_ERROR_KEYS,
  EMAIL_ERROR_KEYS,
  PASSWORD_CONFIRMATION_ERROR_KEYS,
  PASSWORD_ERROR_KEYS,
  REGISTRATION_REJECTION_KEYS as REJECTION_KEYS,
  TERMS_ERROR_KEYS,
} from '../utils/authErrorKeys';

type RegistrationField = keyof RegistrationInput;
type FieldErrorKeys = Partial<Record<RegistrationField, TranslationKey>>;

const INITIAL_VALUES: RegistrationInput = {
  displayName: '',
  email: '',
  password: '',
  passwordConfirmation: '',
  hasAcceptedTerms: false,
};

function toFieldErrorKeys(validation: RegistrationValidationResult): FieldErrorKeys {
  const { displayNameError, emailError, passwordError, passwordConfirmationError, termsError } = validation;
  return {
    displayName: displayNameError && DISPLAY_NAME_ERROR_KEYS[displayNameError],
    email: emailError && EMAIL_ERROR_KEYS[emailError],
    password: passwordError && PASSWORD_ERROR_KEYS[passwordError],
    passwordConfirmation: passwordConfirmationError && PASSWORD_CONFIRMATION_ERROR_KEYS[passwordConfirmationError],
    hasAcceptedTerms: termsError && TERMS_ERROR_KEYS[termsError],
  };
}

export function useRegisterForm(onRegistered: (session: UserSession) => void) {
  const { container } = useWorkspaceContext();
  const [values, setValues] = useState<RegistrationInput>(INITIAL_VALUES);
  const [fieldErrorKeys, setFieldErrorKeys] = useState<FieldErrorKeys>({});
  const [formErrorKey, setFormErrorKey] = useState<TranslationKey>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = useCallback(
    <TField extends RegistrationField>(field: TField, value: RegistrationInput[TField]) => {
      setValues((current) => ({ ...current, [field]: value }));
      setFieldErrorKeys((current) => ({
        ...current,
        [field]: undefined,
        // Editing the password can resolve a mismatch, so clear that error too.
        ...(field === 'password' ? { passwordConfirmation: undefined } : {}),
      }));
      setFormErrorKey(undefined);
    },
    [],
  );

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isSubmitting) {
        return;
      }

      setIsSubmitting(true);
      setFormErrorKey(undefined);

      try {
        const result = await container.registerUseCase.execute(values);

        if (result.status === 'invalid') {
          setFieldErrorKeys(toFieldErrorKeys(result.validation));
          return;
        }

        if (result.status === 'rejected') {
          setFormErrorKey(REJECTION_KEYS[result.reason]);
          return;
        }

        onRegistered(result.session);
      } catch {
        setFormErrorKey(REJECTION_KEYS.unknown);
      } finally {
        setIsSubmitting(false);
      }
    },
    [container, values, isSubmitting, onRegistered],
  );

  return { values, setField, fieldErrorKeys, formErrorKey, isSubmitting, submit };
}
