# AGENTS.md — Livacord Mühendislik ve Geliştirici Anayasası

Bu dosya, **Livacord** deposunda çalışan tüm geliştiriciler (stajyerler, mentorlar, çekirdek ekip) ve yapay zeka ajanları için **bağlayıcı mühendislik anayasasıdır**. Projede yapılan her tasarım, kodlama, refactoring, test ve commit işlemi bu kurallara uymak zorundadır.

---

## 1. Semantic & Atomic Commit Kuralları (Zorunlu)

Her mantıksal geliştirme adımı **tek bir amaca hizmet eden atomik bir commit** olarak kaydedilir. Birbirinden bağımsız değişiklikler (ör. dokümantasyon + yeni özellik + stil düzeltmesi) asla tek commit içinde birleştirilmez.

### Commit Mesaj Formatı (Conventional Commits)

```text
<type>(<scope>): <kısa, emir kipinde açıklama>
```

**İzin Verilen Tipler (`type`):**
- `feat`: Yeni kullanıcı özelliği veya yetenek
- `fix`: Hata düzeltmesi
- `refactor`: Davranışı değiştirmeyen mimari/kod iyileştirmesi
- `docs`: Dokümantasyon, PRD, mockup veya `AGENTS.md` güncellemeleri
- `style`: Yalnızca görsel/stil veya formatlama değişiklikleri
- `test`: Unit, integration veya Playwright E2E test ekleme/güncelleme
- `chore`: Bağımlılık, build, Vite/Docker/konfigürasyon işleri
- `perf`: Performans veya medya/WebRTC optimizasyonu
- `ci`: CI/CD pipeline ve otomasyon değişiklikleri

**Örnek Semantic Atomic Commit'ler:**
- `feat(workspace): add ScreenShare spotlight layout selector`
- `fix(rbac): return HTTP 403 when unauthorized user requests private room token`
- `refactor(landing): split global stylesheet into modular base, layout, and sections files`
- `docs(mockup): add Nano Banana UI mockups and design catalog`
- `test(token): add VideoGrant role matrix unit tests`

**Atomiklik Kuralları:**
1. Her commit tek başına derlenebilir (`tsc` / `build` yeşil) olmalıdır.
2. Her görev/alt-özellik tamamlandığında bekletilmeden atomik commit atılır.
3. Çalışma dalları `feature/<konu>`, `fix/<konu>` veya `docs/<konu>` formatında açılır; ekip akışında `main` dalına PR ve Code Review ile birleştirilir.

---

## 2. SOLID Prensipleri (Zorunlu)

Projede yazılan her sınıf, modül, React bileşeni ve custom hook aşağıdaki 5 prensibe uymak zorundadır:

1. **Single Responsibility Principle (SRP):**
   - Her dosya, sınıf, hook ve bileşen **yalnızca tek bir sorumluluğa** sahip olmalıdır.
   - Örnek: Token üretimi (`LiveKitTokenService`), oda erişim politikası (`RoomAccessPolicy`), katılımcı önizleme (`LiveKitPresenceService`), medya kontrol çubuğu (`MediaControlBar`) ve tema saklama (`BrowserThemeStorage`) ayrı modüllerdir.
2. **Open/Closed Principle (OCP):**
   - Sistem genişletmeye açık, mevcut çekirdek kodu değiştirmeye kapalı olmalıdır.
   - Yeni oda türleri (`stage`, `webinar`), yeni kimlik doğrulama adaptörleri (`SanctumAuthAdapter`, `JwtHostAuthAdapter`, `StandaloneAuthAdapter`) veya yeni veri kaynakları mevcut çekirdeği bozmadan yeni implementasyon eklenerek genişletilir.
3. **Liskov Substitution Principle (LSP):**
   - Aynı arayüzü/portu uygulayan tüm sınıflar (ör. `AuthContextResolverInterface`, `ThemeStoragePort`, `LandingContentRepository`) birbirinin yerine sorunsuz geçebilmeli ve aynı sözleşmeyi garanti etmelidir.
4. **Interface Segregation Principle (ISP):**
   - Monolitik, şişkin arayüzler yazılmaz. Her tüketici yalnızca ihtiyaç duyduğu küçük ve odaklı port arayüzüne bağımlı olur (`ClipboardPort`, `ThemeStoragePort`, `RoomGrantCalculator`, `ParticipantLister`).
5. **Dependency Inversion Principle (DIP):**
   - Üst seviye iş mantığı (`Application` / `Domain`) asla somut alt seviye kütüphanelere (ORM, `localStorage`, `livekit-server-sdk`, HTTP istemcisi) doğrudan bağımlı olmaz; soyut **port** arayüzlerine bağımlı olur. Somut bağlamalar Composition Root / DI konteynerinde (`infrastructure/di/`) yapılır.

---

## 3. Clean Architecture Katman Ayrımı (Zorunlu)

Bağımlılık yönü **her zaman dıştan içe doğrudur**:

```text
Presentation  ──▶  Application  ──▶  Domain  ◀──  Infrastructure
```

- **`domain/` (Çekirdek):** Varlıklar (`entities`), değer nesneleri (`valueObjects`), iş kuralları (`policies`) ve port arayüzleri (`ports`). **React, Express, Laravel, LiveKit SDK veya tarayıcı API'lerine kesinlikle bağımlı olamaz.**
- **`application/` (Kullanım Senaryoları):** Tek sorumluluklu `UseCase` sınıfları ve DTO'lar. Yalnızca `domain/` katmanını import eder.
- **`infrastructure/` (Adaptörler & DI):** Veritabanı depoları, LiveKit SDK gateway, Redis önbellek, tarayıcı storage/clipboard adaptörleri ve bağımlılık enjeksiyon konteyneri (`di/container`). `domain/ports/` arayüzlerini implemente eder.
- **`presentation/` (Arayüz & HTTP):** REST controller'lar, ince React sayfa orchestrator'ları (`pages/`), modüler bileşenler (`components/`), custom hook'lar (`hooks/`) ve tasarım token/stilleri (`styles/`).

---

## 4. Modülerlik ve Maksimum 300 Satır Kuralı (Zorunlu)

- **Maksimum Dosya Boyutu:** Hiçbir kaynak kod veya stil dosyası (`.ts`, `.tsx`, `.js`, `.jsx`, `.css`, `.go`, `.php`) **300 satırı aşamaz**.
- **God-File Yasağı:** 300 satır sınırına yaklaşan (~220+ satır) herhangi bir dosya vakit kaybetmeden alt bileşenlere, yardımcı fonksiyonlara, hook'lara veya modüler stil dosyalarına bölünür.
- **İnce Orchestrator Sayfalar:** `pages/` altındaki sayfa bileşenleri yalnızca katmanları ve alt bileşenleri birleştiren **~40–150 satırlık** ince orchestrator'lar olmalıdır; iş mantığı barındırmaz.
- **Feature-Based Modülerlik:** Frontend özellikleri `components/`, `hooks/`, `styles/`, `utils/` şeklinde küçük ve yeniden kullanılabilir parçalara ayrılır.

---

## 5. Livacord Projesi Değişmez Kuralları

Bu kurallar [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) gereksinim kılavuzundan türetilmiştir ve esnetilemez:

1. **`iframe` Yasağı:** Gömülü (`Embedded`) ve bağımsız (`Standalone`) modların tamamı native React bileşenleriyle (`@livekit/components-react` + `livekit-client`) geliştirilir; `iframe` kullanılmaz.
2. **Standart Tasarım Kiti (`truncgil-uxigl`):** Uygulama arayüzünde kurum standardı **`truncgil-uxigl`** (`https://uxigl.truncgil.com`) kullanılır; rakip UI kütüphaneleri (MUI, Ant Design, Chakra UI vb.) eklenmez.
3. **Sıfır İstemci Sırrı & RBAC Güvenliği:**
   - `LIVEKIT_API_KEY` ve `LIVEKIT_API_SECRET` yalnızca backend ortamında bulunur; frontend derlemesine (`dist/`) asla sızmaz.
   - Gizli (`private`) odalara yetkisiz erişim veya token talebi istisnasız **HTTP `403 Forbidden`** ile reddedilir.
4. **Temiz Bağlantı Yaşam Döngüsü:** Oda değiştirme ve çıkış işlemlerinde `onDisconnected` tetiklenir, medya track'leri serbest bırakılır ve `activeToken` / `activeRoomId` state'leri tamamen sıfırlanır.
5. **Test & Doğrulama:** Çekirdek `domain/` ve `application/` servislerinde **≥ %80 birim test** kapsaması hedeflenir; her değişiklikten sonra tip kontrolü (`tsc`) ve build doğrulaması yapılır.

---

## 6. Code Review İletişim ve Yönetici Üslubu (Zorunlu)

Bu depodaki tüm PR code review yorumları (insan veya yapay zeka ajanı fark etmeksizin) **destekleyici, motive edici, içten ve yapıcı bir yönetici/mentor üslubuyla** yazılır:

1. **İsimle Hitap Et:** PR sahibine mutlaka **kendi adıyla** (GitHub profil/gerçek adı, örn. *"Eline sağlık Utku"*, *"Harikasın Ceyhun"*) hitap ederek başla.
2. **Emeği Takdir Et ve Motive Et:** Teknik değerlendirmeye geçmeden önce ve kapanışta içten bir şekilde teşekkür et (*"Eline sağlık"*, *"Harikasın"*, *"Çok temiz düşünmüşsün"* vb.) ve özellikle iyi yapılan noktaları öne çıkar.
3. **Yapıcı ve Geliştirici Dil:** Eksik veya iyileştirme gereken noktaları asla yargılayıcı/robotik bir dille değil; yol gösterici, ekip ruhunu güçlendiren ve birlikte daha iyisini hedefleyen bir mentor tonuyla aktar.
4. **Netlikten Ödün Verme:** Samimi ve sıcak üslup, teknik titizliği azaltmaz; `🔴 [blocking]`, `🟡 [important]`, `🟢 [nit]`, `💡 [suggestion]`, `🎉 [praise]` etiketleri ve somut çözüm önerileri aynı netlikle korunur.

