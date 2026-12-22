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

export function BootstrapPreviewPage() {
  const { t } = useTranslation();
  const { notify } = useToast();
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);

  const headerSlot = (
    <div className="lc-between">
      <div className="lc-row">
        <Volume2 size={17} aria-hidden="true" />
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.2 }}>{t('workspace.preview.stageTitle')}</div>
          <div style={{ fontSize: 11, color: 'var(--lc-text-muted)' }}>{t('workspace.preview.stageSubtitle')}</div>
        </div>
      </div>
      <div className="lc-row">
        <StatusBadge variant="spotlight" size="sm" />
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
            <h1 style={{ margin: 0, fontSize: 20 }} className="lc-text-gradient">{t('workspace.preview.title')}</h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--lc-text-secondary)' }}>{t('workspace.preview.subtitle')}</p>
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
            <AvatarWithPresence name="Elif Kaya" status="online" size="md" isAdmin tone="secondary" />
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
      <Button variant="glass" size="sm" pill iconOnly aria-label={t('workspace.preview.mutedLabel')}><Mic size={16} aria-hidden="true" /></Button>
      <Button variant="glass" size="sm" pill iconOnly aria-label={t('common.status.spotlight')}><Video size={16} aria-hidden="true" /></Button>
      <Button variant="filled" size="sm" pill iconOnly aria-label={t('common.status.spotlight')}><MonitorUp size={16} aria-hidden="true" /></Button>
      <Button variant="glass" size="sm" pill iconOnly aria-label={t('common.status.admin')}><Shield size={16} aria-hidden="true" /></Button>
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
        <div className="lc-row" style={{ gap: 6, fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
          <Pin size={14} aria-hidden="true" />
          <span>{t('workspace.preview.pinnedTitle')}</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--lc-text-secondary)', lineHeight: 1.6 }}>
          <div>• {t('workspace.preview.pinnedLine1')}</div>
          <div>• {t('workspace.preview.pinnedLine2')}</div>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--lc-text-muted)' }}>{t('workspace.preview.drawerHint')}</p>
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
      drawerHeader={<strong style={{ fontSize: 15 }}>{t('workspace.preview.drawerTitle')}</strong>}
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
