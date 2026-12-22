import { useState } from 'react';
import { Bell, Mic, MonitorUp, PhoneOff, Pin, Send, Shield, Video, Volume2 } from 'lucide-react';
import { Button, useToast } from 'truncgil-uxigl/core';
import {
  AvatarWithPresence, BrandLogo, LocaleToggle, StatusBadge, ThemeToggle,
} from '@presentation/components/common';
import { WorkspaceShell } from '@presentation/components/layout/WorkspaceShell';
import { useTranslation } from '@presentation/hooks/useTranslation';
import {
  BootstrapRailPreview,
  BootstrapSidebarBody,
  BootstrapSidebarFooter,
  BootstrapSidebarHeader,
} from './BootstrapSidebarPreview';

const BRAND_TOKENS = ['#00E5FF', '#1D6BFF', '#FF2E7E', '#8B2CF5', '#0A0D16', '#F3F6FC'] as const;
const DESKTOP_DRAWER_BREAKPOINT = 1024;

export function BootstrapPreviewPage() {
  const { t } = useTranslation();
  const { notify } = useToast();
  const [isDrawerOpen, setIsDrawerOpen] = useState(
    () => typeof window === 'undefined' || window.innerWidth > DESKTOP_DRAWER_BREAKPOINT,
  );

  const headerSlot = (
    <div className="lc-header-bar">
      <div className="lc-header-title-group">
        <Volume2 size={17} className="lc-stage-icon" aria-hidden="true" />
        <div className="lc-stage-heading">
          <div className="lc-stage-title">{t('workspace.preview.stageTitle')}</div>
          <div className="lc-stage-subtitle">{t('workspace.preview.stageSubtitle')}</div>
        </div>
      </div>
      <div className="lc-header-actions">
        <StatusBadge variant="spotlight" size="sm" className="lc-header-spotlight" />
        <LocaleToggle size="xs" />
        <ThemeToggle size="xs" />
      </div>
    </div>
  );

  const stageSlot = (
    <>
      <section className="lc-surface-card lc-preview-box lc-speaking-frame">
        <div className="lc-between">
          <div>
            <h1 className="lc-hero-title lc-text-gradient">{t('workspace.preview.title')}</h1>
            <p className="lc-hero-subtitle">{t('workspace.preview.subtitle')}</p>
          </div>
          <BrandLogo variant="mascot" height={56} />
        </div>
      </section>

      <div className="lc-stage-grid">
        <section className="lc-surface-card lc-preview-box">
          <h2 className="lc-section-label">{t('workspace.preview.badgesTitle')}</h2>
          <div className="lc-row">
            <StatusBadge variant="live" />
            <StatusBadge variant="spotlight" />
            <StatusBadge variant="private" />
            <StatusBadge variant="admin" />
            <StatusBadge variant="connected" />
          </div>
        </section>
        <section className="lc-surface-card lc-preview-box">
          <h2 className="lc-section-label">{t('workspace.preview.avatarsTitle')}</h2>
          <div className="lc-row">
            <AvatarWithPresence name="Ahmet Yilmaz" status="online" size="md" isSpeaking />
            <AvatarWithPresence name="Elif Kaya" status="busy" size="md" isAdmin tone="secondary" />
            <AvatarWithPresence name="Can Demir" status="away" size="md" isMuted tone="warning" />
            <AvatarWithPresence name="Selin Arslan" status="offline" size="md" tone="neutral" />
          </div>
        </section>
        <section className="lc-surface-card lc-preview-box">
          <h2 className="lc-section-label">{t('workspace.preview.tokensTitle')}</h2>
          <div className="lc-row">
            {BRAND_TOKENS.map((hex) => (
              <span key={hex} className="lc-token-swatch">
                <span className="lc-token-swatch__dot" style={{ background: hex }} />{hex}
              </span>
            ))}
          </div>
        </section>
      </div>
    </>
  );

  const controlBarSlot = (
    <>
      <Button variant="glass" size="sm" pill iconOnly aria-label={t('workspace.preview.micAction')}><Mic size={16} aria-hidden="true" /></Button>
      <Button variant="glass" size="sm" pill iconOnly aria-label={t('workspace.preview.cameraAction')}><Video size={16} aria-hidden="true" /></Button>
      <Button variant="filled" size="sm" pill iconOnly aria-label={t('workspace.preview.screenShareAction')}><MonitorUp size={16} aria-hidden="true" /></Button>
      <Button variant="glass" size="sm" pill iconOnly aria-label={t('workspace.preview.moderationAction')}><Shield size={16} aria-hidden="true" /></Button>
      <Button
        variant="glass"
        size="sm"
        pill
        leadingIcon={<Bell size={14} aria-hidden="true" />}
        onClick={() => notify({ title: t('common.toast.readyTitle'), description: t('common.toast.readyMessage'), tone: 'success' })}
      >
        {t('common.actions.testToast')}
      </Button>
      <Button variant="danger" size="sm" pill leadingIcon={<PhoneOff size={14} aria-hidden="true" />}>
        {t('workspace.preview.leaveAction')}
      </Button>
    </>
  );

  const drawerSlot = (
    <>
      <div className="lc-pinned-card">
        <div className="lc-pinned-card__title">
          <Pin size={14} aria-hidden="true" />
          <span>{t('workspace.preview.pinnedTitle')}</span>
        </div>
        <div className="lc-pinned-card__list">
          <div>• {t('workspace.preview.pinnedLine1')}</div>
          <div>• {t('workspace.preview.pinnedLine2')}</div>
        </div>
      </div>
      <p className="lc-drawer-hint">{t('workspace.preview.drawerHint')}</p>
    </>
  );

  return (
    <WorkspaceShell
      rail={<BootstrapRailPreview />}
      sidebarHeader={<BootstrapSidebarHeader />}
      sidebar={<BootstrapSidebarBody />}
      sidebarFooter={<BootstrapSidebarFooter />}
      header={headerSlot}
      stage={stageSlot}
      controlBar={controlBarSlot}
      drawerHeader={<strong className="lc-drawer-title">{t('workspace.preview.drawerTitle')}</strong>}
      drawer={drawerSlot}
      drawerFooter={
        <div className="lc-composer-placeholder">
          <span>{t('workspace.preview.composerPlaceholder')}</span>
          <Send size={15} aria-hidden="true" />
        </div>
      }
      isDrawerOpen={isDrawerOpen}
      onToggleDrawer={() => setIsDrawerOpen((prev) => !prev)}
    />
  );
}
