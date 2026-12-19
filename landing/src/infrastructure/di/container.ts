import { CopySnippetUseCase } from '@application/useCases/CopySnippetUseCase';
import { GetLandingContentUseCase } from '@application/useCases/GetLandingContentUseCase';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import { NavigatorClipboardAdapter } from '@infrastructure/clipboard/NavigatorClipboardAdapter';
import { StaticLandingContentRepository } from '@infrastructure/repositories/StaticLandingContentRepository';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

export interface AppContainer {
  readonly getLandingContentUseCase: GetLandingContentUseCase;
  readonly toggleThemeUseCase: ToggleThemeUseCase;
  readonly copySnippetUseCase: CopySnippetUseCase;
}

const contentRepository = new StaticLandingContentRepository();
const themeStorage = new BrowserThemeStorage();
const clipboardAdapter = new NavigatorClipboardAdapter();

export const appContainer: AppContainer = {
  getLandingContentUseCase: new GetLandingContentUseCase(contentRepository),
  toggleThemeUseCase: new ToggleThemeUseCase(themeStorage),
  copySnippetUseCase: new CopySnippetUseCase(clipboardAdapter),
};
