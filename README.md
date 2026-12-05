# CyberMatrix

CyberMatrix — kriptografiya algoritmlarini interaktiv o‘rganish uchun frontend va unga mos o‘quv REST API’dan iborat loyiha. Frontend o‘zini **ShifrLab** deb ataydi: unda algoritmlar akademiyasi, brauzer ichidagi laboratoriyalar va uchta lokal CTF mashqi mavjud.

## Loyihalar

- `CyberMatrixFrontend/` — Vite 8 va JavaScript asosidagi ko‘p sahifali ShifrLab interfeysi. 15 algoritm bo‘yicha darslar va interaktiv hisob-kitoblar, akademiya katalogi hamda CTF xonasi mavjud.
- `CyberMatrixBackend/` — Java 17 va Spring Boot 3 REST API. Frontenddagi 15 algoritm katalogini va uchta CTF mashqini beradi hamda mashq javoblarini tekshiradi.

AES-GCM va xesh amallari `Web Crypto API`, qolgan hisob-kitoblar frontend JavaScript kodi bilan brauzerda bajariladi. Frontendning mavjud sahifalari backendga hozircha so‘rov yubormaydi; backend API alohida foydalanish va keyingi integratsiya uchun mavjud. Loyiha haqiqiy tizimlarni skanerlamaydi yoki tashqi xavfsizlik vositalariga ulanmaydi.

## Talablar

- Node.js versiyasi Vite 8 talablariga mos bo‘lishi kerak
- Java 17 yoki undan yangi versiya
- Maven 3.6 yoki undan yangi versiya

## Frontendni ishga tushirish

```bash
cd CyberMatrixFrontend
npm install
npm run dev
```

Vite ko‘rsatgan manzilni oching (odatda `http://localhost:5173`). Algoritm laboratoriyalari va CTF sahifasi backend ishlamasa ham ishlaydi.

Production build va algoritm testlari:

```bash
npm run build
npm run test:algorithms
```

## Backendni ishga tushirish

Yangi terminalda repo ildizidan:

```bash
cd CyberMatrixBackend
mvn spring-boot:run
```

API `http://localhost:8080` manzilida ishga tushadi. Frontend Vite dev serverida ishlaganda CORS `localhost` va `127.0.0.1` uchun `5173` portiga ruxsat beradi; preview porti `4173` ham ruxsat etilgan.

## REST API

| Usul | Endpoint | Tavsif |
| --- | --- | --- |
| `GET` | `/api/health` | Backend holati. |
| `GET` | `/api/algorithms` | Frontend bilan bir xil 15 algoritm metadata-si. |
| `GET` | `/api/algorithm-groups` | Akademiya walkthrough’idagi to‘rtta guruh. |
| `GET` | `/api/algorithms/{id}` | Bitta algoritm (`caesar`, `aes`, `rsa`, `ecc` va boshqalar). |
| `GET` | `/api/challenges` | Uchta CTF mashqi; to‘g‘ri javob va flag kiritilmaydi. |
| `GET` | `/api/challenges/{id}` | Bitta mashq va uning maslahati. |
| `POST` | `/api/challenges/{id}/submissions` | Mashq javobini tekshiradi. JSON: `{"answer":"Salom dunyo"}`. |

Mashq ID’lari: `rot-03`, `vigenere-key`, `encoding-not-encryption`. To‘g‘ri javob `correct: true` va flagni, noto‘g‘ri javob esa `correct: false` qaytaradi. Noma’lum ID `404`, bo‘sh yoki 256 belgidan uzun javob `400` qaytaradi.

## Xavfsizlik va ma’lumotlar

- Hozircha baza, autentifikatsiya, foydalanuvchi profili yoki doimiy progress saqlash yo‘q; kontent backend xotirasida.
- CTF mashqlari o‘quv uchun ochiq namunalar. Ularda javoblarni chetlab o‘tish mumkin; maxfiy imtihon yoki haqiqiy musobaqa uchun foydalanmang.
- Caesar, Vigenère, Atbash, XOR, DES va kichik parametrli RSA/ElGamal/ECC namoyishlari xavfsiz shifrlash o‘rnini bosmaydi. AES-GCM brauzer demo’siga ham haqiqiy maxfiy matn yoki parol kiritmang.

## Tuzilishi

```text
CyberMatrix/
├── CyberMatrixFrontend/   # Vite frontend va brauzer-local algoritm laboratoriyalari
├── CyberMatrixBackend/    # Spring Boot REST API
└── README.md
```
