import { Atom, Box, Layers, Plus } from 'lucide-react';
import { BrandLogo } from '@presentation/components/common';

export function WorkspaceRail() {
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
      <span className="lc-rail-item" aria-hidden="true">
        <Layers size={18} />
        <span className="lc-rail-item__dot lc-rail-item__dot--cyan" />
      </span>
      <span className="lc-rail-item lc-rail-item--dashed" aria-hidden="true">
        <Plus size={18} />
      </span>
    </>
  );
}
