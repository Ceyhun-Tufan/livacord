# Livacord Frontend — Implementation Plan

> **Durum:** Taslak iskelet — Sprint görevleri tamamlandıkça ilgili PR'lar içinde güncellenir.  
> **Referans:** [docs/REQUIREMENTS.md](../../docs/REQUIREMENTS.md) · [frontend/AGENTS.md](../AGENTS.md) · [Backend API Reference](../../backend/docs/API_REFERENCE.md)

## Amaç

`iframe` kullanmadan, React 19 + TypeScript + Vite + **`truncgil-uxigl`** ve `@livekit/components-react` / `livekit-client` ile hem **Standalone** hem **Embedded** modda çalışan, temiz bağlantı yaşam döngüsüne sahip Discord benzeri arayüzü geliştirmek.

## Fazlar ve Planlanan Adımlar

### Faz 0 — Proje Bootstrap & Kod Kalitesi
- [ ] Vite + React 19 + TypeScript kurulumu (`landing/` ile uyumlu `@domain/*`, `@application/*`, `@infrastructure/*`, `@presentation/*` alias'ları, varsayılan dev port `5174`)
- [ ] `truncgil-uxigl`, `@livekit/components-react`, `livekit-client` kurulumu
- [ ] ESLint (`@typescript-eslint/naming-convention`), Prettier ve PR CI kontrolü

### Faz 1 — Çekirdek Katmanlar & 3 Bölgeli Discord Kabuğu (Sprint 2)
- [ ] `domain/` varlıkları, port'ları (`AuthAdapterPort`, `WorkspaceApiPort`, `ThemeStoragePort`, `ClipboardPort`) ve saf yardımcılar
- [ ] `infrastructure/api/` istemcisi (`backend/docs/API_REFERENCE.md` sözleşmesine göre) ve DI konteyneri
- [ ] `WorkspaceProvider` (`truncgil-uxigl` `ThemeProvider`/`ToastProvider`) ve sol/orta/alt 3 bölgeli yerleşim
- [ ] `<LiveKitRoom key={activeRoomId}>` entegrasyonu, `RoomAudioRenderer` ve `onDisconnected` ile kesin track/state temizliği (`FR-07`)

### Faz 2 — Ekran Paylaşımı Sahnesi, Yazışma, P2P & Moderasyon (Sprint 3)
- [ ] `Track.Source.ScreenShare` spotlight modu (`useScreenShareSpotlight`, `ScreenShareView`) ve 2×3 katılımcı ızgarası
- [ ] Sağ yazışma çekmecesi (`ChatDrawer`), gerçek zamanlı mesajlar ve sabitlenmiş not kartları (`FR-08`)
- [ ] 1-1 P2P çağrı başlatma, `CreateRoomModal`, RBAC rol seçici, `roomAdmin` moderasyon menüsü ve `403 Forbidden` ekranı

### Faz 3 — Çift Mod (Standalone & Embedded), Docker & E2E (Sprint 4)
- [ ] Standalone login akışı (`StandaloneAuthAdapter`) ve Embedded SDK dışa aktarımı (`src/sdk/`: `<WorkspaceProvider>`, `<LiveKitWorkspace>`)
- [ ] Multi-stage `frontend/Dockerfile` (Vite build + Nginx SPA `try_files`) ve `dist/` içinde sıfır secret doğrulaması
- [ ] Saf domain/state unit testleri ve Playwright çoklu kullanıcı E2E testleri (oda geçişi temizliği + gizli oda `403`)
