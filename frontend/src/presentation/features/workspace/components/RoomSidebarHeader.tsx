import { Plus } from 'lucide-react';
import { Button } from 'truncgil-uxigl/core';
import { BrandLogo } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface RoomSidebarHeaderProps {
  readonly onCreateRoom: () => void;
}

export function RoomSidebarHeader({ onCreateRoom }: RoomSidebarHeaderProps) {
  const { t } = useTranslation();

  return (
    <>
      <BrandLogo variant="wordmark" height={22} />
      <Button
        type="button"
        variant="filled"
        size="xs"
        pill
        leadingIcon={<Plus size={13} aria-hidden="true" />}
        onClick={onCreateRoom}
      >
        {t('workspace.sidebar.newRoom')}
      </Button>
    </>
  );
}
