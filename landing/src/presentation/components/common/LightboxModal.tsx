import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  title: string;
  imageSrc: string;
  onClose: () => void;
}

export function LightboxModal({ isOpen, title, imageSrc, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox-bar">
          <strong style={{ fontSize: 14 }}>{title}</strong>
          <button
            type="button"
            className="lc-btn lc-btn--ghost"
            onClick={onClose}
            aria-label="Kapat"
          >
            <X size={18} />
          </button>
        </div>
        <img src={imageSrc} alt={title} style={{ width: '100%' }} />
      </div>
    </div>
  );
}
