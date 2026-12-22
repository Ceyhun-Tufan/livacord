# Livacord Frontend (React 19 + TypeScript + Vite + truncgil-uxigl)

Livacord'un `iframe` kullanmadan, native React bileşenleri (`@livekit/components-react`, `livekit-client`) ve kurum standardı **`truncgil-uxigl`** tasarım kitiyle geliştirilen hem **Standalone** hem **Embedded** çalışma arayüzüdür.

Bu dizin [AGENTS.md](../AGENTS.md) ve [docs/REQUIREMENTS.md](../docs/REQUIREMENTS.md) kurallarına uygun olarak **Clean Architecture**, **SOLID** ve feature-based modülerlik ilkeleriyle yapılandırılmıştır.

## Katman ve Klasör Yapısı

Bağımlılık yönü her zaman dıştan içe doğrudur: `presentation → application → domain ← infrastructure`.

```text
frontend/
├── docs/                        # Uygulama planı ve frontend geliştirme takibi
│   └── IMPLEMENTATION_PLAN.md   # Adım adım frontend geliştirme planı ve ilerleme takibi
├── public/                      # Statik varlıklar (ikon, manifest vb.)
├── src/
│   ├── domain/                  # Saf iş kuralları (React, LiveKit SDK ve tarayıcı API'lerinden bağımsız)
│   │   ├── entities/            # Room, Participant, ChatMessage, PinnedNote, UserSession
│   │   ├── ports/               # AuthAdapterPort, WorkspaceApiPort, ThemeStoragePort, ClipboardPort
│   │   └── utils/               # Saf yardımcı fonksiyonlar (ScreenShare spotlight seçici, state temizleyici)
│   │
│   ├── application/             # Kullanım senaryoları (yalnızca domain/ katmanını import eder)
│   │   ├── useCases/            # ListRooms, JoinRoom, LeaveRoom, CreateRoom, StartP2PCall, SendMessage, Moderate
│   │   └── dtos/                # Uygulama katmanı DTO tanımları
│   │
│   ├── infrastructure/          # Dış dünya adaptörleri ve DI konteyneri
│   │   ├── api/                 # Express backend istemci adaptörü (WorkspaceApiPort)
│   │   ├── auth/                # StandaloneAuthAdapter ve HostAuthAdapter (Embedded köprüsü)
│   │   ├── clipboard/           # NavigatorClipboardAdapter (ClipboardPort implementasyonu)
│   │   ├── i18n/                # Özellik bazlı TR/EN sözlükleri ve LocalizedTranslationRepository
│   │   ├── livekit/             # LiveKit istemci yardımcı ayarları (yalnızca VITE_LIVEKIT_URL)
│   │   ├── storage/             # BrowserThemeStorage ve BrowserLocaleStorage adaptörleri
│   │   ├── theme/               # livacordPalette (truncgil-uxigl marka renk paleti)
│   │   └── di/                  # container.ts (Composition Root)
│   │
│   ├── presentation/            # React UI, hook'lar ve modüler stiller (truncgil-uxigl)
│   │   ├── providers/           # WorkspaceProvider (ThemeProvider, ToastProvider, i18n/tema context)
│   │   ├── hooks/               # Paylaşılan hook'lar (useTheme, useLocale, useTranslation)
│   │   ├── pages/               # İnce sayfa orchestrator'ları (~40–150 satır: Login, Workspace, 403)
│   │   ├── components/
│   │   │   ├── common/          # truncgil-uxigl tabanlı paylaşılan ortak bileşenler
│   │   │   └── layout/          # 3 bölgeli Discord kabuk bileşenleri
│   │   ├── features/
│   │   │   ├── workspace/       # RoomSidebar, CallStage, ScreenShareView, MediaControlBar + hook'ları
│   │   │   ├── chat/            # ChatDrawer, MessageList, PinnedNotesCard + useRoomChat
│   │   │   ├── moderation/      # ModerationMenu, RoomMembersModal, RbacRoleSelector + hook'ları
│   │   │   └── auth/            # StandaloneLoginCard, AuthGuard + useAuthSession
│   │   └── styles/              # Modüler CSS dosyaları (tokens, base, layout, workspace, mobile; < 300 satır)
│   │
│   └── sdk/                     # Embedded Mod dışa aktarım noktası (<WorkspaceProvider>, <LiveKitWorkspace>)
│
└── tests/
    ├── unit/                    # Saf domain/layout seçici ve state temizliği testleri
    └── e2e/                     # Playwright çoklu kullanıcı E2E testleri
```

## Dokümantasyon ve Çalışma Akışı (Zorunlu)

Frontend geliştirme süreci `frontend/docs/` ve backend API sözleşmesi referans alınarak yürütülür:

- **[docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md):** Tüm UI modülleri, LiveKit sahne entegrasyonu, Dual Mode (Standalone & Embedded) ve test adımları bu plandaki sıraya göre uygulanır; tamamlanan adımlar ilgili PR içinde güncellenir.
- **Backend API Sözleşmesi ([../backend/docs/API_REFERENCE.md](../backend/docs/API_REFERENCE.md)):** `infrastructure/api/` katmanındaki tüm istekler, DTO tipleri, auth başlıkları ve hata durumları (ör. gizli oda `403 Forbidden` akışı) doğrudan backend'in `API_REFERENCE.md` sözleşmesine göre geliştirilir; varsayımla endpoint yazılmaz.

## İsimlendirme ve Kod Tutarlılığı (Zorunlu)

Tüm kod tabanında tek tip isimlendirme ve biçimlendirme uygulanır; bu kurallar **ESLint (`@typescript-eslint/naming-convention`)**, **Prettier** ve PR CI kontrolü ile teknik olarak zorlanır:

- **Dil:** Tüm kod tanımlayıcıları (dosya, bileşen, hook, fonksiyon, değişken, tip) yalnızca **İngilizce** yazılır (`MerhabaFunc` veya `odaListele` gibi Türkçe/karışık isimlendirme yasaktır).
- **React Bileşenleri, Sınıflar, Tipler ve Port'lar:** `PascalCase` (örn. `RoomSidebar`, `CallStage`, `WorkspaceApiPort`). Bileşen dosyaları `PascalCase.tsx`, sınıf/port/use-case dosyaları `PascalCase.ts` olur.
- **Fonksiyonlar, Değişkenler ve Custom Hook'lar:** `camelCase`; React hook'ları her zaman `use` öneki alır (`useRoomConnection`, `useScreenShareSpotlight`). Boolean değerler `is`/`has`/`can` öneki taşır.
- **Sabitler (Constants):** Global sabitler `UPPER_SNAKE_CASE` (örn. `MAX_VISIBLE_PARTICIPANTS`).
- **Stil ve Yardımcı Dosyalar:** Yardımcı modüller `camelCase.ts` (`resolveSpotlightTrack.ts`), CSS dosyaları `kebab-case.css` (`media-controls.css`) olarak adlandırılır.

## Temel Geliştirme Kuralları

- **Tasarım Kiti:** Yalnızca **`truncgil-uxigl`** kullanılır; MUI, Ant Design veya Chakra UI eklenmez.
- **`iframe` Yasağı:** Gömülü ve bağımsız modlar tamamen native React + LiveKit SDK ile çalışır.
- **Sıfır İstemci Sırrı:** `LIVEKIT_API_KEY` ve `LIVEKIT_API_SECRET` frontend ortamına ve derlemesine (`dist/`) kesinlikle eklenmez.
- **Bağlantı Temizliği:** Oda geçişi ve çıkışta `onDisconnected` ile medya track'leri kapatılır, `activeToken` ve `activeRoomId` sıfırlanır (`<LiveKitRoom key={activeRoomId}>`).
- **Dockerize Çalışma:** Frontend, multi-stage Docker build (Vite build + Nginx statik sunum, `VITE_*` build argümanları ve SPA `try_files` yönlendirmesi) ile kök dizindeki `docker compose up` akışında tek komutla çalışabilmelidir.
- **Atomik Commit Ayrımı (Zorunlu):** `chore` (bağımlılık/konfigürasyon), `docs` (dokümantasyon/`AGENTS.md`), `feat` (yeni özellik), `fix` (hata düzeltmesi), `refactor` ve `test` adımları asla tek commit içinde birleştirilmez; her mantıksal adım kendi tipinde (`<type>(<scope>): ...`), tek başına derlenebilir (`tsc` / `build` yeşil) ayrı bir atomik commit olarak gönderilir.
- **Maksimum 300 Satır:** Hiçbir `.ts`, `.tsx` veya `.css` dosyası 300 satırı aşmamalıdır.
