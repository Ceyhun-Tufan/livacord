import type { AccentTone } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';

interface SectionHeaderProps {
  badge: string;
  tone?: AccentTone;
  title: string;
  highlight?: string;
  subtitle: string;
}

export function SectionHeader({
  badge,
  tone = 'cyan',
  title,
  highlight,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="section-header">
      <Badge tone={tone}>{badge}</Badge>
      <h2>
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      <p>{subtitle}</p>
    </div>
  );
}
