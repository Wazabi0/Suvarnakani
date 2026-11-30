// Mekong Predictor: the sound laws between Thai and Lao.
export const BRIDGE_LAWS = [
  { id: "cluster", name: "Clusters drop", rule: "Thai keeps old pl-, kr-, kl- clusters. Lao drops the second consonant.", words: [
    { th: "ปลา", lo: "ປາ", r: "plaa → paa", m: "fish", tl: "ปา", naive: [["ປລາ", "You kept the l. Lao drops the second consonant of a cluster."]] },
    { th: "ครู", lo: "ຄູ", r: "khruu → khuu", m: "teacher", tl: "คู", naive: [["ຄຣູ", "You kept the r. Lao drops it: ຄູ."], ["ຄລູ", "Lao drops the second consonant entirely."]] },
    { th: "กลาง", lo: "ກາງ", r: "klaang → kaang", m: "middle", tl: "กาง", naive: [["ກລາງ", "You kept the l. Lao drops the second consonant of a cluster."]] },
    { th: "ใกล้", lo: "ໃກ້", r: "klâi → kai", m: "near", tl: "ใก้", naive: [["ໃກລ້", "You kept the l. Lao drops it, and the tone mark moves onto ກ."]] },
  ] },
  { id: "r-h", name: "ร becomes ຮ", rule: "In native words Thai r usually corresponds to Lao h (ຮ).", words: [
    { th: "รัก", lo: "ຮັກ", r: "rák → hak", m: "love", tl: "ฮัก", naive: [["ລັກ", "Here Lao uses ຮ (h), not ລ. ລັກ means 'steal'."], ["ຣັກ", "Lao ຣ is for names and loans. Native words use ຮ."]] },
    { th: "ร้อน", lo: "ຮ້ອນ", r: "rɔ́ɔn → hon", m: "hot", tl: "ฮ้อน", naive: [["ລ້ອນ", "Native Thai ร → Lao ຮ here."]] },
    { th: "เรือน", lo: "ເຮືອນ", r: "rʉan → heuan", m: "house", tl: "เฮือน", naive: [["ເລືອນ", "Native Thai ร → Lao ຮ here."]] },
    { th: "รู้", lo: "ຮູ້", r: "rúu → hu", m: "know", tl: "ฮู้", naive: [["ລູ້", "Native Thai ร → Lao ຮ here."]] },
  ] },
  { id: "ch-x", name: "ช and ซ become ຊ", rule: "Thai ch (ช) and s (ซ) both correspond to Lao ຊ, pronounced s or x.", words: [
    { th: "ช้าง", lo: "ຊ້າງ", r: "cháang → xang", m: "elephant", tl: "ซ้าง", naive: [["ຈ້າງ", "Thai ช is not Lao ຈ. Use ຊ."], ["ສ້າງ", "ສ is the high-class s. Thai ช (low) → Lao ຊ (low)."]] },
    { th: "ชื่อ", lo: "ຊື່", r: "chʉ̂ʉ → xeu", m: "name", tl: "ซื่อ", naive: [["ຊື່ອ", "Lao drops the silent อ that Thai writes after ื."]] },
    { th: "ซื้อ", lo: "ຊື້", r: "sʉ́ʉ → xeu", m: "buy", tl: "ซื้อ", naive: [["ຊື້ອ", "Lao drops the silent อ that Thai writes after ื."]] },
    { th: "ชาย", lo: "ຊາຍ", r: "chaai → xai", m: "man / male", tl: "ซาย", naive: [["ຈາຍ", "Thai ช → Lao ຊ, not ຈ."]] },
  ] },
  { id: "silent", name: "Silent letters vanish", rule: "Thai keeps etymological letters and silences them with ◌์. Lao writes only what is spoken.", words: [
    { th: "เบียร์", lo: "ເບຍ", r: "bia", m: "beer", tl: "เบีย", naive: [["ເບຍຣ໌", "Lao has no silent letters here. Drop the ร์."]] },
    { th: "ศูนย์", lo: "ສູນ", r: "sǔun → sun", m: "zero / centre", tl: "สูน", naive: [["ສູນຍ໌", "Drop the silent ย์. And ศ becomes plain ສ."]] },
    { th: "อาทิตย์", lo: "ອາທິດ", r: "aa-thít → athit", m: "sun / week", tl: "อาทิด", naive: [["ອາທິຕ", "Lao spells the final t sound with ດ."]] },
    { th: "ไปรษณีย์", lo: "ໄປສະນີ", r: "prai-sà-nii → paisanii", m: "post office", tl: "ไปสะนี", naive: [["ໄປຣສະນີ", "Drop the r of the cluster too."]] },
  ] },
  { id: "hn", name: "ห นำ becomes one letter", rule: "Lao fuses silent h + n and h + m into single letters ໜ and ໝ. Other combinations stay as two letters.", words: [
    { th: "หมา", lo: "ໝາ", r: "mǎa → maa", m: "dog", tl: "หมา", naive: [["ຫມາ", "Lao writes ຫ + ມ as the single letter ໝ."]] },
    { th: "หนาว", lo: "ໜາວ", r: "nǎaw → nao", m: "cold", tl: "หนาว", naive: [["ຫນາວ", "Lao writes ຫ + ນ as the single letter ໜ."]] },
    { th: "หมู", lo: "ໝູ", r: "mǔu → mu", m: "pig / pork", tl: "หมู", naive: [["ຫມູ", "Lao writes ຫ + ມ as ໝ."]] },
    { th: "หนึ่ง", lo: "ໜຶ່ງ", r: "nʉ̀ng → neung", m: "one", tl: "หนึ่ง", naive: [["ຫນຶ່ງ", "Lao writes ຫ + ນ as ໜ."]] },
  ] },
  { id: "sanskrit", name: "Sanskrit letters merge", rule: "Thai keeps several letters for one sound (ศ ษ ส, ภ พ, ธ ท, ณ น). Lao uses one: ສ, ພ, ທ, ນ.", words: [
    { th: "ภาษา", lo: "ພາສາ", r: "phaa-sǎa → phasa", m: "language", tl: "พาสา", naive: [["ພາຊາ", "ษ is an s sound: Lao ສ."]] },
    { th: "ศาลา", lo: "ສາລາ", r: "sǎa-laa → sala", m: "pavilion", tl: "สาลา", naive: [["ຊາລາ", "ศ is the high-class s: Lao ສ."]] },
    { th: "พิเศษ", lo: "ພິເສດ", r: "phí-sèet → phiset", m: "special", tl: "พิเสด", naive: [["ພິເສສ", "As a final, ษ sounds -t. Lao spells final t with ດ."]] },
    { th: "ธรรมดา", lo: "ທຳມະດາ", r: "tham-má-daa → thammada", m: "ordinary", tl: "ทำมะดา", naive: [["ທັມມະດາ", "Lao writes the -am syllable with ຳ."]] },
  ] },
  { id: "ua", name: "◌ัว becomes ◌ົວ", rule: "The Thai vowel -ua written ◌ัว is written ◌ົວ in Lao.", words: [
    { th: "บัว", lo: "ບົວ", r: "bua", m: "lotus", tl: "บัว", naive: [["ບັວ", "Lao uses ◌ົ (mai kong) for -ua, not ◌ັ."]] },
    { th: "ผัว", lo: "ຜົວ", r: "phǔa → phua", m: "husband", tl: "ผัว", register: "Thai ผัว is casual and can sound crude; the polite word is สามี. Lao ຜົວ is neutral.", naive: [["ຜັວ", "Lao uses ◌ົ for -ua."]] },
    { th: "หัว", lo: "ຫົວ", r: "hǔa → hua", m: "head", tl: "หัว", naive: [["ຫັວ", "Lao uses ◌ົ for -ua."]] },
  ] },
  { id: "o", name: "Hidden o gets written", rule: "Thai leaves the short o between consonants unwritten (นก). Lao writes it with ◌ົ.", words: [
    { th: "นก", lo: "ນົກ", r: "nók → nok", m: "bird", tl: "นก", naive: [["ນກ", "Lao always writes the short o: ◌ົ."]] },
    { th: "คน", lo: "ຄົນ", r: "khon", m: "person", tl: "คน", naive: [["ຄນ", "Lao writes the hidden o with ◌ົ."]] },
    { th: "ผม", lo: "ຜົມ", r: "phǒm → phom", m: "hair", tl: "ผม", naive: [["ຜມ", "Lao writes the hidden o with ◌ົ."]] },
    { th: "รถ", lo: "ລົດ", r: "rót → lot", m: "car", tl: "ลด", exception: "Also a loanword: Thai ร becomes ລ here, not ຮ (see the loanword law), and final ถ becomes ດ.", naive: [["ຮົດ", "รถ is a loanword, so ร becomes ລ: ລົດ."]] },
  ] },
  { id: "ia", name: "เ◌ีย becomes ເ◌ຍ or ◌ຽ", rule: "Open -ia (เ◌ีย) is ເ◌ຍ in Lao. With a final consonant it becomes ◌ຽ◌.", words: [
    { th: "เมีย", lo: "ເມຍ", r: "mia", m: "wife", tl: "เมีย", register: "Thai เมีย is casual; the polite word is ภรรยา. Lao ເມຍ is neutral.", naive: [["ເມີຍ", "Lao doesn't write the ◌ີ: just ເ◌ຍ."]] },
    { th: "เสีย", lo: "ເສຍ", r: "sǐa → sia", m: "broken / lose", tl: "เสีย", naive: [["ເສີຍ", "Lao doesn't write the ◌ີ: just ເ◌ຍ."]] },
    { th: "เรียน", lo: "ຮຽນ", r: "rian → hian", m: "study", tl: "เฮียน", naive: [["ເຮຍນ", "With a final consonant, -ia is written ◌ຽ: ຮຽນ."], ["ເລຍນ", "Native ร → ຮ, and closed -ia is ◌ຽ: ຮຽນ."]] },
    { th: "เขียน", lo: "ຂຽນ", r: "khǐan → khian", m: "write", tl: "เขียน", naive: [["ເຂຍນ", "With a final consonant, -ia is written ◌ຽ: ຂຽນ."]] },
  ] },
  { id: "ao", name: "เ◌า becomes ເ◌ົາ", rule: "Thai -ao (เ◌า) is written ເ◌ົາ in Lao, with ◌ົ on top.", words: [
    { th: "เขา", lo: "ເຂົາ", r: "khǎo → khao", m: "he / she", tl: "เขา", naive: [["ເຂາ", "Lao adds ◌ົ: ເຂົາ."]] },
    { th: "เรา", lo: "ເຮົາ", r: "rao → hao", m: "we", tl: "เฮา", naive: [["ເລົາ", "Native ร → ຮ: ເຮົາ."], ["ເຮາ", "Lao adds ◌ົ: ເຮົາ."]] },
    { th: "เมา", lo: "ເມົາ", r: "mao", m: "drunk", tl: "เมา", naive: [["ເມາ", "Lao adds ◌ົ: ເມົາ."]] },
  ] },
  // Five more regular correspondences (LAO-11).
  { id: "r-loan", name: "ร in loanwords becomes ລ", rule: "In words borrowed from Sanskrit, Pali or Khmer, Thai ร (and ฤ) corresponds to Lao ລ. Native words still take ຮ.", words: [
    { th: "รถ", lo: "ລົດ", r: "rót → lot", m: "car", tl: "ลด", naive: [["ຮົດ", "รถ is a Sanskrit loan (ratha): ร becomes ລ, not ຮ."]] },
    { th: "ราคา", lo: "ລາຄາ", r: "raa-khaa → lakha", m: "price", tl: "ลาคา", naive: [["ຮາຄາ", "ราคา is a loanword: ร becomes ລ."]] },
    { th: "ระวัง", lo: "ລະວັງ", r: "rá-wang → lavang", m: "be careful", tl: "ละวัง", naive: [["ຮະວັງ", "A loanword: ร becomes ລ."]] },
    { th: "ฤดู", lo: "ລະດູ", r: "rʉ́-duu → laduu", m: "season", tl: "ละดู", naive: [["ຮະດູ", "ฤ is the Sanskrit r: Lao writes ລະ."], ["ລິດູ", "Lao writes ฤ as ລະ, with ◌ະ."]] },
  ] },
  { id: "thr", name: "ทร becomes ຊ", rule: "Thai ทร is said s (ทราบ sâap). Lao writes the sound it hears: ຊ, low class like ท.", words: [
    { th: "ทราบ", lo: "ຊາບ", r: "sâap → xap", m: "know (polite)", tl: "ซาบ", naive: [["ທາບ", "Thai ทร sounds s, so Lao writes ຊ."], ["ສາບ", "ทร is low class, so it becomes low-class ຊ, not ສ."]] },
    { th: "ทราย", lo: "ຊາຍ", r: "saai → xai", m: "sand", tl: "ซาย", naive: [["ທາຍ", "Thai ทร sounds s, so Lao writes ຊ."], ["ສາຍ", "ສາຍ is another word (line, late). ทร becomes low-class ຊ."]] },
  ] },
  { id: "taikhu", name: "◌็ becomes ◌ັ", rule: "Thai writes ◌็ (mai taikhu) to make เ or แ short before a final. Lao writes ◌ັ in the same place.", words: [
    { th: "เด็ก", lo: "ເດັກ", r: "dèk → dek", m: "child", tl: "เด็ก", naive: [["ເດກ", "Lao needs ◌ັ to keep the vowel short: ເດັກ."]] },
    { th: "เป็น", lo: "ເປັນ", r: "pen", m: "be", tl: "เป็น", naive: [["ເປນ", "Lao writes ◌ັ where Thai writes ◌็: ເປັນ."]] },
    { th: "เจ็ด", lo: "ເຈັດ", r: "jèt → chet", m: "seven", tl: "เจ็ด", naive: [["ເຈດ", "Lao writes ◌ັ where Thai writes ◌็: ເຈັດ."]] },
  ] },
  { id: "silent-tail", name: "A silent tail after the vowel drops", rule: "Thai writes a silent อ after ◌ื and a silent ย after ไ in some words. Lao writes only what is said.", words: [
    { th: "ไทย", lo: "ໄທ", r: "thai", m: "Thai", tl: "ไท", naive: [["ໄທຍ", "Lao drops the silent ย: ໄທ."]] },
    { th: "มือ", lo: "ມື", r: "mʉʉ → meu", m: "hand", tl: "มือ", naive: [["ມືອ", "Lao drops the silent อ after ◌ື: ມື."]] },
    { th: "คือ", lo: "ຄື", r: "khʉʉ → kheu", m: "is / namely", tl: "คือ", naive: [["ຄືອ", "Lao drops the silent อ after ◌ື: ຄື."]] },
  ] },
  { id: "nyo", name: "ญ and หญ become ຍ", rule: "Thai ญ, with or without a silent ห, corresponds to Lao ຍ, said ny. Lao keeps the ຫ only where the word needs its tone.", words: [
    { th: "หญิง", lo: "ຍິງ", r: "yǐng → nying", m: "woman", tl: "ญิง", exception: "The tone changes too. Thai หญิง is High class (the silent ห), so it rises. Lao ຍິງ is low-class ຍ, live, so it is High.", naive: [["ຫຍິງ", "Lao writes plain ຍ here: ຍິງ."]] },
    { th: "ใหญ่", lo: "ໃຫຍ່", r: "yài → nyai", m: "big", tl: "ใหญ่", naive: [["ໃຍ່", "Here Lao keeps the ຫ: ໃຫຍ່."], ["ໃຫຢ່", "Thai ญ is Lao ຍ (ny), not ຢ (y)."]] },
    { th: "ญาติ", lo: "ຍາດ", r: "yâat → nyat", m: "relative", tl: "ญาด", naive: [["ຍາຕິ", "Lao drops the silent ◌ิ and spells the final t with ດ: ຍາດ."]] },
  ] },
];
