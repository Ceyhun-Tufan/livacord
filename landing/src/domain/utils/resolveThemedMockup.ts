import type { ThemeMode } from '@domain/entities/LandingContent';

const MOCKUP_THEME_MAP: Record<string, { readonly dark: string; readonly light: string }> = {
  '/assets/mockup/01-login-standalone.jpg': {
    dark: '/assets/mockup/01-login-standalone.jpg',
    light: '/assets/mockup/01-login-standalone-light.jpg',
  },
  '/assets/mockup/02-workspace-screenshare-stage.jpg': {
    dark: '/assets/mockup/02-workspace-screenshare-stage.jpg',
    light: '/assets/mockup/02-workspace-screenshare-stage-light.jpg',
  },
  '/assets/mockup/03-voice-grid-p2p-moderation.jpg': {
    dark: '/assets/mockup/03-voice-grid-p2p-moderation.jpg',
    light: '/assets/mockup/03-voice-grid-p2p-moderation-light.jpg',
  },
  '/assets/mockup/04-embedded-host-mode.jpg': {
    dark: '/assets/mockup/04-embedded-host-mode-dark.jpg',
    light: '/assets/mockup/04-embedded-host-mode.jpg',
  },
  '/assets/mockup/05-rbac-modals-and-403.jpg': {
    dark: '/assets/mockup/05-rbac-modals-and-403.jpg',
    light: '/assets/mockup/05-rbac-modals-and-403-light.jpg',
  },
};

export function resolveThemedMockup(baseSrc: string, theme: ThemeMode): string {
  return MOCKUP_THEME_MAP[baseSrc]?.[theme] ?? baseSrc;
}
