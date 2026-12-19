import { Footer } from '@presentation/components/layout/Footer';
import { Navbar } from '@presentation/components/layout/Navbar';
import { ArchitectureSection } from '@presentation/components/sections/ArchitectureSection';
import { CtaSection } from '@presentation/components/sections/CtaSection';
import { DualModeSection } from '@presentation/components/sections/DualModeSection';
import { FaqSection } from '@presentation/components/sections/FaqSection';
import { FeaturesSection } from '@presentation/components/sections/FeaturesSection';
import { HeroSection } from '@presentation/components/sections/HeroSection';
import { MockupGallerySection } from '@presentation/components/sections/MockupGallerySection';
import { useCopySnippet } from '@presentation/hooks/useCopySnippet';
import { useLandingContent } from '@presentation/hooks/useLandingContent';
import { useDocumentSeo, useLocale } from '@presentation/hooks/useLocale';
import { useTheme } from '@presentation/hooks/useTheme';

export function LandingPage() {
  const { locale, switchLocale } = useLocale();
  const content = useLandingContent(locale);
  const { theme, toggleTheme } = useTheme();
  const { copiedKey, copyText } = useCopySnippet(content.ui.copyToastTitle);

  useDocumentSeo(locale, content.seo);

  return (
    <>
      <Navbar
        links={content.navLinks}
        ui={content.ui}
        theme={theme}
        locale={locale}
        onToggleTheme={toggleTheme}
        onSwitchLocale={switchLocale}
      />
      <main>
        <HeroSection ui={content.ui} theme={theme} metrics={content.heroMetrics} />
        <FeaturesSection heading={content.ui.featuresHeading} features={content.features} />
        <DualModeSection
          ui={content.ui}
          theme={theme}
          modes={content.deploymentModes}
          copiedKey={copiedKey}
          onCopy={copyText}
        />
        <MockupGallerySection ui={content.ui} theme={theme} slides={content.mockupSlides} />
        <ArchitectureSection
          ui={content.ui}
          layers={content.architectureLayers}
          techStack={content.techStack}
          quickStartCommand={content.quickStartCommand}
          copiedKey={copiedKey}
          onCopy={copyText}
        />
        <FaqSection heading={content.ui.faqHeading} items={content.faqItems} />
        <CtaSection ui={content.ui} />
      </main>
      <Footer ui={content.ui} />
    </>
  );
}
