# Mabdaul Qiroat — Arab tilini o'rganish ilovasi

Mobil ilova "Mabda'u-l-Qiroat" (1-qism) klassik darslik asosida arab tilini o'rganish uchun. iOS va Android — bitta kod bazasi (React Native + Expo).

## Asosiy xususiyatlar

- **52 ta dars** — kitobning barcha darslari asosida
- **Arab alifbosi** — 28 ta harf (alohida, boshda, o'rtada, oxirida shakllari)
- **O'qish** — har dars uchun arabcha matn, transliteratsiya va o'zbekcha tarjima
- **Lug'at** — har bir so'zning arabchasi, ko'pligi, fe'l shakllari (mozii, muzore', amr, masdar)
- **Kartochkalar (Flashcards)** — interaktiv yodlash uchun aylanadigan kartalar
- **Mashqlar** — to'rt xil savol turi: tarjima, ma'noni tanlash, arabchani tanlash, tinglab tanlash
- **Yakuniy testlar** — har dars uchun, 70%+ natija bilan dars tugatiladi
- **Tasodifiy test** — barcha o'rganilgan so'zlardan
- **Ovoz (TTS)** — har bir arabcha so'z/jumla uchun, sekin va oddiy tezlikda
- **Yutuqlar** — kunlik seriya, aniqlik foizi, tugatilgan darslar, o'rganilgan so'zlar
- **Saqlash** — barcha yutuqlar AsyncStorage-da, internetsiz ham ishlaydi

## Texnologiyalar

- **React Native** + **Expo SDK 50** — kross-platforma
- **TypeScript** — tipli xavfsizlik
- **React Navigation** — tab + stack navigatsiya
- **Zustand** — yengil state-management
- **AsyncStorage** — yutuqlarni saqlash
- **Expo Speech** — arab tilida ovoz (iOS va Android tizim TTS)
- **Expo Haptics** — tugma bosishlarda jismoniy javob

## Loyiha tuzilishi

```
MabdaulQiroat/
├── App.tsx                          # Asosiy entry point
├── index.js                         # Expo registratsiyasi
├── app.json                         # Expo konfiguratsiyasi
├── package.json
├── tsconfig.json
├── babel.config.js
├── assets/                          # Belgi va splash rasmlari (qo'shilishi kerak)
└── src/
    ├── components/                  # Umumiy UI komponentlar
    │   ├── ArabicText.tsx
    │   ├── Button.tsx
    │   ├── Card.tsx
    │   └── ProgressBar.tsx
    ├── data/
    │   ├── types.ts                 # TypeScript turlar
    │   ├── lessons.ts               # 52 dars to'liq
    │   ├── extendedVocabulary.ts    # 11–52 darslar lug'ati
    │   └── alphabet.ts              # 28 ta arab harfi
    ├── locales/
    │   └── uz.ts                    # O'zbek tilidagi UI matnlari
    ├── navigation/
    │   └── RootNavigator.tsx        # Tab + Stack
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── LessonsListScreen.tsx
    │   ├── LessonDetailScreen.tsx
    │   ├── FlashcardsScreen.tsx
    │   ├── ExerciseScreen.tsx
    │   ├── TestScreen.tsx
    │   ├── AlphabetScreen.tsx
    │   ├── RandomTestScreen.tsx
    │   └── ProfileScreen.tsx
    ├── store/
    │   └── progressStore.ts         # Zustand + persist
    ├── theme/
    │   └── colors.ts                # Ranglar, spacing, radius
    └── utils/
        └── speech.ts                # Expo Speech wrapper
```

## O'rnatish va ishga tushirish

### 1-qadam — Talablar

```bash
# Node.js 18+ kerak
node --version

# Yarn yoki npm
npm --version
```

### 2-qadam — Bog'liqliklarni o'rnatish

```bash
cd MabdaulQiroat
npm install
# yoki
yarn install
```

### 3-qadam — Ishga tushirish

```bash
# Expo Go orqali (eng oson — test qilish uchun)
npx expo start

# So'ngra:
# i — iOS Simulatorda ochish
# a — Android emulatorda ochish
# QR-kodni telefonda Expo Go ilovasi orqali skanerlash
```

### 4-qadam — Ishlab chiqarish (production build)

```bash
# EAS Build (Expo Application Services)
npm install -g eas-cli
eas login
eas build --platform ios       # App Store uchun
eas build --platform android   # Google Play uchun
```

## Assets (rasmlar)

Loyiha ishga tushishi uchun `assets/` papkasida quyidagi fayllar bo'lishi kerak:

- `icon.png` — 1024×1024
- `splash.png` — 1284×2778 (yoki ulushni saqlovchi shakl)
- `adaptive-icon.png` — 1024×1024 (Android uchun)
- `favicon.png` — 48×48 (web)

Vaqtinchalik test uchun istalgan kvadrat PNG'ni `icon.png` deb qo'ying.

## Yangi dars qo'shish

`src/data/lessons.ts` faylida `Lesson` obyektini yarating:

```typescript
{
  id: 53,
  number: 53,
  titleUz: '53-dars: Yangi mavzu',
  titleAr: 'الدَّرْسُ الْخَامِسُ',
  pageInBook: 110,
  reading: {
    arabicText: '...',
    sentences: [{ id: '53-1', arabic: '...', transliteration: '...', translation: '...' }],
  },
  vocabulary: [
    { id: 'v53-1', arabic: '...', transliteration: '...', translation: '...', type: 'noun' },
  ],
  exercises: [
    {
      id: 'e53-1',
      title: '53-mashq',
      description: '...',
      items: [
        { id: '...', type: 'choose-meaning', question: '...', correctAnswer: '...', options: [...] },
      ],
    },
  ],
  test: [...],
  estimatedMinutes: 12,
}
```

## TTS (ovoz) sozlash

`src/utils/speech.ts` Expo Speech-ni `language: 'ar'` bilan chaqiradi. Telefon tizimida arab tili TTS o'rnatilganligini tekshiring:

- **iOS**: Settings → Accessibility → Spoken Content → Voices → Arabic ovozini yuklash
- **Android**: Settings → System → Languages → Text-to-Speech → Arabic paketni yuklash

## Asl manba

- Asar: **«Mabda'u-l-Qiroa»** (Ўқиш асоси), 1-qism
- Muallif: **San'atulloh Bekpo'lat** (1885-1954)
- Nashrga tayyorlovchi: **Anvar Ahmad** (Toshkent, 2014)
- Manba sayt: www.arabic.uz

## Litsenziya

Ta'limiy maqsadda. Asl matnga tegishli huquqlar muallif va nashriyotga tegishli.

## Kelgusi yangiliklar

- [ ] Audio yozuvlar (real qori ovozida)
- [ ] Yozuv mashqi (arab harflarini chizish)
- [ ] Audio diktovkalar
- [ ] Doxa va Zikr bo'limi
- [ ] Ramazon va Hayit so'zliklari
- [ ] Mabdaul Qiroat 2-qism
- [ ] O'qituvchi rejimi (sinflar)
