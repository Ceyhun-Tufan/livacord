# Livacord — UI/UX Mockup Tasarımları

Bu klasör, [docs/REQUIREMENTS.md](../REQUIREMENTS.md) gereksinim kılavuzu ve [docs/logo/](../logo/) altındaki kurumsal marka varlıkları (`livacord-colored.png`, `livacord-amblem.png`, `livacord-maskod.png`) baz alınarak **Nano Banana** ile üretilmiş yüksek çözünürlüklü ekran tasarımlarını içerir.

Tüm ekranlar, geliştirme sürecinde standart tasarım kitimiz **`truncgil-uxigl`** (`https://uxigl.truncgil.com`) ve `@livekit/components-react` ile `iframe` kullanmadan uygulanacak şekilde kurgulanmıştır.

---

## Marka Renk Paleti (Logolardan Türetilmiştir)

| Token | Hex | Kullanım Alanı |
| :--- | :--- | :--- |
| **Electric Cyan** | `#00E5FF` / `#05B3FA` | Aktif konuşmacı halkası, ekran paylaşımı vurgusu, birincil etkileşim |
| **Vivid Royal Blue** | `#1D6BFF` | Marka gradyan geçişi, aktif kanal ve odak durumları |
| **Hot Magenta** | `#FF2E7E` | `CANLI` (Live) göstergesi, ekran paylaşımı/uyarı rozetleri |
| **Electric Violet** | `#8B2CF5` | Gizli Oda (`RBAC`), `roomAdmin` moderasyon rozetleri |
| **Dark Obsidian** | `#0A0D16` / `#111626` | Standalone varsayılan karanlık tema yüzeyleri |
| **Crisp Cool White** | `#F3F6FC` / `#FFFFFF` | Gömülü Mod (Embedded) aydınlık tema yüzeyleri |

---

## Ekran Kataloğu ve PRD Eşleşmesi

### 1. Standalone Giriş & Karşılama Ekranı
- **Dosya:** [01-login-standalone.jpg](./01-login-standalone.jpg)
- **İlgili Gereksinimler:** `FR-10` (Standalone Mod & `StandaloneAuthAdapter`)
- **Öne Çıkanlar:** Livacord renkli logo ve 3B robot maskot, LiveKit SFU & RBAC özellik kartları, glassmorphic giriş formu, Truncgil SSO / GitHub Auth ve davet bağlantısıyla hızlı katılım alanı.

![Standalone Giriş & Karşılama](./01-login-standalone.jpg)

---

### 2. Ana Çalışma Alanı — Ekran Paylaşımı Odaklı Görüşme Sahnesi
- **Dosya:** [02-workspace-screenshare-stage.jpg](./02-workspace-screenshare-stage.jpg)
- **İlgili Gereksinimler:** `FR-03`, `FR-04`, `FR-05`, `FR-06`, `FR-08`
- **Öne Çıkanlar:**
  - Sol çalışma alanı şeridi (`livacord-amblem.png`) ve kanal paneli (`livacord-colored.png`).
  - Odaya girmeden aktif katılımcı önizlemesi (`RoomServiceClient.listParticipants`).
  - Public & Gizli (RBAC kilitli) odalar + 1-1 Özel Görüşmeler.
  - `Track.Source.ScreenShare` spotlight sahnesi, 4 katılımcılı video şeridi, alt medya kontrol çubuğu ve açılır/kapanır **Sohbet & Sabitlenmiş Çalışma Notu** çekmecesi.

![Ana Çalışma Alanı — Ekran Paylaşımı Sahnesi](./02-workspace-screenshare-stage.jpg)

---

### 3. Sesli/Görüntülü Grid Sahnesi, 1-1 P2P & Moderasyon
- **Dosya:** [03-voice-grid-p2p-moderation.jpg](./03-voice-grid-p2p-moderation.jpg)
- **İlgili Gereksinimler:** `FR-05`, `FR-09`, `FR-11`
- **Öne Çıkanlar:** Ekran paylaşımı kapalıyken 2×3 katılımcı video/avatar ızgarası, konuşan kullanıcıda cyan parlayan çerçeve, `roomAdmin` moderasyon menüsü (*Katılımcıyı Sustur*, *Kamerayı Kapat*, *Odayı Kilitle*, *Odadan Çıkar*), 1-1 P2P çağrı listesi ve sağda **Cihaz & Ses Ayarları** paneli.

![Sesli/Görüntülü Grid Sahnesi & Moderasyon](./03-voice-grid-p2p-moderation.jpg)

---

### 4. Gömülü Mod (Embedded React SDK — `iframe`'siz)
- **Dosya:** [04-embedded-host-mode.jpg](./04-embedded-host-mode.jpg)
- **İlgili Gereksinimler:** `FR-02`, `FR-10`
- **Öne Çıkanlar:** Mevcut bir ev sahibi uygulamaya (*Truncgil Stajyer Portalı*) `iframe` ve ikinci kullanıcı girişi olmadan doğrudan native `<LiveKitWorkspace>` bileşeni olarak gömülen, host uygulamanın aydınlık temasına ve RBAC oturumuna tam uyumlu görünüm.

![Gömülü Mod — Truncgil Stajyer Portalı](./04-embedded-host-mode.jpg)

---

### 5. RBAC Oda Oluşturma Modalı & HTTP 403 Yetkisiz Erişim Ekranı
- **Dosya:** [05-rbac-modals-and-403.jpg](./05-rbac-modals-and-403.jpg)
- **İlgili Gereksinimler:** `FR-03`, `FR-11`
- **Öne Çıkanlar:**
  - **Sol:** Public / Gizli (`RBAC`) görünürlük seçimi, oda türü (`Ses & Görüntü`, `Metin`, `1-1 P2P`) ve yetkili rol seçicisi içeren *Yeni Oda Oluştur* modalı.
  - **Sağ:** Yetkisiz gizli oda erişiminde backend'in JWT token üretmeden döndüğü `HTTP 403 Forbidden` ekranı (Livacord maskotlu).

![RBAC Modallar ve 403 Ekranı](./05-rbac-modals-and-403.jpg)
