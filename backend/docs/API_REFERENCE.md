# Livacord Backend — API Reference (Single Source of Truth)

> **Durum:** Taslak iskelet — her endpoint implemente edildikçe ilgili PR içinde request/response şemalarıyla doldurulur.  
> **Referans:** [docs/REQUIREMENTS.md](../../docs/REQUIREMENTS.md) · [backend/AGENTS.md](../AGENTS.md)

## Genel Kurallar

- **Base URL:** `/api/workspace`
- **Kimlik Doğrulama:** `Authorization: Bearer <token>` (Standalone veya Host JWT adaptörü ile çözülür)
- **Hata Sözleşmesi:**
  - `401 Unauthorized` — Geçersiz veya eksik oturum
  - `403 Forbidden` — Gizli (`private`) odaya yetkisiz erişim veya yetkisiz moderasyon denemesi (token üretilmez)
  - `404 Not Found` — Oda veya kayıt bulunamadı
  - `422 Unprocessable Entity` — Şema/doğrulama hatası

## Planlanan Uç Noktalar

### 1. Sağlık Kontrolü
- `GET /api/health` — Servis, PostgreSQL, Redis ve LiveKit erişim durumu (Docker `healthcheck` uyumlu).

### 2. Odalar ve Aktif Katılımcı Önizlemesi (`FR-03`, `FR-04`, `FR-09`)
- `GET /api/workspace/rooms` — Kullanıcının yetkili olduğu `public` + `private` odaları ve `RoomServiceClient.listParticipants` (Redis cache destekli) aktif katılımcı özetini döner.
- `POST /api/workspace/rooms` — Yeni `public`/`private` oda veya 1-1 `p2p` odası oluşturur.
- `DELETE /api/workspace/rooms/:slug` — `roomAdmin` yetkisiyle odayı siler.

### 3. LiveKit JWT Access Token (`FR-02`, `FR-03`)
- `POST /api/workspace/rooms/:slug/token` — `RoomAccessPolicy` doğrulaması sonrası kısa ömürlü (`LIVEKIT_TOKEN_TTL_SECONDS`) LiveKit JWT Access Token (`identity`, `name`, `VideoGrant`) döner; yetkisiz gizli oda erişiminde istisnasız `403 Forbidden` döner.

### 4. Oda Moderasyonu (`FR-11`)
- `POST /api/workspace/rooms/:slug/moderate` — `roomAdmin` yetkisiyle katılımcı susturma (`mute`), odadan çıkarma (`remove`) veya oda kilitleme işlemlerini LiveKit `RoomServiceClient` üzerinden yürütür.

### 5. Oda İçi Yazışma & Sabitlenen Notlar (`FR-08`)
- `GET /api/workspace/rooms/:slug/messages` — Oda mesaj geçmişi ve sabitlenen (`is_pinned`) notları döner.
- `POST /api/workspace/rooms/:slug/messages` — Yeni oda mesajı veya sabitlenen çalışma notu ekler.
