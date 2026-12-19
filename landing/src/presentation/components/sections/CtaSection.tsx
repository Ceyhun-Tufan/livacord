import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Badge } from '@presentation/components/common/Badge';

export function CtaSection() {
  return (
    <section className="section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="glass-card cta-box">
          <div>
            <Badge tone="magenta">Açık Kaynak &amp; Self-Hosted · Truncgil Stajyer Portalı</Badge>
            <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', margin: '14px 0 10px', lineHeight: 1.2 }}>
              Kendi sunucunuzda <span className="text-gradient">Livacord</span> deneyimini başlatın.
            </h2>
            <p style={{ margin: '0 0 24px', color: 'var(--lc-text-secondary)', maxWidth: 600 }}>
              Gereksinim kılavuzunu inceleyin, Docker Compose ile LiveKit SFU altyapısını dakikalar
              içinde ayağa kaldırın veya kendi React uygulamanıza gömün.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="https://github.com/umitunc/livacord"
                target="_blank"
                rel="noreferrer"
                className="lc-btn lc-btn--primary"
              >
                GitHub Deposuna Git
                <ArrowUpRight size={16} />
              </a>
              <a
                href="https://github.com/umitunc/livacord/blob/main/docs/REQUIREMENTS.md"
                target="_blank"
                rel="noreferrer"
                className="lc-btn lc-btn--secondary"
              >
                <BookOpen size={16} />
                PRD Dokümanını Oku
              </a>
            </div>
          </div>

          <img
            src="/assets/logo/livacord-maskod.png"
            alt="Livacord Maskot"
            className="cta-mascot"
          />
        </div>
      </div>
    </section>
  );
}
