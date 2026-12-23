export type RegistrationErrorCode = 'emailTaken' | 'unknown';

export class RegistrationError extends Error {
  constructor(readonly code: RegistrationErrorCode) {
    super(`Registration failed: ${code}`);
    this.name = 'RegistrationError';
  }
}
