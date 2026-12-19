import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { MockupSlide, ThemeMode, UiCopy } from '@domain/entities/LandingContent';
import { resolveThemedMockup } from '@domain/utils/resolveThemedMockup';
import { Badge } from '@presentation/components/common/Badge';
import { LightboxModal } from '@presentation/components/common/LightboxModal';
import { SectionHeader } from '@presentation/components/common/SectionHeader';

interface MockupGallerySectionProps {
  ui: UiCopy;
  theme: ThemeMode;
  slides: readonly MockupSlide[];
}

export function MockupGallerySection({ ui, theme, slides }: MockupGallerySectionProps) {
  const [selectedId, setSelectedId] = useState<string>(slides[0]?.id ?? '');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeSlide = slides.find((slide) => slide.id === selectedId) ?? slides[0];
  if (!activeSlide) return null;

  const themedSrc = resolveThemedMockup(activeSlide.imageSrc, theme);

  return (
    <section id="mockups" className="section">
      <div className="container">
        <SectionHeader
          badge={ui.galleryHeading.badge}
          tone="magenta"
          title={ui.galleryHeading.title}
          highlight={ui.galleryHeading.highlight}
          subtitle={ui.galleryHeading.subtitle}
        />

        <div className="gallery-tabs" role="tablist" aria-label={ui.galleryHeading.title}>
          {slides.map((slide) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={slide.id === activeSlide.id}
              className={`gallery-tab ${slide.id === activeSlide.id ? 'active' : ''}`}
              onClick={() => setSelectedId(slide.id)}
            >
              <span style={{ opacity: 0.65, marginRight: 6 }}>{slide.number}</span>
              {slide.title.split('—')[0].trim()}
            </button>
          ))}
        </div>

        <div className="glass-card gallery-stage">
          <div className="gallery-stage-head">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h3 style={{ margin: 0, fontSize: 19 }}>{activeSlide.title}</h3>
                <Badge tone={activeSlide.tone}>{activeSlide.requirements}</Badge>
              </div>
              <p style={{ margin: '6px 0 0', fontSize: 14, color: 'var(--lc-text-secondary)' }}>
                {activeSlide.description}
              </p>
            </div>

            <button
              type="button"
              className="lc-btn lc-btn--secondary"
              style={{ padding: '8px 14px', fontSize: 12.5 }}
              onClick={() => setLightboxOpen(true)}
            >
              <Maximize2 size={14} />
              {ui.galleryFullscreen}
            </button>
          </div>

          <div
            className="gallery-img-wrap"
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') setLightboxOpen(true);
            }}
          >
            <img
              src={themedSrc}
              alt={activeSlide.title}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>

      <LightboxModal
        isOpen={lightboxOpen}
        title={activeSlide.title}
        imageSrc={themedSrc}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
