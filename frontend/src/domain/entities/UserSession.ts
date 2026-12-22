export interface SignInCredentials {
  readonly email: string;
  readonly password: string;
}

export interface UserSession {
  readonly userId: string;
  readonly displayName: string;
  readonly email: string;
}
