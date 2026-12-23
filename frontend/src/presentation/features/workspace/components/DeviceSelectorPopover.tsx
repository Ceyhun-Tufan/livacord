import { type KeyboardEvent, useState } from 'react';
import { Camera, Check, Mic, SlidersHorizontal, Volume2 } from 'lucide-react';
import { Button, Popover, Tooltip } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import { useTranslation } from '@presentation/hooks/useTranslation';
import type {
  DeviceCategory,
  WorkspaceDevices,
  WorkspaceSelectedDevices,
} from '../workspaceTypes';

export interface DeviceSelectorPopoverProps {
  readonly devices: WorkspaceDevices;
  readonly selected: WorkspaceSelectedDevices;
  readonly onSelect: (category: DeviceCategory, deviceId: string) => void;
}

const DEVICE_GROUPS: readonly {
  readonly category: DeviceCategory;
  readonly labelKey: TranslationKey;
}[] = [
  { category: 'microphones', labelKey: 'workspace.devices.microphone' },
  { category: 'cameras', labelKey: 'workspace.devices.camera' },
  { category: 'speakers', labelKey: 'workspace.devices.speaker' },
];

function DeviceCategoryIcon({ category }: { readonly category: DeviceCategory }) {
  if (category === 'microphones') {
    return <Mic size={13} aria-hidden="true" />;
  }
  if (category === 'cameras') {
    return <Camera size={13} aria-hidden="true" />;
  }
  return <Volume2 size={13} aria-hidden="true" />;
}

export function DeviceSelectorPopover({
  devices,
  selected,
  onSelect,
}: DeviceSelectorPopoverProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const triggerLabel = t('workspace.controls.devices');
  const title = t('workspace.devices.title');

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && isOpen) {
      event.stopPropagation();
      setIsOpen(false);
    }
  };

  const content = (
    <div className="lc-device-popover">
      {DEVICE_GROUPS.map(({ category, labelKey }) => (
        <section key={category} className="lc-device-popover__group">
          <h3 className="lc-device-popover__label">{t(labelKey)}</h3>
          <div className="lc-device-popover__options" role="group" aria-label={t(labelKey)}>
            {devices[category].map((device) => {
              const isSelected = selected[category] === device.id;
              return (
                <Button
                  key={device.id}
                  type="button"
                  variant={isSelected ? 'tonal' : 'ghost'}
                  size="xs"
                  fullWidth
                  pill
                  className="lc-device-popover__option"
                  leadingIcon={
                    isSelected ? (
                      <Check size={13} aria-hidden="true" />
                    ) : (
                      <DeviceCategoryIcon category={category} />
                    )
                  }
                  aria-pressed={isSelected}
                  onClick={() => {
                    if (!isSelected) {
                      onSelect(category, device.id);
                    }
                  }}
                >
                  {device.label}
                </Button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );

  return (
    <div className="lc-device-selector" onKeyDown={handleKeyDown}>
      <Popover
        trigger={
          <Tooltip content={triggerLabel}>
            <Button
              type="button"
              variant="glass"
              size="sm"
              pill
              iconOnly
              aria-label={triggerLabel}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
            </Button>
          </Tooltip>
        }
        content={content}
        title={<span className="lc-device-popover__title">{title}</span>}
        open={isOpen}
        onOpenChange={setIsOpen}
        placement="top"
        triggerMode="click"
        variant="glass"
        size="sm"
        role="dialog"
        width={288}
      />
    </div>
  );
}
