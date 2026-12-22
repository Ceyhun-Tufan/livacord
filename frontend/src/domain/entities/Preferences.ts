export type ThemeMode = 'dark' | 'light';

export type ThemePreference = ThemeMode | 'auto';

export type LocaleCode = 'tr' | 'en';

export type PresenceStatus = 'online' | 'busy' | 'away' | 'offline';

export type StatusBadgeVariant =
  | 'live'
  | 'private'
  | 'admin'
  | 'connected'
  | 'spotlight'
  | 'neutral';

export interface TranslationDictionary {
  readonly 'common.brandName': string;
  readonly 'common.pageTitle': string;
  readonly 'common.theme.toLight': string;
  readonly 'common.theme.toDark': string;
  readonly 'common.locale.switchToEn': string;
  readonly 'common.locale.switchToTr': string;
  readonly 'common.locale.code': string;
  readonly 'common.status.online': string;
  readonly 'common.status.busy': string;
  readonly 'common.status.away': string;
  readonly 'common.status.offline': string;
  readonly 'common.status.live': string;
  readonly 'common.status.private': string;
  readonly 'common.status.admin': string;
  readonly 'common.status.connected': string;
  readonly 'common.status.spotlight': string;
  readonly 'common.actions.openMenu': string;
  readonly 'common.actions.closeMenu': string;
  readonly 'common.actions.toggleDrawer': string;
  readonly 'common.actions.closeDrawer': string;
  readonly 'common.actions.testToast': string;
  readonly 'common.toast.readyTitle': string;
  readonly 'common.toast.readyMessage': string;
  readonly 'common.aria.sidebarNav': string;
  readonly 'common.aria.workspaceRail': string;
  readonly 'common.aria.mainStage': string;
  readonly 'common.aria.rightDrawer': string;
  readonly 'common.aria.controlBar': string;
  readonly 'workspace.preview.title': string;
  readonly 'workspace.preview.subtitle': string;
  readonly 'workspace.preview.newRoom': string;
  readonly 'workspace.preview.sectionPublic': string;
  readonly 'workspace.preview.sectionPrivate': string;
  readonly 'workspace.preview.sectionDirect': string;
  readonly 'workspace.preview.stageTitle': string;
  readonly 'workspace.preview.stageSubtitle': string;
  readonly 'workspace.preview.drawerTitle': string;
  readonly 'workspace.preview.pinnedTitle': string;
  readonly 'workspace.preview.pinnedLine1': string;
  readonly 'workspace.preview.pinnedLine2': string;
  readonly 'workspace.preview.drawerHint': string;
  readonly 'workspace.preview.composerPlaceholder': string;
  readonly 'workspace.preview.avatarsTitle': string;
  readonly 'workspace.preview.badgesTitle': string;
  readonly 'workspace.preview.tokensTitle': string;
  readonly 'workspace.preview.micAction': string;
  readonly 'workspace.preview.cameraAction': string;
  readonly 'workspace.preview.screenShareAction': string;
  readonly 'workspace.preview.moderationAction': string;
  readonly 'workspace.preview.leaveAction': string;
  readonly 'workspace.preview.mutedLabel': string;
  readonly 'workspace.preview.channelPublic': string;
  readonly 'workspace.preview.channelGeneral': string;
  readonly 'workspace.preview.channelArch': string;
  readonly 'workspace.preview.channelPrivate': string;
  readonly 'workspace.preview.sfuLatency': string;
}

export type TranslationKey = keyof TranslationDictionary;
