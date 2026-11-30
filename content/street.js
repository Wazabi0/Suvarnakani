// Street Reader signs: built-in packs with word tokens, and sign sources in word=reading=meaning form.
export const STREET_PACKS = [
  { id: "cafe", script: "th", title: "Café menu", place: "Bangkok", style: "cafe", lines: [
    [{ t: "ข้าว", id: "v-khaaw" }, { t: "ผัด", r: "phàt", m: "stir-fried", tone: ["low"] }, { t: "กุ้ง", r: "kûng", m: "shrimp", tone: ["falling"] }, { price: true, t: "๘๐", r: "pɛ̀ɛt-sìp", m: "80", tts: "แปดสิบ" }, { price: true, t: "บาท", id: "v-baht" }],
    [{ t: "น้ำ", id: "v-naam" }, { t: "มะนาว", id: "w-a1plus-51" }, { price: true, t: "๓๕", r: "sǎam-sìp-hâa", m: "35", tts: "สามสิบห้า" }, { price: true, t: "บาท", id: "v-baht" }],
    [{ t: "ส้มตำ", r: "sôm-tam", m: "papaya salad", tone: ["falling", "mid"] }, { t: "แซ่บ", id: "v-saep" }, { price: true, t: "๖๐", r: "hòk-sìp", m: "60", tts: "หกสิบ" }, { price: true, t: "บาท", id: "v-baht" }],
    [{ t: "กาแฟ", r: "kaa-fɛɛ", m: "coffee", tone: ["mid", "mid"] }, { t: "เย็น", r: "yen", m: "cold / iced", tone: ["mid"] }, { price: true, t: "๕๕", r: "hâa-sìp-hâa", m: "55", tts: "ห้าสิบห้า" }, { price: true, t: "บาท", id: "v-baht" }],
  ] },
  { id: "bts", script: "th", title: "Skytrain station", place: "Bangkok", style: "transit", lines: [
    [{ t: "สถานี", r: "sà-thǎa-nii", m: "station", tone: ["low", "rising", "mid"] }, { t: "สยาม", r: "sà-yǎam", m: "Siam", tone: ["low", "rising"] }],
    [{ t: "ทางออก", id: "v-exit" }, { t: "๓", id: "n-3" }],
    [{ t: "ห้องน้ำ", id: "v-toilet" }, { t: "ชาย", id: "w-signs-2" }, { t: "หญิง", id: "w-signs-3" }],
  ] },
  { id: "shop", script: "th", title: "Convenience store", place: "Bangkok", style: "shop", lines: [
    [{ t: "น้ำ", id: "v-naam" }, { t: "ดื่ม", r: "dʉ̀ʉm", m: "drinking", tone: ["low"] }, { price: true, t: "๑๐", r: "sìp", m: "10", tts: "สิบ" }, { price: true, t: "บาท", id: "v-baht" }],
    [{ t: "ขนม", id: "v-khanom" }, { t: "ลด", r: "lót", m: "discount (reduce)", tone: ["high"] }, { price: true, t: "๒๐%", r: "yîi-sìp pəə-sen", m: "20%", tts: "ยี่สิบเปอร์เซ็นต์" }],
    [{ t: "เปิด", id: "v-open" }, { price: true, t: "๒๔", r: "yîi-sìp-sìi", m: "24", tts: "ยี่สิบสี่" }, { t: "ชั่วโมง", r: "chûa-moong", m: "hours", tone: ["falling", "mid"] }],
  ] },
  { id: "temple", script: "th", title: "Temple notice", place: "Chiang Mai", style: "temple", lines: [
    [{ t: "กรุณา", id: "w-signs-10" }, { t: "ถอด", id: "w-signs-8" }, { t: "รองเท้า", r: "rɔɔng-tháaw", m: "shoes", tone: ["mid", "high"] }],
    [{ t: "ห้าม", id: "v-forbid" }, { t: "ถ่าย", id: "w-a1plus-32" }, { t: "รูป", id: "w-a1plus-31" }],
  ] },
  { id: "market", script: "lo", title: "Morning market", place: "Vientiane", style: "market", lines: [
    [{ t: "ຕະຫຼາດ", id: "v-talaat" }, { t: "ເຊົ້າ", r: "sao", m: "morning", tts: "เซ้า" }],
    [{ t: "ໝາກໄມ້", r: "mak mai", m: "fruit", tts: "หมากไม้" }, { t: "ລາຄາ", id: "v-price" }, { price: true, t: "໒໐໐໐໐", r: "sao phan", m: "20,000", tts: "ซาวพัน" }, { price: true, t: "ກີບ", id: "v-baht" }],
    [{ t: "ເຂົ້າໜຽວ", r: "khao niao", m: "sticky rice", tts: "เข้าเหนียว" }, { price: true, t: "໑໐໐໐໐", r: "sip phan", m: "10,000", tts: "สิบพัน" }, { price: true, t: "ກີບ", id: "v-baht" }],
  ] },
  { id: "talk-th", script: "th", title: "At the counter", place: "Bangkok", style: "chat", speakers: ["You", "Barista", "You", "Barista", "You", "Barista"], lines: [
    [{ t: "สวัสดี", id: "v-hello" }, { t: "ครับ", id: "p-khrap" }],
    [{ t: "สวัสดี", id: "v-hello" }, { t: "ค่ะ", id: "p-kha" }, { t: "รับ", r: "ráp", m: "receive / have (what would you like?)", tone: ["high"] }, { t: "อะไร", r: "à-rai", m: "what", tone: ["low", "mid"] }, { t: "คะ", id: "p-kha-q" }],
    [{ t: "กาแฟ", r: "kaa-fɛɛ", m: "coffee", tone: ["mid", "mid"] }, { t: "เย็น", r: "yen", m: "iced", tone: ["mid"] }, { t: "เท่าไร", id: "p-howmuch" }, { t: "ครับ", id: "p-khrap" }],
    [{ t: "๕๕", r: "hâa-sìp-hâa", m: "55", tts: "ห้าสิบห้า" }, { t: "บาท", id: "v-baht" }, { t: "ค่ะ", id: "p-kha" }],
    [{ t: "ขอบคุณ", id: "v-thanks" }, { t: "ครับ", id: "p-khrap" }],
    [{ t: "ไม่เป็นไร", id: "p-mai-pen-rai" }, { t: "ค่ะ", id: "p-kha" }],
  ] },
  // Screens (L3, RWB-6): a LINE chat with a driver, with the spellings people type, and the Grab app.
  { id: "line-th", script: "th", title: "LINE chat", place: "Your phone", style: "chat", speakers: ["Driver", "You", "Driver", "You", "Driver"], lines: [
    [{ t: "ถึง", id: "s-thueng" }, { t: "แล้ว", id: "w-grammar-10" }, { t: "ครับ", id: "p-khrap" }],
    [{ t: "รอ", id: "w-verbs-19" }, { t: "แป๊บ", r: "pɛ́p", m: "a moment (casual)", tone: ["high"] }, { t: "นะ", id: "p-na" }, { t: "ครับ", id: "p-khrap" }],
    [{ t: "คับ", r: "kháp", m: "ครับ as people type it in chats", tone: ["high"] }, { t: "โอเค", r: "oo-khee", m: "OK", tone: ["mid", "mid"] }],
    [{ t: "ขอบคุณ", id: "v-thanks" }, { t: "ครับ", id: "p-khrap" }, { t: "555", r: "hâa-hâa-hâa", m: "hahaha (5 is ห้า, hâa)", tts: "ฮ่าฮ่าฮ่า", num: true }],
    [{ t: "ได้", id: "p-dai" }, { t: "เลย", id: "w-core-10" }, { t: "จ้า", r: "jâa", m: "sure, OK (casual)", tone: ["falling"] }],
  ] },
  { id: "grab-th", script: "th", title: "Grab app", place: "Your phone", style: "chat", lines: [
    [{ t: "ยืนยัน", r: "yʉʉn-yan", m: "confirm", tone: ["mid", "mid"] }, { t: "การ", id: "w-a1plus-11" }, { t: "จอง", r: "jɔɔng", m: "book, reserve", tone: ["mid"] }],
    [{ t: "ยกเลิก", r: "yók-lə̂ək", m: "cancel", tone: ["high", "falling"] }],
    [{ t: "คนขับ", r: "khon-khàp", m: "driver", tone: ["mid", "low"] }, { t: "กำลัง", id: "w-grammar-12" }, { t: "มา", id: "v-maa" }],
    [{ t: "คนขับ", r: "khon-khàp", m: "driver", tone: ["mid", "low"] }, { t: "ถึง", id: "s-thueng" }, { t: "แล้ว", id: "w-grammar-10" }],
    [{ t: "ค่า", id: "w-core-49" }, { t: "โดยสาร", r: "dooi-sǎan", m: "passenger", tone: ["mid", "rising"] }, { price: true, t: "120", r: "nʉ̀ng-rɔ́ɔi-yîi-sìp", m: "120", tts: "หนึ่งร้อยยี่สิบ", num: true }, { price: true, t: "บาท", id: "v-baht" }],
  ] },
  { id: "talk-lo", script: "lo", title: "Market chat", place: "Luang Prabang", style: "chat", speakers: ["You", "Seller", "You", "Seller", "You"], lines: [
    [{ t: "ສະບາຍດີ", id: "v-hello" }, { t: "ເຈົ້າ", id: "p-khrap", m: "polite particle / yes" }],
    [{ t: "ສະບາຍດີ", id: "v-hello" }, { t: "ແຊບ", id: "v-saep" }, { t: "ເດີ", id: "p-na" }],
    [{ t: "ອັນນີ້", r: "an nii", m: "this one", tts: "อันนี้" }, { t: "ເທົ່າໃດ", id: "p-howmuch" }],
    [{ t: "໕໐໐໐", r: "ha phan", m: "5,000", tts: "ห้าพัน" }, { t: "ກີບ", id: "v-baht" }],
    [{ t: "ຂອບໃຈ", id: "v-thanks" }, { t: "ເຈົ້າ", id: "p-khrap", m: "polite particle / yes" }],
  ] },
];

export const SIGN_SRC = [
  { id: "cart", script: "th", title: "Street food cart", place: "Bangkok", style: "worn", src: `
ข้าวมันไก่=khâaw-man-kài=chicken rice $$50 $บาท :: Chicken rice, 50 baht
ก๋วยเตี๋ยว หมู $$60 $บาท :: Pork noodle soup, 60 baht
พิเศษ $$70 $บาท :: Large size, 70 baht
น้ำเปล่า=náam-plàao=plain water $$10 $บาท :: Plain water, 10 baht` },
  { id: "road", script: "th", title: "Road sign", place: "Bangkok", style: "road", src: `
ถนน สุขุมวิท=sù-khǔm-wít=Sukhumvit :: Sukhumvit Road
ซอย #11 :: Soi 11
ไป สนามบิน :: To the airport
เลี้ยว ซ้าย :: Turn left` },
  { id: "pharmacy", script: "th", title: "Pharmacy", place: "Chiang Mai", style: "green", src: `
ร้านขายยา :: Pharmacy
ยา แก้=kɛ̂ɛ=relieve ปวด :: Painkillers
ยา แก้ ไอ :: Cough medicine
เปิด #8 โมง เช้า :: Opens at 8 in the morning` },
  { id: "hospital", script: "th", title: "Hospital", place: "Bangkok", style: "hospital", src: `
โรงพยาบาล :: Hospital
ฉุกเฉิน :: Emergency
ทางเข้า :: Entrance
แผนก=phà-nɛ̀ɛk=department ทันตกรรม=than-tà-kam=dentistry (teeth) :: Dental department` },
  { id: "nightmarket", script: "th", title: "Night market", place: "Bangkok", style: "neon", src: `
ตลาด กลางคืน=klaang-khʉʉn=night :: Night market
เบียร์ เย็น $90 $บาท :: Cold beer, 90 baht
เปิด #6 โมง เย็น ถึง=thʉ̌ng=until เที่ยงคืน :: Open 6 p.m. to midnight` },
  { id: "sale", script: "th", title: "Shop banner", place: "Pattaya", style: "banner", src: `
ลดราคา=lót-raa-khaa=sale (lower the price) #50% :: Sale, 50% off
ซื้อ #1 แถม=thɛ̌ɛm=get free #1 :: Buy one, get one free
วันนี้ เท่านั้น=thâo-nán=only :: Today only` },
  { id: "busstop", script: "th", title: "Bus stop", place: "Bangkok", style: "transit", src: `
ป้าย รถเมล์=rót-mee=bus :: Bus stop
สาย=sǎai=line / route #29 :: Route 29
ไป หมอชิต=mɔ̌ɔ-chít=Mo Chit :: To Mo Chit` },
  { id: "hotel", script: "th", title: "Hotel front desk", place: "Krabi", style: "cafe", src: `
โรงแรม :: Hotel
ห้อง ว่าง=wâang=free / vacant :: Rooms available
เช็คเอาท์=chék-ao=check-out เที่ยง :: Check-out at noon` },
  { id: "massage", script: "th", title: "Massage shop", place: "Chiang Mai", style: "neon", src: `
นวด=nûat=massage แผนไทย=phɛ̌ɛn-thai=Thai-style :: Thai massage
#1 ชั่วโมง=chûa-moong=hour $300 $บาท :: One hour, 300 baht
นวด เท้า $250 $บาท :: Foot massage, 250 baht` },
  { id: "pier", script: "th", title: "River pier", place: "Bangkok", style: "river", src: `
ท่าเรือ=thâa-rʉa=pier ช้าง :: Tha Chang pier
เรือ ด่วน=dùan=express ธง=thong=flag ส้ม=sôm=orange :: Orange-flag express boat
ค่า=khâa=fee โดยสาร=dooi-sǎan=passenger $16 $บาท :: Fare 16 baht` },
  { id: "parking", script: "th", title: "Parking notice", place: "Khon Kaen", style: "road", src: `
ห้าม จอด รถ :: No parking
จอด ได้=dâai=can #2 ชั่วโมง :: Parking for two hours
ที่=thîi=place จอด รถ ชั้น #3 :: Car park on floor 3` },
  // The signs of a first week (L3, RWB-6): doors, taxis, no-go doors, fire exits, cash machines,
  // the 7-Eleven shelf, opening hours, a mall, a restroom and a wet floor.
  { id: "doors", script: "th", title: "Doors and lifts", place: "Bangkok", style: "hospital", src: `
ดึง :: Pull
ผลัก :: Push
ลิฟต์=líp=lift ชั้น #5 :: Lift to floor 5
บันได=ban-dai=stairs หนี=nǐi=escape ไฟ :: Fire stairs` },
  { id: "taxi", script: "th", title: "Taxi", place: "Bangkok", style: "banner", src: `
ว่าง :: Free, for hire (the red light on a taxi)
แท็กซี่ มิเตอร์=mí-təə=meter :: Metered taxi
ค่า โดยสาร=dooi-sǎan=passenger เริ่มต้น=rə̂əm-tôn=starting at ฿35 :: Fares from 35 baht` },
  { id: "nogo", script: "th", title: "Staff only", place: "Bangkok", style: "road", src: `
ห้าม เข้า :: No entry
เฉพาะ พนักงาน=phá-nák-ngaan=staff :: Staff only
ห้าม สูบ=sùup=smoke บุหรี่=bù-rìi=cigarette :: No smoking
ปิด ปรับปรุง=pràp-prung=renovate :: Closed for renovation` },
  { id: "fire", script: "th", title: "Fire exit", place: "Chiang Mai", style: "green", src: `
ทางออก ฉุกเฉิน :: Emergency exit
ทางหนีไฟ=thaang-nǐi-fai=fire escape :: Fire escape
ห้าม ใช้ ลิฟต์=líp=lift เมื่อ เกิด ไฟไหม้=fai-mâi=fire :: Don't use the lift in a fire` },
  { id: "atm", script: "th", title: "Cash machine", place: "Pattaya", style: "market", src: `
ถอน=thɔ̌ɔn=withdraw เงิน :: Withdraw cash
ฝาก=fàak=deposit เงิน :: Deposit cash
ยอด=yɔ̂ɔt=total เงิน คงเหลือ=khong-lʉ̌a=remaining :: Balance
กรุณา ใส่ รหัส :: Please enter your PIN` },
  { id: "seven", script: "th", title: "7-Eleven shelf", place: "Bangkok", style: "shop", src: `
น้ำ ดื่ม ฿7 :: Drinking water, 7 baht
ขนมปัง=khà-nǒm-pang=bread 25.- :: Bread, 25 baht
นม เย็น 15.- :: Cold milk, 15 baht
ซื้อ #2 ชิ้น ลด #10% :: Buy two, 10% off
อุ่น=ùn=warm (heat up) ไหม คะ :: Shall I heat it up?
รับ=ráp=take ถุง ไหม คะ :: Do you want a bag?` },
  { id: "hours", script: "th", title: "Opening hours", place: "Khon Kaen", style: "cafe", src: `
เวลา ทำการ=tham-kaan=open for business :: Opening hours
จ.-ศ. 08.30-16.30 น. :: Monday to Friday, 8:30 a.m. to 4:30 p.m.
ส. 09.00-12.00 น. :: Saturday, 9 a.m. to noon
ปิด ทุก วันอาทิตย์ :: Closed every Sunday` },
  { id: "mall", script: "th", title: "Mall directory", place: "Bangkok", style: "transit", src: `
ยินดี ต้อนรับ :: Welcome
ชั้น #1 ร้านค้า=ráan-kháa=shops :: Floor 1: shops
ชั้น #4 ศูนย์อาหาร=sǔun-aa-hǎan=food court :: Floor 4: food court
ชั้น #5 โรงหนัง=roong-nǎng=cinema :: Floor 5: cinema` },
  { id: "toilet", script: "th", title: "Restroom", place: "Ayutthaya", style: "river", src: `
ห้องน้ำ ชาย :: Men's toilet
ห้องน้ำ หญิง :: Women's toilet
กรุณา ทิ้ง กระดาษ ลง ถัง=thǎng=bin :: Please put the paper in the bin
ห้าม ทิ้ง ขยะ :: No littering` },
  { id: "careful", script: "th", title: "Wet floor", place: "Phuket", style: "banner", src: `
ระวัง พื้น=phʉ́ʉn=floor ลื่น=lʉ̂ʉn=slippery :: Caution, slippery floor
อันตราย ห้าม เข้า :: Danger, no entry
โปรด ระวัง ขั้น=khân=step บันได=ban-dai=stairs :: Please mind the step` },
  { id: "lo-road", script: "lo", title: "Road sign", place: "Vientiane", style: "road", src: `
ຖະໜົນ ລ້ານຊ້າງ=laan xang=Lane Xang :: Lane Xang Avenue
ໄປ ສະໜາມບິນ :: To the airport
ລ້ຽວ ຂວາ :: Turn right` },
  { id: "lo-noodle", script: "lo", title: "Noodle shop", place: "Luang Prabang", style: "worn", src: `
ຮ້ານ ເຝີ :: Noodle shop
ເຝີ ຊີ້ນ $30000 $ກີບ :: Beef noodle soup, 30,000 kip
ເຂົ້າປຽກ=khao piak=rice noodle soup $25000 $ກີບ :: Khao piak, 25,000 kip
ນ້ຳ $5000 $ກີບ :: Water, 5,000 kip` },
  { id: "lo-pharmacy", script: "lo", title: "Pharmacy", place: "Vientiane", style: "green", src: `
ຮ້ານຂາຍຢາ :: Pharmacy
ຢາ ແກ້=kae=relieve ໄຂ້ :: Fever medicine
ເປີດ=poet=open #8 ໂມງ=mong=o'clock :: Opens at 8` },
  { id: "lo-bus", script: "lo", title: "Bus station", place: "Vientiane", style: "transit", src: `
ສະຖານີ ລົດເມ :: Bus station
ໄປ ຫຼວງພະບາງ=luang phabang=Luang Prabang :: To Luang Prabang
ອອກ #7 ໂມງ=mong=o'clock ເຊົ້າ=sao=morning :: Leaves at 7 in the morning` },
];
