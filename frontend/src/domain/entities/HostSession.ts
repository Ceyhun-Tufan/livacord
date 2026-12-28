export type HostUserRole = 'admin' | 'moderator' | 'mentor' | 'intern' | 'member';

export interface HostSession {
  readonly userId: string;
  readonly displayName: string;
  readonly email: string;
  readonly role: HostUserRole;
  readonly rbacScope?: string;
  readonly avatarUrl?: string;
}
