export type SignInErrorCode = 'invalidCredentials' | 'unknown';

export class SignInError extends Error {
  constructor(readonly code: SignInErrorCode) {
    super(`Sign-in failed: ${code}`);
    this.name = 'SignInError';
  }
}
