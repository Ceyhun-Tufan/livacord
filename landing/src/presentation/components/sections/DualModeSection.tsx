import { useState } from 'react';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import type { DeploymentModeSpec, ThemeMode, UiCopy } from '@domain/entities/LandingContent';
import { resolveThemedMockup } from '@domain/utils/resolveThemedMockup';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';

interface DualModeSectionProps {
  ui: UiCopy;
  theme: ThemeMode;
  modes: readonly DeploymentModeSpec[];
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}

export function DualModeSection({ ui, theme, modes, copiedKey, onCopy }: DualModeSectionProps) {
  const [activeId, setActiveId] = useState<DeploymentModeSpec['id']>(modes[0]?.id ?? 'embedded');
  const activeMode = modes.find((mode) => mode.id === activeId) ?? modes[0];

  if (!activeMode) return null;

  const isCopied = copiedKey === activeMode.id;

  return (
    <section id="modes" className="section">
      <div className="container">
        <SectionHeader
          badge={ui.modesHeading.badge}
          tone="purple"
          title={ui.modesHeading.title}
          highlight={ui.modesHeading.highlight}
          subtitle={ui.modesHeading.subtitle}
        />

        <div className="mode-tabs" role="tablist" aria-label={ui.modesHeading.title}>
          {modes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={mode.id === activeMode.id}
              className={`mode-tab-btn ${mode.id === activeMode.id ? 'active' : ''}`}
              onClick={() => setActiveId(mode.id)}
            >
              {mode.tabLabel}
            </button>
          ))}
        </div>

        <div className="glass-card mode-panel">
          <div>
            <Badge tone={activeMode.id === 'embedded' ? 'cyan' : 'magenta'}>
              {activeMode.badge}
            </Badge>
            <h3 style={{ fontSize: 24, margin: '14px 0 10px', lineHeight: 1.25 }}>
              {activeMode.title}
            </h3>
            <p style={{ margin: 0, color: 'var(--lc-text-secondary)', fontSize: 14.5 }}>
              {activeMode.subtitle}
            </p>

            <ul className="mode-highlights">
              {activeMode.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} color="var(--lc-cyan)" style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="code-box">
              <div className="code-box-header">
                <span>{activeMode.codeTitle}</span>
                <button
                  type="button"
                  className="lc-btn lc-btn--ghost"
                  style={{ padding: '4px 8px', fontSize: 11.5, color: '#cbd5e1' }}
                  onClick={() => onCopy(activeMode.id, activeMode.codeSnippet)}
                >
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  {isCopied ? ui.copiedLabel : ui.copyLabel}
                </button>
              </div>
              <pre>
                <code>{activeMode.codeSnippet}</code>
              </pre>
            </div>
          </div>

          <div className="hero-mockup-frame">
            <img
              src={resolveThemedMockup(activeMode.imageSrc, theme)}
              alt={activeMode.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
