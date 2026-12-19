import { useCallback, useState } from 'react';
import { appContainer } from '@infrastructure/di/container';

export function useCopySnippet(resetMs = 2000) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = useCallback(
    async (key: string, text: string) => {
      const ok = await appContainer.copySnippetUseCase.execute(text);
      if (ok) {
        setCopiedKey(key);
        window.setTimeout(() => {
          setCopiedKey((current) => (current === key ? null : current));
        }, resetMs);
      }
    },
    [resetMs],
  );

  return { copiedKey, copyText };
}
