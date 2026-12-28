import { Atom, Box, Layers, Plus } from 'lucide-react';
import { BrandLogo } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';
import { APP_ROUTE_HASHES } from '@presentation/routing/appRoutes';

export function WorkspaceRail() {
  const { t } = useTranslation();

  const openEmbeddedPreview = () => {
    window.location.hash = APP_ROUTE_HASHES.embedded;
  };

  return (
    <>
      <BrandLogo variant="squircle" />
      <span className="lc-rail-divider" aria-hidden="true" />
      <span className="lc-rail-item" aria-hidden="true">
        <Atom size={18} />
      </span>
      <span className="lc-rail-item lc-rail-item--active" aria-hidden="true">
        <Box size={18} />
        <span className="lc-rail-item__dot lc-rail-item__dot--magenta" />
      </span>
      <button
        type="button"
        className="lc-rail-item lc-rail-item--button"
        onClick={openEmbeddedPreview}
        aria-label={t('embedded.portal.openEmbedded')}
        title={t('embedded.portal.openEmbedded')}
      >
        <Layers size={18} aria-hidden="true" />
        <span className="lc-rail-item__dot lc-rail-item__dot--cyan" />
      </button>
      <span className="lc-rail-item lc-rail-item--dashed" aria-hidden="true">
        <Plus size={18} />
      </span>
    </>
  );
}
