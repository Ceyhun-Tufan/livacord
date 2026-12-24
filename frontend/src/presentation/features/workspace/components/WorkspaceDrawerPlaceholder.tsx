import { useTranslation } from '@presentation/hooks/useTranslation';

export function WorkspaceDrawerPlaceholder() {
  const { t } = useTranslation();

  return (
    <div className="lc-drawer-placeholder lc-surface-card">
      <h3 className="lc-drawer-placeholder__title">{t('workspace.drawer.placeholderTitle')}</h3>
      <p className="lc-drawer-placeholder__body">{t('workspace.drawer.placeholderBody')}</p>
    </div>
  );
}
