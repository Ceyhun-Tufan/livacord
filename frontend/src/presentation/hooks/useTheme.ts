import { useWorkspaceContext } from './useWorkspaceContext';

export function useTheme() {
  const { theme, toggleTheme, setTheme } = useWorkspaceContext();
  return { theme, toggleTheme, setTheme };
}
