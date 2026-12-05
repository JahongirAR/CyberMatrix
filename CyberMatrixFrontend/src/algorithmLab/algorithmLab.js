import { desTransform } from './desCipher.js';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });

const interfaces = {
  caesar: {
    title: 'Caesar shifri', mark: 'C₃', category: 'KLASSIK / SIMMETRIK ALMASHTIRISH',
    intro: 'Har bir A–Z harfi alifboda kalitdagi qadamlar sonicha siljiydi. Probel va tinish belgilari o‘z joyida qoladi.',
    formula: 'C = (P + k) mod 26  ·  P = (C − k) mod 26',
    lessons: [['Siljish qoidasi', 'A=0 … Z=25 deb olinadi. Masalan, 3 qadam bilan A→D, X→A bo‘ladi.'], ['Kalit', 'k 0 dan 25 gacha bo‘lgan siljish soni. Shifrni ochishda shu siljish teskari yo‘nalishda qo‘llanadi.'], ['Zaif tomoni', 'Faqat 25 ta mazmunli kalit bor; to‘liq tekshirish oson, maxfiylik bermaydi.']],
    inputLabel: 'MATN', inputValue: 'Salom, dunyo!', fields: [{ name: 'shift', label: 'SILJISH QADAMI (0–25)', value: '3', type: 'number' }], actions: ['encrypt', 'decrypt'],
  },
  vigenere: {
    title: 'Vigenère shifri', mark: 'Vₖ', category: 'KLASSIK / KO‘P ALFAVITLI SHIFR',
    intro: 'Kalit so‘zdagi harflar matn harflari uchun Caesar siljishlarini navbatma-navbat belgilaydi. Probel va tinish belgilari o‘zgarmaydi.',
    formula: 'Cᵢ = (Pᵢ + Kᵢ) mod 26  ·  Pᵢ = (Cᵢ − Kᵢ) mod 26',
    lessons: [['Kalitni takrorlash', 'KALIT so‘zi matndagi A–Z harflari bo‘yicha takrorlanadi; ajratgich belgilar kalit indeksiga ta’sir qilmaydi.'], ['Siljishlar', 'A=0, B=1, …, Z=25. Har bir kalit harfi mos matn belgisiga o‘z sonicha siljish beradi.'], ['Zaif tomoni', 'Kalit takrorlanishi statistik iz qoldiradi. Zamonaviy maxfiylik algoritmi emas.']],
    inputLabel: 'MATN', inputValue: 'SALOM, DUNYO!', fields: [{ name: 'key', label: 'KALIT SO‘Z (A–Z)', value: 'KALIT' }], actions: ['encrypt', 'decrypt'],
  },
  aes: {
    title: 'AES-GCM', mark: 'AES', category: 'ZAMONAVIY / SIMMETRIK BLOKLI SHIFR',
    intro: 'AES-GCM simmetrik kalit bilan ma’lumotni shifrlaydi va autentifikatsiya tegi orqali o‘zgartirilganini aniqlaydi. Demo Web Crypto API’dan foydalanadi.',
    formula: 'AES-256-GCM: ciphertext + authentication tag',
    lessons: [['Kalit chiqarish', 'Demo paroldan PBKDF2/SHA-256 yordamida 256-bit AES kalit hosil qiladi; production’da tayyor, xavfsiz kutubxona va kalit boshqaruvi kerak.'], ['Yangi salt va IV', 'Har bir shifrlashda tasodifiy 16-bayt salt va 12-bayt IV yaratiladi. AES-GCM’da shu IV’ni bir kalit bilan qayta ishlatmang.'], ['Butunlik', 'Noto‘g‘ri parol yoki o‘zgartirilgan shifrmatn autentifikatsiyadan o‘tmaydi. Sinov ma’lumotlaridan foydalaning.']],
    inputLabel: 'MATN (ochishda paketni shu maydonga qo‘ying)', inputValue: 'ShifrLab demo matni', fields: [{ name: 'passphrase', label: 'FAQAT DEMO UCHUN PAROL', value: '', type: 'password', placeholder: 'Shaxsiy yoki haqiqiy parolingizni kiritmang' }], actions: ['encrypt', 'decrypt'],
  },
  affine: {
    title: 'Affine shifri', mark: 'aP+b', category: 'KLASSIK / CHIZIQLI ALMASHTIRISH',
    intro: 'Harflarni mod 26 bo‘yicha chiziqli funksiya bilan almashtiradi. Manbadagi dars singari faqat A–Z harflari qayta ishlanadi.',
    formula: 'C = (aP + b) mod 26  ·  P = a⁻¹(C − b) mod 26',
    lessons: [['Qoidasi', 'Har bir harf P=0…25 soniga aylantiriladi; a ga ko‘paytirilib, b qo‘shiladi va 26 bo‘yicha qoldiq olinadi.'], ['Kalit sharti', 'a ning 26 bilan o‘zaro tub bo‘lishi kerak (gcd(a,26)=1), aks holda a⁻¹ mavjud emas.'], ['Zaif tomoni', 'Faqat 12 ta yaroqli a va 26 ta b mavjud; bu tarixiy shifr zamonaviy maxfiylik bermaydi.']],
    inputLabel: 'MATN (A–Z)', inputValue: 'HELLO', fields: [{ name: 'a', label: 'a (1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23 yoki 25)', value: '5', type: 'number' }, { name: 'b', label: 'b (siljish)', value: '8', type: 'number' }], actions: ['encrypt', 'decrypt'],
  },
  substitution: {
    title: 'Bir alifboli almashtirish', mark: 'A→Q', category: 'KLASSIK / ALMASHTIRISH',
    intro: 'Oddiy alifbodagi harflar kalit alifbosidagi shu indeksdagi harflarga moslanadi. Har bir belgi uchun o‘zgarmas, teskari xaritalash ishlatiladi.',
    formula: 'C = KeyAlphabet[index(P)]  ·  P = Alphabet[index(C)]',
    lessons: [['Kalit alifbosi', 'Kalit A–Z dagi 26 ta harfdan tuziladi va birorta harf takrorlanmasligi kerak. Misol: QWERTYUIOPASDFGHJKLZXCVBNM.'], ['Ikki yo‘nalish', 'Shifrlashda oddiy harfning indeksi olinadi; ochishda shu harf kalit alifbosidan qidirilib, indeks oddiy alifboga qaytariladi.'], ['Zaif tomoni', 'Harflar chastotasi o‘zgarishsiz qoladi. Yetarli matnda chastota tahlili mosliklarni ochib berishi mumkin.']],
    inputLabel: 'MATN (A–Z)', inputValue: 'HELLO', fields: [{ name: 'key', label: 'KALIT ALIFBOSI (26 ta noyob harf)', value: 'QWERTYUIOPASDFGHJKLZXCVBNM' }], actions: ['encrypt', 'decrypt'],
  },
  hill: {
    title: 'Hill (matritsali) shifri', mark: 'K·P', category: 'KLASSIK / MATEMATIK SHIFR',
    intro: 'Matn blok-vektorlarga bo‘linib, 2×2, 3×3 yoki 4×4 kalit matritsasiga ko‘paytiriladi. Hisoblash mod 26 da bajariladi.',
    formula: 'C = K·P mod 26  ·  P = K⁻¹·C mod 26',
    lessons: [['Blok-vektor', 'A=0, …, Z=25 deb olinadi. Matn 2, 3 yoki 4 harfli blok-vektorlarga bo‘linadi.'], ['Matritsani tekshirish', 'Kalitning determinanti 26 bilan o‘zaro tub bo‘lishi shart; aks holda mod 26 bo‘yicha teskari matritsa yo‘q.'], ['Padding', 'Oxirgi blok yetarli bo‘lmasa, oxiriga X qo‘shiladi. O‘quv demo’sida natijadagi padding X ni kerak bo‘lsa qo‘lda olib tashlang.']],
    inputLabel: 'MATN (A–Z)', inputValue: 'ACT', fields: [{ name: 'matrix', label: 'KALIT MATRISASI (qatorlar ; bilan)', value: '3 3; 2 5' }], actions: ['encrypt', 'decrypt'],
  },
  railfence: {
    title: 'Temir panjara (Rail Fence)', mark: 'ZIG', category: 'KLASSIK / TRANSPOSITSIYA',
    intro: 'Harflar bir necha qatordan pastga-yuqoriga zigzag bo‘ylab yoziladi, so‘ng qatorlar ketma-ket o‘qiladi. Harflarning o‘zi o‘zgarmaydi.',
    formula: 'Qator indekslari 0 → r−1 → 0 bo‘ylab takrorlanadi',
    lessons: [['Zigzag', 'Kalit qatorlar sonini bildiradi. Har bir matn harfi zigzag yo‘lidagi navbatdagi qatorga tushadi.'], ['O‘qish', 'Shifrlashda qatorlar yuqoridan pastga qo‘shiladi. Ochishda zigzag joylari belgilanib, shifrmatn qatorlar bo‘yicha to‘ldiriladi.'], ['Chegarasi', 'Harflar saqlanib, faqat tartibi o‘zgaradi; kichik kalitlar sinab ko‘rilishi oson.']],
    inputLabel: 'MATN (A–Z)', inputValue: 'WEAREDISCOVEREDFLEEATONCE', fields: [{ name: 'rails', label: 'QATORLAR SONI (2–12)', value: '3', type: 'number' }], actions: ['encrypt', 'decrypt'],
  },
  atbash: {
    title: 'Teskari alifbo (Atbash)', mark: 'A↔Z', category: 'KLASSIK / ALMASHTIRISH',
    intro: 'Alifbo teskari tartibda juftlanadi: A↔Z, B↔Y, C↔X. Shu xaritalash o‘zining teskari amali ham hisoblanadi.',
    formula: 'C = (25 − P) mod 26',
    lessons: [['Juftlik', 'A ning indeksi 0 bo‘lsa, u Z indeksiga — 25 ga — o‘tadi. B esa Y ga, alifboning o‘rtasidagi harflar esa o‘ziga yaqin juftiga mos keladi.'], ['Kalit yo‘q', 'Atbash’da maxfiy kalit bo‘lmaydi; bir xil harf doim bir xil harfga aylanadi.'], ['Tarixiy qo‘llanish', 'Bu oddiy namuna almashtirish g‘oyasini tushuntiradi, ammo himoyalangan shifrlash hisoblanmaydi.']],
    inputLabel: 'MATN (A–Z)', inputValue: 'HELLO', fields: [], actions: ['encrypt', 'decrypt'],
  },
  columnar: {
    title: 'Ustunli transpozitsiya', mark: 'COL', category: 'KLASSIK / TRANSPOSITSIYA',
    intro: 'Matn jadvalga qatorlar bo‘yicha yoziladi va ustunlar kalit tartibida olinadi. Manbadagi usul kalitni 1 dan n gacha raqamlarning permutatsiyasi sifatida oladi.',
    formula: 'C = ustunlarni kalit tartibida o‘qish',
    lessons: [['Jadval', 'Masalan, 3 1 4 2 kaliti to‘rt ustun uchun ustunlarni 2, 4, 1, 3 tartibida o‘qishni bildiradi.'], ['Qayta tiklash', 'Shifrmatn kalit tartibida ustunlarga bo‘linadi, so‘ng jadval qatorlar bo‘yicha o‘qiladi. Oxirgi qator to‘liq bo‘lishi shart emas.'], ['Chegarasi', 'Bu transpozitsiya: belgilar to‘plami bir xil qoladi, faqat o‘rni almashadi.']],
    inputLabel: 'MATN (A–Z)', inputValue: 'WEAREDISCOVEREDFLEEATONCE', fields: [{ name: 'key', label: 'USTUN KALITI (1..n raqamlar permutatsiyasi)', value: '3 1 4 2' }], actions: ['encrypt', 'decrypt'],
  },
  hash: {
    title: 'Xesh funksiyalari', mark: 'HASH', category: 'XESH / YAXLITLIK',
    intro: 'Xesh ixtiyoriy uzunlikdagi matnni qat’iy uzunlikdagi digestga aylantiradi. Bu shifrlash emas: digestdan asl matnni “ochish” ko‘zda tutilmagan.',
    formula: 'digest = H(message)',
    lessons: [['Bir yo‘nalishli', 'SHA-256 kabi xesh funksiyasi mazmunni qaytarmaydi; o‘xshash matnlar butunlay boshqa digest beradi.'], ['Moslik nazorati', 'Digestni kutilgan qiymat bilan solishtirib, matn aynan mos kelishini tekshirish mumkin. Bu maxfiylik bermaydi.'], ['Algoritm tanlash', 'Demo brauzer Web Crypto API orqali SHA-1/SHA-2 oilasini hisoblaydi. MD5 va SHA-1 eskirgan; parol saqlash uchun xeshning o‘zi emas, maxsus KDF kerak.']],
    inputLabel: 'MATN', inputValue: 'ShifrLab', fields: [{ name: 'hash', label: 'XESH ALGORITMI', value: 'SHA-256', type: 'select', options: ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'] }, { name: 'expected', label: 'KUTILGAN DIGEST (ixtiyoriy solishtirish)', value: '' }], actions: ['digest'],
  },
  xor: {
    title: 'XOR shifri', mark: '⊕', category: 'BIT AMALLARI / O‘QUV NAMUNASI',
    intro: 'Har bir matn bayti kalit bayti bilan XOR qilinadi. Kalit matndan qisqa bo‘lsa, uning baytlari takrorlanadi; natija Base64 ko‘rinishida chiqadi.',
    formula: 'Cᵢ = Pᵢ ⊕ Kᵢ  ·  Pᵢ = Cᵢ ⊕ Kᵢ',
    lessons: [['XOR xossasi', 'Bir bit o‘zi bilan XOR qilinsa 0, 0 bilan XOR qilinsa o‘zi qoladi. Shu xossa bir xil kalit bilan qaytarishga imkon beradi.'], ['Demo formati', 'Matn UTF-8 baytlariga aylantiriladi; shifrmatnni ko‘chirish oson bo‘lishi uchun Base64 formatida beriladi.'], ['Chegarasi', 'Takrorlanuvchi yoki qayta ishlatiladigan kalit XOR shifri uchun xavfsiz emas; bu faqat bit amali darsi.']],
    inputLabel: 'MATN (shifrni ochishda Base64)', inputValue: 'Salom, dunyo!', fields: [{ name: 'key', label: 'TAKRORLANADIGAN KALIT', value: 'kalit' }], actions: ['encrypt', 'decrypt'],
  },
  des: {
    title: 'DES — 16 raundli Feistel', mark: '16×F', category: 'BLOKLI SHIFR / TARIXIY STANDART',
    intro: 'DES 64-bit blokni boshlang‘ich almashtirishdan o‘tkazib, 16 ta Feistel raundini bajaradi. Quyidagi demo standart test vektorida bitta 64-bit blokni shifrlaydi yoki ochadi.',
    formula: 'Lᵢ = Rᵢ₋₁  ·  Rᵢ = Lᵢ₋₁ ⊕ f(Rᵢ₋₁,Kᵢ)',
    lessons: [['Raund ichida', 'R ning 32 biti 48 bitga kengayadi, raund kaliti bilan XOR qilinadi, 8 ta S-box orqali 32 bitga qisqaradi, so‘ng P permutatsiyasi qo‘llanadi.'], ['Kalit jadvali', '64 bit sifatida berilgan kalitdan parity bitlari olib tashlanib, 56 bitdan 16 ta 48-bitli raund kalitlari hosil qilinadi.'], ['Eskirgan', 'DES kaliti amalda 56 bit; to‘liq qidiruvga zaif. Haqiqiy tizimlar uchun DES emas, zamonaviy standartlardan foydalaniladi.']],
    inputLabel: '64-BIT BLOK (16 ta HEX raqam)', inputValue: '0123456789ABCDEF', fields: [{ name: 'key', label: 'KALIT (16 ta HEX raqam)', value: '133457799BBCDFF1' }], actions: ['encrypt', 'decrypt'],
  },
  rsa: {
    title: 'RSA (kichik sonli namoyish)', mark: 'n=pq', category: 'OCHIQ KALITLI KRIPTOGRAFIYA',
    intro: 'RSA’da ochiq kalit (n,e), maxfiy kalit esa (n,d) bo‘ladi. Bu sahifa repo’dagi kabi faqat kichik butun sonlar ustida matematik namoyish beradi.',
    formula: 'c = mᵉ mod n  ·  m = cᵈ mod n',
    lessons: [['Kalit jufti', 'p va q tub sonlari maxfiy tanlanadi, n=pq. e φ(n) bilan o‘zaro tub bo‘ladi, d esa e ning φ(n) bo‘yicha teskari qiymati.'], ['Amallar', 'Shifrlash mᵉ mod n, ochish cᵈ mod n. Demo d (maxfiy daraja) qiymatini ham hisoblab ko‘rsatadi.'], ['Muhim ogohlantirish', 'Kichik p/q va padding’siz RSA xavfsiz emas. Production’da kutubxonalar va OAEP kabi padding ishlatiladi; demo faqat dars uchun.']],
    inputLabel: 'BUTUN SON (shifrlashda xabar m, ochishda c)', inputValue: '65', fields: [{ name: 'p', label: 'TUB p', value: '61', type: 'number' }, { name: 'q', label: 'TUB q', value: '53', type: 'number' }, { name: 'e', label: 'OCHIQ DARAJA e', value: '17', type: 'number' }], actions: ['encrypt', 'decrypt'],
  },
  elgamal: {
    title: 'ElGamal (kichik maydon)', mark: 'gˣ', category: 'OCHIQ KALITLI KRIPTOGRAFIYA',
    intro: 'ElGamal diskret logarifm masalasiga tayangan ochiq kalitli shifrdir. Ushbu raqamli demo repo’dagi kichik tub maydonli namoyish kabi faqat bitta sonni ko‘rsatadi.',
    formula: 'y=gˣ mod p  ·  (c₁,c₂)=(gᵏ, m·yᵏ) mod p',
    lessons: [['Kalitlar', 'Maxfiy x tanlanadi; ochiq kalit y=gˣ mod p. p demo uchun tub son, g esa multiplikativ guruh elementi.'], ['Har safar yangi k', 'Shifrlashdagi k maxfiy va har bir amalda yangicha tanlanishi kerak. Demo uni qo‘lda kiritadi, haqiqiy maxfiylikni bermaydi.'], ['Ochish', 'm = c₂·(c₁ˣ)⁻¹ mod p. Natija son ko‘rinishida; bu to‘liq matn protokoli emas.']],
    inputLabel: 'SON (shifrlashda m, ochishda c₁:c₂)', inputValue: '123', fields: [{ name: 'p', label: 'TUB MODUL p', value: '467', type: 'number' }, { name: 'g', label: 'BAZA g', value: '2', type: 'number' }, { name: 'x', label: 'MAXFIY x', value: '127', type: 'number' }, { name: 'k', label: 'VAQTINCHA k', value: '53', type: 'number' }], actions: ['encrypt', 'decrypt'],
  },
  ecc: {
    title: 'ECC: egri chiziq nuqtalari', mark: 'kP', category: 'CHEKLI MAYDON / O‘QUV NAMOYISHI',
    intro: 'Elliptik egri chiziq nuqtalari ustida qo‘shish va Double-and-Add orqali kP hisoblash ko‘rsatiladi. Bu ECC matematikasining kichik maydondagi ko‘rgazmali modeli.',
    formula: 'y² = x³ + ax + b (mod p)  ·  kP = P + … + P',
    lessons: [['Nuqtani tekshirish', 'Kiritilgan P=(x,y) nuqta y² ≡ x³+ax+b (mod p) tenglamasini qanoatlantirishi kerak; p tub va egri chiziq nonsingular bo‘lsin.'], ['Double-and-Add', 'k ikkilik ko‘rinishda ko‘riladi: bit 1 bo‘lsa joriy nuqta natijaga qo‘shiladi, har iteratsiyada nuqta ikki baravar qilinadi.'], ['Demo chegarasi', 'Kichik sonlar faqat ko‘rgazma uchun. Ishlab chiqarishdagi ECC katta maydonlar va tekshirilgan protokollarni talab qiladi.']],
    inputLabel: 'K (SKALYAR)', inputValue: '7', fields: [{ name: 'p', label: 'TUB MODUL p', value: '97', type: 'number' }, { name: 'a', label: 'KOEFFITSIYENT a', value: '2', type: 'number' }, { name: 'b', label: 'KOEFFITSIYENT b', value: '3', type: 'number' }, { name: 'x', label: 'NUQTA P UCHUN x', value: '3', type: 'number' }, { name: 'y', label: 'NUQTA P UCHUN y', value: '6', type: 'number' }], actions: ['calculate'],
  },
};

const algorithmGroups = [
  { id: 'classic', label: 'Klassik', groupLabel: 'KLASSIK', description: 'Tarixiy va o‘quv uchun mo‘ljallangan simmetrik shifrlar.', algorithms: ['caesar', 'vigenere', 'affine', 'substitution', 'hill', 'railfence', 'atbash', 'columnar'] },
  { id: 'symmetric', label: 'Simmetrik', groupLabel: 'SIMMETRIK', description: 'Bitta umumiy kalit bilan shifrlash va deshifrlash namunalari.', algorithms: ['aes', 'des', 'xor'] },
  { id: 'asymmetric', label: 'Ochiq kalitli', groupLabel: 'OCHIQ KALITLI', description: 'Ochiq va maxfiy kalit juftiga asoslangan matematik demolar.', algorithms: ['rsa', 'elgamal', 'ecc'] },
  { id: 'integrity', label: 'Xesh', groupLabel: 'XESH / YAXLITLIK', description: 'Matn yaxlitligini tekshiruvchi bir yo‘nalishli digest.', algorithms: ['hash'] },
];

export function getAlgorithmGroups() {
  return algorithmGroups.map(group => ({ ...group, algorithms: [...group.algorithms] }));
}

export function getAlgorithmCatalog() {
  return Object.entries(interfaces).map(([id, config]) => ({
    id,
    title: config.title,
    mark: config.mark,
    category: config.category,
    intro: config.intro,
    formula: config.formula,
    inputLabel: config.inputLabel,
    inputValue: config.inputValue,
    inputType: config.inputType ?? 'text',
    inputPlaceholder: config.inputPlaceholder ?? '',
    fields: config.fields.map(field => ({
      ...field,
      options: field.options ? [...field.options] : undefined,
    })),
    actions: [...config.actions],
  }));
}

function mod(value, modulus) {
  return ((value % modulus) + modulus) % modulus;
}

function gcd(left, right) {
  let a = Math.abs(left);
  let b = Math.abs(right);
  while (b) [a, b] = [b, a % b];
  return a;
}

function inverse(value, modulus) {
  let [oldR, r] = [mod(value, modulus), modulus];
  let [oldS, s] = [1, 0];
  while (r !== 0) {
    const quotient = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - quotient * r];
    [oldS, s] = [s, oldS - quotient * s];
  }
  if (oldR !== 1) throw new Error('Bu kalit uchun mod 26 bo‘yicha teskari qiymat mavjud emas.');
  return mod(oldS, modulus);
}

function lettersOnly(value) {
  return String(value ?? '').toUpperCase().replace(/[^A-Z]/g, '');
}

function parseInteger(value, name) {
  if (!/^-?\d+$/.test(String(value ?? '').trim())) throw new Error(`${name} butun son bo‘lishi kerak.`);
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed)) throw new Error(`${name} xavfsiz butun son oralig‘ida bo‘lishi kerak.`);
  return parsed;
}

function preserveCase(character, result) {
  return character === character.toLowerCase() ? result.toLowerCase() : result;
}

function transformLetters(text, transform) {
  return [...text].map(character => {
    const code = character.toUpperCase().charCodeAt(0);
    if (code < 65 || code > 90 || character.length !== 1) return character;
    return preserveCase(character, transform(code - 65));
  }).join('');
}

function atbash(text) {
  return transformLetters(text, value => alphabet[25 - value]);
}

function affine(text, a, b, mode) {
  if (gcd(mod(a, 26), 26) !== 1) throw new Error('a qiymati 26 bilan o‘zaro tub bo‘lishi kerak (masalan, 5).');
  const aInverse = inverse(a, 26);
  return transformLetters(text, value => alphabet[mode === 'decrypt' ? mod(aInverse * (value - b), 26) : mod(a * value + b, 26)]);
}

function substitution(text, key, mode) {
  const normalized = lettersOnly(key);
  if (normalized.length !== 26 || new Set(normalized).size !== 26) throw new Error('Kalit alifbosi 26 ta noyob A–Z harfdan iborat bo‘lishi kerak.');
  return transformLetters(text, value => {
    const character = alphabet[value];
    return mode === 'decrypt' ? alphabet[normalized.indexOf(character)] : normalized[value];
  });
}

function hill(text, matrixText, mode) {
  const raw = String(matrixText ?? '').trim();
  const rows = raw.includes(';') || raw.includes('\n')
    ? raw.split(/[;\n]+/).filter(row => row.trim()).map(row => row.trim().split(/[\s,]+/).map(Number))
    : (() => {
      const values = raw.split(/[\s,]+/).filter(Boolean).map(Number);
      const size = Math.sqrt(values.length);
      return Number.isInteger(size) ? Array.from({ length: size }, (_, index) => values.slice(index * size, (index + 1) * size)) : [];
    })();
  const size = rows.length;
  if (size < 2 || size > 4 || rows.some(row => row.length !== size || row.some(value => !Number.isInteger(value)))) {
    throw new Error('2×2, 3×3 yoki 4×4 kvadrat matritsani qatorlarni “;” bilan ajratib kiriting.');
  }
  const keyMatrix = rows.map(row => row.map(value => mod(value, 26)));
  const minor = (matrix, rowIndex, columnIndex) => matrix.filter((_, row) => row !== rowIndex).map(row => row.filter((_, column) => column !== columnIndex));
  const determinantOf = matrix => matrix.length === 1
    ? matrix[0][0]
    : matrix[0].reduce((sum, value, column) => sum + ((column % 2 ? -1 : 1) * value * determinantOf(minor(matrix, 0, column))), 0);
  const determinant = mod(determinantOf(keyMatrix), 26);
  if (gcd(determinant, 26) !== 1) throw new Error(`det(K) mod 26 = ${determinant}; teskari matritsa uchun u 26 bilan o‘zaro tub bo‘lishi shart.`);
  let matrix = keyMatrix;
  if (mode === 'decrypt') {
    const determinantInverse = inverse(determinant, 26);
    const adjugate = keyMatrix.map((_, row) => keyMatrix.map((__, column) => ((row + column) % 2 ? -1 : 1) * determinantOf(minor(keyMatrix, column, row))));
    matrix = adjugate.map(row => row.map(value => mod(determinantInverse * value, 26)));
  }
  let normalized = lettersOnly(text);
  if (!normalized) throw new Error('A–Z harflaridan iborat matn kiriting.');
  while (normalized.length % size) normalized += 'X';
  const output = [];
  for (let index = 0; index < normalized.length; index += size) {
    const block = Array.from({ length: size }, (_, offset) => normalized.charCodeAt(index + offset) - 65);
    for (const row of matrix) {
      const value = row.reduce((sum, coefficient, column) => sum + coefficient * block[column], 0);
      output.push(alphabet[mod(value, 26)]);
    }
  }
  return output.join('');
}

function railFence(text, rails, mode) {
  const input = lettersOnly(text);
  if (!input) throw new Error('A–Z harflaridan iborat matn kiriting.');
  if (!Number.isInteger(rails) || rails < 2 || rails > 12) throw new Error('Qatorlar soni 2 dan 12 gacha bo‘lishi kerak.');
  if (rails >= input.length) return input;
  const pattern = [];
  let rail = 0;
  let direction = 1;
  for (let index = 0; index < input.length; index += 1) {
    pattern.push(rail);
    if (rail === 0) direction = 1;
    else if (rail === rails - 1) direction = -1;
    rail += direction;
  }
  if (mode === 'encrypt') {
    return Array.from({ length: rails }, (_, row) => [...input].filter((_, index) => pattern[index] === row).join('')).join('');
  }
  const rowCounts = Array.from({ length: rails }, (_, row) => pattern.filter(value => value === row).length);
  const rowText = [];
  let offset = 0;
  for (const count of rowCounts) {
    rowText.push([...input.slice(offset, offset + count)]);
    offset += count;
  }
  const rowOffsets = Array(rails).fill(0);
  return pattern.map(rowIndex => rowText[rowIndex][rowOffsets[rowIndex]++]).join('');
}

function columnar(text, keyText, mode) {
  const input = lettersOnly(text);
  const key = String(keyText ?? '').replace(/\s/g, '').split('').map(Number);
  if (!input) throw new Error('A–Z harflaridan iborat matn kiriting.');
  if (key.length < 2 || key.length > 9 || key.some(number => !Number.isInteger(number)) || [...key].sort().some((number, index) => number !== index + 1)) {
    throw new Error('Kalit 1 dan n gacha bo‘lgan raqamlarning takrorlanmas tartibi bo‘lsin (masalan, 3 1 4 2).');
  }
  const order = key.map((_, index) => index).sort((left, right) => key[left] - key[right]);
  const width = key.length;
  if (mode === 'encrypt') {
    const result = [];
    for (const column of order) {
      for (let index = column; index < input.length; index += width) result.push(input[index]);
    }
    return result.join('');
  }
  const fullRows = Math.floor(input.length / width);
  const extra = input.length % width;
  const columns = Array(width).fill('');
  let offset = 0;
  for (const column of order) {
    const length = fullRows + (column < extra ? 1 : 0);
    columns[column] = input.slice(offset, offset + length);
    offset += length;
  }
  return Array.from({ length: input.length }, (_, index) => columns[index % width][Math.floor(index / width)]).join('');
}

function caesar(text, shiftValue, mode) {
  const shift = mod(shiftValue, 26) * (mode === 'decrypt' ? -1 : 1);
  return transformLetters(text, value => alphabet[mod(value + shift, 26)]);
}

function vigenere(text, keyText, mode) {
  const key = lettersOnly(keyText);
  if (!key) throw new Error('Kalitda kamida bitta A–Z harfi bo‘lishi kerak.');
  let keyIndex = 0;
  const direction = mode === 'decrypt' ? -1 : 1;
  return transformLetters(text, value => {
    const shift = key.charCodeAt(keyIndex % key.length) - 65;
    keyIndex += 1;
    return alphabet[mod(value + shift * direction, 26)];
  });
}

function base64FromBytes(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function bytesFromBase64(value) {
  try {
    return Uint8Array.from(atob(value), character => character.charCodeAt(0));
  } catch {
    throw new Error('Shifrlangan paketning Base64 formati noto‘g‘ri.');
  }
}

async function deriveAesKey(passphrase, salt) {
  const material = await crypto.subtle.importKey('raw', encoder.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

async function aesGcm(text, passphrase, mode) {
  if (!passphrase) throw new Error('Faqat shu demo uchun parol kiriting.');
  if (!globalThis.crypto?.subtle) throw new Error('Web Crypto API mavjud emas. Sahifani localhost yoki HTTPS orqali oching.');
  if (mode === 'encrypt') {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(passphrase, salt);
    const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode(text));
    return { output: [salt, iv, new Uint8Array(ciphertext)].map(bytes => base64FromBytes(bytes)).join('.'), status: 'Shifrlandi. Tuzilgan salt.iv.ciphertext paketini ochish uchun qayta kiriting.' };
  }
  const parts = String(text ?? '').trim().split('.');
  if (parts.length !== 3) throw new Error('Paket salt.iv.ciphertext ko‘rinishidagi uch bo‘lakdan iborat bo‘lishi kerak.');
  const [salt, iv, ciphertext] = parts.map(bytesFromBase64);
  if (salt.length !== 16 || iv.length !== 12 || ciphertext.length < 16) throw new Error('Paket uzunligi AES-GCM formati uchun yaroqsiz.');
  try {
    const key = await deriveAesKey(passphrase, salt);
    const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
    return { output: decoder.decode(plaintext), status: 'Muvaffaqiyatli ochildi. AES-GCM xabar yaxlitligini ham tekshirdi.' };
  } catch {
    throw new Error('Paket yaroqsiz yoki demo paroli noto‘g‘ri; autentifikatsiya tekshiruvi o‘tmadi.');
  }
}

function xorCipher(text, keyText, mode) {
  const key = encoder.encode(String(keyText ?? ''));
  if (!key.length) throw new Error('Bo‘sh bo‘lmagan kalit kiriting.');
  if (mode === 'encrypt') {
    const input = encoder.encode(text);
    return base64FromBytes(input.map((byte, index) => byte ^ key[index % key.length]));
  }
  let binary;
  try {
    binary = atob(String(text ?? '').trim());
  } catch {
    throw new Error('Ochish uchun to‘g‘ri Base64 shifrmatn kiriting.');
  }
  const decoded = Uint8Array.from(binary, character => character.charCodeAt(0)).map((byte, index) => byte ^ key[index % key.length]);
  try {
    return decoder.decode(decoded);
  } catch {
    throw new Error('Kalit noto‘g‘ri yoki natija UTF-8 matn emas.');
  }
}

function parseBigInt(value, name) {
  if (!/^\d+$/.test(String(value ?? '').trim())) throw new Error(`${name} manfiy bo‘lmagan butun son bo‘lishi kerak.`);
  return BigInt(String(value).trim());
}

function modBig(value, modulus) {
  return ((value % modulus) + modulus) % modulus;
}

function powMod(base, exponent, modulus) {
  if (modulus <= 0n || exponent < 0n) throw new Error('Modul musbat, daraja esa manfiy bo‘lmasligi kerak.');
  let result = 1n;
  let factor = modBig(base, modulus);
  let power = exponent;
  while (power > 0n) {
    if (power & 1n) result = (result * factor) % modulus;
    factor = (factor * factor) % modulus;
    power >>= 1n;
  }
  return result;
}

function inverseBig(value, modulus) {
  let [oldR, r] = [modBig(value, modulus), modulus];
  let [oldS, s] = [1n, 0n];
  while (r !== 0n) {
    const quotient = oldR / r;
    [oldR, r] = [r, oldR - quotient * r];
    [oldS, s] = [s, oldS - quotient * s];
  }
  if (oldR !== 1n) throw new Error('Bu sonning modul bo‘yicha teskari qiymati mavjud emas.');
  return modBig(oldS, modulus);
}

function isPrime(value) {
  if (value < 2n) return false;
  if (value % 2n === 0n) return value === 2n;
  for (let divisor = 3n; divisor * divisor <= value; divisor += 2n) {
    if (value % divisor === 0n) return false;
  }
  return true;
}

function rsa(text, fields, mode) {
  const p = parseBigInt(fields.p, 'p');
  const q = parseBigInt(fields.q, 'q');
  const e = parseBigInt(fields.e, 'e');
  if (p > 100000n || q > 100000n || !isPrime(p) || !isPrime(q) || p === q) throw new Error('p va q 100 000 dan kichik, bir-biridan farqli tub sonlar bo‘lsin.');
  const n = p * q;
  const phi = (p - 1n) * (q - 1n);
  if (e <= 1n || e >= phi) throw new Error('e qiymati 1 dan katta va φ(n) dan kichik bo‘lsin.');
  const d = inverseBig(e, phi);
  const input = parseBigInt(text, mode === 'decrypt' ? 'Shifrmatn c' : 'Xabar m');
  if (input >= n) throw new Error(`Xabar/shifrmatn n=${n} dan kichik bo‘lishi kerak.`);
  const output = powMod(input, mode === 'decrypt' ? d : e, n);
  return { output: String(output), status: `O‘quv kalitlari: n=${n}, φ(n)=${phi}, e=${e}, d=${d}. Kichik son va paddingsiz RSA xavfsiz emas.` };
}

function elgamal(text, fields, mode) {
  const p = parseBigInt(fields.p, 'p');
  const g = parseBigInt(fields.g, 'g');
  const x = parseBigInt(fields.x, 'x');
  const k = parseBigInt(fields.k, 'k');
  if (p > 100000n || !isPrime(p)) throw new Error('Demo uchun 100 000 dan kichik tub p kiriting.');
  if (g <= 1n || g >= p || x <= 0n || x >= p - 1n || k <= 0n || k >= p - 1n) throw new Error('g, x va k qiymatlarini 1…p−2 oralig‘ida kiriting.');
  const publicKey = powMod(g, x, p);
  if (mode === 'encrypt') {
    const message = parseBigInt(text, 'Xabar m');
    if (message <= 0n || message >= p) throw new Error('Xabar m 0 dan katta va p dan kichik bo‘lsin.');
    const c1 = powMod(g, k, p);
    const c2 = (message * powMod(publicKey, k, p)) % p;
    return { output: `${c1}:${c2}`, status: `Ochiq kalit y=${publicKey}; shifrmatn (c₁,c₂)=(${c1},${c2}). Demo’dagi k ni qayta ishlatmang.` };
  }
  const match = String(text ?? '').trim().match(/^(\d+)\s*[:,]\s*(\d+)$/);
  if (!match) throw new Error('Shifrmatnni c₁:c₂ ko‘rinishida kiriting.');
  const c1 = BigInt(match[1]);
  const c2 = BigInt(match[2]);
  if (c1 <= 0n || c1 >= p || c2 >= p) throw new Error('c₁ va c₂ qiymatlari 0…p−1 oralig‘ida bo‘lishi kerak.');
  const message = (c2 * inverseBig(powMod(c1, x, p), p)) % p;
  return { output: String(message), status: `Shifrmatn shu kichik maydondagi maxfiy x=${x} bilan ochildi. Bu raqamli o‘quv demosi.` };
}

function ecc(text, fields) {
  const pNumber = parseInteger(fields.p, 'p');
  const aNumber = parseInteger(fields.a, 'a');
  const bNumber = parseInteger(fields.b, 'b');
  const xNumber = parseInteger(fields.x, 'x');
  const yNumber = parseInteger(fields.y, 'y');
  const scalar = parseInteger(text, 'k');
  if (pNumber > 100000 || pNumber < 5 || !isPrime(BigInt(pNumber))) throw new Error('p 5 dan katta, 100 000 dan kichik tub son bo‘lsin.');
  const p = BigInt(pNumber);
  const a = modBig(BigInt(aNumber), p);
  const b = modBig(BigInt(bNumber), p);
  const x = modBig(BigInt(xNumber), p);
  const y = modBig(BigInt(yNumber), p);
  if (modBig(4n * a ** 3n + 27n * b ** 2n, p) === 0n) throw new Error('Egri chiziq singular; 4a³+27b² mod p nol bo‘lmasin.');
  if (modBig(y * y - (x ** 3n + a * x + b), p) !== 0n) throw new Error('P nuqta y² = x³ + ax + b (mod p) egri chizig‘ida yotmaydi.');
  if (!Number.isSafeInteger(scalar) || scalar < 0) throw new Error('k manfiy bo‘lmagan xavfsiz butun son bo‘lsin.');
  const addPoints = (left, right) => {
    if (left === null) return right;
    if (right === null) return left;
    let slope;
    if (left.x === right.x && modBig(left.y + right.y, p) === 0n) return null;
    if (left.x === right.x && left.y === right.y) {
      if (left.y === 0n) return null;
      slope = modBig((3n * left.x * left.x + a) * inverseBig(2n * left.y, p), p);
    } else {
      slope = modBig((right.y - left.y) * inverseBig(right.x - left.x, p), p);
    }
    const nextX = modBig(slope * slope - left.x - right.x, p);
    const nextY = modBig(slope * (left.x - nextX) - left.y, p);
    return { x: nextX, y: nextY };
  };
  let result = null;
  let addend = { x, y };
  let multiplier = BigInt(scalar);
  while (multiplier > 0n) {
    if (multiplier & 1n) result = addPoints(result, addend);
    addend = addPoints(addend, addend);
    multiplier >>= 1n;
  }
  return { output: result ? `(${result.x}, ${result.y})` : '∞ (cheksiz nuqta)', status: `${scalar}P nuqta Double-and-Add orqali hisoblandi. Bu kichik maydon kriptografik kalit emas.` };
}

const actionLabels = {
  encrypt: 'Shifrlash', decrypt: 'Deshifrlash', digest: 'Xesh hisoblash', calculate: 'Hisoblash',
};

function interfaceMarkup(config) {
  const lessons = config.lessons.map(([title, description], index) => `
    <article class="lesson-card"><div class="lesson-top"><span>ASOS ${String(index + 1).padStart(2, '0')}</span><span class="lesson-symbol">${index === 0 ? config.mark : '<i class="ph ph-sparkle" aria-hidden="true"></i>'}</span></div><h3>${title}</h3><p>${description}</p></article>`).join('');
  const extraFields = config.fields.map(field => {
    if (field.type === 'select') {
      const options = field.options.map(option => `<option value="${option}" ${option === field.value ? 'selected' : ''}>${option}</option>`).join('');
      return `<label class="field-label" for="field-${field.name}">${field.label}</label><select class="text-field" id="field-${field.name}" data-field="${field.name}">${options}</select>`;
    }
    return `<label class="field-label" for="field-${field.name}">${field.label}</label><input class="text-field" id="field-${field.name}" data-field="${field.name}" type="${field.type ?? 'text'}" value="${field.value}" placeholder="${field.placeholder ?? ''}" autocomplete="off" />`;
  }).join('');
  const actions = config.actions.map(action => `<button class="button ${action === config.actions[0] ? 'button-primary' : 'button-outline'}" type="button" data-action="${action}">${actionLabels[action]} <i class="ph ${action === 'decrypt' ? 'ph-arrow-down-left' : 'ph-arrow-up-right'}" aria-hidden="true"></i></button>`).join('');
  const inputType = config.inputType === 'single' ? 'text' : 'textarea';
  const input = inputType === 'textarea'
    ? `<textarea id="algorithm-input" rows="3" placeholder="${config.inputPlaceholder ?? ''}">${config.inputValue}</textarea>`
    : `<input class="text-field" id="algorithm-input" type="number" value="${config.inputValue}" />`;
  return `
    <section class="page-hero wrap"><div><p class="eyebrow"><span class="live-dot"></span> SHIFR LAB / ${config.category}</p><h1>${config.title}<br /><span class="accent-text">tuzilishi va demo.</span></h1><p class="hero-description">${config.intro}</p></div><div class="page-hero-stamp"><span>O‘QUV DEMO</span><strong>${config.mark}</strong><span>KRIPTOGRAFIYA</span><span class="stamp-line"></span><span>CLASSIC_CRYPTO</span></div></section>
    <section class="lesson-section wrap"><div class="section-heading"><div><p class="section-label">ALGORITM TUZILISHI</p><h2>${config.formula}</h2></div><p class="section-aside">Repo’dagi <code>algoritmlar/algorithms</code><br />mantig‘iga mos o‘quv namoyishi.</p></div><div class="lesson-grid">${lessons}</div></section>
    <section class="tool-section wrap"><div class="tool-heading"><div><p class="section-label">INTERAKTIV TAJRIBA</p><h2>Hisoblashni o‘zingiz bajaring.</h2><p>Natija brauzerda hisoblanadi. Kichik kalitli klassik va matematik misollarni real ma’lumot xavfsizligi uchun ishlatmang.</p></div><span class="tool-badge">LOCAL / O‘QUV UCHUN</span></div><form class="tool-card" id="algorithm-form" novalidate><label class="field-label" for="algorithm-input">${config.inputLabel}</label>${input}${extraFields}<div class="button-row">${actions}</div><label class="field-label" for="algorithm-output">NATIJA</label><textarea class="output-field" id="algorithm-output" rows="3" readonly aria-live="polite" placeholder="Natija shu yerda ko‘rinadi"></textarea><p class="tool-feedback" id="algorithm-feedback" role="status" aria-live="polite">Faqat o‘quv maqsadida. Haqiqiy maxfiy ma’lumotlardan foydalanmang.</p></form></section>
    <section class="next-step wrap"><div><p class="section-label">BARCHA ALGORITMLAR</p><h2>Keyingi darsni tanlang yoki CTF’da bilimni sinang.</h2></div><a class="button button-primary" href="../algorithmLibrary.html">Akademiya ro‘yxatiga qaytish <i class="ph ph-arrow-up-right" aria-hidden="true"></i></a></section>`;
}

export async function executeAlgorithm(id, mode, text, fields = {}) {
  if (!interfaces[id]) throw new Error('Algoritm topilmadi.');
  if (id === 'caesar') return { output: caesar(text, parseInteger(fields.shift, 'Siljish'), mode) };
  if (id === 'vigenere') return { output: vigenere(text, fields.key, mode) };
  if (id === 'aes') return aesGcm(text, fields.passphrase, mode);
  if (id === 'affine') return { output: affine(text, parseInteger(fields.a, 'a'), parseInteger(fields.b, 'b'), mode) };
  if (id === 'substitution') return { output: substitution(text, fields.key, mode) };
  if (id === 'hill') return { output: hill(text, fields.matrix, mode) };
  if (id === 'railfence') return { output: railFence(text, parseInteger(fields.rails, 'Qatorlar soni'), mode) };
  if (id === 'atbash') return { output: atbash(text) };
  if (id === 'columnar') return { output: columnar(text, fields.key, mode) };
  if (id === 'hash') {
    const algorithm = String(fields.hash ?? 'SHA-256');
    const expected = String(fields.expected ?? '').trim().toLowerCase();
    const digest = new Uint8Array(await crypto.subtle.digest(algorithm, encoder.encode(text)));
    const output = [...digest].map(byte => byte.toString(16).padStart(2, '0')).join('');
    return { output, status: expected ? (output === expected ? 'Digest mos keldi: matn aynan mos.' : 'Digest mos kelmadi.') : `${algorithm} digesti hisoblandi. Xesh shifrlash emas.` };
  }
  if (id === 'xor') return { output: xorCipher(text, fields.key, mode), status: mode === 'encrypt' ? 'UTF-8 baytlar takroriy kalit bilan XOR qilindi; Base64 faqat ko‘chirish formatidir.' : 'Base64 baytlar kalit bilan XOR qilindi.' };
  if (id === 'des') return { output: desTransform(text, fields.key, mode), status: 'DES’ning 16 ta standart Feistel raundi bajarildi. DES eskirgan va maxfiy ma’lumot uchun yaroqsiz.' };
  if (id === 'rsa') return rsa(text, fields, mode);
  if (id === 'elgamal') return elgamal(text, fields, mode);
  if (id === 'ecc') return ecc(text, fields);
  throw new Error('Ushbu demo hali ulanmagan.');
}

export function initializeAlgorithmInterface(id) {
  const config = interfaces[id];
  const container = document.querySelector('#algorithm-content');
  if (!config || !container) return;
  container.innerHTML = interfaceMarkup(config);
  const input = container.querySelector('#algorithm-input');
  const output = container.querySelector('#algorithm-output');
  const feedback = container.querySelector('#algorithm-feedback');
  container.querySelector('#algorithm-form').addEventListener('submit', event => event.preventDefault());

  container.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', async () => {
      button.disabled = true;
      feedback.textContent = 'Hisoblanmoqda…';
      output.value = '';
      const fields = Object.fromEntries([...container.querySelectorAll('[data-field]')].map(field => [field.dataset.field, field.value]));
      try {
        const result = await executeAlgorithm(id, button.dataset.action, input.value, fields);
        output.value = result.output;
        feedback.textContent = result.status ?? 'Tayyor. Natija brauzerda hisoblandi.';
      } catch (error) {
        feedback.textContent = error instanceof Error ? error.message : 'Hisoblashda xatolik yuz berdi.';
      } finally {
        button.disabled = false;
      }
    });
  });
}