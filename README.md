# CyberMatrix

CyberMatrix — kiberxavfsizlikni o‘rganish va himoyaviy xavfsizlik holatini kuzatish uchun frontend va backend alohida ajratilgan starter loyiha. Tuzilishi [JWTLogin](https://github.com/JahongirAR/JWTLogin) dagi ikki qismli yondashuvga o‘xshaydi, lekin bu alohida loyiha va JWTLogin kodini ko‘chirmaydi.

## Tuzilishi

- `CyberMatrixFrontend/` — HTML, CSS va JavaScript asosidagi boshqaruv paneli.
- `CyberMatrixBackend/` — Java 17 va Spring Boot REST API.

Hozirgi demo panel o‘quv modullari, namunaviy xavfsizlik hodisalari va xavfsiz, lokal simulyatsiyani ko‘rsatadi. U haqiqiy tizimlarni skanerlamaydi yoki ularga ulanishga urinmaydi. Ma’lumotlar demo uchun backend xotirasida beriladi; hozircha ma’lumotlar bazasi yoki login talab qilinmaydi.

## Talablar

- Java 17+
- Maven 3.6+
- Python 3 (frontend uchun oddiy lokal server) yoki VS Code Live Server

## Backendni ishga tushirish

Terminalda:

```bash
cd CyberMatrixBackend
mvn spring-boot:run
```

API `http://localhost:8080` manzilida ishэлнэ.

## Frontendni ishga tushirish

Boshqa terminal oynasida:

```bash
cd CyberMatrixFrontend
python -m http.server 3000
```

Brauzerda `http://localhost:3000` ni oching. Frontend API manzili `CyberMatrixFrontend/app.js` faylidagi `API_URL` qiymatida sozlanadi.

## API

- `GET /api/health` — backend holati.
- `GET /api/dashboard` — demo ko‘rsatkichlari.
- `GET /api/modules` — kiberxavfsizlik bo‘yicha o‘quv modullari.
- `GET /api/incidents` — namunaviy, himoyaviy hodisalar.
- `POST /api/simulation` — hech qanday tarmoqqa ulanmaydigan lokal demo natijasini qaytaradi.

## Keyingi rivojlantirish

Bu boshlang‘ich tuzilma: yangi backend funksiyalarini `CyberMatrixBackend/src/main/java/uz/cybermatrix/` ichida, frontend sahifalari va komponentlarini esa `CyberMatrixFrontend/` ichida qo‘shish mumkin. Haqiqiy foydalanuvchi ma’lumotlari, autentifikatsiya yoki tashqi tizimlar bilan integratsiya kerak bo‘lsa, ularni alohida talablar asosida xavfsiz loyihalash lozim.
