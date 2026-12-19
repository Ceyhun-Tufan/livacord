import { Github, Globe, Moon, Sun } from 'lucide-react';
import type { LocaleCode, NavLinkItem, ThemeMode, UiCopy } from '@domain/entities/LandingContent';

interface NavbarProps {
  links: readonly NavLinkItem[];
  ui: UiCopy;
  theme: ThemeMode;
  locale: LocaleCode;
  onToggleTheme: () => void;
  onSwitchLocale: (locale: LocaleCode) => void;
}

export function Navbar({
  links,
  ui,
  theme,
  locale,
  onToggleTheme,
  onSwitchLocale,
}: NavbarProps) {
  const nextLocale: LocaleCode = locale === 'tr' ? 'en' : 'tr';
  const headerLogoSrc =
    theme === 'dark' ? '/assets/logo/livacord-dark.svg' : '/assets/logo/livacord-light.svg';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="navbar-logo" aria-label="Livacord">
          <img src={headerLogoSrc} alt="Livacord" width={148} height={26} />
        </a>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="lc-btn lc-btn--secondary locale-btn"
            onClick={() => onSwitchLocale(nextLocale)}
            aria-label={`Switch language to ${nextLocale.toUpperCase()}`}
            title={`Switch to ${nextLocale.toUpperCase()}`}
          >
            <Globe size={15} />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="lc-btn lc-btn--ghost"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? ui.themeToLight : ui.themeToDark}
            title={theme === 'dark' ? ui.themeToLight : ui.themeToDark}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="https://github.com/umitunc/livacord"
            target="_blank"
            rel="noreferrer"
            className="lc-btn lc-btn--secondary"
            style={{ padding: '9px 14px' }}
          >
            <Github size={16} />
            GitHub
          </a>

          <a href="#architecture" className="lc-btn lc-btn--primary" style={{ padding: '9px 16px' }}>
            {ui.navQuickStart}
          </a>
        </div>
      </div>
    </header>
  );
}
