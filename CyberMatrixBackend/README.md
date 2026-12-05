# CyberMatrixBackend

`CyberMatrixBackend` — ShifrLab kriptografiya akademiyasi uchun Java 17 va Spring Boot 3 asosidagi REST API. API frontenddagi 15 algoritm katalogi va uchta o‘quv CTF mashqini taqdim etadi; algoritm hisob-kitoblari esa ataylab brauzerning o‘zida bajariladi.

## Talablar

- Java 17 yoki undan yangi versiya
- Maven 3.6 yoki undan yangi versiya

## Ishga tushirish

Repo ildizidan:

```bash
cd CyberMatrixBackend
mvn spring-boot:run
```

Server `http://localhost:8080` manzilida ishga tushadi. Frontendni alohida ishga tushirish uchun repo ildizidan `CyberMatrixFrontend` katalogiga o‘tib `npm install` va `npm run dev` buyrug‘ini bajaring. Vite odatda `http://localhost:5173` manzilidan ishlaydi.

## API

| Usul | Endpoint | Vazifasi |
| --- | --- | --- |
| `GET` | `/api/health` | Xizmat holatini tekshiradi. |
| `GET` | `/api/algorithms` | Frontenddagi algoritmlarning qisqa katalogini qaytaradi. |
| `GET` | `/api/algorithm-groups` | Frontend walkthrough’idagi to‘rtta algoritm guruhini qaytaradi. |
| `GET` | `/api/algorithms/{id}` | `caesar`, `aes`, `rsa` yoki boshqa katalog identifikatori bo‘yicha ma’lumot beradi. |
| `GET` | `/api/challenges` | Javob va flaglarni oshkor qilmasdan CTF mashqlarini qaytaradi. |
| `GET` | `/api/challenges/{id}` | Bitta mashq matni va maslahatini beradi. |
| `POST` | `/api/challenges/{id}/submissions` | Javobni tekshiradi; to‘g‘ri bo‘lsa flagni qaytaradi. |

Yuborish namunasi:

```http
POST /api/challenges/rot-03/submissions
Content-Type: application/json

{"answer":"Salom dunyo"}
```

Javob tekshiruvi registr, bo‘sh joy, `_`, `-` va `{}` belgilarini e’tiborsiz qoldiradi. Javob bo‘sh yoki 256 belgidan uzun bo‘lsa `400`, noma’lum identifikator `404` qaytaradi. Javoblar va katalog xotirada saqlanadi; baza, foydalanuvchi hisobi yoki progressni doimiy saqlash yo‘q.

## Muhim cheklovlar

- Frontendning hozirgi algoritm laboratoriyalari va CTF sahifasi browser-local; ular hozircha ushbu API’ga so‘rov yubormaydi. API alohida ishlatilishi yoki frontend integratsiyasiga asos bo‘lishi mumkin.
- CTF mashqlari ommaviy o‘quv namunalaridir, autentifikatsiya va urinishlarni cheklash yo‘q. Bu endpointlar haqiqiy imtihon yoki sir saqlanishi kerak bo‘lgan tanlov uchun mo‘ljallanmagan.
- DES, Caesar, Vigenère, XOR, kichik sonli RSA/ElGamal/ECC namoyishlari haqiqiy ma’lumotni himoyalash uchun ishlatilmasin. AES-GCM demoda ham haqiqiy maxfiy ma’lumot kiritmang.
- CORS faqat lokal Vite `5173` va preview `4173` manzillariga ruxsat beradi.
