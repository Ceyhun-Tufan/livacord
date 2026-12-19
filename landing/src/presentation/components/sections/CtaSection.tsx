import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { UiCopy } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';

interface CtaSectionProps {
  ui: UiCopy;
}

export function CtaSection({ ui }: CtaSectionProps) {
  return (
    <section className="section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="glass-card cta-box">
          <div>
            <Badge tone="magenta">{ui.ctaBadge}</Badge>
            <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', margin: '14px 0 10px', lineHeight: 1.2 }}>
              {ui.ctaTitleLead} <span className="text-gradient">{ui.ctaTitleHighlight}</span>{' '}
              {ui.ctaTitleTail}
            </h2>
            <p style={{ margin: '0 0 24px', color: 'var(--lc-text-secondary)', maxWidth: 600 }}>
              {ui.ctaSubtitle}
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="https://github.com/umitunc/livacord"
                target="_blank"
                rel="noreferrer"
                className="lc-btn lc-btn--primary"
              >
                {ui.ctaGithub}
                <ArrowUpRight size={16} />
              </a>
              <a
                href="https://github.com/umitunc/livacord/blob/main/docs/REQUIREMENTS.md"
                target="_blank"
                rel="noreferrer"
                className="lc-btn lc-btn--secondary"
              >
                <BookOpen size={16} />
                {ui.ctaPrd}
              </a>
            </div>
          </div>

          <img
            src="/assets/logo/livacord-maskod.png"
            alt="Livacord 3D Mascot"
            className="cta-mascot"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
