import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LiquidGlassProvider, ThemeProvider, ToastProvider } from 'truncgil-uxigl';
import 'truncgil-uxigl/styles';
import '@presentation/styles/tokens.css';
import '@presentation/styles/base.css';
import '@presentation/styles/layout.css';
import '@presentation/styles/sections.css';
import '@presentation/styles/hero-fx.css';
import '@presentation/styles/mobile.css';
import { appContainer } from '@infrastructure/di/container';
import { LIVACORD_PALETTE, LIVACORD_PALETTE_ID } from '@infrastructure/theme/livacordPalette';
import { App } from './App';

const initialTheme = appContainer.toggleThemeUseCase.getInitialTheme();
document.documentElement.setAttribute('data-theme', initialTheme);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider
      defaultMode={initialTheme}
      defaultPalette={LIVACORD_PALETTE_ID}
      extraPalettes={[LIVACORD_PALETTE]}
      initialPreferences={{
        radiusScale: 'pill',
        webglEnabled: true,
        webglPreset: 'aurora-borealis',
        webglSpeed: 1.0,
        webglIntensity: 0.78,
        glassIntensity: 0.88,
        reducedMotion: false,
      }}
    >
      <LiquidGlassProvider active>
        <ToastProvider>
          <App />
        </ToastProvider>
      </LiquidGlassProvider>
    </ThemeProvider>
  </StrictMode>,
);
