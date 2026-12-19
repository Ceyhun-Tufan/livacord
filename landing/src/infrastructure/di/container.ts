import { CopySnippetUseCase } from '@application/useCases/CopySnippetUseCase';
import { GetLandingContentUseCase } from '@application/useCases/GetLandingContentUseCase';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import { NavigatorClipboardAdapter } from '@infrastructure/clipboard/NavigatorClipboardAdapter';
import { LocalizedLandingContentRepository } from '@infrastructure/repositories/LocalizedLandingContentRepository';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

export interface AppContainer {
  readonly getLandingContentUseCase: GetLandingContentUseCase;
  readonly toggleThemeUseCase: ToggleThemeUseCase;
  readonly switchLocaleUseCase: SwitchLocaleUseCase;
  readonly copySnippetUseCase: CopySnippetUseCase;
}

const contentRepository = new LocalizedLandingContentRepository();
const themeStorage = new BrowserThemeStorage();
const localeStorage = new BrowserLocaleStorage();
const clipboardAdapter = new NavigatorClipboardAdapter();

export const appContainer: AppContainer = {
  getLandingContentUseCase: new GetLandingContentUseCase(contentRepository),
  toggleThemeUseCase: new ToggleThemeUseCase(themeStorage),
  switchLocaleUseCase: new SwitchLocaleUseCase(localeStorage),
  copySnippetUseCase: new CopySnippetUseCase(clipboardAdapter),
};
