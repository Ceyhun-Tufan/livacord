import type { TranslationDictionary } from '@application/dtos/TranslationDictionary';
import { RegisterUseCase } from '@application/useCases/RegisterUseCase';
import { SignInUseCase } from '@application/useCases/SignInUseCase';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import type { TranslationRepositoryPort } from '@domain/ports/TranslationRepositoryPort';
import { MockAuthAdapter } from '@infrastructure/auth/MockAuthAdapter';
import { LocalizedTranslationRepository } from '@infrastructure/i18n/LocalizedTranslationRepository';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

export interface AppContainer {
  readonly toggleThemeUseCase: ToggleThemeUseCase;
  readonly switchLocaleUseCase: SwitchLocaleUseCase;
  readonly translationRepository: TranslationRepositoryPort<TranslationDictionary>;
  readonly signInUseCase: SignInUseCase;
  readonly registerUseCase: RegisterUseCase;
}

const themeStorage = new BrowserThemeStorage();
const localeStorage = new BrowserLocaleStorage();
const translationRepository = new LocalizedTranslationRepository();
const authAdapter = new MockAuthAdapter();

export const appContainer: AppContainer = {
  toggleThemeUseCase: new ToggleThemeUseCase(themeStorage),
  switchLocaleUseCase: new SwitchLocaleUseCase(localeStorage),
  translationRepository,
  signInUseCase: new SignInUseCase(authAdapter),
  registerUseCase: new RegisterUseCase(authAdapter),
};
