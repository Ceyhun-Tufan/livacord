import { createContext } from 'react';
import type {
  TranslationDictionary,
  TranslationKey,
} from '@application/dtos/TranslationDictionary';
import type { LocaleCode, ThemeMode } from '@domain/entities/Preferences';
import type { AppContainer } from '@infrastructure/di/container';

export interface WorkspaceContextValue {
  readonly theme: ThemeMode;
  readonly toggleTheme: () => void;
  readonly setTheme: (next: ThemeMode) => void;
  readonly locale: LocaleCode;
  readonly switchLocale: (next: LocaleCode) => void;
  readonly toggleLocale: () => void;
  readonly dictionary: TranslationDictionary;
  readonly t: (key: TranslationKey) => string;
  readonly livekitUrl?: string;
  readonly apiBaseUrl?: string;
  readonly container: AppContainer;
}

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);
