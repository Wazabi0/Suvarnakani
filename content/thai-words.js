// Thai words whose reading does not follow from the spelling rules (moved out of SuvarnaKani.jsx in 0.90).
/* The letters of each spoken syllable, for words whose syllables don't follow from the spelling
 * (TONE-3, TONE-8, TONE-9). The reading comes from the course or TH_WORDS. "(ล)" marks a letter
 * read twice: the final of one syllable is the start of an unwritten linking syllable (ผล-ละ-ไม้). */
export const TH_SPLITS = {
  ตำรวจ: ["ตำ", "รวจ"], ประโยค: ["ประ", "โยค"],
  สามารถ: ["สา", "มารถ"], ผลไม้: ["ผล", "(ล)", "ไม้"], ภรรยา: ["ภรร", "(ร)", "ยา"], ญาติ: ["ญาติ"], มกราคม: ["มก", "(ก)", "รา", "คม"],
  พฤษภาคม: ["พฤษ", "(ษ)", "ภา", "คม"], กรกฎาคม: ["ก", "ร", "ก", "ฎา", "คม"], พฤศจิกายน: ["พฤศ", "(ศ)", "จิ", "กา", "ยน"], โทรศัพท์: ["โท", "ร", "ศัพท์"],
  ภูมิใจ: ["ภูมิ", "ใจ"], สกปรก: ["สก", "(ก)", "ปรก"], ภาษาอังกฤษ: ["ภา", "ษา", "อัง", "กฤษ"], กรุณา: ["ก", "รุ", "ณา"],
  // TH_WORDS
  ชาติ: ["ชาติ"], เหตุ: ["เหตุ"], ธาตุ: ["ธาตุ"], เกียรติ: ["เกียรติ"], ภูมิ: ["ภูมิ"], ประวัติ: ["ประ", "วัติ"], คุณภาพ: ["คุณ", "(ณ)", "ภาพ"],
  ราชการ: ["ราช", "(ช)", "การ"], สุขภาพ: ["สุข", "(ข)", "ภาพ"], ปกติ: ["ปก", "(ก)", "ติ"], จักรยาน: ["จัก", "(ก)ร", "ยาน"], ตุ๊กตา: ["ตุ๊ก", "(ก)", "ตา"],
  วิทยาลัย: ["วิท", "(ท)", "ยา", "ลัย"], โทรทัศน์: ["โท", "ร", "ทัศน์"], ประวัติศาสตร์: ["ประ", "วัต", "(ต)ิ", "ศาสตร์"],
  มหาวิทยาลัย: ["ม", "หา", "วิท", "(ท)", "ยา", "ลัย"], อุบัติเหตุ: ["อุ", "บัต", "(ต)ิ", "เหตุ"], สมบัติ: ["สม", "บัติ"], แสดง: ["แส", "ดง"],
  เสมอ: ["เส", "มอ"], เฉพาะ: ["เฉ", "พาะ"], เสด็จ: ["เส", "ด็จ"], แผนก: ["แผ", "นก"], อังกฤษ: ["อัง", "กฤษ"], ทฤษฎี: ["ทฤษ", "(ษ)", "ฎี"],
  ประพฤติ: ["ประ", "พฤติ"], ธรรมดา: ["ธรรม", "(ม)", "ดา"], ธรรมชาติ: ["ธรรม", "(ม)", "ชาติ"], บริการ: ["บ", "ริ", "การ"], ไปรษณีย์: ["ไปร", "ษ", "ณีย์"],
  จราจร: ["จ", "รา", "จร"],
  // Signs (L1, L3)
  อันตราย: ["อัน", "ต", "ราย"], กรุงเทพมหานคร: ["กรุง", "เทพ", "ม", "หา", "น", "คร"],
  // The next words (L6)
  ชาร์จ: ["ชาร์จ"],
  // Loanwords (L4)
  คอนเสิร์ต: ["คอน", "เสิร์ต"], อพาร์ตเมนต์: ["อ", "พาร์ต", "เมนต์"], ฟาร์ม: ["ฟาร์ม"], กอล์ฟ: ["กอล์ฟ"], ไอศกรีม: ["ไอ", "ศ", "กรีม"],
  // Words (0.90)
  ธุรกิจ: ["ธุ", "ร", "กิจ"], พุทธ: ["พุทธ"], เทศกาล: ["เทศ", "(ศ)", "กาล"], รัฐบาล: ["รัฐ", "(ฐ)", "บาล"], สระ: ["ส", "ระ"], พจนานุกรม: ["พจ", "(จ)", "นา", "นุ", "กรม"],
  การ์ด: ["การ์ด"], มังสวิรัติ: ["มัง", "ส", "วิ", "รัติ"], ศิลปะ: ["ศิล", "(ล)", "ปะ"], รสชาติ: ["รส", "ชาติ"], วัฒนธรรม: ["วัฒ", "(ฒ)", "น", "ธรรม"], ศาสนา: ["ศาส", "(ส)", "นา"],
  สาธารณะ: ["สา", "ธา", "ร", "ณะ"], เอกสาร: ["เอก", "(ก)", "สาร"], ชนบท: ["ชน", "(น)", "บท"], ศาลพระภูมิ: ["ศาล", "พระ", "ภูมิ"], วรรณยุกต์: ["วรรณ", "(ณ)", "ยุกต์"],
  กษัตริย์: ["ก", "ษัตริย์"], ราตรีสวัสดิ์: ["รา", "ตรี", "ส", "วัสดิ์"],
  สุวรรณภูมิ: ["สุ", "วรรณ", "(ณ)", "ภูมิ"], บิณฑบาต: ["บิณ", "ฑ", "บาต"], พระมหากษัตริย์: ["พระ", "ม", "หา", "ก", "ษัตริย์"], กรุงเทพฯ: ["กรุง", "เทพฯ"],
};
/* Common words outside the course that the spelling rules read wrong (TONE-8, TONE-9), so the
 * Decoder knows them. Their syllables are in TH_SPLITS. */
export const TH_WORDS = [
  ["ชาติ", "châat", "nation", "falling"], ["เหตุ", "hèet", "cause, reason", "low"], ["ธาตุ", "thâat", "element", "falling"], ["เกียรติ", "kìat", "honour", "low"],
  ["ภูมิ", "phuum", "land; level", "mid"], ["ประวัติ", "prà-wàt", "history (of a person or place)", "low low"], ["คุณภาพ", "khun-ná-phâap", "quality", "mid high falling"],
  ["ราชการ", "râat-chá-kaan", "government service", "falling high mid"], ["สุขภาพ", "sùk-khà-phâap", "health", "low low falling"], ["ปกติ", "pòk-kà-tì", "normal, usual", "low low low"],
  ["จักรยาน", "jàk-krà-yaan", "bicycle", "low low mid"], ["ตุ๊กตา", "túk-kà-taa", "doll", "high low mid"], ["วิทยาลัย", "wít-thá-yaa-lai", "college", "high high mid mid"],
  ["โทรทัศน์", "thoo-rá-thát", "television", "mid high high"], ["ประวัติศาสตร์", "prà-wàt-tì-sàat", "history", "low low low low"],
  ["มหาวิทยาลัย", "má-hǎa-wít-thá-yaa-lai", "university", "high rising high high mid mid"], ["อุบัติเหตุ", "ù-bàt-tì-hèet", "accident", "low low low low"],
  ["สมบัติ", "sǒm-bàt", "property, treasure", "rising low"], ["แสดง", "sà-dɛɛng", "show, perform", "low mid"], ["เสมอ", "sà-mə̌ə", "always; equal", "low rising"],
  ["เฉพาะ", "chà-phɔ́", "only, specific", "low high"], ["เสด็จ", "sà-dèt", "go (royal)", "low low"], ["แผนก", "phà-nɛ̀ɛk", "department", "low low"],
  ["อังกฤษ", "ang-krìt", "English, England", "mid low"], ["ทฤษฎี", "thrít-sà-dii", "theory", "high low mid"], ["ประพฤติ", "prà-phrʉ́t", "behave", "low high"],
  ["ธรรมดา", "tham-má-daa", "ordinary", "mid high mid"], ["ธรรมชาติ", "tham-má-châat", "nature", "mid high falling"], ["บริการ", "bɔɔ-rí-kaan", "service", "mid high mid"],
  ["ไปรษณีย์", "prai-sà-nii", "post office", "mid low mid"], ["จราจร", "jà-raa-jɔɔn", "traffic", "low mid mid"],
].map(([th, thRoman, meaning, tones]) => ({ th, thRoman, meaning, tone: tones.split(" ") }));
/* Words built of known words whose parts don't give the meaning (ผีเสื้อ is no ghost and no shirt), so
 * they stay in one piece when a line is split. */
export const TH_WHOLE = new Set(["ผีเสื้อ", "หลังคา", "น้ำมัน", "หนังสือพิมพ์", "กำลังใจ", "พระอาทิตย์", "น้ำใจ", "ใจเย็น", "ใจร้อน", "ตลาดนัด", "เดินทาง", "หนังสือเดินทาง", "จำเป็น", "ตั้งใจ", "หมู่บ้าน", "พอใจ", "ปั๊มน้ำมัน", "ตรงเวลา"]);
/* The other words in the everyday lines (0.90), so a line can show every word's meaning: thai|reading|meaning. */
export const TH_LINE_WORDS = `พร้า|phráa|machete
งาม|ngaam|beautiful
จัง|jang|so, really
กระทะ|krà-thá|pan
เครดิต|khree-dìt|credit
สุวรรณภูมิ|sù-wan-ná-phuum|Suvarnabhumi (airport)
สนิท|sà-nìt|close (friend)
ถั่ว|thùa|peanut, bean
ญี่ปุ่น|yîi-pùn|Japan
เจ้าพระยา|jâo-phrá-yaa|Chao Phraya (river)
ไอที|ai-thii|IT
สิ้น|sîn|end
แรง|rɛɛng|strong, hard
ลุมพินี|lum-phí-nii|Lumphini (park)
ค้า|kháa|trade
รอบ|rɔ̂ɔp|round, around
ภูเก็ต|phuu-kèt|Phuket
ริม|rim|beside, edge
ดูแล|duu-lɛɛ|take care of
พักผ่อน|phák-phɔ̀ɔn|rest
ร้อง|rɔ́ɔng|sing, cry out
ฟาก|fâak|side (of a river)
ตึก|tʉ̀k|building
คัด|khát|blocked (nose)
ดอย|dɔɔi|mountain (in the north)
ค้าง|kháang|stuck, frozen
ผักชี|phàk-chii|coriander
เจ|jee|vegan (at the festival)
บิณฑบาต|bin-thá-bàat|collect alms
ยูทูบ|yuu-thûup|YouTube
สู่|sùu|to, into
น็อก|nɔ́k|knock
คั้น|khán|squeezed
รด|rót|to water
ปั่น|pàn|pedal; blended
เล็บ|lép|nail
โหลด|lòot|download
ชุด|chút|outfit, set
ส่อง|sɔ̀ɔng|look into; shine
โขง|khǒong|Mekong
บีบ|bìip|squeeze
ทีม|thiim|team
ปลาร้า|plaa-ráa|fermented fish
ดีเลย์|dii-lee|delayed
คาราโอเกะ|khaa-raa-oo-kè|karaoke
โดน|doon|be hit by
เยี่ยม|yîam|visit
รวม|ruam|include
วิน|win|motorbike taxi stand
ข้อ|khɔ̂ɔ|point, item
พลาด|phlâat|miss, slip
ไฟล์|fai|file
กูเกิล|kuu-kəən|Google
แต่ง|tɛ̀ng|make up, decorate
ยิม|yim|gym
ล่ม|lôm|go down, sink
โซเชียล|soo-chian|social
มีเดีย|mii-dia|media
ไหม้|mâi|burnt
ดัน|dan|push
เปอร์เซ็นต์|pəə-sen|per cent
ลูกทุ่ง|lûuk-thûng|Thai country music
ทุ่ง|thûng|field
เหยียบ|yìap|step on
สูบ|sùup|smoke, pump
บุหรี่|bù-rìi|cigarette
จตุจักร|jà-tù-jàk|Chatuchak
กัด|kàt|bite
ประสบ|prà-sòp|meet with
งูเห่า|nguu-hào|cobra
สับ|sàp|chopped
มะลิ|má-lí|jasmine
นับ|náp|count
นับถือ|náp-thʉ̌ʉ|respect, follow (a religion)
พก|phók|carry on you
คล้าย|khláai|similar
ด้าน|dâan|side
ขจี|khà-jii|lush
ร่วง|rûang|fall (leaves)
เตรียม|triam|prepare
ครบ|khróp|complete
ผง|phǒng|powder
กะหรี่|kà-rìi|curry
ช่วง|chûang|during, period
เกี๊ยว|kíaw|wonton
ทา|thaa|spread on
หัก|hàk|break
แขวน|khwɛ̌ɛn|hang
ลึก|lʉ́k|deep
ฝุ่น|fùn|dust
ฉีด|chìit|inject, spray
ฝั่ง|fàng|shore, side
ไถนา|thǎi-naa|plough a field
รั่ว|rûa|leak
หยอดเหรียญ|yɔ̀ɔt-rǐan|coin-operated
พระมหากษัตริย์|phrá-má-hǎa-kà-sàt|the king
กรุงเทพฯ|krung-thêep|Bangkok`;
