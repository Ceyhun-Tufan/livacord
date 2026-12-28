# M1 UI Doğrulama Raporu (#17)

Bu dosya, Milestone #1 ekranlarının #17 kontrol listesine göre doğrulama durumunu tutar.
Otomatik kontroller `npm test` ile her çalıştırmada tekrarlanır.

İş üç PR'a bölünmüştür:

1. **Otomatik kurallar** (`feature/ui-verification`): bu PR
2. **Bileşen testleri**: React Testing Library ile form, modal ve sahne testleri
3. **Görsel ve a11y smoke**: Playwright ile 4 kırılım × Dark/Light ekran görüntüleri, klavye ve odak kontrolleri

## Otomatik kontroller

| Kontrol | Nerede | Durum |
| :--- | :--- | :--- |
| Her `.ts` / `.tsx` / `.css` dosyası ≤ 300 satır | `tests/unit/sourceGuardrails.test.ts` | ✅ |
| Rakip UI kütüphanesi (MUI, Ant, Chakra vb.) yok | `tests/unit/sourceGuardrails.test.ts` | ✅ |
| `iframe` ve `dangerouslySetInnerHTML` yok | `tests/unit/sourceGuardrails.test.ts` | ✅ |
| Bileşenlerde sabit (hardcoded) kullanıcı metni yok | `tests/unit/hardcodedText.test.ts` | ✅ |
| `tr` ve `en` sözlüklerinin anahtarları eşit, değerler boş değil | `tests/unit/LocalizedTranslationRepository.test.ts` | ✅ |
| Dil ve tema tercihi kalıcı | `tests/unit/BrowserLocaleStorage.test.ts`, `BrowserThemeStorage.test.ts` | ✅ |
| Metin renkleri tüm yüzeylerde WCAG AA (≥ 4.5:1) | `tests/unit/themeContrast.test.ts` | ✅ |
| `dist/` çıktısında LiveKit sırrı yok | `npm run build && npm run check:dist` | ✅ |

## Bulunan ve düzeltilen sorunlar

- **Soluk metin kontrastı:** `--lc-text-muted` Dark temada kenar çubuğu ve kart yüzeylerinde 3.8–4.4:1,
  Light temada `--lc-bg-elevated` üzerinde 4.35:1 idi. Değerler `#8090b0` (Dark) ve `#5b6b82` (Light)
  olarak güncellenerek tüm yüzeylerde AA seviyesine çıkarıldı.

## Bekleyenler

- RBAC modalları ve 403 sayfası (PR #23) ile grid düzeltmeleri (PR #25) merge edildikten sonra
  bu ekranlar 2. ve 3. PR'da doğrulanacak.
