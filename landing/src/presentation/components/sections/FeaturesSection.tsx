import { Layers, Monitor, PhoneCall, Radio, ShieldCheck, Users } from 'lucide-react';
import type { FeatureIconKey, FeatureItem } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';

interface FeaturesSectionProps {
  features: readonly FeatureItem[];
}

const ICON_MAP: Record<FeatureIconKey, typeof Radio> = {
  radio: Radio,
  shield: ShieldCheck,
  layers: Layers,
  users: Users,
  monitor: Monitor,
  phoneCall: PhoneCall,
};

export function FeaturesSection({ features }: FeaturesSectionProps) {
  return (
    <section id="features" className="section">
      <div className="container">
        <SectionHeader
          badge="MVP Fonksiyonel Kapsam · FR-01 — FR-11"
          tone="cyan"
          title="Üretim kalitesinde gerçek zamanlı"
          highlight="iletişim yetenekleri"
          subtitle="LiveKit SFU altyapısı, RBAC güvenliği ve truncgil-uxigl tasarım kitiyle ekipler için uçtan uca modern ses, görüntü ve işbirliği deneyimi."
        />

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <article key={feature.id} className="glass-card feature-card">
                <div className="feature-icon-row">
                  <div className="feature-icon-box">
                    <Icon size={21} />
                  </div>
                  <Badge tone={feature.tone}>{feature.code}</Badge>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
