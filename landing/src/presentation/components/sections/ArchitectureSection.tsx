import { Check, Copy, Terminal } from 'lucide-react';
import type { ArchitectureLayer, TechBadge } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';

interface ArchitectureSectionProps {
  layers: readonly ArchitectureLayer[];
  techStack: readonly TechBadge[];
  quickStartCommand: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}

export function ArchitectureSection({
  layers,
  techStack,
  quickStartCommand,
  copiedKey,
  onCopy,
}: ArchitectureSectionProps) {
  const isCopied = copiedKey === 'quickstart';

  return (
    <section id="architecture" className="section">
      <div className="container">
        <SectionHeader
          badge="SOLID & Clean Architecture · Katman Ayrımı"
          tone="blue"
          title="Dıştan içe bağımlılık yönüyle"
          highlight="sürdürülebilir mimari"
          subtitle="Presentation → Application → Domain ← Infrastructure katman ayrımı ve port/adapter soyutlaması sayesinde yüksek test edilebilirlik ve sıfır god-file."
        />

        <div className="arch-grid">
          {layers.map((layer) => (
            <article key={layer.id} className="glass-card arch-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <strong style={{ fontSize: 17 }}>{layer.name}</strong>
                <Badge tone={layer.tone}>{layer.id}</Badge>
              </div>
              <span style={{ fontSize: 11.5, color: 'var(--lc-sky)', fontWeight: 600 }}>
                {layer.direction}
              </span>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--lc-text-secondary)' }}>
                {layer.summary}
              </p>
              <div className="arch-modules">
                {layer.modules.map((mod) => (
                  <span key={mod} className="arch-chip">
                    {mod}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="stack-strip">
          {techStack.map((tech) => (
            <Badge key={tech.name} tone="cyan">
              {tech.name}
              <span style={{ opacity: 0.65, fontWeight: 500 }}>· {tech.category}</span>
            </Badge>
          ))}
        </div>

        <div className="quickstart-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Terminal size={17} color="#00e5ff" style={{ flexShrink: 0 }} />
            <code>{quickStartCommand}</code>
          </div>
          <button
            type="button"
            className="lc-btn lc-btn--secondary"
            style={{ padding: '7px 12px', fontSize: 12 }}
            onClick={() => onCopy('quickstart', quickStartCommand)}
          >
            {isCopied ? <Check size={14} /> : <Copy size={14} />}
            {isCopied ? 'Kopyalandı' : 'Komutu Kopyala'}
          </button>
        </div>
      </div>
    </section>
  );
}
