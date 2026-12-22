import type { LucideIcon } from 'lucide-react';
import { Atom, Lock, Users, Video } from 'lucide-react';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import { useTranslation } from '@presentation/hooks/useTranslation';

interface AuthFeature {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly titleKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
}

const AUTH_FEATURES: readonly AuthFeature[] = [
  { id: 'sfu', icon: Video, titleKey: 'auth.feature.sfu.title', descriptionKey: 'auth.feature.sfu.description' },
  { id: 'rbac', icon: Lock, titleKey: 'auth.feature.rbac.title', descriptionKey: 'auth.feature.rbac.description' },
  { id: 'native', icon: Atom, titleKey: 'auth.feature.native.title', descriptionKey: 'auth.feature.native.description' },
  { id: 'rooms', icon: Users, titleKey: 'auth.feature.rooms.title', descriptionKey: 'auth.feature.rooms.description' },
];

export function AuthFeatureGrid() {
  const { t } = useTranslation();

  return (
    <ul className="lc-auth-features">
      {AUTH_FEATURES.map(({ id, icon: Icon, titleKey, descriptionKey }) => (
        <li key={id} className={`lc-auth-feature lc-auth-feature--${id}`}>
          <Icon size={20} className="lc-auth-feature__icon" aria-hidden="true" />
          <div>
            <h3 className="lc-auth-feature__title">{t(titleKey)}</h3>
            <p className="lc-auth-feature__description">{t(descriptionKey)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
