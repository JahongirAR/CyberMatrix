# ShifrLab

O‘zbek tilidagi kriptografiya akademiyasi va lokal CTF mashqlari.

## Tuzilishi

- `index.html` — bosh sahifaning Vite kirish nuqtasi.
- `algorithmLibrary.html` va `ctfRoom.html` — algoritmlar katalogi va CTF sahifasi.
- `algorithmInterface/` — algoritmlarning alohida HTML dars sahifalari.
- `src/app/academyApp.js` — mavzu rejimi va umumiy sahifa xatti-harakatlari.
- `src/pages/algorithmLessonPage.js` — algoritm dars sahifasining umumiy qobig‘i.
- `src/algorithmLab/algorithmLab.js` — 15 algoritmning dars ma’lumotlari, demo hisoblari va laboratoriya ko‘rinishi.
- `src/algorithmLab/desCipher.js` — DES blok algoritmining alohida implementatsiyasi.
- `src/styles/` — bundler orqali ulangan sayt uslublari; `src/assets/fonts/` — shriftlar; `public/assets/` — favicon.
- `tests/algorithmLab.test.js` — algoritmlar uchun avtomatik tekshiruvlar.

## Ishga tushirish va tekshirish

Frontend papkasida:

```text
npm run dev
npm run test:algorithms
npm run build
```

Yangi algoritm qo‘shishda `algorithmInterface/` ichida HTML sahifa yarating, `vite.config.js`ga build entry va `algorithmLibrary.html`ga katalog havolasi qo‘shing. Demo qoidalari va ko‘rinishini `src/algorithmLab/algorithmLab.js`da, avtomatik tekshiruvini esa `tests/algorithmLab.test.js`da yangilang.