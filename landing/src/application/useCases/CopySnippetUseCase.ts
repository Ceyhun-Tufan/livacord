import type { ClipboardPort } from '@domain/ports/ClipboardPort';

export class CopySnippetUseCase {
  constructor(private readonly clipboard: ClipboardPort) {}

  async execute(text: string): Promise<boolean> {
    if (!text.trim()) {
      return false;
    }
    return this.clipboard.copy(text);
  }
}
