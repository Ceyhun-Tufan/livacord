import {
  MessageSquare,
  Mic,
  MicOff,
  MonitorOff,
  MonitorUp,
  PhoneOff,
  Video,
  VideoOff,
} from 'lucide-react';
import { Button, Tooltip } from 'truncgil-uxigl/core';
import { useTranslation } from '@presentation/hooks/useTranslation';
import type {
  DeviceCategory,
  WorkspaceDevices,
  WorkspaceSelectedDevices,
} from '../workspaceTypes';
import { DeviceSelectorPopover } from './DeviceSelectorPopover';

export interface MediaControlBarProps {
  readonly isMicOn: boolean;
  readonly isCameraOn: boolean;
  readonly isScreenSharing: boolean;
  readonly canShareScreen: boolean;
  readonly isDrawerOpen: boolean;
  readonly devices: WorkspaceDevices;
  readonly selectedDevices: WorkspaceSelectedDevices;
  readonly onToggleMic: () => void;
  readonly onToggleCamera: () => void;
  readonly onToggleScreenShare: () => void;
  readonly onSelectDevice: (category: DeviceCategory, deviceId: string) => void;
  readonly onToggleDrawer: () => void;
  readonly onLeave: () => void;
}

export function MediaControlBar({
  isMicOn,
  isCameraOn,
  isScreenSharing,
  canShareScreen,
  isDrawerOpen,
  devices,
  selectedDevices,
  onToggleMic,
  onToggleCamera,
  onToggleScreenShare,
  onSelectDevice,
  onToggleDrawer,
  onLeave,
}: MediaControlBarProps) {
  const { t } = useTranslation();

  const micStateLabel = t('workspace.controls.microphone');
  const cameraStateLabel = t('workspace.controls.camera');
  const shareStateLabel = t('workspace.controls.screenShare');
  const micLabel = isMicOn
    ? t('workspace.controls.muteMic')
    : t('workspace.controls.unmuteMic');
  const cameraLabel = isCameraOn
    ? t('workspace.controls.turnOffCamera')
    : t('workspace.controls.turnOnCamera');
  const isShareActive = canShareScreen && isScreenSharing;
  const shareLabel = isShareActive
    ? t('workspace.controls.stopScreenShare')
    : t('workspace.controls.startScreenShare');
  const chatLabel = isDrawerOpen
    ? t('workspace.controls.closeChat')
    : t('workspace.controls.openChat');
  const leaveLabel = t('workspace.controls.leave');

  return (
    <div className="lc-media-control-bar" role="toolbar">
      <Tooltip content={micLabel}>
        <Button
          type="button"
          variant="glass"
          size="sm"
          pill
          iconOnly
          toggleable
          pressed={isMicOn}
          onPressedChange={onToggleMic}
          aria-label={micStateLabel}
        >
          {isMicOn ? <Mic size={16} aria-hidden="true" /> : <MicOff size={16} aria-hidden="true" />}
        </Button>
      </Tooltip>

      <Tooltip content={cameraLabel}>
        <Button
          type="button"
          variant="glass"
          size="sm"
          pill
          iconOnly
          toggleable
          pressed={isCameraOn}
          onPressedChange={onToggleCamera}
          aria-label={cameraStateLabel}
        >
          {isCameraOn ? (
            <Video size={16} aria-hidden="true" />
          ) : (
            <VideoOff size={16} aria-hidden="true" />
          )}
        </Button>
      </Tooltip>

      <Tooltip content={shareLabel}>
        <Button
          type="button"
          variant={isShareActive ? 'filled' : 'glass'}
          size="sm"
          pill
          iconOnly
          toggleable
          pressed={isShareActive}
          onPressedChange={onToggleScreenShare}
          disabled={!canShareScreen}
          aria-label={shareStateLabel}
        >
          {isShareActive ? (
            <MonitorUp size={16} aria-hidden="true" />
          ) : (
            <MonitorOff size={16} aria-hidden="true" />
          )}
        </Button>
      </Tooltip>

      <DeviceSelectorPopover
        devices={devices}
        selected={selectedDevices}
        onSelect={onSelectDevice}
      />

      <Tooltip content={chatLabel}>
        <Button
          type="button"
          variant={isDrawerOpen ? 'tonal' : 'glass'}
          size="sm"
          pill
          iconOnly
          onClick={onToggleDrawer}
          aria-label={chatLabel}
          aria-expanded={isDrawerOpen}
        >
          <MessageSquare size={16} aria-hidden="true" />
        </Button>
      </Tooltip>

      <Tooltip content={leaveLabel}>
        <Button
          type="button"
          variant="danger"
          size="sm"
          pill
          className="lc-media-control-bar__leave"
          leadingIcon={<PhoneOff size={14} aria-hidden="true" />}
          onClick={onLeave}
          aria-label={leaveLabel}
        >
          {leaveLabel}
        </Button>
      </Tooltip>
    </div>
  );
}
