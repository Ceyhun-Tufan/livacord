import { type FormEvent, useCallback, useState } from 'react';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import type { RegistrationErrorCode } from '@domain/entities/RegistrationError';
import type { UserSession } from '@domain/entities/UserSession';
import type { RegistrationValidationResult } from '@domain/utils/validateRegistration';
import { useWorkspaceContext } from '@presentation/hooks/useWorkspaceContext';

type RegistrationField = keyof RegistrationInput;
type FieldErrorKeys = Partial<Record<RegistrationField, TranslationKey>>;

const INITIAL_VALUES: RegistrationInput = {
  displayName: '',
  email: '',
  password: '',
  passwordConfirmation: '',
  hasAcceptedTerms: false,
};

const REJECTION_KEYS: Record<RegistrationErrorCode, TranslationKey> = {
  emailTaken: 'auth.error.emailTaken',
  unknown: 'auth.error.unknown',
};

/** Maps domain validation codes to the matching `auth.error.*` translation keys. */
function toFieldErrorKeys(validation: RegistrationValidationResult): FieldErrorKeys {
  const toKey = (code?: string) => (code ? (`auth.error.${code}` as TranslationKey) : undefined);
  return {
    displayName: toKey(validation.displayNameError),
    email: toKey(validation.emailError),
    password: toKey(validation.passwordError),
    passwordConfirmation: toKey(validation.passwordConfirmationError),
    hasAcceptedTerms: toKey(validation.termsError),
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
      setFieldErrorKeys((current) => ({ ...current, [field]: undefined }));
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
