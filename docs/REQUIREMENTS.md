# LiveKit Tabanlı Gömülebilir ve Bağımsız Discord Alternatifi İletişim Platformu — Proje Gereksinim Kılavuzu (PRD)

## 1. Yönetici Özeti & Problem Tanımı

Kurumlar ve yazılım ekipleri, kendi web uygulamaları (ERP, LMS, stajyer portalı, proje yönetim aracı vb.) içinde gerçek zamanlı sesli/görüntülü iletişim, ekran paylaşımı ve kanal bazlı yazışma ihtiyacını çoğu zaman harici araçlara (Discord, Slack, Zoom) yönlendirerek çözmektedir. Bu yaklaşım bağlam kopukluğuna, çift kullanıcı yönetimine, veri egemenliği kaybına ve `iframe` tabanlı kırılgan gömme çözümlerinde ciddi UX/izin sorunlarına (mikrofon/ekran paylaşımı kısıtları, çift login, stil uyumsuzluğu) yol açmaktadır.

Bu proje, açık kaynaklı **LiveKit WebRTC SFU** altyapısı üzerine inşa edilen, **Discord kullanıcı deneyimini (UX)** sunan ve **çift çalışma modunu** destekleyen Dockerize edilmiş bir iletişim platformu geliştirmeyi amaçlar:

1. **Gömülü Mod (Embedded / Native React Entegrasyonu):** Mevcut bir React uygulamasına ikinci bir kullanıcı tablosu veya login ekranı eklemeden ve `iframe` kullanmadan doğrudan native React bileşeni olarak entegre olur; ev sahibi (host) uygulamanın mevcut kimlik doğrulama ve **RBAC (Rol Bazlı Erişim Kontrolü)** kurallarına tam uyum sağlar.
2. **Bağımsız Mod (Standalone App):** Kendi alan adı veya paylaşılabilir uygulama linki üzerinden bağımsız bir Discord alternatifi olarak çalışır; kullanıcılar giriş yapıp kendi odalarını, P2P görüşmelerini ve ekip çalışma alanlarını yönetebilir.

## 2. Hedef Kitle & Değer Önerisi

- **Yazılım & Ürün Ekipleri:** Kendi React/web projelerine `iframe` kullanmadan, dakikalar içinde sesli/görüntülü oda, ekran paylaşımı ve yazışma yeteneği kazandırmak isteyen ekipler.
- **Kurumlar & Eğitim/Staj Platformları:** Veri gizliliği gereği kendi sunucularında (`self-hosted` Docker) çalışabilen, rol bazlı gizli/public odalara sahip Discord benzeri bir işbirliği ortamına ihtiyaç duyan kurumlar.
- **Stajyer Geliştiriciler:** Gerçek zamanlı WebRTC SFU mimarisi, JWT yetkilendirme, RBAC güvenliği, modüler React SDK tasarımı ve Docker tabanlı medya altyapısı konularında uçtan uca üretim kalitesinde deneyim kazanma fırsatı.

## 3. MVP Kapsamı (8 Hafta)

8 haftalık MVP sonunda sistem; Docker üzerinde çalışan self-hosted LiveKit SFU altyapısı, RBAC destekli JWT token/oda yönetim API'si, `iframe`'siz Discord benzeri React arayüzü ve hem bağımsız hem gömülü çalışma modlarıyla canlı demo ortamında doğrulanabilir hale gelecektir.

#### Kapsam İçi (In Scope)
- [ ] **Self-Hosted LiveKit Altyapısı:** `livekit/livekit-server`, Redis ve TLS (`wss://`) destekli Docker Compose kurulumu.
- [ ] **JWT Token & Kullanıcı Tablosuz Entegrasyon:** LiveKit üzerinde kullanıcı tutmadan, mevcut backend üzerinden kısa ömürlü JWT Access Token (`identity`, `name`, `VideoGrant`) üretimi.
- [ ] **Public & Gizli Oda + RBAC Yetkilendirme:** Public odaların herkese listelenmesi; gizli odaların yalnızca yetkili rollere/üyelere gösterilmesi ve yetkisiz URL/API erişimlerinde HTTP `403 Forbidden` dönülmesi.
- [ ] **Odaya Girmeden Aktif Katılımcı Önizlemesi:** Backend'de `RoomServiceClient.listParticipants` kullanılarak sol menüdeki her odanın aktif katılımcı listesinin canlı gösterilmesi.
- [ ] **Discord Benzeri `iframe`'siz React Arayüzü (`truncgil-uxigl`):** Standart tasarım kitimiz **`truncgil-uxigl`** (`https://uxigl.truncgil.com`) + `@livekit/components-react` ve `livekit-client` ile sol oda/katılımcı paneli, ortada ekran paylaşımını (`Track.Source.ScreenShare`) öne çıkaran sahne, sağda metin yazışma paneli ve altta mikrofon/kamera/ekran paylaşımı/ayrıl kontrolleri.
- [ ] **Gerçek Zamanlı Yazışma & Birlikte Çalışma:** Oda içi metin sohbeti, sabitlenmiş çalışma bağlantıları/notları ve ekran paylaşımı eşliğinde senkron iletişim.
- [ ] **Birebir (1-1) P2P / Özel Görüşme Odaları:** İki kullanıcı arasında tek tıkla başlatılabilen gizli sesli/görüntülü görüşme ve ekran paylaşımı.
- [ ] **Temiz Bağlantı Yaşam Döngüsü:** Oda değiştirme ve çıkışta `onDisconnected` ve state sıfırlama ile eski medya oturumunun eksiksiz kapatılması.
- [ ] **Çift Mod (Standalone & Embedded):** Bağımsız linkten login ile çalışma ve mevcut bir React host uygulamasına `<WorkspaceProvider>` + `<LiveKitWorkspace>` olarak gömülme.
- [ ] **Oda Yönetim & Moderasyon Yetkileri:** `roomAdmin` yetkisi ile katılımcı susturma (mute), odadan çıkarma ve oda kilitleme.

#### Kapsam Dışı (Out of Scope)
- Video kayıt (LiveKit Egress / MP4 arşivleme) ve RTMP canlı yayın (v2).
- Sesli/görüntülü görüşmeler için yapay zeka transkripsiyon ve toplantı özeti (v2).
- Yerel iOS/Android mobil uygulamaları (MVP responsive web tarayıcı desteği sunar).
- Çok bölgeli (multi-region) Kubernetes küme ölçeklendirmesi (MVP tek sunucu Docker Compose hedefler).

## 4. Fonksiyonel Gereksinimler

| Kod | Modül | Açıklama | Öncelik |
| :--- | :--- | :--- | :--- |
| FR-01 | LiveKit SFU Altyapısı | `livekit/livekit-server` + Redis konteynerlerinin Docker Compose ile `wss://` ve WebRTC UDP portlarıyla ayağa kaldırılması. | Yüksek |
| FR-02 | JWT Token Üretimi | Backend'in mevcut oturumdan kullanıcıyı doğrulayıp `identity`, `name` ve `VideoGrant` (`room`, `roomJoin`, `canPublish`, `canPublishSources`, `canSubscribe`, `roomAdmin`) içeren kısa ömürlü JWT üretmesi. | Yüksek |
| FR-03 | Public / Gizli Oda RBAC | Public odaların tüm giriş yapmış kullanıcılara, gizli odaların sadece yetkili rol/üyelere açılması; yetkisiz erişimde `403` dönülmesi. | Yüksek |
| FR-04 | Aktif Katılımcı Önizlemesi | Odaya katılmadan önce `RoomServiceClient.listParticipants` ile odadaki aktif kullanıcıların sol menüde listelenmesi. | Yüksek |
| FR-05 | Native React Görüşme Sahnesi & Tasarım Kiti | `iframe` olmadan `truncgil-uxigl` (`https://uxigl.truncgil.com`) bileşenleri + `<LiveKitRoom>`, `useTracks`, `useLocalParticipant`, `<ParticipantTile>`, `<RoomAudioRenderer>` ile tutarlı Discord UX sahnesi. | Yüksek |
| FR-06 | Ekran Paylaşımı Odaklı Sahne | `Track.Source.ScreenShare` aktif olduğunda sahnenin ekran paylaşımını ana alana büyütmesi ve katılımcı kartlarını yan/üst şeride alması. | Yüksek |
| FR-07 | Oda Değiştirme & Temizlik | Farklı odaya geçildiğinde veya ayrıl butonuna basıldığında `onDisconnected` tetiklenip eski token/track/state verilerinin tamamen temizlenmesi. | Yüksek |
| FR-08 | Metin Yazışma & İşbirliği | Her odada kalıcı (DB) veya LiveKit DataChannel destekli gerçek zamanlı mesajlaşma ve sabitlenebilir çalışma notu/link alanı. | Orta |
| FR-09 | 1-1 Özel / P2P Görüşme | İki kullanıcı arasında otomatik benzersiz gizli oda oluşturarak doğrudan sesli/görüntülü arama başlatma. | Orta |
| FR-10 | Çift Mod (Embedded & Standalone) | Host React projesinin RBAC/Auth sağlayıcısını `AuthAdapter` ile enjekte etme veya bağımsız modda yerleşik login ekranıyla oturum açma. | Yüksek |
| FR-11 | Oda Moderasyonu | `roomAdmin` yetkili kullanıcıların oda oluşturma/silme, üye yetkilendirme, katılımcı susturma ve odadan çıkarma işlemleri. | Orta |

## 5. Teknik Mimari, LiveKit Entegrasyonu & Veri Akışı

### 5.1 LiveKit Nedir ve Neden Seçildi?

**LiveKit**, son kullanıcıya yönelik hazır bir sohbet uygulaması değil; yalnızca ses, görüntü, ekran paylaşımı ve düşük gecikmeli veri kanallarını (data channels) taşıyan, **Apache-2.0** lisanslı, Go ile yazılmış açık kaynaklı bir **WebRTC SFU (Selective Forwarding Unit)** altyapısıdır.

- **Neden SFU?** Saf mesh (P2P) WebRTC bağlantıları 4–5 katılımcıdan sonra istemci bant genişliğini ve CPU'yu tüketir. SFU mimarisinde her istemci medyasını yalnızca bir kez sunucuya gönderir; LiveKit bunu diğer katılımcılara simülkast (simulcast) ve adaptif kaliteyle dağıtır.
- **Neden LiveKit?** Kendi kullanıcı veritabanını dayatmaz, mevcut RBAC/Auth sistemine JWT ile temiz biçimde bağlanır, birinci sınıf React bileşen kütüphanesi sunar ve tek bir Docker konteyneri ile self-hosted olarak kurulabilir.

**Kullanılacak Resmi Repolar ve Referanslar:**
- **Sunucu (SFU):** `https://github.com/livekit/livekit` (Self-hosted Docker veya LiveKit Cloud)
- **React & İstemci SDK:** `https://github.com/livekit/components-js` (`@livekit/components-react`) ve `livekit-client`
- **Referans Uygulama:** `https://meet.livekit.io` (`https://github.com/livekit-examples/meet`)

### 5.2 Kullanıcı Tanımı Olmadan Entegrasyon (JWT Token Mimarisi)

LiveKit kendi içinde `users` tablosu tutmaz. Kimlik doğrulama ve yetkilendirme tamamen mevcut backend (Laravel / Node.js) tarafından imzalanan kısa ömürlü (örn. 5–15 dakika) bir **JWT Access Token** ile yapılır:

- **`identity`:** Mevcut sistemdeki benzersiz kullanıcı kimliği (örn. `user_42` veya UUID).
- **`name`:** Arayüzde görünecek kullanıcı adı (örn. `"Ahmet Yılmaz"`).
- **`metadata`:** İsteğe bağlı JSON dizesi (avatar URL, kurumsal rol etiketi vb.).
- **`VideoGrant` Alanları:**
  - `room`: Kullanıcının bağlanmasına izin verilen kesin oda kimliği/slug'ı.
  - `roomJoin`: `true` (odaya katılma izni).
  - `canPublish`: Kullanıcının mikrofon/kamera/ekran paylaşımı yayınlayıp yayınlayamayacağı (dinleyici/izleyici rollerinde `false`).
  - `canPublishSources`: İzin verilen medya kaynaklarının ince taneli listesi (örn. `["microphone", "camera", "screen_share"]`).
  - `canSubscribe`: Diğer katılımcıların yayınlarını alma izni (`true`).
  - `roomAdmin`: Moderatör/yönetici rollerinde `true` (katılımcı susturma, çıkarma, oda yönetimi).

### 5.3 Public / Gizli Oda, RBAC ve Katılımcı Önizlemesi

- **Public Oda (`visibility = 'public'`):** Arayüzdeki sol oda listesinde oturum açmış herkese görünür. Kullanıcı odaya tıkladığında backend mevcut oturumu doğrular ve ilgili oda için JWT token üretir.
- **Gizli Oda (`visibility = 'private'`):** Yalnızca izinli rollere (`allowed_roles`) veya açıkça eklenmiş üyelere (`room_members`) listelenir. Yetkisiz bir kullanıcı oda URL'sini veya slug'ını bilip doğrudan token talep etse bile backend RBAC politikasını çalıştırır, **token üretmez ve HTTP `403 Forbidden` döner.**
- **Odaya Girmeden Aktif Katılımcıları Görme:** Discord'daki gibi ses kanallarının altında o an içeride kimlerin olduğunu göstermek için backend, LiveKit Server SDK üzerinden `RoomServiceClient.listParticipants(roomName)` çağrısını yapar (kısa süreli Redis önbelleği veya WebSocket/webhook senkronizasyonu ile istemciye sunar).

### 5.4 React Tarafında `iframe`'siz Arayüz ve Bağlantı Temizliği

Arayüz kesinlikle `iframe` kullanmadan doğrudan native React bileşenleriyle kurulur:

- **Temel SDK Bileşenleri & Hook'ları:**
  - `<LiveKitRoom serverUrl={VITE_LIVEKIT_URL} token={token} connect={Boolean(token)} onDisconnected={handleDisconnect}>`: Oda bağlantı yaşam döngüsünü yöneten ana kapsayıcı.
  - `useTracks([Track.Source.Camera, Track.Source.ScreenShare])`: Odadaki kamera ve ekran paylaşımı akışlarını reaktif olarak izler.
  - `useLocalParticipant()`: Yerel kullanıcının mikrofon, kamera ve ekran paylaşımı durumunu kontrol eder.
  - `<ParticipantTile />`: Her katılımcının video/ekran paylaşımı veya avatar kartını çizer.
  - `<RoomAudioRenderer />`: Uzak katılımcıların ses akışlarını tarayıcıda sorunsuz çalar.
- **Discord Benzeri 3 Bölgeli Yerleşim:**
  1. **Sol Panel (Kanallar & Katılımcılar):** Public/gizli ses, görüntü ve metin odaları ile `listParticipants` üzerinden gelen aktif katılımcı avatarları.
  2. **Orta / Sağ Sahne (Görüşme & İşbirliği):** Ekran paylaşımı (`Track.Source.ScreenShare`) başladığında paylaşımı ana sahneye sabitleyen, diğer katılımcıları şerit halinde gösteren sahne + açılır/kapanır yazışma & paylaşılan notlar çekmecesi.
  3. **Alt Kontrol Çubuğu:** Mikrofon aç/kapa, kamera aç/kapa, ekran paylaşımı başlat/durdur, cihaz seçimi ve odadan ayrıl butonları.
- **Bağlantı Temizliği Kuralı (Zorunlu):** Kullanıcı farklı bir odaya geçtiğinde veya "Ayrıl" butonuna bastığında önceki LiveKit bağlantısı `onDisconnected` geri çağrımıyla kapatılır, yerel medya track'leri (`stop()`) serbest bırakılır, `activeToken` ve `activeRoomId` state'leri sıfırlanır. `<LiveKitRoom key={activeRoomId}>` yaklaşımı ile eski oda oturumunun yeni odaya sızması engellenir.

### 5.5 UX/UI Tasarım Sistemi ve Standart Tasarım Kiti (`truncgil-uxigl`)

React tarafındaki tüm UX/UI geliştirme süreçlerinde kurumumuzun standart tasarım kiti olan **`truncgil-uxigl`** npm paketi (`https://uxigl.truncgil.com`) kullanılması **zorunludur**. Alternatif UI kütüphaneleri (MUI, Ant Design, Chakra UI vb.) eklenmez ve temel arayüz elemanları sıfırdan yazılmaz.

**Projede `truncgil-uxigl` Kullanım Haritası:**
- **Kurulum:** `npm install truncgil-uxigl` (dokümantasyon ve bileşen kataloğu: `https://uxigl.truncgil.com`).
- **Sol Kanal & Katılımcı Paneli:** Oda kategorileri, public/gizli kilit rozetleri (badge), aktif katılımcı etiketleri ve yeni oda oluşturma butonları `truncgil-uxigl` bileşenleri ve tasarım token'ları ile kurulur.
- **Oda Oluşturma, Yetkilendirme & Cihaz Ayarları:** Tüm formlar, input/select alanları, RBAC rol seçicileri, davet/1-1 arama modalları ve onay diyalogları `truncgil-uxigl` modal ve form bileşenleriyle geliştirilir.
- **Sağ Yazışma & Birlikte Çalışma Çekmecesi:** Açılır/kapanır drawer, sabitlenmiş not kartları, mesaj giriş alanı ve bildirim/toast uyarıları `truncgil-uxigl` üzerinden sağlanır.
- **Alt Medya Kontrol Çubuğu & Sahne Katmanı:** Mikrofon, kamera, ekran paylaşımı, ses ayarları ve ayrıl kontrolleri `truncgil-uxigl` buton/tooltip/durum stilleriyle; video/ses akışı ise doğrudan LiveKit SDK (`<LiveKitRoom>`, `<ParticipantTile>`, `<RoomAudioRenderer>`) ile birleştirilir.
- **Tema & Gömülebilirlik Uyumu:** `truncgil-uxigl` tasarım token'ları sayesinde uygulama hem **Standalone** modda hem de mevcut Truncgil React projelerine **Embedded** olarak gömüldüğünde görsel tutarlılığı (renk, tipografi, boşluk, karanlık/aydınlık tema) eksiksiz korur.

### 5.6 Altyapı, Ortam Değişkenleri ve Ağ Gereksinimleri

| Değişken | Konum | Açıklama |
| :--- | :--- | :--- |
| `VITE_LIVEKIT_URL` | Frontend (`.env`) | İstemcinin bağlanacağı TLS'li WebSocket adresi (örn. `wss://rtc.example.com`). |
| `LIVEKIT_API_KEY` | **Yalnızca Backend** | LiveKit sunucusu API anahtarı. Frontend paketine **asla** dahil edilmez. |
| `LIVEKIT_API_SECRET` | **Yalnızca Backend** | JWT imzalama gizli anahtarı. Frontend paketine **asla** dahil edilmez. |
| `LIVEKIT_HOST` | **Yalnızca Backend** | Backend'in `RoomServiceClient` ile LiveKit REST/Twirp API'sine erişeceği adres (örn. `http://livekit:7880`). |

**Self-Hosted Ağ & Güvenlik Notları:**
- Tarayıcıların mikrofon/kamera/ekran paylaşımı (`getUserMedia` / `getDisplayMedia`) izinlerini verebilmesi için hem web uygulaması hem LiveKit sinyalleşme ucu **HTTPS / `wss://` (TLS)** üzerinden servis edilmelidir.
- Sunucu güvenlik duvarında (firewall) LiveKit için sinyalleşme TCP portu (`7880` reverse proxy arkasında `443`), ICE/TCP yedek portu (`7881`) ve **WebRTC/UDP medya portları** (`7882/udp` veya `50000-60000/udp`) açık olmalıdır. Kısıtlı kurumsal ağlar için dahili TURN/TLS desteği yapılandırılır.

### 5.7 Sistem Mimarisi & JWT / RBAC Akış Diyagramı

```mermaid
flowchart TD
    User["Kullanıcı Tarayıcısı (React App - Embedded veya Standalone)"]
    HostAuth["Mevcut Uygulama Oturumu / RBAC veya Standalone Auth"]
    BackendAPI["Backend API (Laravel / Node.js)"]
    RBACCheck{"Oda Yetki Kontrolü (Public / Private RBAC)"}
    Forbidden["HTTP 403 Forbidden (Token Üretilmez)"]
    TokenGen["LiveKit JWT Token Üretici (LIVEKIT_API_KEY + SECRET)"]
    RoomSvc["RoomServiceClient (listParticipants / Moderate)"]
    DB[("PostgreSQL (Odalar, Üyeler, Mesajlar)")]
    Redis[("Redis (Presence Cache & LiveKit State)")]
    LiveKitSFU["LiveKit Server (WebRTC SFU - wss:// + UDP Medya)"]

    User -->|"1. Oda Listesi & Aktif Katılımcılar"| BackendAPI
    BackendAPI --> DB
    BackendAPI --> RoomSvc
    RoomSvc --> LiveKitSFU
    RoomSvc --> Redis

    User -->|"2. Odaya Katılma İsteği (room_slug)"| BackendAPI
    BackendAPI --> HostAuth
    HostAuth --> RBACCheck
    RBACCheck -->|"Yetkisiz Gizli Oda"| Forbidden
    RBACCheck -->|"Yetkili (identity, name, VideoGrant)"| TokenGen
    TokenGen -->|"3. Kısa Ömürlü JWT Token"| User

    User -->|"4. Native LiveKitRoom Bağlantısı (wss:// + WebRTC UDP)"| LiveKitSFU
    LiveKitSFU <-->|"5. Ses / Görüntü / ScreenShare / DataChannel"| User
```

### 5.8 Çift Mod (Embedded & Standalone) ve Oda Yaşam Döngüsü Diyagramı

```mermaid
flowchart TD
    Entry["Uygulama Başlatma"]
    ModeCheck{"Çalışma Modu Seçimi"}
    Standalone["Standalone Mod (Bağımsız URL + Login Ekranı)"]
    Embedded["Embedded Mod (Host React Uygulaması - iframe Yok)"]
    AuthAdapter["Auth & RBAC Adapter Arayüzü"]
    Sidebar["Sol Panel: Public/Gizli Odalar + Aktif Katılımcılar"]
    JoinAction["Oda Seçimi / 1-1 Çağrı Başlatma"]
    CleanupPrev["Önceki Odayı Kapat (onDisconnected + State Sıfırlama)"]
    FetchToken["Backend'den JWT Token Al (POST /api/rooms/:slug/token)"]
    ConnectLK["LiveKitRoom Bağlan (useTracks + RoomAudioRenderer)"]
    Stage["Görüşme Sahnesi (ScreenShare Spotlight + ParticipantTile + Chat)"]
    Leave["Ayrıl veya Oda Değiştir"]

    Entry --> ModeCheck
    ModeCheck -->|"Bağımsız Uygulama"| Standalone
    ModeCheck -->|"Host Projeye Gömülü"| Embedded
    Standalone --> AuthAdapter
    Embedded --> AuthAdapter
    AuthAdapter --> Sidebar
    Sidebar --> JoinAction
    JoinAction --> CleanupPrev
    CleanupPrev --> FetchToken
    FetchToken --> ConnectLK
    ConnectLK --> Stage
    Stage --> Leave
    Leave --> CleanupPrev
```

### 5.9 Temel Veri Modeli ve API Uç Noktaları

**Veritabanı Tabloları:**
- `rooms`: `id`, `slug` (unique), `name`, `type` (`voice_video` | `text` | `p2p`), `visibility` (`public` | `private`), `allowed_roles` (JSON), `created_by`, `created_at`
- `room_members`: `id`, `room_id`, `external_user_id`, `role` (`admin` | `moderator` | `member`), `created_at`
- `room_messages`: `id`, `room_id`, `sender_id`, `sender_name`, `content`, `is_pinned`, `created_at`

**Temel REST API Uç Noktaları:**
- `GET /api/workspace/rooms` — Kullanıcının yetkili olduğu public + gizli odaları ve `RoomServiceClient.listParticipants` özetini döner.
- `POST /api/workspace/rooms` — Yeni public/gizli oda veya 1-1 P2P odası oluşturur.
- `POST /api/workspace/rooms/{slug}/token` — RBAC kontrolü sonrası LiveKit JWT Access Token döner (yetkisizse `403`).
- `POST /api/workspace/rooms/{slug}/moderate` — `roomAdmin` yetkisiyle katılımcı susturma / çıkarma işlemini LiveKit `RoomServiceClient` üzerinden yürütür.
- `GET / POST /api/workspace/rooms/{slug}/messages` — Oda içi yazışma geçmişi ve yeni mesaj gönderimi.

## 6. Ekip Rolleri & Sprint Yol Haritası

**Ekip Yapısı (5 Stajyer):**
- **Frontend / React Developer (2 kişi):** Discord benzeri `iframe`'siz React arayüzü, `@livekit/components-react` entegrasyonu, ekran paylaşımı odaklı sahne, yazışma paneli, Embedded/Standalone paketleme.
- **Backend / Entegrasyon Developer (2 kişi):** Oda CRUD, RBAC politika katmanı, LiveKit JWT Token servisi, `RoomServiceClient` katılımcı önizleme & moderasyon API'leri, `AuthAdapter` soyutlaması.
- **Altyapı / DevOps & QA Engineer (1 kişi):** Docker Compose (LiveKit + Redis + Caddy/Nginx TLS), WebRTC UDP/TURN ağ doğrulaması, CI test hattı ve Playwright çoklu kullanıcı E2E testleri.

**8 Haftalık Sprint Planı:**
- **Sprint 1 (Hafta 1–2) — Altyapı & Çekirdek API:** Docker Compose ile LiveKit + Redis kurulumu, veritabanı şeması, RBAC oda listeleme ve JWT Access Token endpoint'inin test edilmesi.
- **Sprint 2 (Hafta 3–4) — Native React Sahnesi & Oda Akışı:** `iframe`'siz `<LiveKitRoom>` entegrasyonu, 3 bölgeli Discord yerleşimi, `listParticipants` önizlemesi ve `onDisconnected` bağlantı temizliği.
- **Sprint 3 (Hafta 5–6) — Ekran Paylaşımı, Yazışma & P2P:** `Track.Source.ScreenShare` spotlight modu, gerçek zamanlı oda sohbeti, sabitlenmiş çalışma notları, 1-1 gizli görüşme ve `roomAdmin` moderasyon.
- **Sprint 4 (Hafta 7–8) — Çift Mod Entegrasyonu, Sertleştirme & Demo:** Standalone login modu + örnek host React uygulamasına gömülü SDK entegrasyonu, Playwright E2E testleri, güvenlik denetimi ve canlı demo.

## 7. Mimari İlkeler, Kod Kalitesi & Test Planı (Zorunlu)

### 7.1 SOLID Prensipleri (Projeye Özel Uygulama)
- **Single Responsibility (SRP):** LiveKit token üretimi (`LiveKitTokenService`), oda erişim kontrolü (`RoomAccessPolicy`), aktif katılımcı sorgulama (`LiveKitPresenceService`) ve React medya kontrolleri (`MediaControlBar`) tek bir sorumluluğa sahip ayrı sınıflar/bileşenler olarak tasarlanır.
- **Open/Closed (OCP):** Yeni oda türleri (örn. `stage` / webinar) veya yeni kimlik doğrulama sağlayıcıları (`SanctumAuthAdapter`, `JwtHostAuthAdapter`, `StandaloneAuthAdapter`) mevcut çekirdek kodu değiştirmeden yeni sınıf/adapter eklenerek genişletilir.
- **Liskov Substitution (LSP):** Tüm `AuthContextResolverInterface` ve `RoomVisibilityPolicyInterface` implementasyonları birbirinin yerine sorunsuz geçebilir ve aynı sözleşmeyi (`AuthenticatedUser` DTO veya `403` fırlatma) garanti eder.
- **Interface Segregation (ISP):** Token üreticisi sadece `RoomGrantCalculator` arayüzüne, önizleme servisi sadece `ParticipantLister` arayüzüne bağımlı olur; monolitik bir `LiveKitManagerInterface` yazılmaz.
- **Dependency Inversion (DIP):** İş mantığı katmanı doğrudan `livekit-server-sdk` veya belirli bir veritabanı ORM'ine değil, soyut portlara (`LiveKitGatewayInterface`, `RoomRepositoryInterface`) bağımlıdır; böylece birim testlerde kolayca mock'lanır.

### 7.2 Clean Architecture Katman Ayrımı
Bağımlılık yönü her zaman dıştan içe doğrudur (`Presentation → Application → Domain ← Infrastructure`):
- **Domain:** `Room`, `RoomMember`, `VideoGrantSpec`, `AccessDecision` varlıkları ve politika kuralları (framework/SDK bağımsız).
- **Application:** `IssueRoomTokenUseCase`, `ListAccessibleRoomsUseCase`, `ModerateParticipantUseCase`.
- **Infrastructure:** `LiveKitSdkGateway` (JWT imzalama + `RoomServiceClient`), `EloquentRoomRepository` / `PrismaRoomRepository`, `RedisPresenceCache`.
- **Presentation:** REST Controller'lar ve Frontend `src/features/workspace/` altındaki ince orchestrator sayfalar ile sunum bileşenleri.

### 7.3 Modülerlik & Dosya Boyutu Kuralları
- **God-file yasağı:** Tek bir bileşen, hook veya servis dosyası **~200–300 satırı** aşmamalıdır.
- **Frontend Feature Yapısı:** `src/features/workspace/` altında `types.ts`, `constants.ts`, `utils/`, `hooks/` (`useRoomConnection`, `useRoomList`, `useScreenShareSpotlight`), `components/` (`RoomSidebar`, `CallStage`, `ScreenShareView`, `ChatDrawer`, `MediaControlBar`) şeklinde ayrıştırılır. Sayfa bileşenleri (`src/pages/`) yalnızca ~80–150 satırlık ince orchestrator olmalıdır.

### 7.4 Test Stratejisi & Kapsama Hedefleri
- **Unit Testler (Hedef: çekirdek domain/servislerde ≥ %80):**
  - `VideoGrant` üretimi (`canPublish`, `canPublishSources`, `roomAdmin` rol matrisi).
  - Public/gizli oda RBAC kuralları ve yetkisiz erişimde `403` doğrulaması.
  - Frontend state temizliği ve ekran paylaşımı layout seçici pure yardımcı fonksiyonları.
- **Integration Testler:**
  - `POST /api/workspace/rooms/{slug}/token` uç noktasının geçerli JWT dönmesi ve gizli odada yetkisiz kullanıcıya `403` dönmesi.
  - `RoomServiceClient.listParticipants` yanıtının Redis önbelleğiyle birlikte oda listesine işlenmesi.
- **E2E Testler (Playwright):**
  - İki farklı tarayıcı oturumuyla (sahte medya bayrakları `--use-fake-device-for-media-stream`) aynı public odaya katılma, ekran paylaşımı açma, mesaj gönderme, başka odaya geçerken eski bağlantının koptuğunu doğrulama ve gizli oda `403` senaryosu.

## 8. Başarı Kriterleri (Definition of Done)

- [ ] Docker Compose tek komutla (`docker compose up -d`) LiveKit SFU, Redis, Backend ve Frontend'i `wss://` destekli çalışır hale getirir.
- [ ] Frontend derlemesinde (`dist/`) `LIVEKIT_API_SECRET` veya `LIVEKIT_API_KEY` bulunmadığı otomatik tarama ile doğrulanır.
- [ ] `iframe` kullanılmadan, örnek bir host React uygulamasına `<LiveKitWorkspace>` olarak gömülüp host uygulamanın mevcut oturumuyla çalışır; ayrıca bağımsız URL'den login ile kullanılabilir.
- [ ] Yetkisiz bir kullanıcının gizli oda URL'sine veya token endpoint'ine erişim denemesi istisnasız `403` ile reddedilir.
- [ ] Oda geçişlerinde ve çıkışta hayalet ses/video bağlantısı kalmadığı Playwright E2E testiyle doğrulanır.
- [ ] React tarafındaki tüm UX/UI bileşenlerinin standart tasarım kitimiz **`truncgil-uxigl`** (`https://uxigl.truncgil.com`) ile geliştirildiği ve harici rakip UI kütüphanesi eklenmediği doğrulanır.
- [ ] Tüm PR'lar code review'dan geçmiş, SOLID/Clean Architecture/modülerlik sınırlarına uyulmuş, tüm Unit/Integration/E2E testleri yeşil geçmiş ve kurulum `README.md` + canlı demo videosu teslim edilmiş olmalıdır.