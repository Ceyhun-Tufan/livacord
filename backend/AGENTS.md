# Livacord Backend (Node.js + Express + TypeScript)

Livacord'un RBAC yetkili oda yönetimi, LiveKit JWT Access Token üretimi, aktif katılımcı önizlemesi (`RoomServiceClient.listParticipants`), moderasyon ve yazışma API katmanıdır.

Bu dizin [AGENTS.md](../AGENTS.md) ve [docs/REQUIREMENTS.md](../docs/REQUIREMENTS.md) kurallarına uygun olarak **Clean Architecture** ve **SOLID** prensipleriyle yapılandırılmıştır.

## Katman ve Klasör Yapısı

Bağımlılık yönü her zaman dıştan içe doğrudur: `presentation → application → domain ← infrastructure`.

```text
backend/
├── docs/                        # Uygulama planı ve API sözleşmesi (Single Source of Truth)
│   ├── IMPLEMENTATION_PLAN.md   # Adım adım backend geliştirme planı ve ilerleme takibi
│   └── API_REFERENCE.md         # REST endpoint, request/response şemaları, auth ve 403 hata sözleşmesi
├── src/
│   ├── domain/                  # Çekirdek iş kuralları (Express, ORM ve LiveKit SDK'dan bağımsız)
│   │   ├── entities/            # Room, RoomMember, RoomMessage, Participant, AuthenticatedUser
│   │   ├── valueObjects/        # VideoGrantSpec, AccessDecision, RoomSlug, RoomVisibility
│   │   ├── policies/            # RoomAccessPolicy (RBAC / 403), RoomGrantCalculator
│   │   ├── ports/               # ISP odaklı soyut arayüzler (Repository, TokenGenerator, ParticipantLister, AuthResolver)
│   │   └── errors/              # Domain hataları (ForbiddenRoomAccessError, RoomNotFoundError vb.)
│   │
│   ├── application/             # Kullanım senaryoları (yalnızca domain/ katmanını import eder)
│   │   ├── useCases/
│   │   │   ├── rooms/           # ListAccessibleRooms, CreateRoom, CreateP2PRoom, DeleteRoom
│   │   │   ├── tokens/          # IssueRoomToken (RBAC kontrolü + VideoGrant hesaplama)
│   │   │   ├── moderation/      # ModerateParticipant (mute/kick), ManageRoomMembers
│   │   │   └── messages/        # ListRoomMessages, SendRoomMessage, PinRoomMessage
│   │   └── dtos/                # Girdi/çıktı veri transfer nesneleri
│   │
│   ├── infrastructure/          # Somut adaptörler ve DI Composition Root
│   │   ├── config/              # Ortam değişkeni doğrulama (env.ts)
│   │   ├── database/
│   │   │   └── migrations/      # PostgreSQL şemaları (rooms, room_members, room_messages)
│   │   ├── repositories/        # Veritabanı port implementasyonları
│   │   ├── livekit/             # LiveKitSdkGateway (AccessToken + RoomServiceClient)
│   │   ├── cache/               # RedisPresenceCache (aktif katılımcı önizleme önbelleği)
│   │   ├── auth/                # Auth adaptörleri (JwtHostAuthAdapter, StandaloneAuthAdapter)
│   │   └── di/                  # container.ts (bağımlılık enjeksiyonu)
│   │
│   └── presentation/            # Express HTTP katmanı
│       ├── controllers/         # İnce Express controller'ları (iş mantığı barındırmaz)
│       ├── routes/              # /api/workspace/rooms, /:slug/token, /:slug/moderate, /:slug/messages
│       ├── middlewares/         # Auth çözme, hata yakalama (403 map), CORS/güvenlik
│       └── validators/          # Request body/param doğrulama şemaları
│
└── tests/
    ├── unit/                    # Domain politika ve UseCase testleri (hedef: >= %80 kapsama)
    └── integration/             # Express endpoint ve RBAC 403 entegrasyon testleri
```

## Dokümantasyon ve Çalışma Akışı (Zorunlu)

Backend geliştirme süreci `backend/docs/` dizinindeki dokümanlar merkeze alınarak yürütülür:

- **[docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md):** Tüm backend özellikleri, sprint adımları ve altyapı işleri bu plandaki sıraya ve kapsama göre uygulanır; tamamlanan adımlar ilgili PR içinde güncel tutulur.
- **[docs/API_REFERENCE.md](docs/API_REFERENCE.md):** Frontend ekibi ile paylaşılan tek yetkili API sözleşmesidir (Single Source of Truth). Eklenen veya değişen her endpoint, request/response şeması, auth başlığı ve hata kodu (özellikle RBAC `403 Forbidden`) aynı PR içinde bu dosyaya işlenir.

## İsimlendirme ve Kod Tutarlılığı (Zorunlu)

Tüm kod tabanında tek tip isimlendirme ve biçimlendirme uygulanır; bu kurallar **ESLint (`@typescript-eslint/naming-convention`)**, **Prettier** ve PR CI kontrolü ile teknik olarak zorlanır:

- **Dil:** Tüm kod tanımlayıcıları (dosya, sınıf, fonksiyon, değişken, tip, endpoint) yalnızca **İngilizce** yazılır (`odaGetir` veya `MerhabaFunc` gibi Türkçe/karışık isimlendirme yasaktır).
- **Fonksiyonlar, Metotlar ve Değişkenler:** `camelCase` (örn. `issueRoomToken`, `activeParticipants`). Boolean değişkenler `is`/`has`/`can` öneki alır (`canPublish`, `isPrivate`).
- **Sınıflar, Arayüzler, Tipler ve Enum'lar:** `PascalCase` (örn. `RoomAccessPolicy`, `IssueRoomTokenUseCase`, `RoomRepositoryPort`). Arayüzlerde `I` öneki kullanılmaz; port'lar `*Port`, DTO'lar `*Dto`, hatalar `*Error` soneki taşır. *(Not: Kök `AGENTS.md` ve `docs/REQUIREMENTS.md` içindeki `*Interface` örnekleri, Clean/Hexagonal Architecture tutarlılığı için bu dizinde `*Port` olarak adlandırılır.)*
- **Sabitler (Constants):** Global sabitler `UPPER_SNAKE_CASE` (örn. `DEFAULT_TOKEN_TTL_SECONDS`).
- **Dosya İsimleri:** Sınıf/arayüz/entity/port/use-case dosyaları `PascalCase.ts`, yardımcı fonksiyon/middleware/route/config dosyaları `camelCase.ts`, REST yolları `kebab-case` (örn. `/api/workspace/rooms/:slug/token`) olur.

## Temel Geliştirme Kuralları

- **Maksimum 300 Satır:** Hiçbir `.ts` dosyası 300 satırı geçmemelidir.
- **Güvenlik:** `LIVEKIT_API_KEY` ve `LIVEKIT_API_SECRET` yalnızca backend ortamında tutulur; `infrastructure/config/env.ts` içinde `NODE_ENV=production` durumunda `devkey`/`secret` varsayılanları fail-fast reddedilmelidir. Gizli odalara yetkisiz erişim istisnasız **HTTP `403 Forbidden`** ile reddedilir.
- **Dockerize Çalışma:** Backend konteyneri kök dizindeki `docker compose up` akışıyla sıfır manuel kurulum gerektirecek şekilde (otomatik migration ve güvenli varsayılan env değerleriyle) ayağa kalkabilmelidir.
- **Atomik Commit Ayrımı (Zorunlu):** `chore` (bağımlılık/konfigürasyon), `docs` (dokümantasyon/`AGENTS.md`), `feat` (yeni özellik), `fix` (hata düzeltmesi), `refactor` ve `test` adımları asla tek commit içinde birleştirilmez; her mantıksal adım kendi tipinde (`<type>(<scope>): ...`), tek başına derlenebilir (`tsc` / `build` yeşil) ayrı bir atomik commit olarak gönderilir.
- **PR Bölüşümü:** Yeni özellikler `feature/<konu>` dallarında geliştirilir; her modül kendi use-case, port ve controller dosyalarında ayrıştırıldığı için ekip içi çakışmalar minimumda kalır.
