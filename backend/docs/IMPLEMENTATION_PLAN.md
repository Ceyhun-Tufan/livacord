# Livacord Backend — Implementation Plan

> **Durum:** Taslak — mentor onayı bekliyor. Fazlardaki adımlar tamamlandıkça ilgili PR'lar içinde işaretlenir.
> **Referans:** [docs/REQUIREMENTS.md](../../docs/REQUIREMENTS.md) · [AGENTS.md](../../AGENTS.md) · [backend/AGENTS.md](../AGENTS.md) · [API_REFERENCE.md](./API_REFERENCE.md)
> Bu doküman kod içermez. #7'deki faz iskeleti temel alınmış, ayrıntılar onun altına eklenmiştir.

## 1. Özet ve Hedefler

Livacord backend'i; oda yönetimi, RBAC yetki kontrolü, kısa ömürlü LiveKit JWT token üretimi, aktif katılımcı önizlemesi, yazışma ve moderasyon işlerini yürüten Node.js + TypeScript servisidir. LiveKit kendi kullanıcı tablosunu tutmaz; kimlik ve yetki tamamen bu servis üzerinden verilir.

**8 hafta sonunda backend:**
- `docker compose up -d` ile LiveKit, Redis, PostgreSQL ve frontend ile birlikte tek komutta ayağa kalkar.
- Gizli odaya yetkisiz her token/URL/API isteğini istisnasız `403` ile reddeder.
- `LIVEKIT_API_KEY` / `LIVEKIT_API_SECRET` yalnızca backend ortamında bulunur.
- Çekirdek `domain/` ve `application/` katmanlarında ≥ %80 unit test kapsamasına sahiptir.

## 2. Fazlar ve Planlanan Adımlar

Her madde ayrı bir küçük PR'dır (hedef < 400 satır); branch adı ve önerilen commit'ler yanında yazar. Mentor onayı olmadan merge edilmez.

### Faz 0 — Proje Bootstrap, Docker & Kod Kalitesi (Sprint 1)
- [ ] `docs/implementation-plan` — Bu plan (`docs(backend): add implementation plan`)
- [ ] `feature/backend-bootstrap` — `package.json`, `tsconfig.json` (`@domain/*`, `@application/*`, `@infrastructure/*`, `@presentation/*`), Express uygulaması, `ApiResponse` zarfı + hata middleware'i, `GET /api/health`
  - `chore(backend): scaffold express typescript app` · `feat(api): add ApiResponse envelope and error middleware`
  - Express 5 ile `@types/express@^5`, `cors` ve `express-rate-limit` sürüm uyumluluğu bu adımda doğrulanır.
- [ ] `feature/backend-config` — `infrastructure/config/env.ts` Zod doğrulaması; `NODE_ENV=production` iken `devkey`/`secret` varsayılanlarının fail-fast reddi
  - `feat(config): validate env with zod and reject dev secrets in production`
- [ ] `feature/constitution-checks` — ESLint (`@typescript-eslint/naming-convention`), Prettier, dependency-cruiser katman kuralları, 300 satır sınırı, CI hızlı kapı
  - `ci: add backend fast gate workflow` · `ci: enforce layer boundaries with dependency-cruiser` · `ci: enforce 300-line file limit`
- [ ] `chore/docker-setup` — Kök `docker-compose.yml`: LiveKit + Redis + PostgreSQL + backend + frontend + Caddy (TLS); backend imajında otomatik migration ve `healthcheck`
  - `chore(docker): add livekit, redis and postgres services` · `chore(docker): add backend image with auto migration` · `chore(docker): add caddy tls reverse proxy` · `docs: add one-command setup to readme`
- **Bitti sayılır:** `docker compose up -d` tüm servisleri sağlıklı başlatıyor, `/api/health` 200, kural ihlali CI'ı kırıyor.

### Faz 1 — Çekirdek Domain, RBAC & JWT Token (Sprint 1)
- [ ] `feature/data-model` — `rooms`, `room_members`, `room_messages`, `room_bans` şema/migration'ları ve repository port implementasyonları
  - `feat(db): add rooms and room_members schema` · `feat(db): add messages and bans schema` · `chore(db): add seed data`
- [ ] `feature/room-access` — `domain/` varlıkları (`Room`, `RoomMember`, `RoomMessage`, `AuthenticatedUser`), `RoomAccessPolicy`, `GET /api/workspace/rooms`
  - `feat(rbac): add RoomAccessPolicy` · `feat(rooms): list accessible rooms` · `test(rbac): add private room 403 cases`
- [ ] `feature/token-service` — `RoomGrantCalculator` (`VideoGrantSpec` rol matrisi), `LiveKitTokenGenerator` ve `POST /api/workspace/rooms/:slug/token` (yetkisiz gizli oda = `403`, TTL `LIVEKIT_TOKEN_TTL_SECONDS`)
  - `feat(token): add RoomGrantCalculator role matrix` · `feat(token): issue livekit access token` · `test(token): add VideoGrant role matrix unit tests`
- [ ] `feature/auth-resolver` — `AuthResolverPort` + `StandaloneAuthAdapter` (HttpOnly oturum cookie'si, `POST /api/auth/login`, `GET /api/auth/me`, argon2id) (token ucu kimlik gerektirdiği için erken gelir; Host JWT adaptörü Faz 4'te)
  - `feat(auth): add AuthResolverPort` · `feat(auth): add standalone auth adapter`
- **Bitti sayılır:** Geçerli JWT dönüyor; gizli odada yetkisiz kullanıcıya token üretilmiyor ve `403` dönüyor; domain testleri ≥ %80.

### Faz 2 — Katılımcı Önizlemesi & Oda Yönetimi (Sprint 2)
- [ ] `feature/presence` — `LiveKitPresenceService` (`RoomServiceClient.listParticipants`) + `RedisPresenceCache`; LiveKit webhook'larıyla önbellek güncelleme
  - `feat(presence): cache participants in redis` · `feat(presence): verify livekit webhooks`
- [ ] `feature/room-management` — `POST /api/workspace/rooms` (public/gizli/`p2p`), `DELETE /api/workspace/rooms/:slug`
  - `feat(rooms): create public and private rooms` · `feat(rooms): delete rooms`
- **Bitti sayılır:** Oda listesi aktif katılımcıları gösteriyor; oluşturma/silme RBAC'a uyuyor.

### Faz 3 — Yazışma, 1-1 P2P & Moderasyon (Sprint 3)
- [ ] `feature/messages` — `GET / POST /api/workspace/rooms/:slug/messages`, sabitlenmiş not (`is_pinned`), LiveKit data ile anlık iletim
  - `feat(chat): persist and list messages` · `feat(chat): broadcast messages via livekit data` · `feat(chat): pin messages`
- [ ] `feature/p2p-rooms` — 1-1 gizli oda akışı (`FR-09`, deterministik slug)
  - `feat(rooms): create deterministic p2p rooms`
- [ ] `feature/moderation` — `POST /api/workspace/rooms/:slug/moderate` (`roomAdmin` ile `mute` / `remove` / `lock`)
  - `feat(moderation): mute and remove participants` · `feat(moderation): lock rooms`
- **Bitti sayılır:** Mesajlar kalıcı ve anlık; 1-1 oda gizli; kilitli odaya yeni token verilmiyor.

### Faz 4 — Auth Adaptörleri, Sertleştirme & Entegrasyon Testleri (Sprint 4)
- [ ] `feature/host-jwt-auth` — `JwtHostAuthAdapter` (Embedded host oturum köprüsü; `HOST_JWT_PUBLIC_KEY` / `HOST_JWT_JWKS_URL`)
  - `feat(auth): add host jwt auth adapter`
- [ ] `test/integration-and-security` — Express entegrasyon testleri (`200` token + `403` gizli oda + Redis cache), RBAC/IDOR/XSS regresyon paketi
  - `test(api): add token and rooms integration tests` · `test(security): add rbac idor xss regression suite`
- [ ] `test/load` — k6 ile token ve oda listesi uçları
  - `test(load): add k6 token endpoint scenario`
- **Bitti sayılır:** Tüm test katmanları yeşil, iki auth adaptörü aynı sözleşme testlerini geçiyor.

Tahminler 3 nokta (iyimser / olası / kötümser) yöntemiyle issue'larda verilir; her sprint'e %20 tampon eklenir.

## 3. Kapsam

| Kod | Modül | Backend sorumluluğu |
| :--- | :--- | :--- |
| FR-01 | LiveKit SFU altyapısı | Docker Compose, `livekit.yaml`, TLS reverse proxy |
| FR-02 | JWT token üretimi | `VideoGrant` hesaplama + imzalama |
| FR-03 | Public / gizli oda RBAC | `RoomAccessPolicy`, `403` |
| FR-04 | Aktif katılımcı önizlemesi | Webhook + Redis + `listParticipants` yedeği |
| FR-08 | Yazışma ve notlar | Mesaj kalıcılığı, sabitleme, gerçek zamanlı dağıtım |
| FR-09 | 1-1 özel görüşme | Deterministik gizli `p2p` oda üretimi |
| FR-10 | Çift mod | `AuthAdapter` soyutlaması (Standalone + Host JWT) |
| FR-11 | Moderasyon | Susturma, çıkarma, kilitleme (yasaklama listesi öneri) |

## 4. Teknoloji Seçimleri

| Alan | Seçim | Gerekçe |
| :--- | :--- | :--- |
| Çalışma ortamı | Node.js 22 LTS + TypeScript (`strict`) | Frontend ile aynı dil; LiveKit resmi Node SDK'sı |
| HTTP | Express 5 | Ekipçe bilinen, sade; controller'lar ince tutulur |
| Doğrulama | Zod | Request şemaları ve `.env` doğrulaması tek araçla |
| Veritabanı | PostgreSQL 16 + Prisma | Migration, tip güvenli sorgular |
| Önbellek | Redis 7 (`ioredis`) | Presence önbelleği; LiveKit de Redis kullanır |
| LiveKit | `livekit-server-sdk` | `AccessToken`, `RoomServiceClient`, `WebhookReceiver` |
| Test | Vitest + Supertest, k6 | Unit/integration hızlı; k6 yük testi |
| Kalite | ESLint, Prettier, dependency-cruiser | Katman sınırlarının otomatik denetimi |
| Log | pino | Yapılandırılmış JSON log |

## 5. Mimari (Clean Architecture)

Bağımlılık yönü: `presentation → application → domain ← infrastructure`. Yol takma adları `landing/` ile aynıdır (`@domain/*`, `@application/*`, `@infrastructure/*`, `@presentation/*`). 

Klasör yapısı PR #7'deki iskelete ve [backend/AGENTS.md](../AGENTS.md) isimlendirme kurallarına göredir (port'lar `*Port`, DTO'lar `*Dto`, hatalar `*Error` soneki alır).

```text
backend/
├── docs/
│   ├── IMPLEMENTATION_PLAN.md   (bu dosya)
│   └── API_REFERENCE.md         Frontend ile paylaşılan API sözleşmesi
├── src/
│   ├── domain/
│   │   ├── entities/            Room, RoomMember, RoomMessage, Participant, AuthenticatedUser
│   │   ├── valueObjects/        RoomSlug, RoomVisibility, VideoGrantSpec, AccessDecision
│   │   ├── policies/            RoomAccessPolicy, RoomGrantCalculator
│   │   ├── ports/               RoomRepositoryPort, MessageRepositoryPort, AuthResolverPort,
│   │   │                        TokenGeneratorPort, ParticipantListerPort, ParticipantModeratorPort,
│   │   │                        PresenceCachePort, RealtimePublisherPort
│   │   └── errors/              ForbiddenRoomAccessError, RoomNotFoundError, RoomLockedError
│   ├── application/
│   │   ├── useCases/
│   │   │   ├── rooms/           ListAccessibleRooms, CreateRoom, CreateP2PRoom, DeleteRoom
│   │   │   ├── tokens/          IssueRoomToken
│   │   │   ├── moderation/      ModerateParticipant, ManageRoomMembers, LockRoom
│   │   │   └── messages/        ListRoomMessages, SendRoomMessage, PinRoomMessage
│   │   └── dtos/
│   ├── infrastructure/
│   │   ├── config/              env.ts (Zod), limits.ts
│   │   ├── database/migrations/ rooms, room_members, room_messages, room_bans, users
│   │   ├── repositories/        RoomRepository, MessageRepository (port implementasyonları)
│   │   ├── livekit/             LiveKitTokenGenerator      (TokenGeneratorPort — AccessToken)
│   │   │                        LiveKitRoomService         (ParticipantListerPort, ParticipantModeratorPort,
│   │   │                                                    RealtimePublisherPort — RoomServiceClient)
│   │   │                        LiveKitWebhookVerifier     (WebhookReceiver imza doğrulaması)
│   │   ├── cache/               RedisPresenceCache
│   │   ├── auth/                StandaloneAuthAdapter, JwtHostAuthAdapter
│   │   └── di/                  container.ts (Composition Root)
│   └── presentation/
│       ├── controllers/         İnce Express controller'ları
│       ├── routes/              /api/workspace/..., /api/auth/..., /api/livekit/webhook
│       ├── middlewares/         Auth çözme, hata → durum kodu eşleme, CORS, rate limit
│       └── validators/          Zod request şemaları
└── tests/
    ├── unit/
    └── integration/
```

**SOLID'in somut karşılıkları:**
- **SRP:** Token üretimi (`IssueRoomToken`), erişim kararı (`RoomAccessPolicy`) ve presence (`RedisPresenceCache`) ayrı sınıflar.
- **OCP / LSP:** Yeni kimlik sağlayıcısı = yeni `AuthResolverPort` implementasyonu; çekirdek değişmez.
- **ISP:** Token üreticisi yalnızca `TokenGeneratorPort`'a, önizleme yalnızca `ParticipantListerPort`'a bağımlı; tek bir `LiveKitManager` arayüzü yazılmaz. Altyapı tarafında da tek bir dev gateway yerine her biri tek sorumlu ve 300 satırın çok altında kalan üç küçük adaptör (`LiveKitTokenGenerator`, `LiveKitRoomService`, `LiveKitWebhookVerifier`) bulunur.
- **DIP:** `domain/` ve `application/` asla `livekit-server-sdk`, Prisma, Express veya Redis import etmez (dependency-cruiser ile CI'da denetlenir).

## 6. Veri Modeli

| Tablo | Kolonlar | Not |
| :--- | :--- | :--- |
| `rooms` | `id`, `slug` (unique), `name`, `type` (`voice_video` \| `text` \| `p2p`), `visibility` (`public` \| `private`), `allowed_roles` (JSONB), `is_locked`, `created_by`, `created_at` | PRD §5.9 + `is_locked` (FR-11) |
| `room_members` | `id`, `room_id`, `external_user_id`, `role` (`admin` \| `moderator` \| `member`), `created_at` | Unique `(room_id, external_user_id)` |
| `room_messages` | `id`, `room_id`, `sender_id`, `sender_name`, `content`, `is_pinned`, `created_at` | İndeks `(room_id, created_at)` |
| `room_bans` | `id`, `room_id`, `external_user_id`, `banned_by`, `created_at` | **Öneri:** çıkarılan kullanıcının hemen yeni token almasını engeller |
| `users` | `id`, `email`, `display_name`, `password_hash`, `roles`, `created_at` | **Yalnızca Standalone mod.** Embedded modda kullanılmaz |

- **Kullanıcı referans kolonları (`external_user_id`, `created_by`, `sender_id`, `banned_by`) `users` tablosuna foreign key ile bağlanmaz;** her iki modda da düz string kimlik tutar. Embedded modda `users` tablosu boş kalacağı için FK tanımlanırsa Embedded mod çalışmaz.
- Tüm kompozit indeksler `room_id` ile başlar; listeler sayfalanır (cursor), N+1 sorgu yok.
- 1-1 oda slug'ı deterministiktir: iki kullanıcı kimliği sıralanıp hash'lenir (`p2p_<hash>`). Aynı iki kişi her seferinde aynı gizli odaya düşer.

## 7. API Uçları

Önek `/api`. Kimlik moda göre çözülür: **Standalone** modda `HttpOnly; Secure; SameSite=Lax` oturum cookie'si, **Embedded** modda host uygulamanın verdiği `Authorization: Bearer <token>`. İki token birbirinden ayrıdır: oturum token'ı kullanıcının girişini temsil eder, LiveKit token'ı ise yalnızca tek bir odaya bağlanmak için kısa ömürlüdür. **Tek yetkili sözleşme [API_REFERENCE.md](./API_REFERENCE.md)'dir**; aşağıdaki tablo plan özetidir, "öneri" işaretli uçlar onaylanırsa aynı PR içinde `API_REFERENCE.md`'ye eklenir. Tüm yanıtlar aynı zarfla döner: `{ success, data, message, errors }`. Arayüz Türkçe/İngilizce olduğu için her hata ayrıca sabit bir `code` anahtarı taşır (ör. `ROOM_FORBIDDEN`, `ROOM_LOCKED`); frontend metni bu anahtardan çevirir.

| Metot | Uç | Açıklama | Başarı / Hata |
| :--- | :--- | :--- | :--- |
| `GET` | `/workspace/rooms` | Kullanıcının görebildiği odalar + aktif katılımcı özeti | 200 / 401 |
| `POST` | `/workspace/rooms` | Public/gizli oda veya 1-1 `p2p` oda oluşturma (`type` alanıyla) | 201 / 403 / 422 |
| `DELETE` | `/workspace/rooms/:slug` | Oda silme (`roomAdmin`) | 200 / 403 / 404 |
| `PUT` | `/workspace/rooms/:slug/members` | Üye ve rol yönetimi (öneri) | 200 / 403 / 422 |
| `POST` | `/workspace/rooms/:slug/token` | RBAC sonrası LiveKit JWT | 200 / 401 / **403** (yetkisiz, yasaklı veya kilitli) / 404 |
| `GET` | `/workspace/rooms/:slug/messages` | Mesaj geçmişi (cursor) | 200 / 403 |
| `POST` | `/workspace/rooms/:slug/messages` | Mesaj gönderme | 201 / 403 / 422 / 429 |
| `PATCH` | `/workspace/rooms/:slug/messages/:id/pin` | Sabitleme (öneri; alternatif: `POST` gövdesinde `is_pinned`) | 200 / 403 |
| `POST` | `/workspace/rooms/:slug/moderate` | `mute` / `remove` / `lock` (`ban` öneri); LiveKit çağrıları senkron olduğu için `200` | 200 / 403 / 404 |
| `POST` | `/livekit/webhook` | LiveKit olayları, imza doğrulamalı (öneri) | 200 / 401 |
| `POST` | `/auth/login`, `/auth/logout` | Yalnızca Standalone; oturum cookie'sini yazar/siler (öneri) | 200 / 401 / 429 |
| `GET` | `/auth/me` | Yalnızca Standalone; sayfa yenilendiğinde (F5) oturumu cookie'den geri yükler (öneri) | 200 / 401 |
| `GET` | `/health` | Servis, PostgreSQL, Redis ve LiveKit durumu (Docker `healthcheck`) | 200 |

## 8. Kritik Akışlar

**Token üretimi (FR-02, FR-03):** oturum çözülür (`AuthResolverPort`) → oda bulunur → `RoomAccessPolicy` (public / `allowed_roles` / `room_members` / `room_bans` / `is_locked`) → `RoomGrantCalculator` rolden `VideoGrant` üretir → `TokenGeneratorPort` `LIVEKIT_TOKEN_TTL_SECONDS` (varsayılan 600 sn) geçerli JWT imzalar. Yetkisizse token **hiç üretilmez**, `403` döner.

| Rol | `canPublish` | `canPublishSources` | `canSubscribe` | `roomAdmin` |
| :--- | :--- | :--- | :--- | :--- |
| `admin` | ✓ | mikrofon, kamera, ekran | ✓ | ✓ |
| `moderator` | ✓ | mikrofon, kamera, ekran | ✓ | ✓ |
| `member` | ✓ | mikrofon, kamera, ekran | ✓ | ✗ |
| `listener` | ✗ | — | ✓ | ✗ |

**Presence (FR-04):** LiveKit `participant_joined/left` webhook'u → `WebhookReceiver` ile imza doğrulama → Redis'te oda başına katılımcı kümesi. Önbellek boşsa `listParticipants` yedek olarak çağrılır (TTL'li). Böylece her istemcinin her oda için LiveKit'i sorgulaması engellenir.

**Yazışma (FR-08):** mesaj önce PostgreSQL'e yazılır, sonra `RealtimePublisher` (LiveKit `sendData`) ile odadakilere iletilir. Odaya sonradan giren geçmişi REST'ten alır. Metin odalarında istemci medya yayınlamadan (`canPublish: false`) yalnızca veri almak için bağlanır.

**Moderasyon (FR-11):** `mute` → `mutePublishedTrack`, `remove` → `removeParticipant`, `lock` → `rooms.is_locked`; kilitli odaya yeni token verilmez. Öneri: `remove` sonrası isteğe bağlı `room_bans` kaydı, böylece çıkarılan kullanıcı hemen yeni token alıp geri dönemez.

## 9. Güvenlik

- Sırlar yalnızca `.env`'de; `.env.example` repoda, `.env` asla commit'lenmez. `NODE_ENV=production` iken `devkey`/`secret` ile açılış reddedilir (fail-fast).
- IDOR: her mesaj/moderasyon/token isteği oda üyeliği ve rol ile yeniden doğrulanır; slug bilmek yetki sayılmaz.
- XSS: mesaj içeriği düz metin olarak saklanır, HTML render edilmez; uzunluk sınırı config'te.
- SQLi: yalnızca Prisma parametreli sorgular.
- Parolalar (`users.password_hash`, yalnızca Standalone) **argon2id** ile hash'lenir; düz parola asla saklanmaz ve loglanmaz.
- Oturum cookie'si `HttpOnly` olduğu için JavaScript ile okunamaz (XSS'e karşı); `SameSite=Lax` ve `CORS_ORIGIN` izin listesi CSRF riskini azaltır.
- Rate limit: login, token ve mesaj uçlarında (`429`).
- Webhook uç noktası yalnızca geçerli LiveKit imzasıyla kabul edilir.
- Sihirli sayı yok: token TTL `.env`'de (`LIVEKIT_TOKEN_TTL_SECONDS`); mesaj uzunluğu ve rate limit değerleri `infrastructure/config/limits.ts`'te.

## 10. Test Stratejisi ve CI (Test Piramidi)

| Komut | Katman | İçerik | Ne zaman |
| :--- | :--- | :--- | :--- |
| `npm run test:fast` | Hızlı kapı | `tsc` + lint + unit + constitution | Her PR (CI) |
| `npm run test:constitution` | Anayasa | Katman bağımlılıkları, ≤300 satır, `strict`, `any` yasağı, yasaklı paketler, Prisma migration durumu | Her PR |
| `npm run test:unit` | Unit | `RoomGrantCalculator`, `RoomAccessPolicy`, use case'ler (port'lar mock) — hedef ≥ %80 | Her PR |
| `npm run test:integration` | Integration | Supertest + gerçek Postgres/Redis (compose test profili) | Her PR |
| `npm run test:security` | Güvenlik | Gizli oda `403`, IDOR, ban/lock, XSS, rate limit (TC-SEC-xxx) | Her PR |
| `npm run test:load` | Yük | k6: token ve oda listesi uçları | Merge öncesi / elle |
| `npm run test:all` | Hepsi | Sırayla | Sprint sonu |

Senaryolar numaralıdır (`TC-001`...). LiveKit SDK unit testlerde port arkasında mock'lanır.

## 11. Çalışma Kuralları ve Definition of Done

- Fork → `feature/…` branch → PR → takım arkadaşı + mentor review → merge. `main`'e doğrudan push yok.
- Conventional Commits, İngilizce, emir kipi; her commit tek iş ve tek başına derlenebilir.
- Commit öncesi: `git status`, `npm run lint`, `npm run test:fast`.
- 20 dakika takılınca hata mesajı, denenenler ve ekran görüntüsüyle mentora sorulur.

**PR bitti sayılır:** CI yeşil · `backend/AGENTS.md` isimlendirme kurallarına uyuldu · yeni/değişen uç `API_REFERENCE.md`'de · yeni davranış için test var · doğru durum kodu ve zarf · sorgular oda ile kapsamlı, N+1 yok · IDOR kontrolü var · repoda sır yok · gerekirse README güncel.

## 12. Riskler ve Kesme Planı

| Risk | Önlem / Kesme |
| :--- | :--- |
| Kurumsal ağda UDP kapalı | LiveKit TCP 7881 + dahili TURN/TLS; demo ağı önceden test edilir |
| Demo için alan adı/sertifika yok | Yerelde `localhost` (güvenli bağlam); demo sunucusu mentordan istenir |
| Webhook kurulumu gecikir | Geçici olarak TTL'li `listParticipants` sorgusu |
| Süre yetmez | Önce kesilecekler: yasaklama listesi → mesaj sabitleme → k6 yük testi |

## 13. Kapsam Dışı

Kayıt/Egress ve RTMP, AI transkripsiyon, mobil uygulama, multi-region Kubernetes (PRD §3).

## 14. Mentora Açık Sorular

1. Embedded modda token'ı bizim servisimiz mi üretecek (host JWT'sini doğrulayarak), yoksa host backend'i bizim paketi kütüphane olarak mı kullanacak?
2. Standalone modda e-posta/şifre girişi yeterli mi, yoksa SSO/davet linki de MVP'de mi?
3. Birden fazla kurumun aynı kurulumu paylaşacağı (multi-tenant) bir senaryo var mı? Varsa PostgreSQL RLS ile kiracı izolasyonu eklenir.
4. Canlı demo için sunucu ve alan adı sağlanacak mı?
