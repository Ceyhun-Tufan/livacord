import { useCallback, useState } from 'react';
import { useOptionalToast } from 'truncgil-uxigl';
import { appContainer } from '@infrastructure/di/container';

export function useCopySnippet(resetMs = 2000) {
  const toast = useOptionalToast();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = useCallback(
    async (key: string, text: string) => {
      const ok = await appContainer.copySnippetUseCase.execute(text);
      if (ok) {
        setCopiedKey(key);
        toast?.notify({
          title: 'Panoya kopyalandı',
          tone: 'success',
        });
        window.setTimeout(() => {
          setCopiedKey((current) => (current === key ? null : current));
        }, resetMs);
      }
    },
    [resetMs, toast],
  );

  return { copiedKey, copyText };
}
