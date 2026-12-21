# Contributing to Livacord

Thank you for your interest in contributing to **Livacord**! We follow an **Issue-First, Pull-Request-Driven** open-source workflow backed by our public Kanban board.

- **Public Kanban Board:** [Livacord Kanban Board](https://github.com/users/umitunc/projects/2)
- **Engineering Constitution:** [AGENTS.md](AGENTS.md)
- **Product Requirements (PRD):** [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)

---

## 1. How to Claim an Issue (Self-Assign)

1. Browse open, unassigned issues on the [Issues tab](https://github.com/umitunc/livacord/issues) or the [Livacord Kanban Board](https://github.com/users/umitunc/projects/2) (`Todo` column).
2. Comment **`/assign`** (or `/claim`) on the issue you want to work on.
   - Our GitHub Action will automatically assign the issue to you.
   - To keep tasks moving fairly, each contributor can hold up to **2 active open issues** at a time.
3. If your plans change and you can no longer work on the issue, comment **`/unassign`** so another contributor can pick it up.

---

## 2. Branching & Pull Request Workflow

1. **Fork** the repository (or create a branch if you have collaborator access).
2. Create a dedicated branch from `main`:
   - `feature/<topic>` — new feature
   - `fix/<topic>` — bug fix
   - `docs/<topic>` — documentation update
   - `chore/<topic>` — tooling, config, or build work
3. Follow **Semantic Atomic Commits** (Conventional Commits):
   - `<type>(<scope>): <short imperative English summary>`
   - Examples: `feat(rbac): return HTTP 403 for unauthorized private room token`, `test(stage): add ScreenShare spotlight selector unit tests`
4. Open a **Pull Request** targeting `main` and include **`Closes #<issue-number>`** in the PR description.
   - Linking the issue automatically moves the card on the Kanban board to **In Review** when opened and **Done** when merged.

---

## 3. Engineering Standards (Required)

Before opening a PR, verify your changes meet [AGENTS.md](AGENTS.md):

- **Clean Architecture & SOLID:** Keep dependencies pointing inward (`presentation → application → domain ← infrastructure`).
- **300-Line File Limit:** No source or stylesheet file (`.ts`, `.tsx`, `.css`, etc.) may exceed **300 lines**.
- **UI Kit (`truncgil-uxigl`):** Frontend UI must use `truncgil-uxigl` only (no MUI, Ant Design, Chakra UI, or `iframe`).
- **Zero Client Secrets:** `LIVEKIT_API_KEY` and `LIVEKIT_API_SECRET` must exist strictly on the backend and never enter frontend builds (`dist/`).
- **Tests & Checks:** Ensure `tsc`, linter, and tests pass before requesting review.

---

# Livacord'a Katkıda Bulunma Rehberi (Türkçe)

**Livacord** projesine katkıda bulunmak istediğin için teşekkürler! Açık kaynak geliştirme sürecimizi herkese açık Kanban panomuzla desteklenen **Issue-First, Pull-Request-Driven** akışıyla yürütüyoruz.

- **Herkese Açık Kanban Panosu:** [Livacord Kanban Board](https://github.com/users/umitunc/projects/2)
- **Mühendislik Anayasası:** [AGENTS.md](AGENTS.md)
- **Proje Gereksinim Kılavuzu (PRD):** [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)

---

## 1. Issue Üstlenme (Self-Assign)

1. [Issues sekmesi](https://github.com/umitunc/livacord/issues) veya [Livacord Kanban Board](https://github.com/users/umitunc/projects/2) (`Todo` sütunu) üzerinden açık ve henüz kimseye atanmamış bir issue seç.
2. Çalışmak istediğin issue'nun altına **`/assign`** (veya `/claim`) yorumunu yaz.
   - GitHub Actions otomasyonu issue'yu otomatik olarak sana atayacaktır.
   - Görevlerin adil ve hızlı ilerlemesi için her katkıcı aynı anda en fazla **2 açık issue** üstlenebilir.
3. Planların değişir ve issue üzerinde çalışamayacak olursan **`/unassign`** yorumuyla görevi diğer katkıcılar için serbest bırakabilirsin.

---

## 2. Branch ve Pull Request Akışı

1. Depoyu **Fork** et (veya repo erişimin varsa doğrudan branch aç).
2. `main` dalından konuya uygun bir branch oluştur:
   - `feature/<konu>` — yeni özellik
   - `fix/<konu>` — hata düzeltmesi
   - `docs/<konu>` — dokümantasyon güncellemesi
   - `chore/<konu>` — altyapı, yapılandırma veya derleme işleri
3. **Semantic Atomic Commits** (Conventional Commits) formatına uy:
   - `<type>(<scope>): <kısa, emir kipinde İngilizce açıklama>`
   - Örnekler: `feat(rbac): return HTTP 403 for unauthorized private room token`, `test(stage): add ScreenShare spotlight selector unit tests`
4. `main` dalına hedefleyen bir **Pull Request** aç ve PR açıklamasına **`Closes #<issue-no>`** satırını ekle.
   - Issue bağlantısı sayesinde PR açıldığında Kanban kartı otomatik olarak **In Review**, merge edildiğinde **Done** sütununa taşınır.

---

## 3. Mühendislik Standartları (Zorunlu)

PR açmadan önce değişikliklerinin [AGENTS.md](AGENTS.md) kurallarına uyduğunu doğrula:

- **Clean Architecture & SOLID:** Bağımlılık yönü her zaman dıştan içe doğrudur (`presentation → application → domain ← infrastructure`).
- **Maksimum 300 Satır Kuralı:** Hiçbir kaynak kod veya stil dosyası (`.ts`, `.tsx`, `.css` vb.) **300 satırı** aşamaz.
- **Tasarım Kiti (`truncgil-uxigl`):** Frontend arayüzünde yalnızca `truncgil-uxigl` kullanılır (MUI, Ant Design, Chakra UI veya `iframe` yasaktır).
- **Sıfır İstemci Sırrı:** `LIVEKIT_API_KEY` ve `LIVEKIT_API_SECRET` yalnızca backend ortamında bulunur; frontend derlemesine (`dist/`) asla sızmaz.
- **Test ve Kontroller:** Review istemeden önce `tsc`, linter ve testlerin yeşil geçtiğinden emin ol.
