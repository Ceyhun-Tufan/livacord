import { Github, Moon, Sun } from 'lucide-react';
import type { NavLinkItem, ThemeMode } from '@domain/entities/LandingContent';

interface NavbarProps {
  links: readonly NavLinkItem[];
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ links, theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="navbar-logo" aria-label="Livacord Ana Sayfa">
          <img src="/assets/logo/livacord-colored.png" alt="Livacord" />
        </a>

        <nav className="navbar-links" aria-label="Ana Menü">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="lc-btn lc-btn--ghost"
            onClick={onToggleTheme}
            aria-label="Tema Değiştir"
            title={theme === 'dark' ? 'Aydınlık Tema' : 'Karanlık Tema'}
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
            Hızlı Başla
          </a>
        </div>
      </div>
    </header>
  );
}
