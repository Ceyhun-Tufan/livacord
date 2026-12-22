import { useWorkspaceContext } from './useWorkspaceContext';

export function useLocale() {
  const { locale, switchLocale, toggleLocale } = useWorkspaceContext();
  return { locale, switchLocale, toggleLocale };
}
