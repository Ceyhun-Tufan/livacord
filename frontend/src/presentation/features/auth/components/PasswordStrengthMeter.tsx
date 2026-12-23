import { Progress } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import {
  evaluatePasswordStrength,
  MAX_PASSWORD_SCORE,
  type PasswordStrengthLevel,
} from '@domain/utils/evaluatePasswordStrength';
import { useTranslation } from '@presentation/hooks/useTranslation';

const LEVEL_LABEL_KEYS: Record<PasswordStrengthLevel, TranslationKey> = {
  weak: 'auth.register.passwordStrength.weak',
  medium: 'auth.register.passwordStrength.medium',
  strong: 'auth.register.passwordStrength.strong',
};

const LEVEL_TONES = {
  weak: 'danger',
  medium: 'warning',
  strong: 'success',
} as const satisfies Record<PasswordStrengthLevel, 'danger' | 'warning' | 'success'>;

export interface PasswordStrengthMeterProps {
  readonly password: string;
}

/** Live strength hint under the password field; hidden until the user starts typing. */
export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const { t } = useTranslation();

  if (password.length === 0) {
    return null;
  }

  const { score, level } = evaluatePasswordStrength(password);
  // Keep a visible sliver for weak passwords so the bar never looks empty.
  const displayValue = Math.max(score, 0.5);

  return (
    <div className="lc-password-strength" aria-live="polite">
      <Progress
        variant="linear"
        size="sm"
        tone={LEVEL_TONES[level]}
        value={displayValue}
        max={MAX_PASSWORD_SCORE}
        showValue={false}
      />
      <span className={`lc-password-strength__label lc-password-strength__label--${level}`}>
        {t('auth.register.passwordStrength.label')}: {t(LEVEL_LABEL_KEYS[level])}
      </span>
    </div>
  );
}
