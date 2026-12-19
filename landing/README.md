# Livacord Landing Page

React + TypeScript + Vite ile **SOLID prensipleri** ve **Clean Architecture** (`Presentation → Application → Domain ← Infrastructure`) katman ayrımına uygun olarak geliştirilmiş Livacord tanıtım sayfası.

## Klasör Yapısı

```text
landing/
├── public/assets/
│   ├── logo/                 # Livacord logo, amblem ve 3B maskot
│   └── mockup/               # Nano Banana ile üretilen 5 UI mockup görseli
└── src/
    ├── domain/               # Framework bağımsız varlıklar (entities) ve port arayüzleri
    │   ├── entities/
    │   └── ports/
    ├── application/          # Tek sorumluluklu UseCase sınıfları (yalnızca domain'e bağımlı)
    │   └── useCases/
    ├── infrastructure/       # Somut adaptörler (repository, storage, clipboard) ve DI container
    │   ├── clipboard/
    │   ├── di/
    │   ├── repositories/
    │   └── storage/
    └── presentation/         # İnce orchestrator sayfa, modüler section/common bileşenler ve hook'lar
        ├── components/
        ├── hooks/
        ├── pages/
        └── styles/
```

## Çalıştırma

```bash
cd landing
npm install
npm run dev
```

## Üretim Derlemesi

```bash
npm run build
npm run preview
```
