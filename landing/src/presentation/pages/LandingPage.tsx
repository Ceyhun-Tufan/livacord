import { Footer } from '@presentation/components/layout/Footer';
import { Navbar } from '@presentation/components/layout/Navbar';
import { ArchitectureSection } from '@presentation/components/sections/ArchitectureSection';
import { CtaSection } from '@presentation/components/sections/CtaSection';
import { DualModeSection } from '@presentation/components/sections/DualModeSection';
import { FeaturesSection } from '@presentation/components/sections/FeaturesSection';
import { HeroSection } from '@presentation/components/sections/HeroSection';
import { MockupGallerySection } from '@presentation/components/sections/MockupGallerySection';
import { useCopySnippet } from '@presentation/hooks/useCopySnippet';
import { useLandingContent } from '@presentation/hooks/useLandingContent';
import { useTheme } from '@presentation/hooks/useTheme';

export function LandingPage() {
  const content = useLandingContent();
  const { theme, toggleTheme } = useTheme();
  const { copiedKey, copyText } = useCopySnippet();

  return (
    <>
      <Navbar links={content.navLinks} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection metrics={content.heroMetrics} />
        <FeaturesSection features={content.features} />
        <DualModeSection
          modes={content.deploymentModes}
          copiedKey={copiedKey}
          onCopy={copyText}
        />
        <MockupGallerySection slides={content.mockupSlides} />
        <ArchitectureSection
          layers={content.architectureLayers}
          techStack={content.techStack}
          quickStartCommand={content.quickStartCommand}
          copiedKey={copiedKey}
          onCopy={copyText}
        />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
