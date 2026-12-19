import type { LandingContent } from '@domain/entities/LandingContent';
import type { LandingContentRepository } from '@domain/ports/LandingContentRepository';

const LANDING_CONTENT: LandingContent = {
  navLinks: [
    { label: 'Özellikler', href: '#features' },
    { label: 'Çalışma Modları', href: '#modes' },
    { label: 'Ekranlar', href: '#mockups' },
    { label: 'Mimari', href: '#architecture' },
  ],
  heroMetrics: [
    { label: 'WebRTC SFU Gecikme', value: '< 20 ms', tone: 'cyan' },
    { label: 'iframe Bağımlılığı', value: '0 iframe', tone: 'magenta' },
    { label: 'RBAC & JWT Token', value: 'HTTP 403', tone: 'purple' },
    { label: 'Tek Komut Kurulum', value: 'Docker', tone: 'emerald' },
  ],
  features: [
    {
      id: 'sfu',
      code: 'FR-01',
      title: 'Self-Hosted LiveKit WebRTC SFU',
      description:
        'livekit/livekit-server ve Redis konteynerleriyle wss:// TLS destekli, simulcast tabanlı düşük gecikmeli ses, görüntü ve ekran paylaşımı.',
      icon: 'radio',
      tone: 'cyan',
    },
    {
      id: 'rbac-jwt',
      code: 'FR-02 · FR-03',
      title: 'Kullanıcı Tablosuz JWT & RBAC',
      description:
        'Mevcut backend oturumunuzla kısa ömürlü VideoGrant token üretimi. Gizli odalara yetkisiz erişimler istisnasız HTTP 403 ile reddedilir.',
      icon: 'shield',
      tone: 'purple',
    },
    {
      id: 'native-react',
      code: 'FR-05 · FR-10',
      title: "iframe'siz Native React & truncgil-uxigl",
      description:
        'Standart tasarım kitimiz truncgil-uxigl ve @livekit/components-react ile mevcut React projelerine ikinci login olmadan doğrudan gömülün.',
      icon: 'layers',
      tone: 'blue',
    },
    {
      id: 'presence',
      code: 'FR-04',
      title: 'Odaya Girmeden Katılımcı Önizlemesi',
      description:
        'RoomServiceClient.listParticipants ve Redis önbelleği ile sol kanal listesinde her odada kimin aktif olduğunu odaya girmeden canlı görün.',
      icon: 'users',
      tone: 'emerald',
    },
    {
      id: 'screenshare',
      code: 'FR-06 · FR-08',
      title: 'ScreenShare Spotlight & Oda Sohbeti',
      description:
        'Track.Source.ScreenShare başladığında paylaşımı ana sahneye odaklayan görünüm, sabitlenmiş çalışma notları ve DataChannel yazışma.',
      icon: 'monitor',
      tone: 'magenta',
    },
    {
      id: 'p2p-mod',
      code: 'FR-09 · FR-11',
      title: '1-1 P2P Görüşme & roomAdmin Moderasyon',
      description:
        'Tek tıkla iki kişi arasında gizli oda açın; roomAdmin yetkisiyle katılımcı susturma, çıkarma ve oda kilitleme işlemlerini güvenle yönetin.',
      icon: 'phoneCall',
      tone: 'cyan',
    },
  ],
  deploymentModes: [
    {
      id: 'embedded',
      badge: 'Gömülü Mod · Native React SDK',
      title: 'Mevcut React Projenize 5 Dakikada Gömün',
      subtitle:
        'iframe kaynaklı mikrofon/ekran paylaşımı izin sorunlarına ve çift kullanıcı yönetimine son. Ev sahibi uygulamanın Auth & RBAC katmanını doğrudan enjekte edin.',
      highlights: [
        'iframe ve ikinci users tablosu yok',
        'Host uygulamanın aydınlık/karanlık temasına tam uyum',
        'AuthAdapter ile mevcut JWT/Sanctum oturumunu devralır',
        'Oda geçişlerinde onDisconnected ile tam medya temizliği',
      ],
      imageSrc: '/assets/mockup/04-embedded-host-mode.jpg',
      imageAlt: 'Livacord Gömülü Mod — Truncgil Stajyer Portalı Entegrasyonu',
      codeTitle: 'HostApp.tsx — Native React Entegrasyonu',
      codeSnippet: `import { WorkspaceProvider, LiveKitWorkspace } from '@livacord/react';
import { useHostAuth } from './auth/useHostAuth';

export function TeamRoomsPage() {
  const { user, getAccessToken } = useHostAuth();

  return (
    <WorkspaceProvider
      livekitUrl={import.meta.env.VITE_LIVEKIT_URL}
      authAdapter={{ user, getAccessToken }}
    >
      <LiveKitWorkspace theme="auto" />
    </WorkspaceProvider>
  );
}`,
    },
    {
      id: 'standalone',
      badge: 'Bağımsız Mod · Self-Hosted Discord Alternatifi',
      title: 'Kendi Alan Adınızda Tam Yetkili Ekip Alanı',
      subtitle:
        'Veri egemenliğinizi koruyarak tek komutla Docker üzerinde ayağa kaldırın; ekipleriniz kurumsal SSO veya davet linkiyle doğrudan bağlansın.',
      highlights: [
        'Kurumsal SSO (Truncgil SSO, GitHub) ve davet linki desteği',
        'Public & Gizli RBAC odaları ve canlı katılımcı önizlemesi',
        '1080p60 simulcast ekran paylaşımı ve 1-1 P2P çağrılar',
        'Tek sunucu Docker Compose + Redis + TLS (wss://)',
      ],
      imageSrc: '/assets/mockup/02-workspace-screenshare-stage.jpg',
      imageAlt: 'Livacord Bağımsız Mod — Ekran Paylaşımı Sahnesi',
      codeTitle: 'docker-compose.yml — Self-Hosted Başlatma',
      codeSnippet: `# LiveKit SFU + Redis + Backend API + Frontend
docker compose up -d

# Sinyalleşme: wss://rtc.livacord.local (TCP 443 -> 7880)
# WebRTC Medya: UDP 7882 / 50000-60000 + Dahili TURN/TLS
# LIVEKIT_API_SECRET yalnızca backend konteynerinde kalır`,
    },
  ],
  mockupSlides: [
    {
      id: 'stage',
      number: '02',
      title: 'Ana Çalışma Alanı — Ekran Paylaşımı Sahnesi',
      requirements: 'FR-04 · FR-05 · FR-06 · FR-08',
      description:
        '4 bölgeli Discord deneyimi: canlı katılımcı önizlemeli sol kanal menüsü, 1080p60 ScreenShare Spotlight, konuşan çerçeveli katılımcı şeridi ve sohbet çekmecesi.',
      imageSrc: '/assets/mockup/02-workspace-screenshare-stage.jpg',
      tone: 'cyan',
    },
    {
      id: 'embedded',
      number: '04',
      title: "Gömülü Mod — iframe'siz Host Portal Entegrasyonu",
      requirements: 'FR-02 · FR-10',
      description:
        'Truncgil Stajyer Portalı aydınlık arayüzüne doğrudan native React bileşeni olarak yerleşen, host oturumunu ve RBAC rollerini paylaşan çalışma alanı.',
      imageSrc: '/assets/mockup/04-embedded-host-mode.jpg',
      tone: 'blue',
    },
    {
      id: 'grid',
      number: '03',
      title: 'Sesli/Görüntülü Grid, 1-1 P2P & Moderasyon',
      requirements: 'FR-05 · FR-09 · FR-11',
      description:
        '2×3 kamera/avatar ızgarası, roomAdmin moderasyon menüsü (susturma, çıkarma, kilitleme) ve anlık mikrofon seviye göstergeli cihaz ayarları paneli.',
      imageSrc: '/assets/mockup/03-voice-grid-p2p-moderation.jpg',
      tone: 'purple',
    },
    {
      id: 'login',
      number: '01',
      title: 'Standalone Giriş & Karşılama Ekranı',
      requirements: 'FR-10',
      description:
        'Livacord 3B robot maskotu, kurumsal SSO butonları ve davet linki ile hızlı katılım sunan bağımsız uygulama giriş deneyimi.',
      imageSrc: '/assets/mockup/01-login-standalone.jpg',
      tone: 'magenta',
    },
    {
      id: 'rbac',
      number: '05',
      title: 'RBAC Oda Oluşturma Modalı & HTTP 403 Ekranı',
      requirements: 'FR-03 · FR-11',
      description:
        'Public/Gizli görünürlük ve rol seçicisi sunan oda oluşturma modalı ile yetkisiz erişimlerde JWT üretmeyen HTTP 403 Forbidden koruma ekranı.',
      imageSrc: '/assets/mockup/05-rbac-modals-and-403.jpg',
      tone: 'purple',
    },
  ],
  architectureLayers: [
    {
      id: 'presentation',
      name: 'Presentation',
      direction: 'Dış Katman → Application',
      summary: 'İnce orchestrator sayfalar, modüler React bileşenleri ve custom hook katmanı.',
      modules: ['LandingPage', 'HeroSection', 'DualModeSection', 'useTheme / useCopySnippet'],
      tone: 'cyan',
    },
    {
      id: 'application',
      name: 'Application',
      direction: 'Orkestrasyon → Domain',
      summary: 'Tek sorumluluklu UseCase sınıfları; yalnızca Domain port arayüzlerine bağımlıdır.',
      modules: ['GetLandingContentUseCase', 'ToggleThemeUseCase', 'CopySnippetUseCase'],
      tone: 'blue',
    },
    {
      id: 'domain',
      name: 'Domain',
      direction: 'Çekirdek (Sıfır Bağımlılık)',
      summary: 'Framework ve SDK bağımsız varlıklar (entities) ve tersine çevrilmiş port sözleşmeleri.',
      modules: ['LandingContent', 'LandingContentRepository', 'ThemeStoragePort', 'ClipboardPort'],
      tone: 'purple',
    },
    {
      id: 'infrastructure',
      name: 'Infrastructure',
      direction: 'Adaptörler → Domain',
      summary: 'Somut veri depoları, tarayıcı API adaptörleri ve bağımlılık enjeksiyon konteyneri.',
      modules: ['StaticLandingContentRepository', 'BrowserThemeStorage', 'NavigatorClipboardAdapter'],
      tone: 'magenta',
    },
  ],
  techStack: [
    { name: 'LiveKit SFU', category: 'WebRTC' },
    { name: 'React 19', category: 'UI' },
    { name: 'TypeScript', category: 'Strict' },
    { name: 'truncgil-uxigl', category: 'Design Kit' },
    { name: 'Node.js / Go', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Redis', category: 'Presence' },
    { name: 'Docker Compose', category: 'Self-Hosted' },
  ],
  quickStartCommand: 'git clone https://github.com/umitunc/livacord && cd livacord && docker compose up -d',
};

export class StaticLandingContentRepository implements LandingContentRepository {
  getContent(): LandingContent {
    return LANDING_CONTENT;
  }
}
