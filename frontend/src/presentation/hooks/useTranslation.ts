import { useWorkspaceContext } from './useWorkspaceContext';

export function useTranslation() {
  const { t, locale, dictionary } = useWorkspaceContext();
  return { t, locale, dictionary };
}
