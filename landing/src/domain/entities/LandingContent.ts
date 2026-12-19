export type ThemeMode = 'dark' | 'light';

export type AccentTone = 'cyan' | 'magenta' | 'purple' | 'blue' | 'emerald';

export type FeatureIconKey =
  | 'radio'
  | 'shield'
  | 'layers'
  | 'users'
  | 'monitor'
  | 'phoneCall';

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface MetricBadge {
  readonly label: string;
  readonly value: string;
  readonly tone: AccentTone;
}

export interface FeatureItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly icon: FeatureIconKey;
  readonly tone: AccentTone;
}

export interface DeploymentModeSpec {
  readonly id: 'standalone' | 'embedded';
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly highlights: readonly string[];
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly codeTitle: string;
  readonly codeSnippet: string;
}

export interface MockupSlide {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly requirements: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly tone: AccentTone;
}

export interface ArchitectureLayer {
  readonly id: string;
  readonly name: string;
  readonly direction: string;
  readonly summary: string;
  readonly modules: readonly string[];
  readonly tone: AccentTone;
}

export interface TechBadge {
  readonly name: string;
  readonly category: string;
}

export interface LandingContent {
  readonly navLinks: readonly NavLinkItem[];
  readonly heroMetrics: readonly MetricBadge[];
  readonly features: readonly FeatureItem[];
  readonly deploymentModes: readonly DeploymentModeSpec[];
  readonly mockupSlides: readonly MockupSlide[];
  readonly architectureLayers: readonly ArchitectureLayer[];
  readonly techStack: readonly TechBadge[];
  readonly quickStartCommand: string;
}
