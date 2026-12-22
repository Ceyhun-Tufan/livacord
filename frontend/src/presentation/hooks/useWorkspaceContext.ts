import { useContext } from 'react';
import { WorkspaceContext, type WorkspaceContextValue } from '@presentation/providers/WorkspaceContext';

export function useWorkspaceContext(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspaceContext must be used inside a WorkspaceProvider.');
  }
  return ctx;
}
