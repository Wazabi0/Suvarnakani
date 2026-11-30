// Word Garden words, one per line: thai|lao|reading|meaning|example thai|example english[|lao meaning].
// A word's id is its #section and position (w-<section>-<n>), so never reorder or delete lines; add new ones at the end of a section.
export const GARDEN_SRC = `#food
หมู|ໝູ|mǔu|pork / pig|ข้าวผัดหมู|fried rice with pork
เนื้อ|ຊີ້ນ|nʉ́a|meat / beef|ไม่กินเนื้อ|I don't eat beef
กุ้ง|ກຸ້ງ|kûng|shrimp|ต้มยำกุ้ง|spicy shrimp soup
ไข่|ໄຂ່|khài|egg|ไข่ดาว|fried egg
ผัก|ຜັກ|phàk|vegetables|ผัดผัก|stir-fried vegetables
ผลไม้|ໝາກໄມ້|phǒn-lá-mái|fruit|ชอบกินผลไม้|I like eating fruit
น้ำแข็ง|ນ້ຳກ້ອນ|náam-khɛ̌ng|ice|ไม่ใส่น้ำแข็ง|no ice, please
ชา|ຊາ|chaa|tea|ชาเย็น|iced tea
นม|ນົມ|nom|milk|ชานม|milk tea
เบียร์|ເບຍ|bia|beer|เบียร์เย็น|cold beer
ข้าวเหนียว|ເຂົ້າໜຽວ|khâaw-nǐaw|sticky rice|ข้าวเหนียวมะม่วง|mango sticky rice
ก๋วยเตี๋ยว|ເຝີ|kǔai-tǐaw|noodle soup|ก๋วยเตี๋ยวหมู|pork noodle soup
ทอด|ທອດ|thɔ̂ɔt|deep-fry|ไก่ทอด|fried chicken
ต้ม|ຕົ້ມ|tôm|boil / soup|ต้มไข่|boil an egg
ย่าง|ປີ້ງ|yâang|grill|หมูย่าง|grilled pork
เผ็ด|ເຜັດ|phèt|spicy|เผ็ดมาก|very spicy
หวาน|ຫວານ|wǎan|sweet|ไม่หวาน|not sweet
เค็ม|ເຄັມ|khem|salty|เค็มไป|too salty
เปรี้ยว|ສົ້ມ|prîaw|sour|เปรี้ยวมาก|very sour
อร่อย|ແຊບ|à-rɔ̀i|delicious|อร่อยมาก|very tasty
จาน|ຈານ|jaan|plate|ข้าวหนึ่งจาน|a plate of rice
ชาม|ຖ້ວຍ|chaam|bowl|ชามใหญ่|a big bowl
แก้ว|ຈອກ|kɛ̂ɛw|glass|น้ำหนึ่งแก้ว|a glass of water
ช้อน|ບ່ວງ|chɔ́ɔn|spoon|ขอช้อน|a spoon, please
ส้อม|ສ້ອມ|sɔ̂m|fork|ช้อนส้อม|spoon and fork
ตะเกียบ|ໄມ້ທູ່|tà-kìap|chopsticks|ใช้ตะเกียบ|use chopsticks
เมนู|ເມນູ|mee-nuu|menu|ขอเมนู|the menu, please
สั่ง|ສັ່ງ|sàng|order|สั่งอาหาร|order food
อิ่ม|ອີ່ມ|ìm|full (after eating)|อิ่มแล้ว|I'm full
หิว|ຫິວ|hǐw|hungry|หิวน้ำ|thirsty
ดื่ม|ດື່ມ|dʉ̀ʉm|drink|ดื่มน้ำ|drink water
เช็คบิล|ໄລ່ເງິນ|chék-bin|the bill, please|เช็คบิลครับ|check, please
ร้านอาหาร|ຮ້ານອາຫານ|ráan-aa-hǎan|restaurant|ร้านอาหารไทย|Thai restaurant
อาหารเช้า|ອາຫານເຊົ້າ|aa-hǎan-cháao|breakfast|กินอาหารเช้า|eat breakfast
น้ำปลา|ນ້ຳປາ|náam-plaa|fish sauce|ใส่น้ำปลา|add fish sauce
น้ำตาล|ນ້ຳຕານ|náam-taan|sugar|ไม่ใส่น้ำตาล|no sugar
เกลือ|ເກືອ|klʉa|salt|ใส่เกลือ|add salt
พริก|ໝາກເຜັດ|phrík|chili|ไม่ใส่พริก|no chili
มะม่วง|ໝາກມ່ວງ|má-mûang|mango|มะม่วงสุก|ripe mango
กล้วย|ໝາກກ້ວຍ|klûai|banana|กล้วยทอด|fried banana
มะพร้าว|ໝາກພ້າວ|má-phráaw|coconut|น้ำมะพร้าว|coconut water
ส้มตำ|ຕຳໝາກຫຸ່ງ|sôm-tam|papaya salad|ส้มตำไม่เผ็ด|papaya salad, not spicy
ลาบ|ລາບ|lâap|minced meat salad|ลาบหมู|pork larb
กาแฟ|ກາເຟ|kaa-fɛɛ|coffee|กาแฟร้อน|hot coffee
ผัด|ຂົ້ວ|phàt|stir-fry|ผัดไทย|pad thai
น้ำเปล่า|ນ້ຳເປົ່າ|náam-plàao|plain water|ขอน้ำเปล่า|water, please
น้ำส้ม|ນ້ຳໝາກກ້ຽງ|náam-sôm|orange juice|น้ำส้มเย็น|cold orange juice
#travel
ไป|ໄປ|pai|go|ไปไหน|where are you going?
ซ้าย|ຊ້າຍ|sáai|left|เลี้ยวซ้าย|turn left
ตรงไป|ກົງໄປ|trong-pai|go straight|ตรงไปเลย|go straight on
เลี้ยว|ລ້ຽວ|líaw|turn|เลี้ยวขวา|turn right
หยุด|ຢຸດ|yùt|stop|หยุดตรงนี้|stop here
ที่นี่|ບ່ອນນີ້|thîi-nîi|here|อยู่ที่นี่|it's here
ที่นั่น|ບ່ອນນັ້ນ|thîi-nân|there|ไปที่นั่น|go there
ใกล้|ໃກ້|klâi|near|ใกล้มาก|very near
ไกล|ໄກ|klai|far|ไกลไหม|is it far?
ถนน|ຖະໜົນ|thà-nǒn|road|ถนนใหญ่|main road
สถานี|ສະຖານີ|sà-thǎa-nii|station|สถานีรถไฟ|train station
สนามบิน|ສະໜາມບິນ|sà-nǎam-bin|airport|ไปสนามบิน|go to the airport
รถเมล์|ລົດເມ|rót-mee|bus|ขึ้นรถเมล์|get on the bus
รถไฟ|ລົດໄຟ|rót-fai|train|นั่งรถไฟ|take the train
เครื่องบิน|ຍົນ|khrʉ̂ang-bin|airplane|ขึ้นเครื่องบิน|board the plane
เรือ|ເຮືອ|rʉa|boat|นั่งเรือ|take a boat
แท็กซี่|ແທັກຊີ|thɛ́k-sîi|taxi|เรียกแท็กซี่|call a taxi
มอเตอร์ไซค์|ລົດຈັກ|mɔɔ-təə-sai|motorbike|ขับมอเตอร์ไซค์|ride a motorbike
ตั๋ว|ປີ້|tǔa|ticket|ซื้อตั๋ว|buy a ticket
โรงแรม|ໂຮງແຮມ|roong-rɛɛm|hotel|โรงแรมนี้|this hotel
ห้อง|ຫ້ອງ|hɔ̂ng|room|ห้องว่าง|a free room
ประตู|ປະຕູ|prà-tuu|door / gate|เปิดประตู|open the door
ทาง|ທາງ|thaang|way / path|ทางนี้|this way
แผนที่|ແຜນທີ່|phɛ̌ɛn-thîi|map|ดูแผนที่|look at the map
เดิน|ຍ່າງ|dəən|walk|เดินไป|walk there
วิ่ง|ແລ່ນ|wîng|run|วิ่งเร็ว|run fast
ขึ้น|ຂຶ້ນ|khʉ̂n|get on / go up|ขึ้นรถ|get in the car
ลง|ລົງ|long|get off / go down|ลงตรงนี้|get off here
ออก|ອອກ|ɔ̀ɔk|leave / go out|ออกไป|go out
เข้า|ເຂົ້າ|khâo|enter|เข้ามา|come in
ข้างหน้า|ທາງໜ້າ|khâang-nâa|in front|อยู่ข้างหน้า|it's in front
ข้างหลัง|ທາງຫຼັງ|khâang-lǎng|behind|อยู่ข้างหลัง|it's behind
สะพาน|ຂົວ|sà-phaan|bridge|ข้ามสะพาน|cross the bridge
วัด|ວັດ|wát|temple|ไปวัด|go to the temple
โรงพยาบาล|ໂຮງໝໍ|roong-phá-yaa-baan|hospital|ไปโรงพยาบาล|go to hospital
ร้าน|ຮ້ານ|ráan|shop|ร้านนี้|this shop
ธนาคาร|ທະນາຄານ|thá-naa-khaan|bank|ธนาคารปิด|the bank is closed
ทะเล|ທະເລ|thá-lee|sea|ไปทะเล|go to the sea
แม่น้ำ|ແມ່ນ້ຳ|mɛ̂ɛ-náam|river|แม่น้ำโขง|the Mekong River
ภูเขา|ພູເຂົາ|phuu-khǎo|mountain|ภูเขาสูง|a high mountain
เมือง|ເມືອງ|mʉang|town / city|ในเมือง|in town
เที่ยว|ທ່ຽວ|thîaw|go out / travel for fun|ไปเที่ยว|go on a trip
ตำรวจ|ຕຳຫຼວດ|tam-rùat|police|เรียกตำรวจ|call the police
#time
หนึ่ง|ໜຶ່ງ|nʉ̀ng|one|หนึ่งคน|one person
สอง|ສອງ|sɔ̌ɔng|two|สองคน|two people
สาม|ສາມ|sǎam|three|สามวัน|three days
สี่|ສີ່|sìi|four|สี่โมง|four o'clock
ห้า|ຫ້າ|hâa|five|ห้าบาท|five baht
หก|ຫົກ|hòk|six|หกโมงเช้า|six in the morning
เจ็ด|ເຈັດ|jèt|seven|เจ็ดวัน|seven days
แปด|ແປດ|pɛ̀ɛt|eight|แปดโมง|eight o'clock
เก้า|ເກົ້າ|kâao|nine|เก้าบาท|nine baht
ยี่สิบ|ຊາວ|yîi-sìp|twenty|ยี่สิบบาท|twenty baht
ร้อย|ຮ້ອຍ|rɔ́ɔi|hundred|หนึ่งร้อยบาท|one hundred baht
พัน|ພັນ|phan|thousand|สองพัน|two thousand
หมื่น|ໝື່ນ|mʉ̀ʉn|ten thousand|หนึ่งหมื่น|ten thousand|ten thousand (prices say ສິບພັນ)
แสน|ແສນ|sɛ̌ɛn|hundred thousand|หนึ่งแสน|a hundred thousand
ล้าน|ລ້ານ|láan|million|หนึ่งล้าน|one million
วัน|ມື້|wan|day|ทุกวัน|every day
วันนี้|ມື້ນີ້|wan-níi|today|วันนี้ร้อน|it's hot today
พรุ่งนี้|ມື້ອື່ນ|phrûng-níi|tomorrow|พรุ่งนี้เจอกัน|see you tomorrow
เมื่อวาน|ມື້ວານ|mʉ̂a-waan|yesterday|เมื่อวานฝนตก|it rained yesterday
ตอนเช้า|ຕອນເຊົ້າ|tɔɔn-cháao|in the morning|ตื่นตอนเช้า|wake up in the morning
ตอนเย็น|ຕອນແລງ|tɔɔn-yen|in the evening|เจอกันตอนเย็น|see you this evening
กลางคืน|ກາງຄືນ|klaang-khʉʉn|night|ตอนกลางคืน|at night
ชั่วโมง|ຊົ່ວໂມງ|chûa-moong|hour|สองชั่วโมง|two hours
นาที|ນາທີ|naa-thii|minute|ห้านาที|five minutes
สัปดาห์|ອາທິດ|sàp-daa|week|สัปดาห์หน้า|next week
เดือน|ເດືອນ|dʉan|month|เดือนนี้|this month
ปี|ປີ|pii|year|ปีหน้า|next year
เวลา|ເວລາ|wee-laa|time|ไม่มีเวลา|no time
ตอนนี้|ດຽວນີ້|tɔɔn-níi|now|ตอนนี้กี่โมง|what time is it now?
เร็ว|ໄວ|rew|fast / early|มาเร็ว|come early
ช้า|ຊ້າ|cháa|slow / late|ช้าๆ หน่อย|a bit slower
ก่อน|ກ່ອນ|kɔ̀ɔn|before / first|ไปก่อน|go first
หลัง|ຫຼັງ|lǎng|after / back|หลังอาหาร|after meals
สาย|ສວາຍ|sǎai|late (morning)|ตื่นสาย|wake up late
วันจันทร์|ວັນຈັນ|wan-jan|Monday|วันจันทร์หน้า|next Monday
วันศุกร์|ວັນສຸກ|wan-sùk|Friday|ทุกวันศุกร์|every Friday
วันอาทิตย์|ວັນອາທິດ|wan-aa-thít|Sunday|วันอาทิตย์นี้|this Sunday
กี่โมง|ຈັກໂມງ|kìi-moong|what time?|เปิดกี่โมง|what time does it open?
ครึ่ง|ເຄິ່ງ|khrʉ̂ng|half|สองโมงครึ่ง|half past two
เที่ยง|ທ່ຽງ|thîang|noon|เที่ยงตรง|exactly noon
ศูนย์|ສູນ|sǔun|zero|ศูนย์แปด|zero eight (in phone numbers)
เอ็ด|ເອັດ|èt|one (in 11, 21…)|สิบเอ็ด|eleven
ตอนบ่าย|ຕອນບ່າຍ|tɔɔn-bàai|in the afternoon|ตอนบ่ายว่าง|free in the afternoon
วันอังคาร|ວັນອັງຄານ|wan-ang-khaan|Tuesday|วันอังคารนี้|this Tuesday
วันพุธ|ວັນພຸດ|wan-phút|Wednesday|ทุกวันพุธ|every Wednesday
วันพฤหัส|ວັນພະຫັດ|wan-phá-rʉ́-hàt|Thursday|วันพฤหัสว่าง|free on Thursday
วันเสาร์|ວັນເສົາ|wan-sǎo|Saturday|วันเสาร์ไปตลาด|go to the market on Saturday
มกราคม|ມັງກອນ|mók-kà-raa-khom|January|เดือนมกราคม|the month of January
กุมภาพันธ์|ກຸມພາ|kum-phaa-phan|February|ต้นกุมภาพันธ์|early February
มีนาคม|ມີນາ|mii-naa-khom|March|มีนาคมร้อนมาก|March is very hot
เมษายน|ເມສາ|mee-sǎa-yon|April|สงกรานต์เดือนเมษายน|Songkran is in April
พฤษภาคม|ພຶດສະພາ|phrʉ́t-sà-phaa-khom|May|ฝนตกเดือนพฤษภาคม|it rains in May
มิถุนายน|ມິຖຸນາ|mí-thù-naa-yon|June|มิถุนายนนี้|this June
กรกฎาคม|ກໍລະກົດ|kà-rá-kà-daa-khom|July|ปลายกรกฎาคม|late July
สิงหาคม|ສິງຫາ|sǐng-hǎa-khom|August|วันแม่เดือนสิงหาคม|Mother's Day is in August
กันยายน|ກັນຍາ|kan-yaa-yon|September|กันยายนปีหน้า|September next year
ตุลาคม|ຕຸລາ|tù-laa-khom|October|ตุลาคมนี้|this October
พฤศจิกายน|ພະຈິກ|phrʉ́t-sà-jì-kaa-yon|November|อากาศเย็นเดือนพฤศจิกายน|cool weather in November
ธันวาคม|ທັນວາ|than-waa-khom|December|ปลายธันวาคม|late December
#people
พ่อ|ພໍ່|phɔ̂ɔ|father|พ่อของฉัน|my father
พี่|ອ້າຍ|phîi|older sibling (Lao ອ້າຍ = older brother)|พี่ของฉัน|my older brother or sister|older brother (older sister is ເອື້ອຍ)
น้อง|ນ້ອງ|nɔ́ɔng|younger sibling|น้องของฉัน|my younger sibling
ผู้ชาย|ຜູ້ຊາຍ|phûu-chaai|man|ผู้ชายคนนั้น|that man
ผู้หญิง|ຜູ້ຍິງ|phûu-yǐng|woman|ผู้หญิงคนนี้|this woman
เพื่อน|ໝູ່|phʉ̂an|friend|เพื่อนของฉัน|my friend
แฟน|ແຟນ|fɛɛn|boyfriend / girlfriend|แฟนของฉัน|my partner
สามี|ຜົວ|sǎa-mii|husband|สามีของเธอ|her husband
ปู่|ປູ່|pùu|grandfather (father's side)|ปู่ย่า|grandparents
ย่า|ຍ່າ|yâa|grandmother (father's side)|บ้านย่า|grandma's house
ยาย|ແມ່ຕູ້|yaai|grandmother (mother's side)|ตายาย|grandparents
ป้า|ປ້າ|pâa|aunt (older)|ป้าใจดี|a kind aunt
น้า|ນ້າ|náa|aunt or uncle (younger, mother's side)|น้าชาย|uncle
ครู|ຄູ|khruu|teacher|ครูสอนภาษา|language teacher
นักเรียน|ນັກຮຽນ|nák-rian|student|นักเรียนไทย|Thai students
หมอ|ໝໍ|mɔ̌ɔ|doctor|ไปหาหมอ|see a doctor
คน|ຄົນ|khon|person / people|คนเยอะ|lots of people
คนไทย|ຄົນໄທ|khon-thai|Thai person|เป็นคนไทย|is Thai
คนลาว|ຄົນລາວ|khon-laao|Lao person|เป็นคนลาว|is Lao
ชื่อ|ຊື່|chʉ̂ʉ|name / be named|ชื่ออะไร|what's your name?
อายุ|ອາຍຸ|aa-yú|age|อายุเท่าไร|how old are you?
ฉัน|ຂ້ອຍ|chǎn|I (women; neutral in writing)|ฉันชื่อ|my name is|I (everyday, either sex)
ผม|ຜົມ|phǒm|I (male) / hair|ผมชื่อ|my name is (male)|hair (Lao says ຂ້ອຍ for I)
เรา|ພວກເຮົາ|rao|we|เราไปด้วยกัน|we'll go together
พวกเขา|ພວກເຂົາ|phûak-khǎo|they|พวกเขามา|they're coming
ใคร|ໃຜ|khrai|who|ใครมา|who's coming?
ทุกคน|ທຸກຄົນ|thúk-khon|everyone|สวัสดีทุกคน|hello everyone
ทำงาน|ເຮັດວຽກ|tham-ngaan|work|ทำงานที่ไหน|where do you work?
แต่งงาน|ແຕ່ງງານ|tɛ̀ng-ngaan|marry|แต่งงานแล้ว|married
คิดถึง|ຄິດຮອດ|khít-thʉ̌ng|miss (someone)|คิดถึงนะ|I miss you
ชอบ|ມັກ|chɔ̂ɔp|like|ชอบมาก|like it a lot
สวย|ງາມ|sǔai|beautiful|สวยมาก|very beautiful
หล่อ|ຫຼໍ່|lɔ̀ɔ|handsome|หล่อมาก|very handsome
ใจดี|ໃຈດີ|jai-dii|kind|คนใจดี|a kind person
ภรรยา|ເມຍ|phan-rá-yaa|wife|ภรรยาของผม|my wife
ลูกสาว|ລູກສາວ|lûuk-sǎaw|daughter|ลูกสาวสองคน|two daughters
ลูกชาย|ລູກຊາຍ|lûuk-chaai|son|ลูกชายของฉัน|my son
พี่ชาย|ອ້າຍ|phîi-chaai|older brother|พี่ชายของฉัน|my older brother
พี่สาว|ເອື້ອຍ|phîi-sǎaw|older sister|พี่สาวใจดี|my older sister is kind
ครอบครัว|ຄອບຄົວ|khrɔ̂ɔp-khrua|family|ครอบครัวของฉัน|my family
ฝรั่ง|ຝະລັ່ງ|fà-ràng|Westerner / guava|ฝรั่งพูดไทย|a Westerner speaking Thai|Westerner (orig. French)
เพื่อนบ้าน|ເພື່ອນບ້ານ|phʉ̂an-bâan|neighbour|เพื่อนบ้านใจดี|a kind neighbour
อา|ອາ|aa|aunt or uncle (father's younger sibling)|อากับป้า|aunts and uncles
หลาน|ຫຼານ|lǎan|grandchild / niece / nephew|หลานสาว|granddaughter, niece
ญาติ|ຍາດ|yâat|relative|ญาติเยอะ|lots of relatives
#body
หัว|ຫົວ|hǔa|head|ปวดหัว|headache
หู|ຫູ|hǔu|ear|เจ็บหู|earache
จมูก|ດັງ|jà-mùuk|nose|จมูกใหญ่|a big nose
ฟัน|ແຂ້ວ|fan|tooth|ปวดฟัน|toothache
มือ|ມື|mʉʉ|hand|ล้างมือ|wash your hands
แขน|ແຂນ|khɛ̌ɛn|arm|แขนเจ็บ|my arm hurts
ขา|ຂາ|khǎa|leg|ขายาว|long legs
เท้า|ຕີນ|tháao|foot|เจ็บเท้า|my foot hurts
ท้อง|ທ້ອງ|thɔ́ɔng|stomach|ปวดท้อง|stomachache
เลือด|ເລືອດ|lʉ̂at|blood|เลือดออก|bleeding
หัวใจ|ຫົວໃຈ|hǔa-jai|heart|หัวใจเต้นเร็ว|heart beating fast
ป่วย|ບໍ່ສະບາຍ|pùai|sick|ป่วยหนัก|very sick
เจ็บ|ເຈັບ|jèp|hurt|เจ็บมาก|it hurts a lot
ปวด|ປວດ|pùat|ache|ปวดหลัง|backache
ไข้|ໄຂ້|khâi|fever|เป็นไข้|have a fever
ไอ|ໄອ|ai|cough|ไอมาก|coughing a lot
ยา|ຢາ|yaa|medicine|กินยา|take medicine
ร้านขายยา|ຮ້ານຂາຍຢາ|ráan-khǎai-yaa|pharmacy|ร้านขายยาอยู่ไหน|where's the pharmacy?
สบาย|ສະບາຍ|sà-baai|well / comfortable|สบายดีไหม|how are you?
เหนื่อย|ເມື່ອຍ|nʉ̀ai|tired|เหนื่อยมาก|very tired
ง่วง|ງ່ວງ|ngûang|sleepy|ง่วงนอน|sleepy
นอน|ນອນ|nɔɔn|sleep / lie down|ไปนอน|go to bed
ตื่น|ຕື່ນ|tʉ̀ʉn|wake up|ตื่นเช้า|wake up early
อาบน้ำ|ອາບນ້ຳ|àap-náam|shower / bathe|อาบน้ำก่อน|shower first
ล้าง|ລ້າງ|láang|wash|ล้างจาน|wash the dishes
ร้อน|ຮ້ອນ|rɔ́ɔn|hot|ร้อนมาก|very hot
เย็น|ເຢັນ|yen|cool / cold|น้ำเย็น|cold water
แพ้|ແພ້|phɛ́ɛ|allergic / lose|แพ้กุ้ง|allergic to shrimp
หายใจ|ຫາຍໃຈ|hǎai-jai|breathe|หายใจลึกๆ|breathe deeply
อ้วน|ຕຸ້ຍ|ûan|fat|ไม่อ้วน|not fat
ผอม|ຈ່ອຍ|phɔ̌ɔm|thin|ผอมลง|got thinner
สูง|ສູງ|sǔung|tall / high|สูงมาก|very tall
เตี้ย|ເຕ້ຍ|tîa|short (height)|เตี้ยกว่า|shorter
แข็งแรง|ແຂງແຮງ|khɛ̌ng-rɛɛng|strong / healthy|แข็งแรงดี|in good health
ช่วย|ຊ່ວຍ|chûai|help|ช่วยด้วย|help!
ระวัง|ລະວັງ|rá-wang|be careful|ระวังนะ|be careful!
ตัว|ໂຕ|tua|body|ตัวร้อน|feverish
หน้า|ໜ້າ|nâa|face / front|ล้างหน้า|wash your face
คอ|ຄໍ|khɔɔ|neck / throat|เจ็บคอ|sore throat
ผิว|ຜິວ|phǐw|skin|ผิวขาว|fair skin
ฝัน|ຝັນ|fǎn|dream|ฝันดี|sweet dreams
#feel
ใหญ่|ໃຫຍ່|yài|big|บ้านใหญ่|a big house
เล็ก|ນ້ອຍ|lék|small|ห้องเล็ก|a small room
ใหม่|ໃໝ່|mài|new|รถใหม่|a new car
เก่า|ເກົ່າ|kào|old (things)|บ้านเก่า|an old house
แก่|ເຖົ້າ|kɛ̀ɛ|old (people)|แก่แล้ว|getting old
สนุก|ມ່ວນ|sà-nùk|fun|สนุกมาก|lots of fun
เบื่อ|ເບື່ອ|bʉ̀a|bored|เบื่อแล้ว|I'm bored
กลัว|ຢ້ານ|klua|afraid|กลัวหมา|afraid of dogs
โกรธ|ໃຈຮ້າຍ|kròot|angry|อย่าโกรธ|don't be angry
เศร้า|ເສົ້າ|sâo|sad|เศร้ามาก|very sad
มีความสุข|ມີຄວາມສຸກ|mii-khwaam-sùk|happy|มีความสุขมาก|very happy
ยาก|ຍາກ|yâak|difficult|ภาษาไทยยาก|Thai is hard
ง่าย|ງ່າຍ|ngâai|easy|ง่ายมาก|very easy
ถูก|ຖືກ|thùuk|cheap / correct|ถูกมาก|very cheap
แพง|ແພງ|phɛɛng|expensive|แพงไป|too expensive
สะอาด|ສະອາດ|sà-àat|clean|ห้องสะอาด|a clean room
น่ารัก|ໜ້າຮັກ|nâa-rák|cute|น่ารักมาก|so cute
เงียบ|ງຽບ|ngîap|quiet|เงียบๆ|quietly
ดัง|ດັງ|dang|loud|เสียงดัง|loud voice
มาก|ຫຼາຍ|mâak|very / a lot|ขอบคุณมาก|thank you very much
น้อย|ໜ້ອຍ|nɔ́ɔi|little / few|น้อยมาก|very little
ทั้งหมด|ທັງໝົດ|tháng-mòt|all|ทั้งหมดเท่าไร|how much altogether?
เหมือน|ຄືກັນ|mʉ̌an|same as / like|เหมือนกัน|the same
ต่าง|ຕ່າງ|tàang|different|ต่างกัน|different from each other
สำคัญ|ສຳຄັນ|sǎm-khan|important|สำคัญมาก|very important
พร้อม|ພ້ອມ|phrɔ́ɔm|ready|พร้อมแล้ว|I'm ready
ว่าง|ຫວ່າງ|wâang|free / available|ว่างไหม|are you free?
ยุ่ง|ຫຍຸ້ງ|yûng|busy|ยุ่งมาก|very busy
ต้องการ|ຕ້ອງການ|tɔ̂ng-kaan|need / want|ต้องการอะไร|what do you need?
เกลียด|ຊັງ|klìat|hate|เกลียดฝน|I hate rain
เข้าใจ|ເຂົ້າໃຈ|khâo-jai|understand|ไม่เข้าใจ|I don't understand
รู้|ຮູ້|rúu|know|ไม่รู้|I don't know
คิด|ຄິດ|khít|think|คิดว่า|I think that
หวัง|ຫວັງ|wǎng|hope|หวังว่า|I hope that
เชื่อ|ເຊື່ອ|chʉ̂a|believe|ไม่เชื่อ|I don't believe it
สงสัย|ສົງໄສ|sǒng-sǎi|wonder / doubt|สงสัยจัง|I really wonder
ตกใจ|ຕົກໃຈ|tòk-jai|startled|ตกใจมาก|really startled
เหงา|ເຫງົາ|ngǎo|lonely|เหงาจัง|so lonely
ภูมิใจ|ພູມໃຈ|phuum-jai|proud|ภูมิใจมาก|very proud
รู้จัก|ຮູ້ຈັກ|rúu-jàk|know (a person or place)|รู้จักไหม|do you know them?
รู้สึก|ຮູ້ສຶກ|rúu-sʉ̀k|feel|รู้สึกดี|I feel good
อาย|ອາຍ|aai|shy / embarrassed|อายมาก|so embarrassed
ห่วง|ຫ່ວງ|hùang|worry about|ไม่ต้องห่วง|don't worry
ผิดหวัง|ຜິດຫວັງ|phìt-wǎng|disappointed|ผิดหวังนิดหน่อย|a bit disappointed
ตื่นเต้น|ຕື່ນເຕັ້ນ|tʉ̀ʉn-tên|excited|ตื่นเต้นมาก|so excited
#verbs
ทำ|ເຮັດ|tham|do / make|ทำอะไร|what are you doing?
ให้|ໃຫ້|hâi|give / let|ให้คุณ|for you
เอา|ເອົາ|ao|take / want|เอาอันนี้|I'll take this one
ซื้อ|ຊື້|sʉ́ʉ|buy|ซื้อของ|go shopping
ขาย|ຂາຍ|khǎai|sell|ขายอะไร|what do you sell?
จ่าย|ຈ່າຍ|jàai|pay|จ่ายเงิน|pay money
ดู|ເບິ່ງ|duu|look / watch|ดูหนัง|watch a film
เห็น|ເຫັນ|hěn|see|เห็นไหม|do you see?
ฟัง|ຟັງ|fang|listen|ฟังเพลง|listen to music
พูด|ເວົ້າ|phûut|speak|พูดไทย|speak Thai
บอก|ບອກ|bɔ̀ɔk|tell|บอกฉัน|tell me
ถาม|ຖາມ|thǎam|ask|ขอถามหน่อย|may I ask?
ตอบ|ຕອບ|tɔ̀ɔp|answer|ตอบคำถาม|answer the question
อ่าน|ອ່ານ|àan|read|อ่านหนังสือ|read a book
เขียน|ຂຽນ|khǐan|write|เขียนชื่อ|write your name
สอน|ສອນ|sɔ̌ɔn|teach|สอนภาษา|teach languages
นั่ง|ນັ່ງ|nâng|sit|นั่งก่อน|have a seat
ยืน|ຢືນ|yʉʉn|stand|ยืนตรงนี้|stand here
รอ|ຖ້າ|rɔɔ|wait|รอสักครู่|wait a moment
หา|ຊອກຫາ|hǎa|look for|หาห้องน้ำ|look for the toilet
เจอ|ພົບ|jəə|meet / find|เจอกัน|see you
ใช้|ໃຊ້|chái|use|ใช้ได้|it works
เล่น|ຫຼິ້ນ|lên|play|เล่นเกม|play a game
ซัก|ຊັກ|sák|wash (clothes)|ซักผ้า|do the laundry
ทำอาหาร|ແຕ່ງກິນ|tham-aa-hǎan|cook|ทำอาหารไทย|cook Thai food
โทร|ໂທ|thoo|phone / call|โทรหาฉัน|call me
ส่ง|ສົ່ງ|sòng|send|ส่งของ|send a parcel
มี|ມີ|mii|have / there is|มีไหม|do you have it?
เป็น|ເປັນ|pen|be|เป็นอะไร|what's wrong?
คือ|ຄື|khʉʉ|is / namely|นี่คือ|this is
เริ่ม|ເລີ່ມ|rə̂əm|start|เริ่มเลย|let's start
จบ|ຈົບ|jòp|finish|จบแล้ว|it's over
พัก|ພັກ|phák|rest / stay|พักที่ไหน|where are you staying?
ลอง|ລອງ|lɔɔng|try|ลองดู|give it a try
เปลี่ยน|ປ່ຽນ|plìan|change|เปลี่ยนใจ|change your mind
เลือก|ເລືອກ|lʉ̂ak|choose|เลือกเอง|choose yourself
ถือ|ຖື|thʉ̌ʉ|hold / carry|ถือของ|carry things
วาง|ວາງ|waang|put down|วางไว้|leave it there
ร้องเพลง|ຮ້ອງເພງ|rɔ́ɔng-phleeng|sing|ร้องเพลงเก่ง|a good singer
เต้น|ເຕັ້ນ|tên|dance|เต้นรำ|dance
ขับ|ຂັບ|khàp|drive|ขับรถ|drive a car
จอด|ຈອດ|jɔ̀ɔt|park / stop|จอดตรงนี้|park here
รับ|ຮັບ|ráp|receive / pick up|มารับ|come and pick (someone) up
เรียก|ເອີ້ນ|rîak|call (someone)|เรียกแท็กซี่|call a taxi
#grammar
ดิฉัน|ຂ້ານ້ອຍ|dì-chǎn|I (formal, female)|ดิฉันชื่อมาลี|my name is Malee|I (humble, formal, either sex)
เธอ|ເຈົ້າ|thəə|you (friendly) / she|เธอสวยมาก|she is very pretty|you (everyday polite)
มัน|ມັນ|man|it|มันแพงมาก|it's very expensive
นี่|ອັນນີ້|nîi|this (here)|นี่อะไร|what's this?
นี้|ນີ້|níi|this (after a noun)|คนนี้|this person
นั่น|ອັນນັ້ນ|nân|that (there)|นั่นใคร|who's that?
นั้น|ນັ້ນ|nán|that (after a noun)|วันนั้น|that day
ไม่|ບໍ່|mâi|not / no|ไม่เผ็ด|not spicy
จะ|ຈະ|jà|will (future)|พรุ่งนี้จะไป|I'll go tomorrow
แล้ว|ແລ້ວ|lɛ́ɛw|already / then|กินแล้ว|I've eaten already
ยัง|ຍັງ|yang|still / not yet|ยังไม่ได้กิน|I haven't eaten yet
กำลัง|ກຳລັງ|kam-lang|in the middle of (-ing)|กำลังกิน|eating right now
เคย|ເຄີຍ|khəəi|have ever|เคยไปไหม|have you ever been?
ต้อง|ຕ້ອງ|tɔ̂ng|must / have to|ต้องไปแล้ว|I have to go now
อาจจะ|ອາດຈະ|àat-jà|maybe / might|อาจจะฝนตก|it might rain
ควร|ຄວນ|khuan|should|ควรพัก|you should rest
อะไร|ຫຍັງ|à-rai|what|ชื่ออะไร|what's your name?
ที่ไหน|ໃສ|thîi-nǎi|where|ห้องน้ำอยู่ที่ไหน|where's the toilet?
ทำไม|ເປັນຫຍັງ|tham-mai|why|ทำไมไม่มา|why didn't you come?
ยังไง|ແນວໃດ|yang-ngai|how|ไปยังไง|how do I get there?
เมื่อไร|ເມື່ອໃດ|mʉ̂a-rai|when|มาเมื่อไร|when are you coming?
ไหน|ໃດ|nǎi|which|อันไหน|which one?
กี่|ຈັກ|kìi|how many|กี่คน|how many people?
หรือเปล่า|ຫຼືບໍ່|rʉ̌ʉ-plàao|…or not?|ไปหรือเปล่า|are you going or not?
และ|ແລະ|lɛ́|and|ชาและกาแฟ|tea and coffee
แต่|ແຕ່|tɛ̀ɛ|but|ถูกแต่อร่อย|cheap but tasty
เพราะ|ເພາະ|phrɔ́|because|เพราะเหนื่อย|because I'm tired
ถ้า|ຖ້າ|thâa|if|ถ้าว่าง|if you're free
หรือ|ຫຼື|rʉ̌ʉ|or|ชาหรือกาแฟ|tea or coffee?
ของ|ຂອງ|khɔ̌ɔng|of / belonging to / thing|ของฉัน|mine
ที่|ທີ່|thîi|at / that (which)|ที่บ้าน|at home
ก็|ກໍ|kɔ̂|also / so / then|ฉันก็ไป|I'm going too
ด้วย|ນຳ|dûai|too / along / please|ไปด้วย|come along too|with / along / too
จาก|ຈາກ|jàak|from|มาจากไหน|where are you from?
ใน|ໃນ|nai|in|ในห้อง|in the room
บน|ເທິງ|bon|on|บนโต๊ะ|on the table
ใต้|ກ້ອງ|tâi|under|ใต้โต๊ะ|under the table
#shop
ลด|ຫຼຸດ|lót|reduce / discount|ลดได้ไหม|can you give a discount?
ทอน|ທອນ|thɔɔn|give change|เงินทอน|change (money back)
ถุง|ຖົງ|thǔng|bag (plastic)|ไม่เอาถุง|no bag, thanks
ห้าง|ຫ້າງ|hâang|shopping mall|ไปห้าง|go to the mall
เงินสด|ເງິນສົດ|ngən-sòt|cash|จ่ายเงินสด|pay cash
บัตร|ບັດ|bàt|card|จ่ายด้วยบัตร|pay by card
ขนาด|ຂະໜາດ|khà-nàat|size|ขนาดใหญ่|large size
ใส่|ໃສ່|sài|wear / put in|ใส่เสื้อ|put on a shirt
สี|ສີ|sǐi|colour|สีอะไร|what colour?
แดง|ແດງ|dɛɛng|red|เสื้อสีแดง|a red shirt
ขาว|ຂາວ|khǎaw|white|สีขาว|white
ดำ|ດຳ|dam|black|กาแฟดำ|black coffee
เขียว|ຂຽວ|khǐaw|green|ชาเขียว|green tea
น้ำเงิน|ສີຟ້າເຂັ້ມ|náam-ngən|dark blue|กางเกงสีน้ำเงิน|navy trousers
เหลือง|ເຫຼືອງ|lʉ̌ang|yellow|เสื้อสีเหลือง|a yellow shirt
ชมพู|ສີບົວ|chom-phuu|pink|สีชมพู|pink
ส้ม|ໝາກກ້ຽງ|sôm|orange (fruit and colour)|สีส้ม|orange (colour)
ฟ้า|ຟ້າ|fáa|sky / light blue|ท้องฟ้า|the sky
เทา|ເທົາ|thao|grey|สีเทา|grey
เสื้อ|ເສື້ອ|sʉ̂a|shirt / top|เสื้อตัวนี้|this shirt
เสื้อผ้า|ເຄື່ອງນຸ່ງ|sʉ̂a-phâa|clothes|ซื้อเสื้อผ้า|buy clothes
กางเกง|ໂສ້ງ|kaang-keeng|trousers|กางเกงขาสั้น|shorts
กระโปรง|ກະໂປ່ງ|krà-proong|skirt|กระโปรงยาว|a long skirt
รองเท้า|ເກີບ|rɔɔng-tháaw|shoes|ถอดรองเท้า|take off your shoes
หมวก|ໝວກ|mùak|hat|ใส่หมวก|wear a hat
กระเป๋า|ກະເປົາ|krà-pǎo|bag / wallet|กระเป๋าเงิน|wallet
แว่นตา|ແວ່ນຕາ|wɛ̂n-taa|glasses|ใส่แว่นตา|wear glasses
อัน|ອັນ|an|thing (counting word for objects)|ขอสองอัน|two of them, please
ใบ|ໃບ|bai|counting word: bags, tickets, plates|ตั๋วสองใบ|two tickets
ชิ้น|ຕ່ອນ|chín|piece|ชิ้นนี้|this piece
คู่|ຄູ່|khûu|pair / couple|รองเท้าคู่นี้|this pair of shoes
แผ่น|ແຜ່ນ|phɛ̀n|sheet (counting word)|กระดาษสองแผ่น|two sheets of paper
เล่ม|ຫົວ|lêm|counting word: books|หนังสือเล่มนี้|this book
ขวด|ຂວດ|khùat|bottle|เบียร์สองขวด|two bottles of beer
#home
หน้าต่าง|ປ່ອງຢ້ຽມ|nâa-tàang|window|เปิดหน้าต่าง|open the window
ห้องนอน|ຫ້ອງນອນ|hɔ̂ng-nɔɔn|bedroom|ห้องนอนเล็ก|a small bedroom
ห้องครัว|ເຮືອນຄົວ|hɔ̂ng-khrua|kitchen|ในห้องครัว|in the kitchen
เตียง|ຕຽງ|tiang|bed|เตียงใหญ่|a big bed
เก้าอี้|ຕັ່ງ|kâo-îi|chair|นั่งเก้าอี้|sit on a chair
ไฟ|ໄຟ|fai|light / fire / power|ปิดไฟ|turn off the light
แอร์|ແອ|ɛɛ|air conditioning|เปิดแอร์|turn on the aircon
ตู้เย็น|ຕູ້ເຢັນ|tûu-yen|fridge|ในตู้เย็น|in the fridge
ทีวี|ໂທລະທັດ|thii-wii|TV|ดูทีวี|watch TV
กุญแจ|ກະແຈ|kun-jɛɛ|key|ลืมกุญแจ|I forgot the key
แปรงฟัน|ຖູແຂ້ວ|prɛɛng-fan|brush your teeth|แปรงฟันก่อนนอน|brush your teeth before bed
ทำความสะอาด|ອະນາໄມ|tham-khwaam-sà-àat|clean (up)|ทำความสะอาดห้อง|clean the room
โทรศัพท์|ໂທລະສັບ|thoo-rá-sàp|telephone|เบอร์โทรศัพท์|phone number
หนังสือ|ປຶ້ມ|nǎng-sʉ̌ʉ|book|อ่านหนังสือ|read a book
กระดาษ|ເຈ້ຍ|krà-dàat|paper|กระดาษแผ่นหนึ่ง|a sheet of paper
ปากกา|ບິກ|pàak-kaa|pen|ปากกาสีดำ|a black pen
สบู่|ສະບູ|sà-bùu|soap|สบู่หมด|out of soap
ผ้าเช็ดตัว|ຜ້າເຊັດໂຕ|phâa-chét-tua|towel|ผ้าเช็ดตัวสะอาด|a clean towel
กระจก|ແວ່ນ|krà-jòk|mirror / glass|ดูกระจก|look in the mirror
ร่ม|ຄັນຮົ່ມ|rôm|umbrella / shade|เอาร่มไป|take an umbrella
#describe
สกปรก|ເປື້ອນ|sòk-kà-pròk|dirty|ห้องสกปรก|a dirty room
ยาว|ຍາວ|yaaw|long|ผมยาว|long hair
สั้น|ສັ້ນ|sân|short (length)|ผมสั้น|short hair
หนัก|ໜັກ|nàk|heavy|กระเป๋าหนัก|a heavy bag
เบา|ເບົາ|bao|light (weight) / soft|เสียงเบา|a soft voice
เยอะ|ຫຼາຍ|yə́|a lot (casual)|คนเยอะ|lots of people
ผิด|ຜິດ|phìt|wrong|ผิดทาง|the wrong way
ใจร้าย|ໃຈດຳ|jai-ráai|mean, unkind (Lao ໃຈຮ້າຍ means angry)|เขาใจร้าย|he's mean
#nature
อากาศ|ອາກາດ|aa-kàat|weather / air|อากาศดี|nice weather
ฝน|ຝົນ|fǒn|rain|ฝนหนัก|heavy rain
ฝนตก|ຝົນຕົກ|fǒn-tòk|it's raining|ฝนตกแล้ว|it's started raining
แดด|ແດດ|dɛ̀ɛt|sunshine|แดดร้อน|hot sun
ลม|ລົມ|lom|wind|ลมแรง|strong wind
เมฆ|ເມກ|mêek|cloud|เมฆเยอะ|lots of clouds
ต้นไม้|ຕົ້ນໄມ້|tôn-máai|tree|ใต้ต้นไม้|under a tree
ดอกไม้|ດອກໄມ້|dɔ̀ɔk-máai|flower|ดอกไม้สวย|pretty flowers
ป่า|ປ່າ|pàa|forest / jungle|ในป่า|in the forest
เกาะ|ເກາະ|kɔ̀|island|ไปเกาะ|go to an island
หาด|ຫາດ|hàat|beach|หาดทราย|a sandy beach
น้ำตก|ນ້ຳຕົກ|náam-tòk|waterfall|น้ำตกสวย|a beautiful waterfall
ดวงอาทิตย์|ຕາເວັນ|duang-aa-thít|the sun|ดวงอาทิตย์ขึ้น|the sun comes up
ดวงจันทร์|ເດືອນ|duang-jan|the moon|ดวงจันทร์สวย|a lovely moon
ดาว|ດາວ|daaw|star|ดาวเยอะ|lots of stars
สัตว์|ສັດ|sàt|animal|สัตว์อะไร|what animal?
แมว|ແມວ|mɛɛw|cat|แมวน่ารัก|a cute cat
วัว|ງົວ|wua|cow|นมวัว|cow's milk
ควาย|ຄວາຍ|khwaai|water buffalo|ควายตัวใหญ่|a big buffalo
ลิง|ລີງ|ling|monkey|ลิงกินกล้วย|the monkey eats a banana
งู|ງູ|nguu|snake|ระวังงู|watch out for snakes
ยุง|ຍຸງ|yung|mosquito|ยุงเยอะ|lots of mosquitoes
มด|ມົດ|mót|ant|มดเยอะ|lots of ants
เป็ด|ເປັດ|pèt|duck|เป็ดย่าง|roast duck
#work
งาน|ວຽກ|ngaan|work / job / party|งานเยอะ|lots of work|work / job
ที่ทำงาน|ບ່ອນເຮັດວຽກ|thîi-tham-ngaan|workplace|ไปที่ทำงาน|go to work
บริษัท|ບໍລິສັດ|bɔɔ-rí-sàt|company|บริษัทใหญ่|a big company
เจ้านาย|ນາຍ|jâo-naai|boss|เจ้านายใจดี|a kind boss
ลูกค้า|ລູກຄ້າ|lûuk-kháa|customer|ลูกค้าเยอะ|lots of customers
เงินเดือน|ເງິນເດືອນ|ngən-dʉan|salary|เงินเดือนน้อย|a small salary
ประชุม|ປະຊຸມ|prà-chum|meeting / meet|ประชุมกี่โมง|what time is the meeting?
โรงเรียน|ໂຮງຮຽນ|roong-rian|school|ไปโรงเรียน|go to school
ห้องเรียน|ຫ້ອງຮຽນ|hɔ̂ng-rian|classroom|ในห้องเรียน|in the classroom
การบ้าน|ວຽກບ້ານ|kaan-bâan|homework|ทำการบ้าน|do homework
สอบ|ສອບເສັງ|sɔ̀ɔp|exam / take a test|สอบยาก|a hard exam
ภาษา|ພາສາ|phaa-sǎa|language|ภาษาลาว|the Lao language
ภาษาไทย|ພາສາໄທ|phaa-sǎa-thai|Thai (language)|พูดภาษาไทย|speak Thai
ภาษาอังกฤษ|ພາສາອັງກິດ|phaa-sǎa-ang-krìt|English (language)|พูดภาษาอังกฤษได้ไหม|can you speak English?
คำ|ຄຳ|kham|word|คำนี้|this word
ประโยค|ປະໂຫຍກ|prà-yòok|sentence|ประโยคยาว|a long sentence
ความหมาย|ຄວາມໝາຍ|khwaam-mǎai|meaning|ความหมายคืออะไร|what does it mean?
แปล|ແປ|plɛɛ|translate|แปลว่าอะไร|what does it mean?
ฝึก|ຝຶກ|fʉ̀k|practise|ฝึกทุกวัน|practise every day
#core
ว่า|ວ່າ|wâa|that (after say, think)|เขาบอกว่าไม่ไป|he said that he's not going
กัน|ກັນ|kan|together / each other|ไปด้วยกัน|let's go together
อย่าง|ຢ່າງ|yàang|kind / like / way|อย่างนี้|like this
ตาม|ຕາມ|taam|follow / according to|ตามฉันมา|follow me
เมื่อ|ເມື່ອ|mʉ̂a|when (in the past)|เมื่อเช้านี้|this morning (earlier)
เรื่อง|ເລື່ອງ|rʉ̂ang|story / matter|เรื่องนี้|this matter
อีก|ອີກ|ìik|again / more|ขออีกแก้ว|one more glass, please
ไว้|ໄວ້|wái|put aside / keep|เก็บไว้|keep it
เพื่อ|ເພື່ອ|phʉ̂a|in order to / for|เรียนเพื่อทำงาน|study for work
เลย|ເລີຍ|ləəi|at all / go ahead|ไม่ชอบเลย|I don't like it at all
กว่า|ກວ່າ|kwàa|more than|ดีกว่า|better
ทุก|ທຸກ|thúk|every|ทุกวัน|every day
เช่น|ເຊັ່ນ|chên|such as|ผลไม้เช่นมะม่วง|fruit such as mango
เสียง|ສຽງ|sǐang|sound / voice|เสียงดัง|loud
ครั้ง|ເທື່ອ|khráng|time (once, twice)|สองครั้ง|twice
อื่น|ອື່ນ|ʉ̀ʉn|other|คนอื่น|other people
บาง|ບາງ|baang|some|บางคน|some people
คง|ຄົງ|khong|probably|คงไม่มา|probably won't come
หลาย|ຫຼາຍ|lǎai|many|หลายคน|many people
พอ|ພໍ|phɔɔ|enough|พอแล้ว|that's enough
สามารถ|ສາມາດ|sǎa-mâat|can (formal)|สามารถพูดได้|is able to speak
เอง|ເອງ|eeng|oneself|ทำเอง|do it yourself
บ้าง|ແດ່|bâang|some / a bit|กินบ้าง|eat some|please (softens a request) / some
แบบ|ແບບ|bɛ̀ɛp|style / type|แบบนี้|this kind
สำหรับ|ສຳລັບ|sǎm-ràp|for|สำหรับคุณ|for you
เดียว|ດຽວ|diaw|single / only one|คนเดียว|alone
ที่สุด|ທີ່ສຸດ|thîi-sùt|the most|ดีที่สุด|the best
ระหว่าง|ລະຫວ່າງ|rá-wàang|between / during|ระหว่างทาง|on the way
แรก|ທຳອິດ|rɛ̂ɛk|first|ครั้งแรก|the first time
ตาย|ຕາຍ|taai|die|ปลาตาย|the fish died
ตรง|ກົງ|trong|straight / exactly|ตรงนี้|right here
พา|ພາ|phaa|take (someone) along|พาไปเที่ยว|take someone out
ปัญหา|ບັນຫາ|pan-hǎa|problem|ไม่มีปัญหา|no problem
ตอน|ຕອນ|tɔɔn|while / part of the day|ตอนเด็ก|as a child
อย่า|ຢ່າ|yàa|don't|อย่าลืม|don't forget
หมด|ໝົດ|mòt|used up / all gone|หมดแล้ว|all gone
นาน|ດົນ|naan|a long time|รอนาน|wait a long time
ตั้งแต่|ຕັ້ງແຕ່|tâng-tɛ̀ɛ|since|ตั้งแต่เช้า|since the morning
ผ่าน|ຜ່ານ|phàan|pass / through|ผ่านไป|pass by
สัก|ສັກ|sàk|about / just one|สักห้านาที|about five minutes
ทราบ|ຊາບ|sâap|know (polite)|ทราบแล้ว|noted, understood
เก็บ|ເກັບ|kèp|collect / keep|เก็บเงินด้วย|the bill, please (also: save money)
ติด|ຕິດ|tìt|stuck / attached|รถติด|traffic jam
จับ|ຈັບ|jàp|catch / hold|จับมือ|hold hands
ตัวอย่าง|ຕົວຢ່າງ|tua-yàang|example|ตัวอย่างประโยค|an example sentence
ข้าง|ຂ້າງ|khâang|side|ข้างบ้าน|next door
ไม้|ໄມ້|máai|wood|โต๊ะไม้|a wooden table
วิธี|ວິທີ|wí-thii|way / method|วิธีทำ|how to make it
ค่า|ຄ່າ|khâa|fee / cost|ค่าแท็กซี่|the taxi fare
โอกาส|ໂອກາດ|oo-kàat|chance|มีโอกาส|have a chance
คืน|ຄືນ|khʉʉn|night / give back|คืนนี้|tonight
#signs
ทางเข้า|ທາງເຂົ້າ|thaang-khâo|entrance|ทางเข้าอยู่ไหน|where's the entrance?
ชาย|ຊາຍ|chaai|men, male (on signs)|ห้องน้ำชาย|men's toilet
หญิง|ຍິງ|yǐng|women, female (on signs)|ห้องน้ำหญิง|women's toilet
ดึง|ດຶງ|dʉng|pull|ดึงประตู|pull the door
ผลัก|ຍູ້|phlàk|push|ผลักประตู|push the door
ชั้น|ຊັ້ນ|chán|floor, storey|ชั้นสอง|the second floor
เต็ม|ເຕັມ|tem|full|รถเมล์เต็ม|the bus is full
ถอด|ຖອດ|thɔ̀ɔt|take off|ถอดรองเท้า|take off your shoes
ป้าย|ປ້າຍ|pâai|sign, (bus) stop|ป้ายรถเมล์|a bus stop
กรุณา|ກະລຸນາ|kà-rú-naa|please (on notices)|กรุณารอ|please wait
โปรด|ໂປດ|pròot|please (formal notices)|โปรดระวัง|please be careful
ฉุกเฉิน|ສຸກເສີນ|chùk-chə̌ən|emergency|ทางออกฉุกเฉิน|emergency exit
อันตราย|ອັນຕະລາຍ|an-tà-raai|danger|ห้ามเข้า อันตราย|no entry, danger
ทิ้ง|ຖິ້ມ|thíng|throw away|ห้ามทิ้งขยะ|no littering
ขยะ|ຂີ້ເຫຍື້ອ|khà-yà|rubbish|ถุงขยะ|a rubbish bag
ต้อนรับ|ຕ້ອນຮັບ|tɔ̂ɔn-ráp|welcome, receive|ยินดีต้อนรับ|welcome
#a1plus
หน่อย|ແດ່|nɔ̀i|a bit, please (softener)|ช่วยหน่อย|help me, please|please (softens a request)
นิดหน่อย|ໜ້ອຍໜຶ່ງ|nít-nɔ̀i|slightly, a tiny bit|เผ็ดนิดหน่อย|a little spicy
แค่|ພຽງແຕ່|khɛ̂ɛ|just, only|แค่นี้|just this
เท่านั้น|ເທົ່ານັ້ນ|thâo-nán|only (that's all)|วันนี้เท่านั้น|today only
ทั้ง|ທັງ|tháng|whole, both|ทั้งวัน|all day
ละ|ລະ|lá|per, each|คนละร้อย|a hundred each
หรือยัง|ຫຼືຍັງ|rʉ̌ʉ-yang|…yet?|กินข้าวหรือยัง|have you eaten yet?
เกินไป|ເກີນໄປ|kəən-pai|too (much)|แพงเกินไป|too expensive
ประมาณ|ປະມານ|prà-maan|about, roughly|ประมาณสิบนาที|about ten minutes
ไม่ค่อย|ບໍ່ຄ່ອຍ|mâi-khɔ̂i|not very|ไม่ค่อยเผ็ด|not very spicy
การ|ການ|kaan|the act of (makes nouns)|การเดินทาง|travel, the journey
อย่างไร|ແນວໃດ|yàang-rai|how (written)|ไปอย่างไร|how do I get there?
เท่าไหร่|ເທົ່າໃດ|thâo-rài|how much (everyday spelling)|ราคาเท่าไหร่|how much is it?
เมื่อไหร่|ເມື່ອໃດ|mʉ̂a-rài|when? (everyday spelling)|มาเมื่อไหร่|when are you coming?
ต่อไป|ຕໍ່ໄປ|tɔ̀ɔ-pai|next|สถานีต่อไป|the next station
ทำให้|ເຮັດໃຫ້|tham-hâi|make, cause|ทำให้ดีใจ|makes me happy
โมง|ໂມງ|moong|o'clock (daytime)|เปิดแปดโมง|opens at eight
ทุ่ม|ທຸ່ມ|thûm|o'clock (7 to 11 p.m.)|สองทุ่ม|8 p.m.
ตี|ຕີ|tii|o'clock (1 to 5 a.m.), hit|ตีสอง|2 a.m.
เช้า|ເຊົ້າ|cháao|morning|เจ็ดโมงเช้า|7 a.m.
บ่าย|ບ່າຍ|bàai|afternoon|บ่ายสองโมง|2 p.m.
ดึก|ເດິກ|dʉ̀k|late at night|ดึกแล้ว|it's late
เที่ยงคืน|ທ່ຽງຄືນ|thîang-khʉʉn|midnight|ถึงเที่ยงคืน|until midnight
นาฬิกา|ນາລິກາ|naa-lí-kaa|clock; o'clock (24-hour, written น.)|สิบนาฬิกา|10:00
กลางวัน|ກາງເວັນ|klaang-wan|daytime|ตอนกลางวัน|in the daytime
วันที่|ວັນທີ|wan-thîi|date (the …th)|วันที่สิบ|the 10th
มือถือ|ມືຖື|mʉʉ-thʉ̌ʉ|mobile phone|เบอร์มือถือ|mobile number
เบอร์|ເບີ|bəə|number (phone), size|ขอเบอร์หน่อย|can I have your number?
ข้อความ|ຂໍ້ຄວາມ|khɔ̂ɔ-khwaam|message|ส่งข้อความ|send a message
ไลน์|ລາຍ|lai|LINE (chat app)|มีไลน์ไหม|are you on LINE?
รูป|ຮູບ|rûup|photo, picture|ส่งรูป|send a photo
ถ่าย|ຖ່າຍ|thàai|take (a photo)|ถ่ายรูป|take a photo
ชาร์จ|ສາກ|cháat|charge (a battery)|ชาร์จมือถือ|charge the phone
เน็ต|ເນັດ|nét|internet|เน็ตช้า|the internet is slow
รหัส|ລະຫັດ|rá-hàt|password, code|รหัสอะไร|what's the password?
ฮัลโหล|ຮັນໂຫຼ|han-lǒo|hello (on the phone)|ฮัลโหล ครับ|hello? (on the phone)
ตกลง|ຕົກລົງ|tòk-long|OK, agreed|ตกลงครับ|OK, agreed
เสียใจ|ເສຍໃຈ|sǐa-jai|sorry (sad)|เสียใจด้วย|I'm sorry to hear that
ยินดี|ຍິນດີ|yin-dii|glad, pleased|ยินดีที่ได้รู้จัก|nice to meet you
สักครู่|ບຶດໜຶ່ງ|sàk-khrûu|a moment|รอสักครู่|wait a moment
เดี๋ยว|ຈັກໜ້ອຍ|dǐaw|in a moment, hang on|เดี๋ยวมา|back in a moment
แนะนำ|ແນະນຳ|nɛ́-nam|recommend, introduce|แนะนำอะไรดี|what do you recommend?
เรียบร้อย|ຮຽບຮ້ອຍ|rîap-rɔ́ɔi|all done, neat|เรียบร้อยแล้ว|all done
เก่ง|ເກັ່ງ|kèng|good at, skilled|พูดไทยเก่ง|speaks Thai well
คุย|ເວົ້າລົມ|khui|chat, talk|คุยกัน|chat together
แกง|ແກງ|kɛɛng|curry|แกงเขียว|green curry
กะเพรา|ກະເພົາ|kà-phrao|holy basil|ผัดกะเพรา|stir-fried holy basil
ข้าวผัด|ເຂົ້າຂົ້ວ|khâaw-phàt|fried rice|ข้าวผัดกุ้ง|shrimp fried rice
ต้มยำ|ຕົ້ມຍຳ|tôm-yam|tom yum (hot and sour soup)|ต้มยำกุ้ง|tom yum with shrimp
ปู|ປູ|puu|crab|ข้าวผัดปู|crab fried rice
มะนาว|ໝາກນາວ|má-naaw|lime|น้ำมะนาว|lime juice
พิเศษ|ພິເສດ|phí-sèet|special, large portion|เอาพิเศษ|a large one, please
ทาน|ຮັບປະທານ|thaan|eat (polite)|ทานที่นี่|eat here
อาหารกลางวัน|ເຂົ້າສວາຍ|aa-hǎan-klaang-wan|lunch|กินอาหารกลางวัน|eat lunch
อาหารเย็น|ເຂົ້າແລງ|aa-hǎan-yen|dinner|อาหารเย็นวันนี้|tonight's dinner
ซอย|ຊອຍ|sɔɔi|lane (soi)|ซอยสิบ|Soi 10
แยก|ທາງແຍກ|yɛ̂ɛk|junction|เลี้ยวซ้ายที่แยก|turn left at the junction
ไฟแดง|ໄຟແດງ|fai-dɛɛng|traffic light|จอดที่ไฟแดง|stop at the lights
ข้าม|ຂ້າມ|khâam|cross (over)|ข้ามถนน|cross the road
ตรงข้าม|ກົງກັນຂ້າມ|trong-khâam|opposite|ตรงข้ามโรงแรม|opposite the hotel
ข้างใน|ຂ້າງໃນ|khâang-nai|inside|นั่งข้างใน|sit inside
ข้างนอก|ຂ້າງນອກ|khâang-nɔ̂ɔk|outside|รอข้างนอก|wait outside
รถไฟฟ้า|ລົດໄຟຟ້າ|rót-fai-fáa|skytrain|สถานีรถไฟฟ้า|skytrain station
ไทย|ໄທ|thai|Thai, Thailand|อาหารไทย|Thai food
ลาว|ລາວ|laao|Lao, Laos|ประเทศลาว|Laos (the country)
กรุงเทพ|ບາງກອກ|krung-thêep|Bangkok|ไปกรุงเทพ|go to Bangkok
เกิด|ເກີດ|kə̀ət|happen, be born|เกิดอะไรขึ้น|what happened?
ต่อ|ຕໍ່|tɔ̀ɔ|continue, connect|ทำต่อ|keep going
เสีย|ເສຍ|sǐa|broken, spoiled, lose|รถเสีย|the car broke down
มอง|ມອງ|mɔɔng|look at|มองหา|look for
พบ|ພົບ|phóp|meet, find (written)|พบกันใหม่|see you again
ได้ยิน|ໄດ້ຍິນ|dâi-yin|hear|ไม่ได้ยิน|I can't hear
หาย|ຫາຍ|hǎai|disappear, get better|กระเป๋าหาย|the bag is lost
รีบ|ຟ້າວ|rîip|hurry|ไม่ต้องรีบ|no need to hurry
เสร็จ|ສຳເລັດ|sèt|finished|เสร็จแล้ว|it's finished
ใบเสร็จ|ໃບບິນ|bai-sèt|receipt|ขอใบเสร็จ|a receipt, please
โอน|ໂອນ|oon|transfer (money)|โอนได้ไหม|can I transfer?
กิโล|ກິໂລ|kì-loo|kilo, kilometre|กิโลละร้อย|a hundred a kilo
กลาง|ກາງ|klaang|middle, medium|ขนาดกลาง|medium size
คัน|ຄັນ|khan|counting word: vehicles|รถสองคัน|two cars
ม่วง|ມ່ວງ|mûang|purple|สีม่วง|purple
หวัด|ຫວັດ|wàt|common cold (illness)|เป็นหวัด|have a cold
ท้องเสีย|ຖອກທ້ອງ|thɔ́ɔng-sǐa|diarrhoea|ท้องเสียมาก|bad diarrhoea
เม็ด|ເມັດ|mét|pill (counting word), seed|วันละสองเม็ด|two pills a day
น้องชาย|ນ້ອງຊາຍ|nɔ́ɔng-chaai|younger brother|น้องชายของฉัน|my younger brother
น้องสาว|ນ້ອງສາວ|nɔ́ɔng-sǎao|younger sister|น้องสาวสองคน|two younger sisters
ผู้ใหญ่|ຜູ້ໃຫຍ່|phûu-yài|adult|ผู้ใหญ่ร้อยบาท|adults 100 baht
เพิ่ม|ເພີ່ມ|phə̂əm|add, more|เพิ่มไข่|add an egg
#senses
น้ำตาล#colour|ນ້ຳຕານ|náam-taan|brown|สีน้ำตาล|brown (the colour)
ตัว#counter|ໂຕ|tua|counting word: animals, clothes, tables|เสื้อสองตัว|two shirts
สาย#route|ສາຍ|sǎai|line, route (bus); cable|รถเมล์สายนี้|this bus route
หน้า#next|ໜ້າ|nâa|next (week, month, year)|เดือนหน้า|next month
เย็น#evening|ແລງ|yen|evening (late afternoon)|กินข้าวเย็น|have the evening meal
#particles
สิ|ສິ|sì|go on! (urges, after a verb)|กินสิ|go on, eat!
ล่ะ|ເດ|lâ|and what about…? (turns a question)|คุณล่ะ|and you?
เถอะ|ເທາະ|thə̀|let's, just do it|ไปกันเถอะ|let's go
หรอก|ດອກ|rɔ̀ɔk|not really (softens a no)|ไม่แพงหรอก|it's not that expensive
เหรอ|ຫວາ|rə̌ə|really? (checks what you heard)|จริงเหรอ|really?
เพิ่ง|ຫາກໍ່|phə̂ng|just (a moment ago)|เพิ่งมา|just arrived`;
