import { ArrowRight, PlayCircle } from 'lucide-react';
import type { MetricBadge } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';
import { HeroBackdrop } from '@presentation/components/sections/HeroBackdrop';

interface HeroSectionProps {
  metrics: readonly MetricBadge[];
}

export function HeroSection({ metrics }: HeroSectionProps) {
  return (
    <section id="top" className="hero">
      <HeroBackdrop />
      <div className="container hero-grid">
        <div>
          <Badge tone="cyan" pulse>
            Self-Hosted LiveKit WebRTC SFU · v1.0 MVP
          </Badge>

          <h1 className="hero-title">
            Ekibinizle <span className="text-gradient">anlık bağlanın.</span>
            <br />
            iframe olmadan.
          </h1>

          <p className="hero-subtitle">
            Mevcut React projelerinize ikinci bir kullanıcı tablosu veya iframe eklemeden RBAC
            uyumlu entegre olabilen, ya da kendi sunucunuzda bağımsız çalışan Discord alternatifi
            sesli/görüntülü iletişim platformu.
          </p>

          <div className="hero-cta-row">
            <a href="#modes" className="lc-btn lc-btn--primary">
              Çalışma Modlarını İncele
              <ArrowRight size={16} />
            </a>
            <a href="#mockups" className="lc-btn lc-btn--secondary">
              <PlayCircle size={16} />
              Ekran Tasarımlarını Gör
            </a>
          </div>

          <div className="hero-metrics">
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-box">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-mockup-frame">
            <img
              src="/assets/mockup/02-workspace-screenshare-stage.jpg"
              alt="Livacord Ekran Paylaşımı Odaklı Çalışma Alanı"
            />
          </div>
          <div className="hero-mascot-wrap">
            <img
              src="/assets/logo/livacord-maskod.png"
              alt="Livacord Maskot"
              className="hero-mascot-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
