# Livacord Backend — Implementation Plan

> **Durum:** Taslak iskelet — Sprint görevleri tamamlandıkça ilgili PR'lar içinde güncellenir.  
> **Referans:** [docs/REQUIREMENTS.md](../../docs/REQUIREMENTS.md) · [backend/AGENTS.md](../AGENTS.md) · [API_REFERENCE.md](./API_REFERENCE.md)

## Amaç

Node.js + Express + TypeScript tabanlı, Clean Architecture ve SOLID kurallarına uygun, sıfır istemci sırrı ve sıkı RBAC (`403 Forbidden`) ilkelerini koruyan Livacord backend servisini aşamalı olarak geliştirmek.

## Fazlar ve Planlanan Adımlar

### Faz 0 — Proje Bootstrap & Kod Kalitesi
- [ ] `package.json`, `tsconfig.json` (`@domain/*`, `@application/*`, `@infrastructure/*`, `@presentation/*`) kurulumu
- [ ] ESLint (`@typescript-eslint/naming-convention`), Prettier ve PR CI akışının devreye alınması
- [ ] `infrastructure/config/env.ts` ortam doğrulama (`NODE_ENV=production` durumunda `devkey`/`secret` için fail-fast reddi)

### Faz 1 — Çekirdek Domain, RBAC & JWT Token (Sprint 1)
- [ ] `domain/` varlıkları (`Room`, `RoomMember`, `RoomMessage`, `AuthenticatedUser`), `VideoGrantSpec` ve `RoomAccessPolicy`
- [ ] PostgreSQL şema/migration'ları (`rooms`, `room_members`, `room_messages`) ve repository port implementasyonları
- [ ] `LiveKitSdkGateway` (JWT `AccessToken`) ve `POST /api/workspace/rooms/:slug/token` (yetkisiz gizli oda = `403`)
- [ ] Domain politika ve `VideoGrant` rol matrisi birim testleri (hedef ≥ %80)

### Faz 2 — Katılımcı Önizlemesi & Oda Yönetimi (Sprint 2)
- [ ] `LiveKitPresenceService` (`RoomServiceClient.listParticipants`) + `RedisPresenceCache`
- [ ] `GET /api/workspace/rooms` ve `POST /api/workspace/rooms` uç noktaları
- [ ] `backend/Dockerfile` ve kök `docker-compose.yml` entegrasyonu (otomatik migration + `healthcheck`)

### Faz 3 — Yazışma, 1-1 P2P & Moderasyon (Sprint 3)
- [ ] `GET / POST /api/workspace/rooms/:slug/messages` ve sabitlenmiş not (`is_pinned`) desteği
- [ ] 1-1 P2P gizli oda oluşturma akışı (`FR-09`)
- [ ] `POST /api/workspace/rooms/:slug/moderate` (`roomAdmin` ile mute/kick/lock)

### Faz 4 — Auth Adaptörleri, Sertleştirme & Entegrasyon Testleri (Sprint 4)
- [ ] `StandaloneAuthAdapter` ve `JwtHostAuthAdapter` (Embedded host oturum köprüsü)
- [ ] Express entegrasyon testleri (`200` token + `403` gizli oda + Redis cache doğrulaması)
