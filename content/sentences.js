// Sentence deck lines with word-by-word glosses.
export const SENTENCES = [
  {
    id: "eat", script: "th", gloss: "I eat tasty papaya salad and drink water.",
    words: [
      { w: "ฉัน", r: "chǎn", m: "I", tts: "ฉัน", tone: ["rising"] },
      { w: "กิน", r: "kin", m: "eat", tts: "กิน", tone: ["mid"] },
      { w: "ส้มตำ", r: "sôm-tam", m: "papaya salad", tts: "ส้มตำ", tone: ["falling", "mid"] },
      { w: "แซ่บ", r: "sɛ̂ɛp", m: "tasty (spicy)", tts: "แซ่บ", tone: ["falling"] },
      { w: "และ", r: "lɛ́", m: "and", tts: "และ", tone: ["high"] },
      { w: "ดื่ม", r: "dʉ̀ʉm", m: "drink", tts: "ดื่ม", tone: ["low"] },
      { w: "น้ำ", r: "náam", m: "water", tts: "น้ำ", tone: ["high"] },
    ],
  },
  {
    id: "eat", script: "lo", gloss: "I eat delicious rice and drink water.",
    words: [
      { w: "ຂ້ອຍ", r: "khoi", m: "I", tts: "ข้อย" },
      { w: "ກິນ", r: "kin", m: "eat", tts: "กิน" },
      { w: "ເຂົ້າ", r: "khao", m: "rice", tts: "เข้า" },
      { w: "ແຊບ", r: "xaep", m: "delicious", tts: "แซบ" },
      { w: "ແລະ", r: "lae", m: "and", tts: "และ" },
      { w: "ດື່ມ", r: "deum", m: "drink", tts: "ดื่ม" },
      { w: "ນ້ຳ", r: "nam", m: "water", tts: "น้ำ" },
    ],
  },
  {
    id: "meet", script: "th", gloss: "Hello, nice to meet you.",
    words: [
      { w: "สวัสดี", r: "sà-wàt-dii", m: "hello", tts: "สวัสดี", tone: ["low", "low", "mid"] },
      { w: "ครับ", r: "khráp", m: "(polite particle, male)", tts: "ครับ", tone: ["high"] },
      { w: "ยินดี", r: "yin-dii", m: "glad", tts: "ยินดี", tone: ["mid", "mid"] },
      { w: "ที่", r: "thîi", m: "that / to", tts: "ที่", tone: ["falling"] },
      { w: "ได้", r: "dâi", m: "get to", tts: "ได้", tone: ["falling"] },
      { w: "รู้จัก", r: "rúu-jàk", m: "know (someone)", tts: "รู้จัก", tone: ["high", "low"] },
    ],
  },
  {
    id: "meet", script: "lo", gloss: "Hello, nice to meet you.",
    words: [
      { w: "ສະບາຍດີ", r: "sabaidee", m: "hello", tts: "สะบายดี" },
      { w: "ຍິນດີ", r: "nyin dii", m: "glad", tts: "ยินดี" },
      { w: "ທີ່", r: "thii", m: "that / to", tts: "ที่" },
      { w: "ໄດ້", r: "dai", m: "get to", tts: "ได้" },
      { w: "ຮູ້ຈັກ", r: "hu chak", m: "know (someone)", tts: "ฮู้จัก" },
    ],
  },
  {
    id: "toilet", script: "th", gloss: "Where is the toilet?",
    words: [
      { w: "ห้องน้ำ", r: "hɔ̂ng-náam", m: "toilet", tts: "ห้องน้ำ", tone: ["falling", "high"] },
      { w: "อยู่", r: "yùu", m: "is at", tts: "อยู่", tone: ["low"] },
      { w: "ที่ไหน", r: "thîi-nǎi", m: "where", tts: "ที่ไหน", tone: ["falling", "rising"] },
    ],
  },
  {
    id: "toilet", script: "lo", gloss: "Where is the toilet?",
    words: [
      { w: "ຫ້ອງນ້ຳ", r: "hong nam", m: "toilet", tts: "ห้องน้ำ" },
      { w: "ຢູ່", r: "yu", m: "is at", tts: "อยู่" },
      { w: "ໃສ", r: "sai", m: "where", tts: "ใส" },
    ],
  },
  {
    id: "price", script: "th", gloss: "How much is this one?",
    words: [
      { w: "อันนี้", r: "an-níi", m: "this one", tts: "อันนี้", tone: ["mid", "high"] },
      { w: "ราคา", r: "raa-khaa", m: "price", tts: "ราคา", tone: ["mid", "mid"] },
      { w: "เท่าไร", r: "thâo-rai", m: "how much", tts: "เท่าไร", tone: ["falling", "mid"] },
    ],
  },
  {
    id: "price", script: "lo", gloss: "How much is this one?",
    words: [
      { w: "ອັນນີ້", r: "an nii", m: "this one", tts: "อันนี้" },
      { w: "ລາຄາ", r: "la kha", m: "price", tts: "ลาคา" },
      { w: "ເທົ່າໃດ", r: "thao dai", m: "how much", tts: "เท่าใด" },
    ],
  },
  {
    id: "coffee", script: "th", gloss: "One iced coffee, please.",
    words: [
      { w: "ขอ", r: "khɔ̌ɔ", m: "may I have", tts: "ขอ", tone: ["rising"] },
      { w: "กาแฟ", r: "kaa-fɛɛ", m: "coffee", tts: "กาแฟ", tone: ["mid", "mid"] },
      { w: "เย็น", r: "yen", m: "iced", tts: "เย็น", tone: ["mid"] },
      { w: "หนึ่ง", r: "nʉ̀ng", m: "one", tts: "หนึ่ง", tone: ["low"] },
      { w: "แก้ว", r: "kɛ̂ɛw", m: "glass (classifier)", tts: "แก้ว", tone: ["falling"] },
    ],
  },
  {
    id: "coffee", script: "lo", gloss: "One iced coffee, please.",
    words: [
      { w: "ຂໍ", r: "kho", m: "may I have", tts: "ขอ" },
      { w: "ກາເຟ", r: "ka fe", m: "coffee", tts: "กาเฟ" },
      { w: "ເຢັນ", r: "yen", m: "iced", tts: "เย็น" },
      { w: "ໜຶ່ງ", r: "neung", m: "one", tts: "หนึ่ง" },
      { w: "ຈອກ", r: "chok", m: "cup (classifier)", tts: "จอก" },
    ],
  },
  {
    id: "speak", script: "th", gloss: "I can speak a little Thai.",
    words: [
      { w: "ฉัน", r: "chǎn", m: "I", tts: "ฉัน", tone: ["rising"] },
      { w: "พูด", r: "phûut", m: "speak", tts: "พูด", tone: ["falling"] },
      { w: "ภาษา", r: "phaa-sǎa", m: "language", tts: "ภาษา", tone: ["mid", "rising"] },
      { w: "ไทย", r: "thai", m: "Thai", tts: "ไทย", tone: ["mid"] },
      { w: "ได้", r: "dâi", m: "can", tts: "ได้", tone: ["falling"] },
      { w: "นิดหน่อย", r: "nít-nɔ̀i", m: "a little", tts: "นิดหน่อย", tone: ["high", "low"] },
    ],
  },
  {
    id: "speak", script: "lo", gloss: "I can speak a little Lao.",
    words: [
      { w: "ຂ້ອຍ", r: "khoi", m: "I", tts: "ข้อย" },
      { w: "ເວົ້າ", r: "vao", m: "speak", tts: "เว้า" },
      { w: "ພາສາ", r: "pha sa", m: "language", tts: "พาสา" },
      { w: "ລາວ", r: "lao", m: "Lao", tts: "ลาว" },
      { w: "ໄດ້", r: "dai", m: "can", tts: "ได้" },
      { w: "ໜ້ອຍໜຶ່ງ", r: "noi neung", m: "a little", tts: "น้อยหนึ่ง" },
    ],
  },
  {
    id: "understand", script: "th", gloss: "I don't understand.",
    words: [
      { w: "ฉัน", r: "chǎn", m: "I", tts: "ฉัน", tone: ["rising"] },
      { w: "ไม่", r: "mâi", m: "not", tts: "ไม่", tone: ["falling"] },
      { w: "เข้าใจ", r: "khâo-jai", m: "understand", tts: "เข้าใจ", tone: ["falling", "mid"] },
    ],
  },
  {
    id: "understand", script: "lo", gloss: "I don't understand.",
    words: [
      { w: "ຂ້ອຍ", r: "khoi", m: "I", tts: "ข้อย" },
      { w: "ບໍ່", r: "bo", m: "not", tts: "บ่" },
      { w: "ເຂົ້າໃຈ", r: "khao chai", m: "understand", tts: "เข้าใจ" },
    ],
  },
  {
    id: "spicy", script: "th", gloss: "Can you make it not spicy?",
    words: [
      { w: "ไม่", r: "mâi", m: "not", tts: "ไม่", tone: ["falling"] },
      { w: "เผ็ด", r: "phèt", m: "spicy", tts: "เผ็ด", tone: ["low"] },
      { w: "ได้", r: "dâi", m: "can", tts: "ได้", tone: ["falling"] },
      { w: "ไหม", r: "mǎi", m: "(question)", tts: "ไหม", tone: ["rising"] },
    ],
  },
  {
    id: "spicy", script: "lo", gloss: "Can you make it not spicy?",
    words: [
      { w: "ບໍ່", r: "bo", m: "not", tts: "บ่" },
      { w: "ເຜັດ", r: "phet", m: "spicy", tts: "เผ็ด" },
      { w: "ໄດ້", r: "dai", m: "can", tts: "ได้" },
      { w: "ບໍ", r: "bo", m: "(question)", tts: "บอ" },
    ],
  },
  {
    id: "hungry", script: "th", gloss: "I'm hungry now.",
    words: [
      { w: "หิว", r: "hǐw", m: "hungry", tts: "หิว", tone: ["rising"] },
      { w: "ข้าว", r: "khâaw", m: "rice / food", tts: "ข้าว", tone: ["falling"] },
      { w: "แล้ว", r: "lɛ́ɛw", m: "already, now", tts: "แล้ว", tone: ["high"] },
    ],
  },
  {
    id: "hungry", script: "lo", gloss: "I'm hungry now.",
    words: [
      { w: "ຫິວ", r: "hiu", m: "hungry", tts: "หิว" },
      { w: "ເຂົ້າ", r: "khao", m: "rice / food", tts: "เข้า" },
      { w: "ແລ້ວ", r: "laeo", m: "already, now", tts: "แล้ว" },
    ],
  },
  {
    id: "name", script: "th", gloss: "What's your name?",
    words: [
      { w: "คุณ", r: "khun", m: "you", tts: "คุณ", tone: ["mid"] },
      { w: "ชื่อ", r: "chʉ̂ʉ", m: "be named", tts: "ชื่อ", tone: ["falling"] },
      { w: "อะไร", r: "à-rai", m: "what", tts: "อะไร", tone: ["low", "mid"] },
    ],
  },
  {
    id: "name", script: "lo", gloss: "What's your name?",
    words: [
      { w: "ເຈົ້າ", r: "chao", m: "you", tts: "เจ้า" },
      { w: "ຊື່", r: "xue", m: "be named", tts: "ซื่อ" },
      { w: "ຫຍັງ", r: "nyang", m: "what", tts: "หยัง" },
    ],
  },
  {
    id: "market", script: "th", gloss: "What time does the market open?",
    words: [
      { w: "ตลาด", r: "tà-làat", m: "market", tts: "ตลาด", tone: ["low", "low"] },
      { w: "เปิด", r: "pə̀ət", m: "open", tts: "เปิด", tone: ["low"] },
      { w: "กี่โมง", r: "kìi-moong", m: "what time", tts: "กี่โมง", tone: ["low", "mid"] },
    ],
  },
  {
    id: "market", script: "lo", gloss: "What time does the market open?",
    words: [
      { w: "ຕະຫຼາດ", r: "ta lat", m: "market", tts: "ตะหลาด" },
      { w: "ເປີດ", r: "poet", m: "open", tts: "เปิด" },
      { w: "ຈັກ", r: "chak", m: "how many", tts: "จัก" },
      { w: "ໂມງ", r: "mong", m: "o'clock", tts: "โมง" },
    ],
  },
  {
    id: "weather", script: "th", gloss: "It's very hot today.",
    words: [
      { w: "วันนี้", r: "wan-níi", m: "today", tts: "วันนี้", tone: ["mid", "high"] },
      { w: "อากาศ", r: "aa-kàat", m: "weather", tts: "อากาศ", tone: ["mid", "low"] },
      { w: "ร้อน", r: "rɔ́ɔn", m: "hot", tts: "ร้อน", tone: ["high"] },
      { w: "มาก", r: "mâak", m: "very", tts: "มาก", tone: ["falling"] },
    ],
  },
  {
    id: "weather", script: "lo", gloss: "It's very hot today.",
    words: [
      { w: "ມື້ນີ້", r: "mue nii", m: "today", tts: "มื้อนี้" },
      { w: "ອາກາດ", r: "a kat", m: "weather", tts: "อากาด" },
      { w: "ຮ້ອນ", r: "hon", m: "hot", tts: "ฮ้อน" },
      { w: "ຫຼາຍ", r: "lai", m: "very", tts: "หลาย" },
    ],
  },
  {
    id: "taxi", script: "th", gloss: "How much to the airport?",
    words: [
      { w: "ไป", r: "pai", m: "go", tts: "ไป", tone: ["mid"] },
      { w: "สนามบิน", r: "sà-nǎam-bin", m: "airport", tts: "สนามบิน", tone: ["low", "rising", "mid"] },
      { w: "เท่าไร", r: "thâo-rai", m: "how much", tts: "เท่าไร", tone: ["falling", "mid"] },
    ],
  },
  {
    id: "taxi", script: "lo", gloss: "How much to the airport?",
    words: [
      { w: "ໄປ", r: "pai", m: "go", tts: "ไป" },
      { w: "ສະໜາມບິນ", r: "sanam bin", m: "airport", tts: "สะหนามบิน" },
      { w: "ເທົ່າໃດ", r: "thao dai", m: "how much", tts: "เท่าใด" },
    ],
  },
  {
    id: "trip", script: "th", gloss: "Tomorrow I'll go to Chiang Mai.",
    words: [
      { w: "พรุ่งนี้", r: "phrûng-níi", m: "tomorrow", tts: "พรุ่งนี้", tone: ["falling", "high"] },
      { w: "ฉัน", r: "chǎn", m: "I", tts: "ฉัน", tone: ["rising"] },
      { w: "จะ", r: "jà", m: "will", tts: "จะ", tone: ["low"] },
      { w: "ไป", r: "pai", m: "go", tts: "ไป", tone: ["mid"] },
      { w: "เชียงใหม่", r: "chiang-mài", m: "Chiang Mai", tts: "เชียงใหม่", tone: ["mid", "low"] },
    ],
  },
  {
    id: "trip", script: "lo", gloss: "Tomorrow I'll go to Luang Prabang.",
    words: [
      { w: "ມື້ອື່ນ", r: "mue uen", m: "tomorrow", tts: "มื้ออื่น" },
      { w: "ຂ້ອຍ", r: "khoi", m: "I", tts: "ข้อย" },
      { w: "ຈະ", r: "cha", m: "will", tts: "จะ" },
      { w: "ໄປ", r: "pai", m: "go", tts: "ไป" },
      { w: "ຫຼວງພະບາງ", r: "luang pha bang", m: "Luang Prabang", tts: "หลวงพะบาง" },
    ],
  },
  {
    id: "family", script: "th", gloss: "My mother is a teacher.",
    words: [
      { w: "แม่", r: "mɛ̂ɛ", m: "mother", tts: "แม่", tone: ["falling"] },
      { w: "ของ", r: "khɔ̌ɔng", m: "of", tts: "ของ", tone: ["rising"] },
      { w: "ฉัน", r: "chǎn", m: "me", tts: "ฉัน", tone: ["rising"] },
      { w: "เป็น", r: "pen", m: "is", tts: "เป็น", tone: ["mid"] },
      { w: "ครู", r: "khruu", m: "teacher", tts: "ครู", tone: ["mid"] },
    ],
  },
  {
    id: "family", script: "lo", gloss: "My mother is a teacher.",
    words: [
      { w: "ແມ່", r: "mae", m: "mother", tts: "แม่" },
      { w: "ຂອງ", r: "khong", m: "of", tts: "ของ" },
      { w: "ຂ້ອຍ", r: "khoi", m: "me", tts: "ข้อย" },
      { w: "ເປັນ", r: "pen", m: "is", tts: "เป็น" },
      { w: "ຄູ", r: "khu", m: "teacher", tts: "คู" },
    ],
  },
];
