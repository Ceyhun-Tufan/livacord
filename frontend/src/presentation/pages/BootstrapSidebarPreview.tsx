import { Atom, Box, Hash, Headphones, Layers, Lock, Mic, Plus, Settings, Volume2 } from 'lucide-react';
import { Button } from 'truncgil-uxigl/core';
import { AvatarWithPresence, BrandLogo, StatusBadge } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';

const ACTIVE_MEMBERS = ['Ahmet Y.', 'Elif K.', 'Can D.', 'Selin A.'] as const;

export function BootstrapRailPreview() {
  return (
    <>
      <BrandLogo variant="squircle" />
      <span className="lc-rail-divider" aria-hidden="true" />
      <span className="lc-rail-item"><Atom size={18} aria-hidden="true" /></span>
      <span className="lc-rail-item lc-rail-item--active">
        <Box size={18} aria-hidden="true" />
        <span className="lc-rail-item__dot lc-rail-item__dot--magenta" />
      </span>
      <span className="lc-rail-item">
        <Layers size={18} aria-hidden="true" />
        <span className="lc-rail-item__dot lc-rail-item__dot--cyan" />
      </span>
      <span className="lc-rail-item"><Plus size={18} aria-hidden="true" /></span>
    </>
  );
}

export function BootstrapSidebarHeader() {
  const { t } = useTranslation();
  return (
    <>
      <BrandLogo variant="wordmark" height={22} />
      <Button variant="filled" size="xs" pill leadingIcon={<Plus size={13} aria-hidden="true" />}>
        {t('workspace.preview.newRoom')}
      </Button>
    </>
  );
}

export function BootstrapSidebarBody() {
  const { t } = useTranslation();
  return (
    <>
      <div>
        <p className="lc-section-label">{t('workspace.preview.sectionPublic')}</p>
        <div className="lc-channel-row lc-channel-row--active">
          <span className="lc-channel-row__name">
            <Volume2 size={15} aria-hidden="true" />
            {t('workspace.preview.channelPublic')}
          </span>
          <StatusBadge variant="live" size="xs" />
        </div>
        <div className="lc-member-list">
          {ACTIVE_MEMBERS.map((member, index) => (
            <div key={member} className="lc-member-row">
              <AvatarWithPresence name={member} size="xs" status="online" isSpeaking={index === 0} />
              <span>{member}</span>
            </div>
          ))}
        </div>
        <div className="lc-channel-row">
          <span className="lc-channel-row__name">
            <Hash size={15} aria-hidden="true" />
            {t('workspace.preview.channelGeneral')}
          </span>
        </div>
      </div>

      <div>
        <p className="lc-section-label">{t('workspace.preview.sectionPrivate')}</p>
        <div className="lc-channel-row">
          <span className="lc-channel-row__name"><Hash size={15} aria-hidden="true" />{t('workspace.preview.channelArch')}</span>
          <Lock size={13} aria-hidden="true" />
        </div>
        <div className="lc-channel-row">
          <span className="lc-channel-row__name"><Hash size={15} aria-hidden="true" />{t('workspace.preview.channelPrivate')}</span>
          <Lock size={13} aria-hidden="true" />
        </div>
      </div>

      <div>
        <p className="lc-section-label">{t('workspace.preview.sectionDirect')}</p>
        <div className="lc-member-row"><AvatarWithPresence name="Murat Sahin" size="xs" status="online" /><span>Murat Sahin</span></div>
        <div className="lc-member-row"><AvatarWithPresence name="Zeynep Demir" size="xs" status="online" /><span>Zeynep Demir</span></div>
      </div>
    </>
  );
}

export function BootstrapSidebarFooter() {
  const { t } = useTranslation();
  return (
    <>
      <div className="lc-connection-strip">
        <StatusBadge variant="connected" />
        <span>· {t('workspace.preview.sfuLatency')}</span>
      </div>
      <div className="lc-user-bar">
        <div className="lc-user-bar__meta">
          <AvatarWithPresence name="Kerem Celik" size="sm" status="online" />
          <div>
            <div className="lc-user-bar__name">Kerem Celik</div>
            <div className="lc-user-bar__tag">#0024</div>
          </div>
        </div>
        <div className="lc-row" style={{ gap: 6 }}>
          <Mic size={15} aria-hidden="true" />
          <Headphones size={15} aria-hidden="true" />
          <Settings size={15} aria-hidden="true" />
        </div>
      </div>
    </>
  );
}
