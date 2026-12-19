# Livacord — UI/UX Mockup Tasarımları (Dark & Light Mode)

Bu klasör, [docs/REQUIREMENTS.md](../REQUIREMENTS.md) gereksinim kılavuzu ve [docs/logo/](../logo/) altındaki kurumsal marka varlıkları (`livacord-colored.png`, `livacord-amblem.png`, `livacord-maskod.png`) baz alınarak **Nano Banana** ile hem **Dark Mode** hem **Light Mode** olarak üretilmiş 10 yüksek çözünürlüklü ekran tasarımını içerir.

Tüm ekranlar, geliştirme sürecinde standart tasarım kitimiz **`truncgil-uxigl`** (`https://uxigl.truncgil.com`) ve `@livekit/components-react` ile native React bileşenleri olarak uygulanacak şekilde kurgulanmıştır.

---

## Marka Renk Paleti (Logolardan Türetilmiştir)

| Token | Hex | Kullanım Alanı |
| :--- | :--- | :--- |
| **Electric Cyan** | `#00E5FF` / `#05B3FA` | Aktif konuşmacı halkası, ekran paylaşımı vurgusu, birincil etkileşim |
| **Vivid Royal Blue** | `#1D6BFF` | Marka gradyan geçişi, aktif kanal ve odak durumları |
| **Hot Magenta** | `#FF2E7E` | `CANLI` (Live) göstergesi, ekran paylaşımı/uyarı rozetleri |
| **Electric Violet** | `#8B2CF5` | Gizli Oda (`RBAC`), `roomAdmin` moderasyon rozetleri |
| **Dark Obsidian** | `#0A0D16` / `#111626` | Karanlık tema yüzeyleri |
| **Crisp Cool White** | `#F3F6FC` / `#FFFFFF` | Aydınlık tema yüzeyleri |

---

## Ekran Kataloğu (Dark & Light Çiftleri)

### 1. Standalone Giriş & Karşılama Ekranı (`FR-10`)
- **Dark:** [01-login-standalone.jpg](./01-login-standalone.jpg) · **Light:** [01-login-standalone-light.jpg](./01-login-standalone-light.jpg)

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Standalone Giriş Dark](./01-login-standalone.jpg) | ![Standalone Giriş Light](./01-login-standalone-light.jpg) |

---

### 2. Ana Çalışma Alanı — Ekran Paylaşımı Sahnesi (`FR-03`, `FR-04`, `FR-05`, `FR-06`, `FR-08`)
- **Dark:** [02-workspace-screenshare-stage.jpg](./02-workspace-screenshare-stage.jpg) · **Light:** [02-workspace-screenshare-stage-light.jpg](./02-workspace-screenshare-stage-light.jpg)

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Ana Çalışma Alanı Dark](./02-workspace-screenshare-stage.jpg) | ![Ana Çalışma Alanı Light](./02-workspace-screenshare-stage-light.jpg) |

---

### 3. Sesli/Görüntülü Grid, 1-1 P2P & Moderasyon (`FR-05`, `FR-09`, `FR-11`)
- **Dark:** [03-voice-grid-p2p-moderation.jpg](./03-voice-grid-p2p-moderation.jpg) · **Light:** [03-voice-grid-p2p-moderation-light.jpg](./03-voice-grid-p2p-moderation-light.jpg)

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Grid ve Moderasyon Dark](./03-voice-grid-p2p-moderation.jpg) | ![Grid ve Moderasyon Light](./03-voice-grid-p2p-moderation-light.jpg) |

---

### 4. Gömülü Mod — Native Host Portal Entegrasyonu (`FR-02`, `FR-10`)
- **Dark:** [04-embedded-host-mode-dark.jpg](./04-embedded-host-mode-dark.jpg) · **Light:** [04-embedded-host-mode.jpg](./04-embedded-host-mode.jpg)

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Gömülü Mod Dark](./04-embedded-host-mode-dark.jpg) | ![Gömülü Mod Light](./04-embedded-host-mode.jpg) |

---

### 5. RBAC Oda Oluşturma Modalı & HTTP 403 Ekranı (`FR-03`, `FR-11`)
- **Dark:** [05-rbac-modals-and-403.jpg](./05-rbac-modals-and-403.jpg) · **Light:** [05-rbac-modals-and-403-light.jpg](./05-rbac-modals-and-403-light.jpg)

| Dark Mode | Light Mode |
| :---: | :---: |
| ![RBAC ve 403 Dark](./05-rbac-modals-and-403.jpg) | ![RBAC ve 403 Light](./05-rbac-modals-and-403-light.jpg) |
