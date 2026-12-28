import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { HostSession } from '@domain/entities/HostSession';

export type HostPortalSectionId = 'dashboard' | 'projects' | 'tasks' | 'rooms' | 'reports';

export interface HostPortalNavItem {
  readonly id: HostPortalSectionId;
  readonly labelKey: TranslationKey;
  readonly isLive?: boolean;
}

export const HOST_PORTAL_NAV_ITEMS: readonly HostPortalNavItem[] = [
  { id: 'dashboard', labelKey: 'embedded.portal.nav.dashboard' },
  { id: 'projects', labelKey: 'embedded.portal.nav.projects' },
  { id: 'tasks', labelKey: 'embedded.portal.nav.tasks' },
  { id: 'rooms', labelKey: 'embedded.portal.nav.rooms', isLive: true },
  { id: 'reports', labelKey: 'embedded.portal.nav.reports' },
];

export const HOST_PORTAL_DEMO_USER: HostSession = {
  userId: 'host-intern-ahmet',
  displayName: 'Ahmet Yılmaz',
  email: 'ahmet.yilmaz@truncgil.com',
  role: 'intern',
};

export const HOST_PORTAL_DEMO_TOKEN = 'host-session-demo-token';
