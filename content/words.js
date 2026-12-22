// The Words list, most useful first. One word per line: number|thai|reading|meaning|kind|example thai|example english.
// It joins the 1,010 words of Mali with the course and the Word Garden. An empty reading and meaning
// means the word is in the course too, and both come from its card, so each word has one entry.
// The number names the word in the answer log and the sprint, so never change or reuse one.
export const WORDS_SRC = `1|สวัสดี|||greeting|สวัสดีครับ สบายดีไหม|Hello, how are you?
2|ขอบคุณ|||phrase|ขอบคุณมากครับ|Thank you very much.
212|ครับ|||particle|ขอบคุณครับ|Thank you (polite).
939|ขอโทษ|||phrase|ขอโทษที่มาช้า|Sorry for being late.
3|ไม่เป็นไร|||phrase|ขอโทษครับ / ไม่เป็นไรครับ|Sorry! / No worries.
165|ใช่|||particle|ใช่ครับ ถูกต้อง|Yes, that's correct.
211|ไม่|||particle|ไม่เป็นไร ไม่ต้องห่วง|It's fine, don't worry.
215|ไหม|||particle|ชอบไหม|Do you like it?
213|ค่ะ|||particle|สวัสดีค่ะ|Hello (polite).
1010|คะ|||particle|เท่าไหร่คะ|How much is it?
9|ขอ|||v|ขอเมนูหน่อยครับ|Could I have the menu, please?
7|น้ำ|||n|ขอน้ำเปล่าหนึ่งขวด|A bottle of plain water, please.
4|กิน|||v|กินข้าวหรือยัง|Have you eaten yet?
5|ข้าว|||n|ข้าวผัดกุ้งหนึ่งจาน|One plate of shrimp fried rice.
6|อร่อย|||adj|อาหารร้านนี้อร่อยมาก|The food at this place is really good.
10|เท่าไหร่|||question word|อันนี้เท่าไหร่|How much is this one?
302|บาท||baht (Thai money)|n|ห้าสิบบาท|Fifty baht.
11|แพง|||adj|แพงไปหน่อย ลดได้ไหม|A bit pricey. Can you knock it down?
571|จ่าย|||v|จ่ายด้วยบัตรได้ไหม|Can I pay by card?
34|เงิน|||n|ไม่มีเงินสด|I don't have any cash.
13|ไป|||v|คุณจะไปไหน|Where are you going?
15|ที่ไหน|||question word|ห้องน้ำอยู่ที่ไหน|Where's the bathroom?
887|ห้องน้ำ|||n|ขอใช้ห้องน้ำหน่อย|May I use the bathroom?
495|อยู่|||v|อยู่ที่ไหน|Where are you?
715|นี่|||pronoun|นี่คือเพื่อนผม|This is my friend.
61|ผม|||pronoun|ผมหิวแล้ว|I'm hungry now.
63|คุณ|||pronoun|คุณชื่ออะไร|What's your name?
679|ชื่อ|||n|ชื่อเล่นอะไร|What's your nickname?
114|อะไร|||question word|นี่คืออะไร|What is this?
62|ฉัน|||pronoun|ฉันชอบกาแฟ|I like coffee.
20|พูด|||v|พูดช้าๆ ได้ไหม|Could you speak slowly?
21|ภาษา|||n|ผมกำลังเรียนภาษาไทย|I'm learning Thai.
19|เข้าใจ|||v|ขอโทษ ไม่เข้าใจครับ|Sorry, I don't understand.
911|หน่อย|||particle|รอหน่อยนะ|Wait a bit, please.
55|ช้า|||adj|ช้าๆ ได้พร้าเล่มงาม|Go slowly and you get a fine blade.
291|เอา|||v|เอาอันนี้ครับ|I'll take this one.
209|ไม่ต้อง|mâi-tɔ̂ng|no need; don't|phrase|ไม่ต้องห่อ|No need to wrap it.
8|เผ็ด|||adj|ไม่เผ็ดได้ไหม|Can you make it not spicy?
561|มาก|||adv|ขอบคุณมาก|Thanks a lot.
562|น้อย|||adj|คนน้อยวันนี้|There are few people today.
541|มี|||v|มีห้องว่างไหม|Are there any rooms free?
311|ได้|||v|พูดไทยได้นิดหน่อย|I can speak a little Thai.
42|อยาก|||v|อยากไปทะเล|I want to go to the beach.
41|ชอบ|||v|ชอบอาหารไทยไหม|Do you like Thai food?
261|แล้ว|||particle|กินแล้ว|I've already eaten.
22|ช่วย|||v|ช่วยพูดอีกครั้งได้ไหม|Could you say that again?
515|ด้วย|||particle|ผมไปด้วย|I'll come too.
256|ได้เลย|dâi-ləəi|sure; no problem|phrase|ได้เลยครับ|Sure thing.
716|รอ|||v|รอสักครู่นะครับ|Please wait a moment.
974|ขอบใจ|khɔ̀ɔp-jai|thanks (to a younger person)|phrase|ขอบใจนะน้อง|Thanks, kiddo.
66|หนึ่ง|||number|ขอกาแฟหนึ่งแก้ว|One coffee, please.
67|สอง|||number|สองคนครับ|Two people, please.
68|สาม|||number|สามวันสองคืน|Three days, two nights.
69|สี่|||number|ชั้นสี่|Fourth floor.
70|ห้า|||number|ห้าโมงเย็น|Five in the evening.
116|หก|||number|หกโมงเช้า|Six in the morning.
117|เจ็ด|||number|เจ็ดวัน|Seven days.
118|แปด|||number|แปดบาท|Eight baht.
119|เก้า|||number|เก้าโมงเช้า|Nine in the morning.
120|สิบ|||number|สิบนาที|Ten minutes.
23|วันนี้|||n|วันนี้วันอะไร|What day is it today?
24|พรุ่งนี้|||n|เจอกันพรุ่งนี้|See you tomorrow.
163|กี่|||question word|มีกี่คน|How many people are there?
318|โมง|||n|ตอนนี้กี่โมง|What time is it now?
665|ตอนนี้|||adv|ตอนนี้อยู่ที่ไหน|Where are you now?
16|ซ้าย|||n|เลี้ยวซ้ายตรงนี้|Turn left here.
483|ขวา|||n|อยู่ทางขวามือ|It's on the right-hand side.
484|ตรงไป|||phrase|ตรงไปอีกห้าร้อยเมตร|Straight on another 500 metres.
17|ใกล้|||adj|ใกล้ไหม|Is it close?
583|ไกล|||adj|ไกลแค่ไหน|How far is it?
542|เป็น|||v|เป็นคนไทย|He's Thai.
91|ทำ|||v|ทำอะไรอยู่|What are you doing?
104|งาน|||n|ไปงานแต่งงาน|Going to a wedding.
38|บ้าน|||n|กลับบ้านกี่โมง|What time are you going home?
544|กลับ|||v|กลับมาอีกนะ|Come back again!
764|คน|||n|โต๊ะสำหรับสี่คน|A table for four.
1001|นี้|||determiner|ร้านนี้อร่อย|The food at this place is good.
1002|นั้น|||determiner|คนนั้นเป็นเพื่อนผม|That person is my friend.
96|ดี|||adj|ความคิดดี|Good idea.
48|สวย|||adj|วิวสวยจัง|What a beautiful view!
64|เขา|||pronoun|เขาไม่อยู่|He's not here.
65|เรา|||pronoun|เราไปด้วยกัน|Let's go together.
412|กับ|||preposition|ไปกับเพื่อน|I'm going with a friend.
361|และ|||conjunction|ข้าวและน้ำ|Rice and water.
363|แต่|||conjunction|อร่อยแต่เผ็ด|Tasty but spicy.
14|มา|||v|มาจากไหน|Where are you from?
512|จาก|||preposition|ผมมาจากอังกฤษ|I'm from England.
513|ถึง|||v|ถึงบ้านแล้ว|I've got home.
414|ที่|||preposition|เจอกันที่ร้านกาแฟ|See you at the café.
415|ใน|||preposition|อยู่ในกระเป๋า|It's in the bag.
32|ร้าน|||n|ร้านนี้เปิดกี่โมง|What time does this shop open?
71|อาหาร|||n|ชอบอาหารอีสาน|I love Isan food.
122|ไก่|||n|ข้าวมันไก่|Chicken rice.
123|หมู|||n|หมูกระทะ|Thai barbecue hotpot.
172|ไข่|||n|ข้าวผัดใส่ไข่ดาว|Fried rice with a fried egg on top.
252|ราคา|||n|ราคาเท่าไหร่|What's the price?
12|ถูก|||adj|ราคาถูกมาก|The price is very cheap.
243|ซื้อ|||v|ซื้อของฝาก|Buy souvenirs.
255|บัตร|||n|รับบัตรเครดิตไหม|Do you take credit cards?
305|สแกน|sà-kɛɛn|to scan|v|สแกนจ่ายได้ไหม|Can I pay by QR?
332|รถ|||n|รถติดมาก|The traffic is terrible.
382|แท็กซี่|||n|แท็กซี่ไปไหม|Taxi, will you go?
334|รถไฟ|||n|นั่งรถไฟไปเชียงใหม่|Take the train to Chiang Mai.
182|สถานี|||n|สถานีรถไฟฟ้าอยู่ไหน|Where's the skytrain station?
181|สนามบิน|||n|ไปสนามบินสุวรรณภูมิ|To Suvarnabhumi Airport.
113|ใคร|||question word|นั่นใคร|Who's that?
115|ทำไม|||question word|ทำไมไม่มา|Why didn't you come?
161|เมื่อไหร่|||question word|จะกลับเมื่อไหร่|When will you come back?
162|ยังไง|||question word|ไปสนามบินยังไง|How do I get to the airport?
164|ไหน|||question word|อันไหนดีกว่า|Which one is better?
210|ไม่ใช่|||phrase|ไม่ใช่อันนี้|Not this one.
262|ยัง|||adv|ยังไม่ได้กิน|I haven't eaten yet.
362|หรือ|||conjunction|ชาหรือกาแฟ|Tea or coffee?
315|ก็|||conjunction|ผมก็ชอบ|I like it too.
263|จะ|||particle|พรุ่งนี้จะไปตลาด|Tomorrow I'll go to the market.
35|เพื่อน|||n|เขาเป็นเพื่อนสนิทของผม|He's my close friend.
293|เจอ|||v|เจอแล้ว|Found it!
861|กัน|||particle|รักกัน|To love each other.
964|สบายดี|sà-baai-dii|fine; well|phrase|สบายดีครับ ขอบคุณ|I'm fine, thanks.
207|ยินดี|||adj|ยินดีด้วย|Congratulations!
366|เช้า|||n|ตอนเช้าชอบดื่มกาแฟ|In the morning I like to drink coffee.
368|บ่าย|||n|บ่ายสามโมง|3 pm.
29|เย็น|||adj|เจอกันตอนเย็น|See you this evening.
370|คืน|||n|พักสองคืน|Staying two nights.
54|นอน|||v|เมื่อคืนนอนกี่ชั่วโมง|How many hours did you sleep last night?
59|ร้อน|||adj|วันนี้อากาศร้อนมาก|The weather is really hot today.
28|ฝน|||n|ฝนตกแล้ว|It's started raining.
434|เดิน|||v|เดินไปได้ไหม|Can I walk there?
52|หิว|||adj|หิวข้าวแล้ว|I'm hungry now.
53|เหนื่อย|||adj|วันนี้เหนื่อยมาก|I'm really tired today.
327|แพ้|||v|แพ้ถั่ว|I'm allergic to peanuts.
228|เจ็บ|||v|เจ็บตรงไหน|Where does it hurt?
278|หมอ|||n|ไปหาหมอ|To go see a doctor.
279|โรงพยาบาล|||n|โรงพยาบาลอยู่ไกลไหม|Is the hospital far?
827|ฉุกเฉิน|||n|ห้องฉุกเฉินอยู่ไหน|Where's the emergency room?
524|เมนู|||n|มีเมนูภาษาอังกฤษไหม|Do you have an English menu?
525|สั่ง|||v|สั่งอาหารหรือยัง|Have you ordered yet?
31|หวาน|||adj|หวานน้อยครับ|Less sweet, please.
624|น้ำแข็ง|||n|ไม่ใส่น้ำแข็ง|No ice, please.
605|เก็บเงิน|kèp-ngəən|to save money; to collect payment|v|เก็บเงินไปเที่ยวญี่ปุ่น|Saving up for a trip to Japan.
958|เข้า|||v|เข้ามาเลย|Come on in.
957|ออก|||v|รถออกกี่โมง|What time does the bus leave?
585|ตรงข้าม|||preposition|อยู่ตรงข้ามตลาด|It's opposite the market.
481|จอด|||v|จอดตรงนี้ครับ|Pull over here, please.
482|เลี้ยว|||v|เลี้ยวขวาที่ไฟแดง|Turn right at the traffic lights.
93|ดู|||v|ดูหนังกันไหม|Want to watch a film?
143|รู้|||v|ไม่รู้|I don't know.
145|คิด|||v|คิดว่ายังไง|What do you think?
312|ต้อง|||v|ต้องไปแล้ว|I have to go now.
245|ให้|||v|ให้คุณ|For you.
37|แม่|||n|แม่ของฉันทำอาหารเก่ง|My mother is a great cook.
266|วัน|||n|วันละสองครั้ง|Twice a day.
58|จริง|||adj|จริงเหรอ|Really?
292|หา|||v|หาอะไรอยู่|What are you looking for?
111|มัน|||pronoun|มันแพงเกินไป|It's too expensive.
92|เห็น|||v|เห็นกุญแจผมไหม|Have you seen my keys?
269|ปี|||n|อายุยี่สิบห้าปี|Twenty-five years old.
411|ว่า|||conjunction|เขาบอกว่าจะมา|He said that he'd come.
195|บอก|||v|บอกทางหน่อยได้ไหม|Could you give me directions?
413|ของ|||preposition|นี่ของใคร|Whose is this?
317|เวลา|||n|ไม่มีเวลา|I don't have time.
392|ใช้|||v|ใช้ได้ไหม|Can I use it?
214|นะ|||particle|ไปก่อนนะ|I'm heading off, OK?
298|เหมือน|||adj|เหมือนกัน|Same here; you too.
485|ทาง|||n|หลงทาง|To get lost.
364|เพราะ|||conjunction|ไม่ไปเพราะฝนตก|I'm not going because it's raining.
429|ลูก|||n|มีลูกกี่คน|How many children do you have?
365|ถ้า|||conjunction|ถ้าว่างโทรมานะ|If you're free, give me a call.
405|เสียง|||n|เสียงเพราะมาก|A lovely voice.
563|ทุก|||adj|ทุกคนสบายดี|Everyone is well.
426|พ่อ|||n|พ่อเป็นครู|My dad is a teacher.
565|อีก|||adv|ขออีกหนึ่ง|One more, please.
612|เลย|||adv|ไม่เผ็ดเลย|Not spicy at all.
543|คือ|||v|นี่คือบ้านผม|This is my house.
18|ใจ|||n|เขาใจดีมาก|He's really kind.
40|เรียน|||v|ฉันเรียนภาษาไทยทุกวัน|I study Thai every day.
609|ทั้ง|||adv|ทั้งวัน|All day.
577|เด็ก|||n|เด็กๆ เล่นอยู่ข้างนอก|The kids are playing outside.
713|ก่อน|||adv|กินก่อนนะ|Go ahead and eat first.
649|กว่า|||adv|ที่นี่ถูกกว่า|It's cheaper here.
765|ตัว|||classifier|เสื้อตัวนี้สวย|This shirt is nice.
657|ต่อ|||v|ทำต่อเลย|Carry on.
127|มือ|||n|ล้างมือก่อนกินข้าว|Wash your hands before eating.
129|ขา|||n|เดินเยอะจนปวดขา|I walked so much my legs ache.
46|เที่ยว|||v|อยากไปเที่ยวเชียงใหม่|I want to take a trip to Chiang Mai.
77|ตา|||n|ตาสวยมาก|You have beautiful eyes.
47|ทะเล|||n|ทะเลที่นี่สวยมาก|The sea here is beautiful.
39|ทำงาน|||v|คุณทำงานอะไร|What do you do for work?
131|ใหม่|||adj|สวัสดีปีใหม่|Happy New Year!
33|ตลาด|||n|ไปตลาดกันไหม|Shall we go to the market?
43|รัก|||v|ฉันรักเมืองไทย|I love Thailand.
81|เมือง|||n|ในเมืองรถติด|Traffic's jammed in town.
811|ครั้ง|||n|ครั้งแรกที่มาไทย|My first time in Thailand.
36|ครอบครัว|||n|ครอบครัวของคุณมีกี่คน|How many people are in your family?
97|ใหญ่|||adj|ขอแก้วใหญ่|A large cup, please.
82|ประเทศ|||n|มาจากประเทศอะไร|Which country are you from?
56|เร็ว|||adj|รถไฟสายนี้เร็วมาก|This train line is really fast.
76|หัว|||n|ปวดหัวนิดหน่อย|I have a slight headache.
280|ยา|||n|กินยาหลังอาหาร|Take the medicine after meals.
283|ห้อง|||n|มีห้องว่างไหม|Do you have a room available?
125|ปลา|||n|ปลาทอดน้ำปลา|Fried fish with fish sauce.
196|ว่าง|||adj|พรุ่งนี้ว่างไหม|Are you free tomorrow?
98|เล็ก|||adj|ห้องเล็กไปหน่อย|The room's a bit small.
295|ปิด|||v|ร้านปิดกี่โมง|What time does the shop close?
99|ยาว|||adj|ผมยาวสวย|Beautiful long hair.
150|ยาก|||adj|วรรณยุกต์ยากมาก|Tones are really hard.
813|อย่าง|||n|อย่างนี้ไม่ได้|You can't do it like this.
192|ลืม|||v|อย่าลืมนะ|Don't forget, OK?
80|ปาก|||n|ปากหวาน|A sweet talker.
100|สั้น|||adj|เรื่องสั้น|Short story.
84|ถนน|||n|ข้ามถนนระวังนะ|Be careful crossing the road.
103|ประชุม|||n|ติดประชุมอยู่|I'm stuck in a meeting.
94|ฟัง|||v|ฟังเพลงไทย|Listening to Thai music.
132|แม่น้ำ|||n|แม่น้ำเจ้าพระยา|The Chao Phraya River.
992|ลง|||v|ลงตรงนี้ครับ|I'll get off here.
106|บุญ|bun|merit; good karma|n|ได้บุญ|You've earned merit.
900|เรื่อง|||n|เรื่องอะไร|What's it about?
141|อ่าน|||v|อ่านภาษาไทยออกไหม|Can you read Thai?
338|สี|||n|ชอบสีอะไร|What's your favourite colour?
142|เขียน|||v|เขียนชื่อตรงนี้|Write your name here.
95|ได้ยิน|||v|ได้ยินไหม|Can you hear me?
959|ขึ้น|||v|ขึ้นรถเมล์สาย 8|Take bus number 8.
101|บริษัท|||n|ทำงานบริษัทไอที|I work at an IT company.
183|วัด|||n|แต่งตัวสุภาพเข้าวัด|Dress modestly to enter the temple.
107|กรรม|kam|karma; deed|n|กรรมตามทัน|Karma caught up.
124|เนื้อ|||n|ก๋วยเตี๋ยวเนื้อ|Beef noodle soup.
112|พวกเขา|||pronoun|พวกเขามาจากลาว|They're from Laos.
147|หนัก|||adj|กระเป๋าหนักมาก|This bag is really heavy.
149|ง่าย|||adj|ภาษาไทยไม่ง่าย|Thai isn't easy.
156|ผี|phǐi|ghost; spirit|n|บ้านนี้มีผี|This house is haunted.
294|เปิด|||v|เปิดแอร์หน่อย|Turn on the air-con, please.
956|ไว้|||v|เก็บไว้ก่อน|Keep it for now.
246|จน|jon|poor; until|adj|สิ้นเดือนจนมาก|So broke at the end of the month.
133|โรงเรียน|||n|ลูกไปโรงเรียนแล้ว|The kids have gone to school.
134|มหาวิทยาลัย|má-hǎa-wít-thá-yaa-lai|university|n|เรียนมหาวิทยาลัยที่ไหน|Which university did you go to?
152|อาชีพ|aa-chîip|occupation; career|n|อาชีพอะไร|What's your job?
186|หนังสือ|||n|อ่านหนังสือก่อนนอน|I read before bed.
236|เสื้อ|||n|เสื้อตัวนี้มีไซส์ใหญ่ไหม|Does this shirt come in a bigger size?
138|โทรศัพท์|||n|เบอร์โทรศัพท์อะไร|What's your phone number?
191|จำ|||v|จำผมได้ไหม|Do you remember me?
30|กาแฟ|||n|ขอกาแฟร้อนหนึ่งแก้ว|One hot coffee, please.
144|รู้จัก|||v|ยินดีที่ได้รู้จัก|Nice to meet you.
146|ต่ำ|tàm|low|adj|ราคาต่ำ|A low price.
198|เต็ม|||adj|ห้องเต็มแล้ว|We're fully booked.
151|ธุรกิจ|thú-rá-kìt|business|n|เปิดธุรกิจของตัวเอง|Start your own business.
193|ถาม|||v|ขอถามหน่อย|Can I ask something?
168|พัน|||number|สองพันบาท|Two thousand baht.
169|หมื่น|||number|หนึ่งหมื่นบาท|Ten thousand baht.
170|แสน|||number|แสนสวย|Extremely beautiful.
320|ตี|||v|ตีสองยังไม่นอน|It's 2 am and I'm still up.
372|ชา|||n|ชาเย็นหวานน้อย|Thai iced tea, less sweet.
259|เปล่า|plàao|no; empty; nothing|adj|เปล่าครับ|No, nothing.
180|หัวใจ|||n|หัวใจเต้นแรง|My heart's pounding.
267|อาทิตย์|aa-thít|week; sun; Sunday|n|อาทิตย์หน้าว่างไหม|Are you free next week?
194|ตอบ|||v|ตอบไลน์ด้วย|Reply to my LINE message.
244|ขาย|||v|ร้านนี้ขายอะไร|What does this shop sell?
408|ตก|tòk|to fall; to drop|v|มือถือตก|I dropped my phone.
264|กำลัง|||particle|กำลังกินข้าวอยู่|I'm eating right now.
199|เก่า|||adj|เมืองเก่า|The old town.
121|นึ่ง|nʉ̂ng|to steam|v|ปลานึ่งมะนาว|Steamed fish with lime.
219|แรก|||adj|วันแรกของปี|The first day of the year.
247|ดัง|||adj|ร้านนี้ดังมาก|This place is really famous.
232|สวน|sǔan|garden; park; orchard|n|วิ่งที่สวนลุมพินี|Running in Lumphini Park.
216|ล้าน|||number|ล้านช้าง|Lan Xang, the million elephants (old Lao kingdom).
217|ศูนย์|||number|ศูนย์การค้า|Shopping centre.
218|ครึ่ง|||number|บ่ายสองโมงครึ่ง|Half past two in the afternoon.
268|เดือน|||n|เดือนหน้าจะไปเชียงใหม่|Next month I'm going to Chiang Mai.
220|สุดท้าย|sùt-tháai|last; final|adj|รอบสุดท้าย|The last round.
270|ชั่วโมง|||n|ใช้เวลาสองชั่วโมง|It takes two hours.
242|สอน|||v|สอนภาษาไทยให้หน่อย|Teach me some Thai.
265|เคย|||v|เคยไปภูเก็ตไหม|Have you ever been to Phuket?
234|เกาะ|||n|นั่งเรือไปเกาะ|Take a boat to the island.
241|เล่า|lâo|to tell (a story)|v|เล่าให้ฟังหน่อย|Tell me about it.
297|ผิด|||adj|ขึ้นรถผิดคัน|I got on the wrong bus.
299|ต่าง|||adj|ไทยกับลาวต่างกันนิดเดียว|Thai and Lao are only a little different.
337|ผ้า|phâa|cloth; fabric|n|ผ้าไหมไทย|Thai silk.
341|เล่น|||v|เล่นฟุตบอล|Play football.
316|นาที|||n|รอห้านาที|Wait five minutes.
285|ประตู|||n|ปิดประตูด้วย|Close the door, please.
26|หนาว|||adj|ตอนเช้าหนาวนิดหน่อย|It's a little cold in the morning.
281|ป่า|||n|เดินป่า|Trekking.
282|หมู่บ้าน|mùu-bâan|village; housing estate|n|หมู่บ้านเล็กๆ ริมแม่น้ำ|A small village by the river.
72|ผัด|||v|ผัดไทยกุ้งสด|Pad thai with fresh prawns.
306|ชีวิต|chii-wít|life|n|ชีวิตดีๆ|The good life.
309|ความคิด|khwaam-khít|idea; thought|n|ความคิดดีมาก|Great idea.
310|ฝัน|||v|ฝันดีนะ|Sweet dreams.
296|สำคัญ|||adj|เรื่องนี้สำคัญมาก|This is very important.
461|บน|||preposition|วางไว้บนโต๊ะ|I put it on the table.
300|กว้าง|kwâang|wide; spacious|adj|ห้องกว้างมาก|The room is very spacious.
464|หน้า|||n|เจอกันอาทิตย์หน้า|See you next week.
74|ทอด|||v|ไก่ทอด|Fried chicken.
307|โลก|lôok|world; earth|n|เที่ยวรอบโลก|Travel around the world.
329|สุขภาพ|sùk-khà-phâap|health|n|ดูแลสุขภาพด้วย|Take care of your health.
313|ควร|||v|ควรพักผ่อนบ้าง|You should get some rest.
57|เก่ง|||adj|พูดไทยเก่งจัง|You speak Thai so well!
139|มือถือ|||n|มือถือแบตหมด|My phone's dead.
75|ย่าง|||v|หมูย่างกับข้าวเหนียว|Grilled pork with sticky rice.
401|คำ|||n|คำนี้แปลว่าอะไร|What does this word mean?
27|สะพาน|||n|ข้ามสะพานแล้วเลี้ยวขวา|Cross the bridge, then turn right.
45|สนุก|||adj|เที่ยวสนุกไหม|Was your trip fun?
339|แดง|||adj|ไฟแดง|Red light.
389|ฟ้า|||n|ท้องฟ้าสวย|The sky is beautiful.
340|ขาว|||adj|เสื้อสีขาว|A white shirt.
51|น่ารัก|||adj|เด็กคนนั้นน่ารักมาก|That child is so cute.
573|ใส่|||v|ไม่ใส่ผงชูรส|No MSG, please.
345|ล้าง|||v|ล้างจาน|Wash the dishes.
86|โต๊ะ|||n|จองโต๊ะริมน้ำ|Book a riverside table.
25|เมื่อวาน|||n|เมื่อวานฝนตกหนัก|It rained hard yesterday.
44|คิดถึง|||v|คิดถึงนะ|I miss you.
354|สอบ|||v|สอบผ่านแล้ว|I passed the exam.
49|ยิ้ม|yím|to smile|v|เมืองไทยเมืองยิ้ม|Thailand, the land of smiles.
588|นก|||n|นกร้องตอนเช้า|Birds sing in the morning.
50|แมว|||n|แมวตัวนี้ชื่ออะไร|What's this cat's name?
381|เรือ|||n|เรือข้ามฟาก|Cross-river ferry.
73|ต้ม|||v|ต้มไข่ให้หน่อย|Could you boil an egg for me?
432|นั่ง|||v|นั่งตรงนี้ได้ไหม|Can I sit here?
386|ดำ|||adj|กาแฟดำไม่ใส่น้ำตาล|Black coffee, no sugar.
387|เขียว|||adj|แกงเขียวหวาน|Green curry.
78|หู|||n|ปวดหู|Earache.
357|ความจริง|khwaam-jing|truth; actually|n|ความจริงแล้วผมไม่ชอบ|Actually, I don't like it.
83|กรุงเทพฯ|krung-thêep|Bangkok|n|กรุงเทพฯ ร้อนมาก|Bangkok is very hot.
557|อย่า|||particle|อย่าไปเลย|Don't go.
394|ลอง|||v|ลองใส่ได้ไหม|Can I try it on?
85|ซอย|||n|บ้านอยู่ในซอยสิบ|My house is on soi 10.
378|สูง|||adj|ตึกนี้สูงมาก|This building is very tall.
88|เตียง|||n|ห้องเตียงคู่|A twin room.
60|โชคดี|chôok-dii|good luck|phrase|โชคดีนะ|Good luck!
130|เท้า|||n|ถอดรองเท้าก่อนเข้าบ้าน|Take your shoes off before going in.
79|จมูก|||n|คัดจมูก|A blocked nose.
439|อากาศ|||n|อากาศดีจัง|What nice weather.
1006|ความ|||prefix|ความสุขคืออะไร|What is happiness?
395|เปลี่ยน|||v|เปลี่ยนห้องได้ไหม|Can I change rooms?
428|น้อง|||n|น้องสาวของผม|My younger sister.
87|เก้าอี้|||n|ขอเก้าอี้เพิ่มอีกตัว|One more chair, please.
89|หมอน|mɔ̌ɔn|pillow|n|ขอหมอนเพิ่มหนึ่งใบ|One more pillow, please.
90|ผ้าห่ม|phâa-hòm|blanket|n|หนาว ขอผ้าห่มหน่อย|It's cold, could I have a blanket?
465|หลัง|||n|ปวดหลัง|My back hurts.
108|สงกรานต์|sǒng-kraan|Songkran (Thai New Year)|n|สงกรานต์เล่นน้ำ|Water fights at Songkran.
126|ฟัน|||n|แปรงฟันก่อนนอน|Brush your teeth before bed.
110|พุทธ|phút|Buddhist; Buddha|n|พระพุทธรูป|A Buddha image.
403|ความหมาย|||n|ความหมายเหมือนกัน|Same meaning.
406|พื้น|phʉ́ʉn|floor; ground|n|พื้นลื่น|The floor is slippery.
474|แก้ว|||n|น้ำแข็งเปล่าหนึ่งแก้ว|A glass of plain ice.
1008|ตอน|||n|ตอนเช้าผมดื่มกาแฟ|I drink coffee in the morning.
102|ออฟฟิศ|ɔ́ɔp-fít|office|n|เข้าออฟฟิศวันจันทร์|I go into the office on Monday.
137|แอร์|||n|แอร์เย็นเกินไป|The air-con is too cold.
105|เงินเดือน|||n|เงินเดือนออกวันที่ยี่สิบห้า|Pay day is the 25th.
435|วิ่ง|||v|วิ่งทุกเช้า|I run every morning.
177|คอ|||n|เจ็บคอ|Sore throat.
1007|เพื่อ|||preposition|ทำเพื่อครอบครัว|I do it for my family.
166|ยี่สิบ|||number|ยี่สิบบาท|Twenty baht.
427|พี่|||n|พี่ครับ ขอเมนูหน่อย|Excuse me, could I have the menu?
493|เกิด|||v|เกิดอะไรขึ้น|What happened?
430|สามี|||n|สามีทำงานที่กรุงเทพฯ|My husband works in Bangkok.
463|ข้าง|||n|ร้านอยู่ข้างธนาคาร|The shop is next to the bank.
433|ยืน|||v|ยืนรอรถเมล์|Standing waiting for the bus.
175|มะม่วง|||n|ข้าวเหนียวมะม่วง|Mango sticky rice.
550|สบาย|||adj|เตียงนี้นอนสบาย|This bed is comfy.
373|นม|||n|นมจืดหนึ่งกล่อง|One carton of plain milk.
128|แขน|||n|เจ็บแขน|My arm hurts.
454|เรียนรู้|rian-rúu|to learn|v|เรียนรู้ทุกวัน|Learn something every day.
488|ดาว|||n|ดูดาวบนดอย|Stargazing in the mountains.
442|คุย|||v|คุยกันทั้งคืน|We talked all night.
167|ร้อย|||number|หนึ่งร้อยบาท|One hundred baht.
135|โรงแรม|||n|โรงแรมอยู่ใกล้ทะเล|The hotel is near the beach.
445|กลัว|||v|กลัวผี|Scared of ghosts.
136|พัดลม|phát-lom|fan (electric)|n|เปิดพัดลมหน่อย|Turn the fan on, please.
171|กุ้ง|||n|ต้มยำกุ้ง|Tom yum with prawns.
140|คอมพิวเตอร์|khɔɔm-phíw-tə̂ə|computer|n|คอมพิวเตอร์ค้าง|The computer froze.
174|ผลไม้|||n|ผลไม้ไทยอร่อยมาก|Thai fruit is delicious.
176|ท้อง|||n|ปวดท้อง|Stomach ache.
486|ลม|||n|ลมเย็นสบาย|A pleasant cool breeze.
520|สาย|||adj|ขอโทษที่มาสาย|Sorry I'm late.
456|เชิญ|chəən|please; to invite|v|เชิญนั่งครับ|Please have a seat.
229|ปวด|||v|ปวดฟันมาก|I have a bad toothache.
148|เบา|||adj|พูดเบาๆ หน่อย|Speak a bit more quietly.
462|ใต้|||preposition|แมวอยู่ใต้เตียง|The cat is under the bed.
153|ลูกน้อง|lûuk-nɔ́ɔng|subordinate; team member|n|มีลูกน้องสิบคน|I have ten people on my team.
154|เพื่อนร่วมงาน|phʉ̂an-rûam-ngaan|colleague|n|เพื่อนร่วมงานน่ารัก|My colleagues are lovely.
155|อีเมล|ii-meew|email|n|ส่งอีเมลให้แล้ว|I've sent you the email.
173|ผัก|||n|ไม่ใส่ผักชี|No coriander, please.
190|ร่ม|||n|นั่งในร่ม|Sit in the shade.
158|พวงมาลัย|phuang-maa-lai|garland; steering wheel|n|ซื้อพวงมาลัยไหว้พระ|Buy a garland to offer at the temple.
159|ประเพณี|prà-phee-nii|tradition; custom|n|ประเพณีไทย|Thai traditions.
160|เทศกาล|thêet-sà-kaan|festival|n|เทศกาลกินเจ|The vegetarian festival.
600|หมด|||v|ขายหมดแล้ว|Sold out.
476|ภรรยา|||n|ภรรยาเป็นคนไทย|My wife is Thai.
185|ธนาคาร|||n|ธนาคารเปิดวันเสาร์ไหม|Is the bank open on Saturday?
545|พัก|||v|พักผ่อนเยอะๆ|Get plenty of rest.
204|ถ่ายรูป|thàai-rûup|to take a photo|v|ถ่ายรูปด้วยกันไหม|Shall we take a photo together?
628|พระ|phrá|monk; holy|n|พระมาบิณฑบาตตอนเช้า|Monks come for alms in the morning.
498|แปลก|plɛ̀ɛk|strange; unusual|adj|แปลกดี|Interesting, unusual.
189|กุญแจ|||n|ลืมกุญแจไว้ในห้อง|I left my key in the room.
499|พิเศษ|||adj|ข้าวผัดพิเศษ|Fried rice, large.
223|ทุเรียน|thú-rian|durian|n|ห้ามนำทุเรียนเข้า|No durians allowed.
178|ไหล่|lài|shoulder|n|นวดไหล่ให้หน่อย|Could you massage my shoulders?
733|รับ|||v|จะไปรับที่สนามบิน|I'll pick you up at the airport.
179|นิ้ว|níw|finger; inch|n|ทีวีห้าสิบนิ้ว|A fifty-inch TV.
506|ดวง|duang|fortune; luck; classifier for stars|n|ดูดวง|Have your fortune told.
197|ยุ่ง|||adj|ช่วงนี้ยุ่งมาก|I'm very busy lately.
491|เชื่อ|||v|ไม่เชื่อ|I don't believe it.
492|หวัง|||v|หวังว่าจะเจอกันอีก|I hope we meet again.
184|ห้าง|||n|ไปเดินห้างกัน|Let's go walk around the mall.
494|ตาย|||v|ร้อนจะตายแล้ว|I'm dying of heat.
187|ปากกา|||n|ขอยืมปากกาหน่อย|Can I borrow a pen?
188|กระดาษ|||n|กระดาษทิชชู่|Tissue paper.
514|สำหรับ|||preposition|อันนี้สำหรับคุณ|This one is for you.
239|รองเท้า|||n|ถอดรองเท้าตรงนี้|Take your shoes off here.
500|ธรรมดา|tham-má-daa|normal; ordinary|adj|ธรรมดาหรือพิเศษ|Regular or large?
208|สุขสันต์|sùk-sǎn|happy (greetings)|adj|สุขสันต์วันปีใหม่|Happy New Year.
509|ชวน|chuan|to invite; to ask along|v|ชวนเพื่อนมาด้วย|Bring a friend along.
200|รวย|ruai|rich|adj|ขอให้รวยๆ|Wishing you wealth!
201|อินเทอร์เน็ต|in-thəə-nét|internet|n|อินเทอร์เน็ตช้ามาก|The internet is really slow.
560|พอ|||adj|พอแล้ว ขอบคุณ|That's enough, thanks.
511|ระหว่าง|||preposition|ระหว่างทางแวะกินข้าว|We stopped to eat on the way.
202|รหัส|||n|รหัสไวไฟอะไร|What's the Wi-Fi password?
203|ข้อความ|||n|อ่านข้อความแล้ว|I've read the message.
205|วิดีโอ|wí-dii-oo|video|n|ดูวิดีโอในยูทูบ|Watch videos on YouTube.
564|บาง|||adj|บางคนไม่ชอบเผ็ด|Some people don't like spicy food.
206|ยินดีต้อนรับ|yin-dii-tɔ̂ɔn-ráp|welcome|phrase|ยินดีต้อนรับสู่ประเทศไทย|Welcome to Thailand.
240|หมวก|||n|ใส่หมวกกันน็อก|Wear a helmet.
224|ส้ม|||n|น้ำส้มคั้น|Fresh orange juice.
567|นาน|||adj|รอนานไหม|Did you wait long?
226|ป่วย|||adj|วันนี้ป่วย ไม่ไปทำงาน|I'm sick today, not going to work.
537|ต้นไม้|||n|รดน้ำต้นไม้|Water the plants.
1005|เมื่อ|||conjunction|โทรมาเมื่อถึงบ้าน|Call when you get home.
233|ชายหาด|chaai-hàat|beach|n|ชายหาดคนเยอะ|The beach is crowded.
237|กางเกง|||n|กางเกงขาสั้น|Shorts.
579|ครู|||n|ครูสอนภาษาไทย|A Thai teacher.
530|ผู้ชาย|||n|ห้องน้ำผู้ชาย|Men's toilet.
221|กล้วย|||n|กล้วยทอด|Fried banana.
222|มะพร้าว|||n|น้ำมะพร้าวเย็นๆ|Ice-cold coconut water.
225|แตงโม|tɛɛng-moo|watermelon|n|แตงโมปั่น|Watermelon shake.
1003|การ|||prefix|การเดินทางใช้เวลานาน|The journey takes a long time.
227|ไม่สบาย|mâi-sà-baai|unwell|adj|ไม่สบายเหรอ|Are you not feeling well?
230|ไข้|||n|มีไข้สูง|I have a high fever.
231|ไปรษณีย์|||n|ส่งไปรษณีย์ไปต่างประเทศ|Send it abroad by post.
248|เงียบ|||adj|ห้องเงียบดี|The room is nice and quiet.
249|มืด|mʉ̂ʉt|dark|adj|ฟ้ามืดแล้ว|It's dark already.
479|ย่า|||n|ย่าทำขนมเก่ง|Grandma makes great sweets.
559|แค่|||adv|แค่นี้พอ|This much is enough.
250|สว่าง|sà-wàang|bright; light|adj|ห้องสว่างดี|The room is nice and bright.
235|ภูเขา|||n|ขึ้นภูเขาดูพระอาทิตย์ขึ้น|Go up the mountain to watch the sunrise.
546|จำเป็น|jam-pen|necessary|adj|ไม่จำเป็น|Not necessary.
547|พร้อม|||adj|พร้อมหรือยัง|Are you ready?
238|กระโปรง|||n|กระโปรงยาว|A long skirt.
646|เพิ่ม|||v|เพิ่มไข่ดาว|Add a fried egg.
549|สะดวก|sà-dùak|convenient|adj|สะดวกไหม|Is that convenient for you?
273|น้ำตาล|||n|ไม่ใส่น้ำตาล|No sugar, please.
795|ยก|yók|to lift; to raise|v|ยกมือถ้ามีคำถาม|Raise your hand if you have a question.
258|หรือเปล่า|||particle|ว่างหรือเปล่า|Are you free or not?
584|แถว|thɛ̌ɛw|area; row; line|n|แถวนี้มีเซเว่นไหม|Is there a 7-Eleven around here?
558|เกือบ|kʉ̀ap|almost|adv|เกือบลืม|I almost forgot.
591|ตัด|tàt|to cut|v|ตัดเล็บ|Cut your nails.
592|เก็บ|||v|เก็บเงินด้วยครับ|Could I pay, please?
251|แอป|ɛ̀ɛp|app|n|โหลดแอปนี้สิ|Download this app.
253|ส่วนลด|sùan-lót|discount|n|มีส่วนลดไหม|Is there a discount?
254|ใบเสร็จ|||n|ขอใบเสร็จด้วย|A receipt, please.
582|เช่า|châo|to rent|v|เช่ารถวันละเท่าไหร่|How much is car hire per day?
257|เป็นอะไร|pen-à-rai|what's wrong?|phrase|เป็นอะไรหรือเปล่า|Are you OK?
323|ก๋วยเตี๋ยว|||n|ก๋วยเตี๋ยวเส้นเล็กน้ำใส|Thin rice noodles in clear soup.
274|พริก|||n|ใส่พริกสองเม็ด|Add two chillies.
276|หวัด|||n|เป็นหวัด|I've got a cold.
260|เมา|mao|drunk; motion sick|adj|เมารถ|Carsick.
277|ไอ|||v|ไอทั้งคืน|Coughing all night.
570|อนาคต|à-naa-khót|future|n|ในอนาคตอยากอยู่ที่ไทย|In the future I'd like to live in Thailand.
587|ช้าง|||n|ช้างเป็นสัตว์ประจำชาติ|The elephant is the national animal.
347|หนา|nǎa|thick|adj|เสื้อหนาๆ|A thick jacket.
607|อาจ|àat|may; might|v|อาจไม่ทัน|I might not make it.
576|ผู้หญิง|||n|ห้องน้ำผู้หญิง|Women's toilet.
578|ผู้ใหญ่|||n|ตั๋วผู้ใหญ่สองใบ|Two adult tickets.
286|กล่อง|klɔ̀ng|box|n|ใส่กล่องให้หน่อย|Could you put it in a box?
580|นักเรียน|||n|นักเรียนใส่ชุดนักเรียน|Students wear school uniforms.
271|สับปะรด|sàp-pà-rót|pineapple|n|ข้าวผัดสับปะรด|Pineapple fried rice.
272|เกลือ|||n|ใส่เกลือนิดเดียว|Just a pinch of salt.
614|เกินไป|||adv|หวานเกินไป|Too sweet.
275|กระเทียม|krà-thiam|garlic|n|หมูทอดกระเทียม|Pork fried with garlic.
1004|เธอ|||pronoun|เธออยู่ไหน|Where are you?
360|ระวัง|||v|ระวังรถ|Watch out for cars.
1009|ซึ่ง|sʉ̂ng|which or who (linking clauses)|pronoun|ผมมีเพื่อนซึ่งอยู่ที่เชียงใหม่|I have a friend who lives in Chiang Mai.
593|จับ|||v|จับมือ|Hold hands; shake hands.
284|ห้องนอน|||n|คอนโดสองห้องนอน|A two-bedroom condo.
287|สบู่|||n|สบู่หมดแล้ว|We're out of soap.
288|ผ้าเช็ดตัว|||n|ขอผ้าเช็ดตัวใหม่|Could I have a fresh towel?
289|แปรงสีฟัน|prɛɛng-sǐi-fan|toothbrush|n|ลืมแปรงสีฟัน|I forgot my toothbrush.
371|ขนม|||n|ซื้อขนมมาฝาก|I bought you some snacks.
599|ทั้งหมด|||adv|ทั้งหมดเท่าไหร่|How much is it altogether?
290|กระจก|||n|ส่องกระจก|Look in the mirror.
633|ชั้น|||n|ห้องน้ำอยู่ชั้นสอง|The toilets are on the second floor.
325|แกง|||n|แกงเขียวหวานไก่|Green curry with chicken.
685|ข้าม|||v|ข้ามแม่น้ำโขงไปลาว|Cross the Mekong into Laos.
606|พอใจ|phɔɔ-jai|satisfied|adj|พอใจมาก|Very satisfied.
623|เส้น|sên|noodle; line; strand|n|เอาเส้นใหญ่|I'll have the wide noodles.
314|อาจจะ|||adv|อาจจะฝนตก|It might rain.
608|คง|||adv|คงจะฝนตก|It'll probably rain.
333|รถเมล์|||n|รถเมล์สายนี้ไปสยามไหม|Does this bus go to Siam?
626|พยาบาล|phá-yaa-baan|nurse|n|พยาบาลใจดีมาก|The nurse is very kind.
301|แลกเงิน|lɛ̂ɛk-ngəən|to exchange money|v|แลกเงินที่ไหนดี|Where's good to change money?
611|เท่านั้น|||adv|รับเงินสดเท่านั้น|Cash only.
319|ทุ่ม|||n|สองทุ่มเจอกัน|See you at 8 pm.
303|สตางค์|sà-taang|satang; money (casual)|n|ไม่มีสตางค์|I've got no money.
613|ค่อนข้าง|khɔ̂ɔn-khâang|fairly; rather|adv|ค่อนข้างแพง|Rather expensive.
304|โอน|||v|โอนเงินให้แล้ว|I've transferred the money.
321|มะนาว|||n|บีบมะนาวเพิ่ม|Squeeze in more lime.
322|น้ำปลา|||n|ขอน้ำปลาพริกหน่อย|Could I have some fish sauce with chilli?
308|ความรัก|khwaam-rák|love (noun)|n|เพลงความรัก|A love song.
667|เสร็จ|||adj|ทำงานเสร็จแล้ว|I've finished work.
343|เต้น|||v|เต้นไม่เป็น|I can't dance.
620|ตั้งแต่|||preposition|เปิดตั้งแต่เก้าโมง|Open from nine o'clock.
328|ชนะ|chá-ná|to win|v|ทีมเราชนะ|Our team won.
330|ออกกำลังกาย|ɔ̀ɔk-kam-lang-kaai|to exercise|v|ไปออกกำลังกายที่สวน|I go to exercise in the park.
787|ดิน|din|soil; earth; ground|n|ดินเปียก|The ground is wet.
627|ตำรวจ|||n|เรียกตำรวจ|Call the police.
351|เงินสด|||n|จ่ายเงินสด|Pay in cash.
336|ตู้|tûu|cabinet; cupboard|n|ตู้เสื้อผ้า|Wardrobe.
631|มุม|mum|corner; angle|n|ร้านอยู่ตรงหัวมุม|The shop's on the corner.
324|ส้มตำ|||n|ส้มตำไม่ใส่ปูปลาร้า|Papaya salad without pickled crab or fermented fish.
326|ร้านขายยา|||n|แถวนี้มีร้านขายยาไหม|Is there a pharmacy around here?
670|หยุด|||v|หยุดตรงนี้ครับ|Stop here, please.
331|หน้าต่าง|||n|เปิดหน้าต่างหน่อย|Open the window a bit.
348|สุภาพ|sù-phâap|polite|adj|พูดสุภาพ|Speak politely.
788|ไม้|||n|บ้านไม้สัก|A teak house.
641|เลือก|||v|เลือกไม่ถูก|I can't decide.
642|ตัดสินใจ|tàt-sǐn-jai|to decide|v|ยังตัดสินใจไม่ได้|I still can't decide.
643|พยายาม|phá-yaa-yaam|to try (hard)|v|พยายามพูดไทยทุกวัน|I try to speak Thai every day.
709|ชาติ|châat|nation; life (rebirth)|n|เพลงชาติ|National anthem.
644|ฝึก|||v|ฝึกพูดกับคนไทย|Practise speaking with Thai people.
335|เครื่องบิน|||n|เครื่องบินดีเลย์|The flight is delayed.
648|ที่สุด|||adv|อร่อยที่สุด|The tastiest.
763|อัน|||classifier|เอาอันนี้|I'll take this one.
356|เป็นห่วง|pen-hùang|to worry about (someone)|v|แม่เป็นห่วง|Mum's worried about you.
342|ร้องเพลง|||v|ไปร้องเพลงคาราโอเกะ|Go sing karaoke.
359|ขโมย|khà-mooi|to steal; thief|v|กระเป๋าโดนขโมย|My bag was stolen.
652|ค่า|||n|ค่าเข้าเท่าไหร่|How much is the entrance fee?
393|ถอด|||v|ถอดหมวกด้วย|Take your hat off, please.
344|อาบน้ำ|||v|อาบน้ำวันละสองครั้ง|Shower twice a day.
346|แคบ|khɛ̂ɛp|narrow|adj|ซอยแคบมาก|The lane is very narrow.
656|อื่น|||adj|มีสีอื่นไหม|Do you have other colours?
528|น้า|||n|น้าสาวมาเยี่ยม|My aunt came to visit.
658|ต่อไป|||adv|ป้ายต่อไป|Next stop.
349|ขี้เกียจ|khîi-kìat|lazy|adj|วันนี้ขี้เกียจทำงาน|I can't be bothered to work today.
350|ขยัน|khà-yǎn|hard-working|adj|เขาขยันมาก|She's very hard-working.
352|ภาษี|phaa-sǐi|tax|n|รวมภาษีแล้ว|Tax included.
662|เสมอ|sà-mə̌ə|always; equal|adv|เขามาสายเสมอ|He's always late.
353|ข้อสอบ|khɔ̂ɔ-sɔ̀ɔp|exam paper|n|ข้อสอบยากมาก|The exam was really hard.
663|บ่อย|bɔ̀i|often|adv|มาที่นี่บ่อยไหม|Do you come here often?
355|การบ้าน|||n|ทำการบ้านเสร็จหรือยัง|Have you finished your homework?
666|จนถึง|jon-thʉ̌ng|until|preposition|เปิดจนถึงสี่ทุ่ม|Open until 10 pm.
683|น้ำมัน|náam-man|oil; petrol|n|น้ำมันหมด|Out of petrol.
358|โกหก|koo-hòk|to lie|v|อย่าโกหก|Don't lie.
668|เริ่ม|||v|หนังเริ่มกี่โมง|What time does the film start?
669|จบ|||v|เรื่องนี้จบไม่ดี|This story ends badly.
686|สัตว์|||n|ชอบสัตว์ไหม|Do you like animals?
753|เสีย|||adj|แอร์เสีย|The air-con is broken.
706|ส่วน|sùan|part; as for|n|ส่วนผมไม่ไป|As for me, I'm not going.
383|มอเตอร์ไซค์|||n|วินมอเตอร์ไซค์|Motorbike taxi stand.
367|เที่ยง|||n|กินข้าวเที่ยงหรือยัง|Have you had lunch?
384|จักรยาน|jàk-krà-yaan|bicycle|n|เช่าจักรยานปั่นรอบเมือง|Rent a bike to ride around town.
385|ขับ|||v|ขับรถเป็นไหม|Can you drive?
678|ฝรั่ง|||n|ฝรั่งชอบกินเผ็ดไหม|Do Westerners like spicy food?
369|กลางคืน|||n|ตลาดกลางคืน|Night market.
437|ม่วง|||adj|ข้าวเหนียวดำสีม่วง|Purple black sticky rice.
421|ดื่ม|||v|ดื่มน้ำเยอะๆ|Drink lots of water.
374|เบียร์|||n|เบียร์เย็นๆ สองขวด|Two cold beers.
407|ลื่น|lʉ̂ʉn|slippery|adj|ระวังลื่น|Caution, slippery.
391|ซัก|||v|ร้านซักรีด|Laundry shop.
375|เหล้า|lâo|alcohol; liquor|n|ไม่ดื่มเหล้า|I don't drink alcohol.
441|โทร|||v|เดี๋ยวโทรกลับ|I'll call you back.
376|อ้วน|||adj|กินเยอะจนอ้วน|Eating so much I'm getting chubby.
377|ผอม|||adj|ผอมลงนะ|You've slimmed down!
379|เตี้ย|||adj|โต๊ะเตี้ยไปหน่อย|The table's a bit low.
380|แข็งแรง|||adj|ขอให้แข็งแรง|Wishing you good health.
398|เบื่อ|||adj|เบื่อรถติด|Fed up with the traffic.
691|แบ่ง|bɛ̀ng|to share; to divide|v|แบ่งกันกิน|Share it between us.
741|แปล|||v|คำนี้แปลว่าอะไร|What does this word mean?
791|แก้|kɛ̂ɛ|to fix; to correct; to untie|v|ช่วยแก้ให้หน่อย|Could you correct it for me?
726|อายุ|||n|อายุเท่าไหร่|How old are you?
694|ช่วยเหลือ|chûai-lʉ̌a|to help; assistance|v|ขอบคุณที่ช่วยเหลือ|Thanks for your help.
388|น้ำเงิน|||adj|กางเกงสีน้ำเงิน|Navy trousers.
730|สาว|sǎaw|young woman|n|สาวเชียงใหม่สวย|Chiang Mai girls are pretty.
390|เหลือง|||adj|ดอกไม้สีเหลือง|Yellow flowers.
732|ส่ง|||v|ส่งที่นี่ก็ได้|You can drop me here.
701|แก้ไข|kɛ̂ɛ-khǎi|to fix; to edit|v|แก้ไขข้อผิดพลาด|Fix the error.
702|บันทึก|ban-thʉ́k|to save; to record; a note|v|อย่าลืมบันทึกไฟล์|Don't forget to save the file.
704|ค้นหา|khón-hǎa|to search|v|ค้นหาในกูเกิล|Search on Google.
705|ข้อมูล|khɔ̂ɔ-muun|information; data|n|ขอข้อมูลเพิ่มเติม|I'd like more information.
396|ตลก|tà-lòk|funny|adj|หนังเรื่องนี้ตลกมาก|This film is really funny.
397|น่าเบื่อ|nâa-bʉ̀a|boring|adj|ประชุมน่าเบื่อ|A boring meeting.
707|ส่วนตัว|sùan-tua|personal; private|adj|เรื่องส่วนตัว|A private matter.
399|ตื่นเต้น|||adj|ตื่นเต้นมาก|I'm so excited.
416|เมื่อคืน|mʉ̂a-khʉʉn|last night|n|เมื่อคืนนอนไม่หลับ|I couldn't sleep last night.
400|เศร้า|||adj|เพลงเศร้า|A sad song.
727|แต่งงาน|||v|แต่งงานแล้วหรือยัง|Are you married?
418|วันจันทร์|||n|เจอกันวันจันทร์|See you Monday.
402|ประโยค|||n|แต่งประโยค|Make a sentence.
712|ทันที|than-thii|immediately|adv|ต้องไปทันที|I have to go right away.
404|ตัวอักษร|tua-àk-sɔ̌ɔn|letter; character|n|ตัวอักษรเล็กมาก|The letters are very small.
714|หลังจาก|lǎng-jàak|after|conjunction|หลังจากเลิกงานไปยิม|After work I go to the gym.
425|จืด|jʉ̀ʉt|bland; plain|adj|แกงจืดเต้าหู้|Mild tofu soup.
409|ตกใจ|||adj|ตกใจหมดเลย|You scared me!
639|มด|||n|มดขึ้นขนม|Ants got into the snacks.
410|แปลกใจ|plɛ̀ɛk-jai|surprised|adj|แปลกใจที่เจอ|Surprised to see you.
752|เครื่อง|khrʉ̂ang|machine; device|n|เครื่องนี้เสีย|This machine is broken.
431|ขี่|khìi|to ride|v|ขี่มอเตอร์ไซค์ต้องใส่หมวก|You must wear a helmet to ride a motorbike.
417|สุดสัปดาห์|sùt-sàp-daa|weekend|n|สุดสัปดาห์นี้ทำอะไร|What are you doing this weekend?
597|เยอะ|||adj|คนเยอะมาก|So many people.
419|วันอังคาร|||n|วันอังคารร้านปิด|The shop is closed on Tuesday.
745|ตรวจ|trùat|to check; to examine|v|หมอตรวจแล้ว|The doctor examined me.
729|ญาติ|||n|ญาติเยอะมาก|So many relatives.
420|วันพุธ|||n|วันพุธมีประชุม|There's a meeting on Wednesday.
422|เปรี้ยว|||adj|มะม่วงเปรี้ยวมาก|This mango is very sour.
472|จาน|||n|ขอจานเพิ่มอีกใบ|One more plate, please.
423|เค็ม|||adj|ซุปนี้เค็มไป|This soup is too salty.
440|แดด|||n|แดดแรงมาก|The sun's really strong.
424|ขม|khǒm|bitter|adj|กาแฟดำขมมาก|Black coffee is very bitter.
737|ธรรมชาติ|tham-má-châat|nature; natural|n|ชอบธรรมชาติ|I love nature.
744|ซ้ำ|sám|to repeat; again|v|พูดซ้ำอีกครั้ง|Say it again.
436|ชมพู|||adj|แท็กซี่สีชมพู|A pink taxi.
746|เรียบร้อย|||adj|เรียบร้อยแล้วครับ|All done.
470|วันเกิด|wan-kə̀ət|birthday|n|สุขสันต์วันเกิด|Happy birthday!
438|เทา|||adj|ฟ้าสีเทา ฝนจะตก|Grey sky, rain's coming.
457|กรุณา|||adv|กรุณาถอดรองเท้า|Please remove your shoes.
751|ระบบ|rá-bòp|system|n|ระบบล่ม|The system is down.
443|หัวเราะ|hǔa-rɔ́|to laugh|v|หัวเราะจนท้องแข็ง|Laughing till my stomach hurts.
444|ร้องไห้|rɔ́ɔng-hâi|to cry|v|อย่าร้องไห้|Don't cry.
446|โกรธ|||adj|อย่าโกรธนะ|Don't be angry.
496|อาย|||adj|ไม่ต้องอาย|Don't be shy.
447|กังวล|kang-won|worried; anxious|adj|ไม่ต้องกังวล|No need to worry.
480|ยาย|||n|ไปเยี่ยมยายที่อีสาน|Visiting Grandma in Isan.
757|รัฐบาล|rát-thà-baan|government|n|รัฐบาลใหม่|A new government.
448|เครียด|khrîat|stressed|adj|งานเยอะ เครียดมาก|So much work, so stressed.
758|กฎหมาย|kòt-mǎai|law|n|ผิดกฎหมาย|Illegal.
449|สบายใจ|sà-baai-jai|at ease; relieved|adj|ตามสบายใจ|Whatever you're comfortable with.
450|เหงา|||adj|อยู่คนเดียวเหงา|It's lonely living alone.
760|สังคม|sǎng-khom|society|n|โซเชียลมีเดียหรือสังคมออนไลน์|Social media, or online society.
533|กระเป๋า|||n|กระเป๋าหาย|My bag is lost.
697|ใส|sǎi|clear; transparent|adj|น้ำทะเลใสมาก|The sea is crystal clear.
468|วันเสาร์|||n|วันเสาร์ไปตลาดนัด|On Saturday I go to the market.
452|สระ|sà-rà|vowel|n|สระว่ายน้ำ|Swimming pool.
453|พจนานุกรม|phót-jà-naa-nú-krom|dictionary|n|เปิดพจนานุกรม|Look it up in the dictionary.
455|ห้องเรียน|||n|ห้องเรียนเงียบ|The classroom is quiet.
815|เอง|||pronoun|ทำเองได้|I can do it myself.
458|รบกวน|róp-kuan|to bother; could I trouble you|v|รบกวนหน่อยนะครับ|Sorry to bother you.
475|ช้อน|||n|ขอช้อนส้อมหน่อย|Could I have a spoon and fork?
459|ด้วยความยินดี|dûai-khwaam-yin-dii|with pleasure|phrase|ด้วยความยินดีครับ|It's my pleasure.
460|โชคร้าย|chôok-ráai|bad luck; unlucky|adj|โชคร้ายจัง|What bad luck.
527|ป้า|||n|ป้าครับ อันนี้เท่าไหร่|Auntie, how much is this?
466|วันพฤหัส|||n|วันพฤหัสว่างไหม|Are you free on Thursday?
776|หนุ่ม|nùm|young man|n|หนุ่มคนนั้นเป็นใคร|Who's that young guy?
467|วันศุกร์|||n|วันศุกร์ไปเที่ยวกัน|Let's go out on Friday.
777|แก่|||adj|ยังไม่แก่เลย|You're not old at all.
794|วาง|||v|วางไว้ตรงนี้|Put it here.
469|วันอาทิตย์|||n|วันอาทิตย์พักผ่อน|Sunday is for resting.
844|นำ|nam|to lead; to bring|v|ไกด์นำเที่ยว|A tour guide.
780|ผิว|||n|ผิวไหม้แดด|Sunburnt skin.
471|อิ่ม|||adj|อิ่มแล้ว ขอบคุณ|I'm full, thank you.
831|ชน|chon|to crash; to bump|v|รถชนกัน|The cars collided.
962|ไฟ|||n|ปิดไฟด้วย|Turn off the light, please.
473|ชาม|||n|ก๋วยเตี๋ยวสองชาม|Two bowls of noodle soup.
490|พระอาทิตย์|phrá-aa-thít|sun|n|พระอาทิตย์ตกสวยมาก|The sunset is beautiful.
832|เดินทาง|dəən-thaang|to travel; journey|v|เดินทางปลอดภัยนะ|Have a safe trip.
673|สด|sòt|fresh; raw; live|adj|อาหารทะเลสดๆ|Really fresh seafood.
477|แฟน|||n|มีแฟนหรือยัง|Are you seeing anyone?
478|ปู่|||n|ปู่อายุแปดสิบ|Grandpa is eighty.
806|ภาค|phâak|region; part|n|ภาคอีสาน|The northeast region.
793|สร้าง|||v|สร้างบ้านใหม่|Build a new house.
843|ตาม|||v|ตามมาเลย|Follow me.
487|เมฆ|||n|เมฆเยอะ|It's cloudy.
504|ของฝาก|khɔ̌ɔng-fàak|souvenir; gift from a trip|n|ซื้อของฝากให้ที่ทำงาน|Buy souvenirs for the office.
489|พระจันทร์|phrá-jan|moon|n|คืนนี้พระจันทร์เต็มดวง|Tonight is a full moon.
508|งานเลี้ยง|ngaan-líang|party|n|มางานเลี้ยงนะ|Come to the party.
804|เป้าหมาย|pâo-mǎai|goal; target|n|เป้าหมายปีนี้คือพูดไทยคล่อง|This year's goal is to speak Thai fluently.
497|ภูมิใจ|||adj|ภูมิใจในตัวคุณ|I'm proud of you.
807|จังหวัด|jang-wàt|province|n|มาจากจังหวัดอะไร|Which province are you from?
842|เลิก|lə̂ək|to quit; to finish; to break up|v|เลิกงานกี่โมง|What time do you finish work?
501|คะแนน|khá-nɛɛn|score; points|n|ได้คะแนนเต็ม|Got full marks.
502|การ์ด|káat|card (greeting)|n|เขียนการ์ดวันเกิด|Write a birthday card.
812|แบบ|||n|ชอบแบบนี้|I like this kind.
503|ของขวัญ|khɔ̌ɔng-khwǎn|gift; present|n|ซื้อของขวัญให้เพื่อน|Buy a present for a friend.
845|แนะนำ|||v|แนะนำเมนูหน่อย|What do you recommend?
829|ปลอดภัย|plɔ̀ɔt-phai|safe|adj|ที่นี่ปลอดภัยไหม|Is it safe here?
521|ส้อม|||n|ใช้ส้อมดันข้าวใส่ช้อน|Use the fork to push rice onto the spoon.
814|ประมาณ|||adv|ประมาณสิบนาที|About ten minutes.
505|ลดราคา|lót-raa-khaa|on sale; to discount|v|ลดราคาห้าสิบเปอร์เซ็นต์|Fifty percent off.
507|ฉลอง|chà-lɔ̌ɔng|to celebrate|v|ฉลองวันเกิด|Celebrate a birthday.
510|ไชโย|chai-yoo|hooray; cheers|interjection|ไชโย ชนะแล้ว|Hooray, we won!
904|เพลง|phleeng|song; music|n|เพลงลูกทุ่ง|Thai country music.
548|ฟรี|frii|free (of charge)|adj|ไวไฟฟรี|Free Wi-Fi.
532|ตั๋ว|||n|ซื้อตั๋วไปกลับ|Buy a return ticket.
516|วันหยุด|wan-yùt|holiday; day off|n|วันหยุดยาว|A long weekend.
517|ปีหน้า|pii-nâa|next year|n|ปีหน้าจะมาอีก|I'll come again next year.
534|หนังสือเดินทาง|nǎng-sʉ̌ʉ-dəən-thaang|passport|n|อย่าลืมหนังสือเดินทาง|Don't forget your passport.
876|หาย|||v|หายป่วยแล้ว|I've recovered.
518|ที่แล้ว|thîi-lɛ́ɛw|last (week, month, year)|adj|อาทิตย์ที่แล้วไปภูเก็ต|Last week I went to Phuket.
535|เที่ยวบิน|thîaw-bin|flight|n|เที่ยวบินกี่โมง|What time is the flight?
519|เร็วๆ นี้|rew-rew-níi|soon|adv|เจอกันเร็วๆ นี้|See you soon.
536|ดอกไม้|||n|ซื้อดอกไม้ให้แม่|Buy flowers for Mum.
830|อันตราย|||adj|ขับเร็วอันตราย|Driving fast is dangerous.
945|หนัง|nǎng|film; leather; skin|n|ไปดูหนังกัน|Let's go to the cinema.
538|หญ้า|yâa|grass|n|ห้ามเหยียบหญ้า|Keep off the grass.
522|ตะเกียบ|||n|กินก๋วยเตี๋ยวด้วยตะเกียบ|Eat noodles with chopsticks.
523|ห้องครัว|||n|แม่อยู่ในห้องครัว|Mum's in the kitchen.
574|ข้าวเหนียว|||n|ข้าวเหนียวหนึ่งห่อ|One pack of sticky rice.
526|ลุง|||n|ลุงขายก๋วยเตี๋ยว|The old man sells noodles.
529|หลาน|||n|หลานน่ารักมาก|My niece is so cute.
531|แผนที่|||n|ดูแผนที่ในมือถือ|Check the map on your phone.
892|ห้าม|||v|ห้ามสูบบุหรี่|No smoking.
552|ไซส์|sái|size|n|มีไซส์ใหญ่กว่านี้ไหม|Do you have a bigger size?
553|ตลาดนัด|tà-làat-nát|weekly or pop-up market|n|ตลาดนัดจตุจักร|Chatuchak weekend market.
586|หมา|||n|ระวังหมากัด|Beware of the dog.
554|เซเว่น|see-wên|7-Eleven|n|แวะเซเว่นแป๊บนึง|Quick stop at 7-Eleven.
539|หิน|hǐn|stone; rock|n|ระวังหินลื่น|Watch out, the rocks are slippery.
540|ทราย|||n|ทรายขาวน้ำใส|White sand and clear water.
866|ประจำ|prà-jam|regular; routine|adj|ร้านประจำ|My usual place.
851|สำเร็จ|sǎm-rèt|successful; achieved|adj|ขอให้ประสบความสำเร็จ|Wishing you success.
852|โอกาส|||n|ขอบคุณที่ให้โอกาส|Thank you for the opportunity.
853|ปัญหา|||n|ไม่มีปัญหา|No problem.
854|วิธี|||n|วิธีทำง่ายๆ|An easy way to make it.
855|ตัวอย่าง|||n|ยกตัวอย่างหน่อย|Give me an example.
551|ต่อราคา|tɔ̀ɔ-raa-khaa|to bargain|v|ต่อราคาได้ไหม|Can I bargain?
555|ร้านค้า|ráan-kháa|shop; store|n|ร้านค้าปิดหมดแล้ว|The shops are all closed.
881|เหนือ|nʉ̌a|north; above|n|ภาคเหนือหนาวกว่า|The north is colder.
556|สู้ๆ|sûu-sûu|keep going; you can do it|phrase|สู้ๆ นะ|You've got this!
915|เลี้ยง|líang|to treat; to raise; to feed|v|วันนี้ฉันเลี้ยงเอง|Today's my treat.
867|บางที|baang-thii|sometimes; perhaps|adv|บางทีเขาอาจจะลืม|Perhaps he forgot.
869|ตลอด|tà-lɔ̀ɔt|all the time; throughout|adv|เปิดตลอดยี่สิบสี่ชั่วโมง|Open around the clock.
905|ตั้ง|tâng|to set up; to place|v|ตั้งนาฬิกาปลุก|Set an alarm.
581|จอง|jɔɔng|to book; to reserve|v|จองโต๊ะสองที่|Book a table for two.
598|นิดเดียว|nít-diaw|just a little|adv|ขอนิดเดียว|Just a tiny bit.
615|ด้วยกัน|dûai-kan|together|adv|กินข้าวด้วยกันไหม|Shall we eat together?
566|ตรงเวลา|trong-wee-laa|on time|adv|รถไฟมาตรงเวลา|The train came on time.
568|เดี๋ยวนี้|dǐaw-níi|right now; these days|adv|เดี๋ยวนี้ไม่ค่อยว่าง|I'm not very free these days.
910|บ้าง|||particle|มีอะไรบ้าง|What is there?
569|สมัยก่อน|sà-mǎi-kɔ̀ɔn|in the old days|adv|สมัยก่อนไม่มีมือถือ|In the old days there were no mobile phones.
750|เท่|thêe|cool; stylish|adj|แต่งตัวเท่|Dressed stylishly.
572|ทอน|||v|ไม่ต้องทอน|Keep the change.
898|รู้สึก|||v|รู้สึกดีขึ้นไหม|Are you feeling better?
575|ข้าวสวย|khâaw-sǔai|steamed rice|n|ข้าวสวยเพิ่มหนึ่งจาน|One more plate of rice.
967|รูป|||n|ถ่ายรูปให้หน่อยได้ไหม|Could you take a photo for me?
903|พิมพ์|phim|to type; to print|v|พิมพ์ภาษาไทยไม่เป็น|I can't type in Thai.
890|สัญญา|sǎn-yaa|to promise; contract|v|สัญญานะ|Promise?
893|อนุญาต|à-nú-yâat|to allow; permission|v|ไม่อนุญาตให้ถ่ายรูป|Photography not allowed.
602|แถม|thɛ̌ɛm|to throw in for free|v|ซื้อสองแถมหนึ่ง|Buy two, get one free.
897|ความรู้สึก|khwaam-rúu-sʉ̀k|feeling|n|เข้าใจความรู้สึก|I understand how you feel.
589|ลิง|||n|ระวังลิงขโมยของ|Watch out, the monkeys steal things.
590|งู|||n|งูเห่า|Cobra.
901|ข่าว|khàaw|news|n|ดูข่าวตอนเย็น|Watch the evening news.
902|หนังสือพิมพ์|nǎng-sʉ̌ʉ-phim|newspaper|n|อ่านหนังสือพิมพ์ทุกเช้า|Read the newspaper every morning.
594|ดึง|||v|ดึงประตู|Pull the door.
595|ผลัก|||v|ผลักเข้า|Push to enter.
596|ยิ่งใหญ่|yîng-yài|great; grand|adj|งานยิ่งใหญ่|A grand event.
925|ต่างประเทศ|tàang-prà-thêet|abroad; foreign|n|เคยไปต่างประเทศไหม|Have you been abroad?
601|แม่ค้า|mɛ̂ɛ-kháa|market vendor (woman)|n|แม่ค้าใจดีแถมให้|The kind vendor threw in an extra.
619|นาฬิกา|||n|นาฬิกาเดินช้า|The clock is slow.
603|คุ้ม|khúm|worth it; good value|adj|ราคานี้คุ้มมาก|Great value at this price.
604|ประหยัด|prà-yàt|to save; thrifty|v|ประหยัดเงิน|Save money.
622|ซุป|súp|soup|n|ซุปร้อนๆ|Piping hot soup.
610|เฉยๆ|chə̌əi-chə̌əi|so-so; just because|adv|ถามเฉยๆ|Just asking.
616|มกราคม|||n|มกราคมอากาศเย็นสบาย|January weather is pleasantly cool.
617|เมษายน|||n|สงกรานต์อยู่ในเดือนเมษายน|Songkran is in April.
699|แข็ง|khɛ̌ng|hard; stiff|adj|เนื้อแข็งไป|The meat's too tough.
863|สิ|||particle|นั่งสิ|Sit down, go on.
618|ธันวาคม|||n|ธันวาคมเป็นหน้าหนาว|December is the cool season.
930|ปลูก|plùuk|to plant; to grow|v|ปลูกต้นไม้|Plant a tree.
621|กะเพรา|||n|ผัดกะเพราหมูสับไข่ดาว|Stir-fried minced pork with holy basil and a fried egg.
638|ยุง|||n|ยุงกัดเต็มขา|Mosquito bites all over my legs.
625|มังสวิรัติ|mang-sà-wí-rát|vegetarian|adj|มีอาหารมังสวิรัติไหม|Do you have vegetarian food?
935|สนใจ|sǒn-jai|to be interested|v|สนใจเรียนภาษาลาว|I'm interested in learning Lao.
936|ตั้งใจ|tâng-jai|to intend; to concentrate|v|ตั้งใจเรียน|Study hard.
937|สงสัย|||v|สงสัยฝนจะตก|Looks like it's going to rain.
645|ยืม|yʉʉm|to borrow|v|ขอยืมร่มหน่อย|Can I borrow an umbrella?
629|เจ้านาย|||n|เจ้านายใจดี|My boss is nice.
630|ลูกค้า|||n|ลูกค้าเยอะวันนี้|Lots of customers today.
647|ดีกว่า|dii-kwàa|better|phrase|ไปพรุ่งนี้ดีกว่า|Better to go tomorrow.
941|สงบ|sà-ngòp|peaceful; calm|adj|วัดนี้สงบมาก|This temple is very peaceful.
632|สี่แยก|sìi-yɛ̂ɛk|crossroads|n|ถึงสี่แยกแล้วเลี้ยวซ้าย|At the crossroads, turn left.
634|ลิฟต์|líp|lift; elevator|n|ขึ้นลิฟต์ไปชั้นสิบ|Take the lift to the tenth floor.
684|แวะ|wɛ́|to stop by; to drop in|v|แวะซื้อกาแฟก่อน|Let's stop for coffee first.
635|บันได|ban-dai|stairs; ladder|n|เดินขึ้นบันได|Walk up the stairs.
636|ม้า|||n|ขี่ม้าที่ชายหาด|Horse riding on the beach.
637|วัว|||n|วัวกินหญ้า|The cows are grazing.
654|โปรแกรม|proo-krɛɛm|program; software|n|ใช้โปรแกรมอะไร|What software do you use?
640|เสือ|||n|เสือหลับอยู่|The tiger is asleep.
969|ทิ้ง|||v|อย่าทิ้งขยะ|Don't litter.
970|สะอาด|||adj|ห้องสะอาดมาก|The room is very clean.
661|คนเดียว|khon-diaw|alone; by oneself|adv|มาคนเดียวเหรอ|You came alone?
954|ใกล้ชิด|klâi-chít|close (relationship)|adj|เพื่อนใกล้ชิด|A close friend.
650|เท่ากัน|thâo-kan|equal; the same amount|adv|ราคาเท่ากัน|The same price.
976|รีบ|||v|ไม่ต้องรีบ|No need to rush.
700|คม|khom|sharp|adj|มีดคมมาก|The knife is very sharp.
651|หนี้|nîi|debt|n|ใช้หนี้หมดแล้ว|I've paid off the debt.
722|กลับบ้าน|klàp-bâan|to go home; takeaway|phrase|เอากลับบ้านครับ|To go, please.
659|สุดยอด|sùt-yɔ̂ɔt|awesome; the best|adj|อาหารสุดยอดมาก|The food is amazing.
660|เข้มข้น|khêm-khôn|rich; concentrated; intense|adj|กาแฟเข้มข้น|Strong coffee.
693|ไหว้|wâi|to wai; to greet with palms together|v|ไหว้พระ|Pay respect to the Buddha.
762|ที่นี่|||adv|ที่นี่สวยมาก|It's beautiful here.
664|บางครั้ง|baang-khráng|sometimes|adv|บางครั้งก็ทำอาหารเอง|Sometimes I cook for myself.
978|แน่นอน|nɛ̂ɛ-nɔɔn|definitely; of course|adv|ไปแน่นอน|I'll definitely go.
671|หอม|hɔ̌ɔm|fragrant; to kiss (sniff)|adj|ข้าวหอมมะลิ|Jasmine rice.
672|เหม็น|měn|smelly|adj|ทุเรียนเหม็นแต่อร่อย|Durian stinks but tastes great.
689|อุ่น|ùn|warm|adj|อุ่นอาหารในไมโครเวฟ|Warm the food in the microwave.
690|เปียก|pìak|wet|adj|เปียกหมดเลย|I'm soaked.
983|ศิลปะ|sǐn-lá-pà|art|n|ฉันชอบศิลปะ|I like art.
674|สุก|sùk|cooked; ripe|adj|มะม่วงสุกแล้ว|The mango is ripe.
984|ประวัติศาสตร์|prà-wàt-tì-sàat|history|n|ชอบประวัติศาสตร์ไทย|I love Thai history.
675|รสชาติ|rót-châat|taste; flavour|n|รสชาติเป็นยังไง|How does it taste?
692|เติม|təəm|to top up; to add|v|เติมเงินมือถือ|Top up my phone credit.
985|วัฒนธรรม|wát-thá-ná-tham|culture|n|เรียนรู้วัฒนธรรมไทย|Learn about Thai culture.
676|แขก|khɛ̀ɛk|guest|n|วันนี้มีแขกมาบ้าน|We have guests at home today.
986|ศาสนา|sàat-sà-nǎa|religion|n|นับถือศาสนาพุทธ|Buddhist by religion.
677|เพื่อนบ้าน|||n|เพื่อนบ้านใจดี|The neighbours are nice.
711|เดี๋ยว|||adv|เดี๋ยวมานะ|Be right back.
988|ดังนั้น|dang-nán|therefore; so|conjunction|ดังนั้นเราต้องรีบ|So we have to hurry.
680|นามสกุล|naam-sà-kun|surname|n|นามสกุลยาวมาก|The surname is really long.
990|อย่างไรก็ตาม|yàang-rai-kɔ̂-taam|however|conjunction|อย่างไรก็ตาม ขอบคุณมาก|However, thank you very much.
681|ท่าเรือ|thâa-rʉa|pier; port|n|รอเรือที่ท่าเรือ|Wait for the boat at the pier.
698|นุ่ม|nûm|soft|adj|ขนมปังนุ่ม|Soft bread.
991|นอกจากนี้|nɔ̂ɔk-jàak-níi|besides; moreover|conjunction|นอกจากนี้ยังถูกด้วย|Besides, it's cheap too.
682|ปั๊มน้ำมัน|pám-náam-man|petrol station|n|แวะปั๊มน้ำมันหน่อย|Let's stop at a petrol station.
718|หลับ|làp|to be asleep; to close (eyes)|v|หลับฝันดีนะ|Sleep well and sweet dreams.
687|น้ำท่วม|náam-thûam|flood|n|ฝนตกหนักน้ำท่วมถนน|Heavy rain flooded the roads.
997|เช่น|||preposition|ผลไม้ไทย เช่น มะม่วง ทุเรียน|Thai fruits such as mango and durian.
688|ฟ้าร้อง|fáa-rɔ́ɔng|thunder|n|ฟ้าร้องเสียงดัง|Loud thunder.
721|ห่อ|hɔ̀ɔ|to wrap; pack (classifier)|v|ห่อกลับบ้าน|To take away.
725|ขวด|||n|น้ำสองขวด|Two bottles of water.
695|เข้าใจผิด|khâo-jai-phìt|to misunderstand|v|ขอโทษ เข้าใจผิด|Sorry, I misunderstood.
696|สดใส|sòt-sǎi|bright; cheerful|adj|ยิ้มสดใส|A bright smile.
717|ตื่น|||v|ตื่นกี่โมง|What time do you get up?
703|ลบ|lóp|to delete; minus|v|ลบรูปนี้ด้วย|Please delete this photo.
770|ทุกวัน|thúk-wan|every day|adv|ออกกำลังกายทุกวัน|I exercise every day.
708|สาธารณะ|sǎa-thaa-rá-ná|public|adj|ห้องน้ำสาธารณะ|Public toilet.
710|ธง|thong|flag|n|ธงชาติไทย|The Thai flag.
731|หลงทาง|lǒng-thaang|to get lost|v|ขอโทษ ผมหลงทาง|Excuse me, I'm lost.
797|ใจดี|||adj|คุณใจดีมาก|You're very kind.
719|ฤดู|||n|ไทยมีสามฤดู|Thailand has three seasons.
916|หาร|hǎan|to divide; split the bill|v|หารกันนะ|Let's split it.
720|หน้าฝน|nâa-fǒn|rainy season|n|หน้าฝนต้องพกร่ม|In the rainy season you need an umbrella.
723|ทาน|||v|ทานข้าวด้วยกันไหมครับ|Would you like to eat together?
724|หิวน้ำ|hǐw-náam|thirsty|adj|หิวน้ำมาก|I'm really thirsty.
728|โสด|sòot|single|adj|ยังโสดอยู่|I'm still single.
734|ถึงแล้ว|thʉ̌ng-lɛ́ɛw|we're here; I've arrived|phrase|ถึงแล้วโทรมานะ|Call me when you get there.
735|ทางออก|||n|ทางออกที่สามอยู่ไหน|Where's exit 3?
785|รถติด|rót-tìt|traffic jam|phrase|ขอโทษ รถติดมาก|Sorry, the traffic was awful.
736|แห้ง|hɛ̂ɛng|dry|adj|ผ้าแห้งแล้ว|The washing is dry.
738|ทะเลสาบ|thá-lee-sàap|lake|n|ปั่นจักรยานรอบทะเลสาบ|Cycling around the lake.
739|น้ำตก|||n|เล่นน้ำที่น้ำตก|Swim at the waterfall.
740|ถ้ำ|thâm|cave|n|ถ้ำนี้มืดมาก|This cave is very dark.
742|สะกด|sà-kòt|to spell|v|สะกดยังไง|How do you spell it?
743|ออกเสียง|ɔ̀ɔk-sǐang|to pronounce|v|ออกเสียงคำนี้ยังไง|How do you pronounce this word?
761|นั่น|||pronoun|นั่นอะไร|What's that?
747|ยอดเยี่ยม|yɔ̂ɔt-yîam|excellent|adj|ยอดเยี่ยมมาก|Excellent!
748|แย่|yɛ̂ɛ|bad; awful|adj|แย่แล้ว ลืมกระเป๋า|Oh no, I forgot my bag.
749|เก๋|kěe|chic; cool|adj|ร้านกาแฟเก๋ๆ|A trendy café.
766|หน้าหนาว|nâa-nǎaw|cool season|n|หน้าหนาวเที่ยวเหนือดี|The cool season is good for visiting the north.
783|ป้าย|||n|ลงป้ายหน้า|Get off at the next stop.
768|แป๊บนึง|pɛ́p-nʉng|just a moment|phrase|รอแป๊บนึงนะ|Wait just a sec.
834|เชียงใหม่|chiang-mài|Chiang Mai|n|เชียงใหม่อากาศดี|Chiang Mai has nice weather.
769|สักครู่|||adv|กรุณารอสักครู่|Please wait a moment.
819|ทัน|than|in time|adj|ไปทันไหม|Will we make it in time?
754|ไฟดับ|fai-dàp|power cut|n|ไฟดับทั้งซอย|The whole street's lost power.
755|ลายเซ็น|laai-sen|signature|n|ขอลายเซ็นหน่อยครับ|May I have your signature?
775|ปิ้ง|pîng|to grill; to toast|v|หมูปิ้งห้าไม้|Five sticks of grilled pork.
759|สิทธิ์|sìt|right; entitlement|n|มีสิทธิ์ใช้ฟรี|Entitled to use it for free.
778|นวด|nûat|massage|v|นวดเท้าชั่วโมงละเท่าไหร่|How much is a foot massage per hour?
880|ลาว|||n|ภาษาลาวกับภาษาไทยคล้ายกัน|Lao and Thai are similar.
767|วินาที|wí-naa-thii|second (time)|n|แป๊บเดียว ไม่กี่วินาที|Just a sec, only a few seconds.
818|นัด|nát|appointment; to arrange to meet|n|มีนัดกับหมอ|I have a doctor's appointment.
771|ถุง|||n|ไม่เอาถุงครับ|No bag, thanks.
772|หลอด|lɔ̀ɔt|straw; tube|n|ขอหลอดด้วย|A straw too, please.
773|ร้านอาหาร|||n|แนะนำร้านอาหารแถวนี้หน่อย|Could you recommend a restaurant around here?
774|เชฟ|chéep|chef|n|เชฟแนะนำอะไร|What does the chef recommend?
779|เลือด|||n|เลือดออก|It's bleeding.
781|ทางเข้า|||n|ทางเข้าอยู่ด้านหลัง|The entrance is at the back.
782|ห้ามเข้า|hâam-khâo|no entry|phrase|ป้ายเขียนว่าห้ามเข้า|The sign says no entry.
865|ไง|ngai|how; hey (casual)|particle|เป็นไงบ้าง|How's it going?
784|ด่วน|dùan|urgent; express|adj|ทางด่วน|Expressway.
835|อีสาน|ii-sǎan|Isan (northeast Thailand)|n|คนอีสานพูดภาษาลาว|People in Isan speak Lao.
786|ทุ่งนา|thûng-naa|rice field|n|ทุ่งนาเขียวขจี|Lush green rice fields.
820|ช่วงนี้|chûang-níi|lately; these days|adv|ช่วงนี้ยุ่งมาก|I'm really busy lately.
805|คล่อง|khlɔ̂ng|fluent; nimble|adj|พูดไทยคล่องมาก|You speak Thai very fluently.
789|ใบไม้|bai-máai|leaf|n|ใบไม้ร่วง|Falling leaves.
790|ผีเสื้อ|phǐi-sʉ̂a|butterfly|n|ผีเสื้อสวยมาก|A beautiful butterfly.
824|ขนมปัง|khà-nǒm-pang|bread|n|ขนมปังปิ้งกับกาแฟ|Toast with coffee.
792|ซ่อม|sɔ̂ɔm|to repair|v|ร้านซ่อมมือถือ|Phone repair shop.
810|ภาษาอังกฤษ|||n|พูดภาษาอังกฤษได้ไหม|Can you speak English?
796|ฉลาด|chà-làat|clever; smart|adj|เด็กคนนี้ฉลาดมาก|This kid is really smart.
798|ใจร้าย|||adj|อย่าใจร้ายนะ|Don't be mean.
799|ใจเย็น|jai-yen|calm; patient|adj|ใจเย็นๆ|Calm down.
800|ใจร้อน|jai-rɔ́ɔn|impatient; hot-headed|adj|อย่าใจร้อน|Don't be impatient.
801|เอกสาร|èek-kà-sǎan|document|n|เตรียมเอกสารให้ครบ|Have all your documents ready.
802|สำเนา|sǎm-nao|copy (of a document)|n|สำเนาหนังสือเดินทาง|A copy of your passport.
803|ลงทะเบียน|long-thá-bian|to register|v|ลงทะเบียนที่นี่|Register here.
837|ปู|||n|ปูผัดผงกะหรี่|Crab stir-fried with curry powder.
821|เต้าหู้|tâo-hûu|tofu|n|เต้าหู้ทอด|Fried tofu.
808|บ้านเกิด|bâan-kə̀ət|hometown|n|กลับบ้านเกิดช่วงปีใหม่|Going back to my hometown for New Year.
809|คิดถึงบ้าน|khít-thʉ̌ng-bâan|homesick|phrase|คิดถึงบ้านจัง|I miss home so much.
864|เหรอ|||particle|จริงเหรอ|Really?
816|ปฏิทิน|pà-tì-thin|calendar|n|ดูในปฏิทินก่อน|Let me check the calendar first.
817|คิว|khiw|queue; booking slot|n|ต่อคิวตรงนี้|Queue here.
822|ข้าวต้ม|khâaw-tôm|rice soup|n|ตอนเช้ากินข้าวต้ม|I have rice soup in the morning.
823|บะหมี่|bà-mìi|egg noodles|n|บะหมี่เกี๊ยว|Egg noodles with wontons.
825|เนย|nəəi|butter|n|ขนมปังทาเนย|Bread spread with butter.
826|กระดูก|krà-dùuk|bone|n|กระดูกหัก|A broken bone.
828|ประกัน|prà-kan|insurance; guarantee|n|มีประกันสุขภาพไหม|Do you have health insurance?
833|นักท่องเที่ยว|nák-thɔ̂ng-thîaw|tourist|n|นักท่องเที่ยวเยอะมาก|So many tourists.
838|หอย|hɔ̌ɔi|shellfish; snail|n|หอยทอด|Fried mussel omelette.
839|ปลาหมึก|plaa-mʉ̀k|squid|n|ปลาหมึกย่าง|Grilled squid.
840|เป็ด|||n|ข้าวหน้าเป็ด|Roast duck on rice.
857|คำศัพท์|kham-sàp|vocabulary|n|เรียนคำศัพท์วันละห้าคำ|Learn five words a day.
841|ยกเลิก|yók-lə̂ək|to cancel|v|เที่ยวบินถูกยกเลิก|The flight was cancelled.
891|ฝาก|fàak|to entrust; to leave with|v|ฝากกระเป๋าไว้ได้ไหม|Can I leave my bag here?
846|เกรงใจ|kreeng-jai|considerate; reluctant to impose|adj|ไม่ต้องเกรงใจ|Don't hold back; help yourself.
847|น้ำใจ|náam-jai|kindness; generosity|n|คนไทยมีน้ำใจ|Thai people are generous.
848|ซื่อสัตย์|sʉ̂ʉ-sàt|honest; loyal|adj|เขาเป็นคนซื่อสัตย์|He's an honest person.
849|อดทน|òt-thon|patient; to endure|adj|ต้องอดทน|You have to be patient.
850|เข้มแข็ง|khêm-khɛ̌ng|strong (in spirit)|adj|เข้มแข็งไว้นะ|Stay strong.
871|น้ำเปล่า|||n|น้ำเปล่าไม่เย็น|Room-temperature water.
856|สำเนียง|sǎm-niang|accent|n|สำเนียงดีมาก|Great accent.
858|ทบทวน|thóp-thuan|to review; to revise|v|ทบทวนคำศัพท์ทุกคืน|Review vocabulary every night.
859|เก่งขึ้น|kèng-khʉ̂n|to get better at|phrase|พูดไทยเก่งขึ้นเยอะ|Your Thai has improved a lot.
860|ทีละนิด|thii-lá-nít|little by little|adv|เรียนทีละนิด|Learn little by little.
862|เถอะ|||particle|กลับบ้านเถอะ|Let's go home.
896|ความสุข|khwaam-sùk|happiness|n|ความสุขง่ายๆ|Simple happiness.
868|ไม่เคย|mâi-khəəi|never|adv|ไม่เคยกินทุเรียน|I've never eaten durian.
870|น้ำผลไม้|náam-phǒn-lá-mái|fruit juice|n|น้ำผลไม้ปั่นหนึ่งแก้ว|One fruit smoothie.
888|ผนัง|phà-nǎng|wall|n|แขวนรูปบนผนัง|Hang a picture on the wall.
872|แช่|chɛ̂ɛ|to soak; to chill|v|แช่เย็นไว้|Keep it in the fridge.
873|ตู้เย็น|||n|มีน้ำในตู้เย็น|There's water in the fridge.
874|มื้อ|mʉ́ʉ|meal|n|มื้อนี้ผมเลี้ยง|This meal's on me.
907|แต่งตัว|tɛ̀ng-tua|to get dressed|v|แต่งตัวเสร็จหรือยัง|Are you dressed yet?
924|ห่วง|||v|เป็นห่วงนะ|I'm worried about you.
875|หายใจ|||v|หายใจลึกๆ|Breathe deeply.
877|ฟื้น|fʉ́ʉn|to regain consciousness; to recover|v|เขาฟื้นแล้ว|He's come round.
878|หน้ากาก|nâa-kàak|face mask|n|ใส่หน้ากากเพราะฝุ่น|Wear a mask because of the dust.
879|วัคซีน|wák-siin|vaccine|n|ฉีดวัคซีนแล้ว|I've had the vaccine.
882|ตะวันออก|tà-wan-ɔ̀ɔk|east|n|ทะเลฝั่งตะวันออก|The east coast.
883|ตะวันตก|tà-wan-tòk|west|n|ประเทศตะวันตก|Western countries.
884|ชนบท|chon-ná-bòt|countryside|n|ชอบชีวิตชนบท|I like country life.
885|แพะ|phɛ́|goat; scapegoat|n|เขาเป็นแพะ|He's the scapegoat.
886|ควาย|||n|ควายไถนา|A buffalo ploughing the field.
889|หลังคา|lǎng-khaa|roof|n|หลังคารั่ว|The roof leaks.
906|ปลุก|plùk|to wake (someone)|v|ปลุกตอนหกโมงนะ|Wake me at six.
894|เกลียด|||v|เกลียดยุง|I hate mosquitoes.
895|มีความสุข|||adj|ขอให้มีความสุข|Wishing you happiness.
899|สนุกสนาน|sà-nùk-sà-nǎan|great fun|adj|งานเลี้ยงสนุกสนาน|A really fun party.
909|ทำความสะอาด|||v|ทำความสะอาดห้องทุกวัน|Clean the room every day.
912|จ้ะ|jâ|yes; sweet polite ending|particle|ได้จ้ะ|Sure, dear.
913|ล่ะ|||particle|แล้วคุณล่ะ|And you?
914|มั้ง|máng|I guess; probably|particle|พรุ่งนี้มั้ง|Tomorrow, I guess.
917|เช็คบิล|||phrase|เช็คบิลด้วยครับ|The bill, please.
918|ก้อน|kɔ̂ɔn|lump; cube|classifier|น้ำตาลสองก้อน|Two sugar cubes.
919|สูตร|sùut|recipe; formula|n|สูตรของคุณยาย|Grandma's recipe.
920|แผล|phlɛ̌ɛ|wound; cut|n|แผลยังไม่หาย|The cut hasn't healed yet.
921|ทันตแพทย์|than-tà-phɛ̂ɛt|dentist (formal)|n|นัดทันตแพทย์|A dentist appointment.
922|แว่นตา|||n|ลืมแว่นตา|I forgot my glasses.
923|ตัดผม|tàt-phǒm|to get a haircut|v|อยากตัดผมสั้น|I want a short haircut.
926|ที่พัก|thîi-phák|accommodation|n|หาที่พักใกล้ทะเล|Looking for a place to stay by the sea.
927|เช็คอิน|chék-in|to check in|v|เช็คอินได้กี่โมง|What time can I check in?
928|วีซ่า|wii-sâa|visa|n|ต้องทำวีซ่าไหม|Do I need a visa?
929|ด่าน|dàan|checkpoint; border post|n|ด่านตรวจคนเข้าเมือง|Immigration checkpoint.
947|ฟุตบอล|fút-bɔɔn|football|n|ดูฟุตบอลคืนนี้|Watching football tonight.
931|เครื่องซักผ้า|khrʉ̂ang-sák-phâa|washing machine|n|เครื่องซักผ้าหยอดเหรียญ|Coin-operated washing machine.
949|ว่ายน้ำ|wâai-náam|to swim|v|ว่ายน้ำเป็นไหม|Can you swim?
933|ปลั๊ก|plák|plug; socket|n|ปลั๊กอยู่ตรงไหน|Where's the socket?
934|ชาร์จ|||v|ขอชาร์จมือถือหน่อย|Could I charge my phone?
938|เสียใจ|||v|เสียใจด้วยนะ|I'm so sorry (for your loss).
940|ประทับใจ|prà-tháp-jai|impressed; memorable|adj|ประทับใจมาก|Really impressed.
942|วุ่นวาย|wûn-waai|chaotic; hectic|adj|กรุงเทพฯ วุ่นวาย|Bangkok is hectic.
943|อบอุ่น|òp-ùn|warm; cosy|adj|ครอบครัวอบอุ่น|A warm, loving family.
944|มั่นใจ|mân-jai|confident; sure|adj|มั่นใจไหม|Are you sure?
946|กีฬา|kii-laa|sport|n|ชอบกีฬาอะไร|What sports do you like?
963|ผงชูรส|phǒng-chuu-rót|MSG|n|ใส่ผงชูรสไหม|Is there MSG in it?
948|มวยไทย|muai-thai|Muay Thai|n|เรียนมวยไทย|Learn Muay Thai.
966|วิว|wiw|view|n|ห้องวิวทะเล|A sea-view room.
950|กวาด|kwàat|to sweep|v|กวาดบ้าน|Sweep the house.
951|เหนื่อยใจ|nʉ̀ai-jai|emotionally drained|adj|ช่วงนี้เหนื่อยใจ|I've been feeling worn down lately.
952|กำลังใจ|kam-lang-jai|encouragement; morale|n|เป็นกำลังใจให้นะ|I'm rooting for you.
953|มิตรภาพ|mít-trà-phâap|friendship|n|สะพานมิตรภาพไทยลาว|The Thai–Lao Friendship Bridge.
955|ซะ|sá|just do it; finally|particle|กินซะ|Just eat it.
960|ชิม|chim|to taste; to sample|v|ลองชิมดูสิ|Have a taste.
961|หั่น|hàn|to slice; to chop|v|หั่นผักให้หน่อย|Could you chop the vegetables?
979|บางคน|baang-khon|some people|pronoun|บางคนชอบ บางคนไม่ชอบ|Some like it, some don't.
980|ทุกคน|||pronoun|สวัสดีทุกคน|Hello everyone.
965|ชายแดน|chaai-dɛɛn|border|n|ชายแดนไทยลาว|The Thai–Lao border.
968|ถังขยะ|thǎng-khà-yà|rubbish bin|n|ทิ้งในถังขยะ|Throw it in the bin.
971|สกปรก|||adj|รองเท้าสกปรก|Dirty shoes.
972|ดีใจ|||adj|ดีใจที่ได้เจอ|Glad to see you.
973|ห่วงใย|hùang-yai|to care about|v|ขอบคุณที่ห่วงใย|Thanks for caring.
975|ทาย|thaai|to guess|v|ทายสิว่าอะไร|Guess what it is.
977|แน่ใจ|nɛ̂ɛ-jai|certain|adj|ไม่แน่ใจ|I'm not sure.
981|สวยงาม|sǔai-ngaam|beautiful (formal)|adj|วัดสวยงาม|A beautiful temple.
982|เกม|keem|game|n|เล่นเกมในมือถือ|Play games on the phone.
987|จนกว่า|jon-kwàa|until (something happens)|conjunction|รอจนกว่าฝนจะหยุด|Wait until the rain stops.
989|ก็เลย|kɔ̂-ləəi|so; that's why|conjunction|ฝนตกก็เลยไม่ไป|It rained, so I didn't go.
993|ราบรื่น|râap-rʉ̂ʉn|smooth; trouble-free|adj|ขอให้ราบรื่น|Hope it goes smoothly.
994|ง่วง|||adj|ง่วงนอนมาก|I'm really sleepy.
995|ทำบุญ|tham-bun|to make merit|v|ไปทำบุญที่วัด|Go make merit at the temple.
996|ถึงแม้ว่า|thʉ̌ng-mɛ́ɛ-wâa|although|conjunction|ถึงแม้ว่าจะยาก ก็สนุก|Although it's hard, it's fun.
998|สวัสดีตอนเช้า|sà-wàt-dii-tɔɔn-cháao|good morning|phrase|สวัสดีตอนเช้าครับ|Good morning.
1000|ลาก่อน|laa-kɔ̀ɔn|goodbye (for a long time)|phrase|ลาก่อนนะ เจอกันใหม่|Goodbye, see you again.
109|ลอยกระทง|lɔɔi-krà-thong|Loy Krathong festival|n|ไปลอยกระทงที่แม่น้ำ|Float a krathong on the river.
157|ศาลพระภูมิ|sǎan-phrá-phuum|spirit house|n|ไหว้ศาลพระภูมิทุกเช้า|Pay respects at the spirit house every morning.
451|วรรณยุกต์|wan-ná-yúk|tone mark; tone|n|ไทยมีห้าวรรณยุกต์|Thai has five tones.
653|ฟรีแลนซ์|frii-lɛɛn|freelance|n|ทำงานฟรีแลนซ์|I work freelance.
655|เขียนโปรแกรม|khǐan-proo-krɛɛm|to code; to program|v|ผมเขียนโปรแกรมเป็นอาชีพ|I'm a programmer by trade.
756|กษัตริย์|kà-sàt|king; monarch|n|พระมหากษัตริย์|His Majesty the King.
836|จิ้งจก|jîng-jòk|house lizard; gecko|n|มีจิ้งจกบนผนัง|There's a gecko on the wall.
908|รีด|rîit|to iron|v|รีดเสื้อให้หน่อย|Could you iron my shirt?
932|ไฟฉาย|fai-chǎai|torch; flashlight|n|เปิดไฟฉายในมือถือ|Turn on your phone torch.
999|ราตรีสวัสดิ์|raa-trii-sà-wàt|good night|phrase|ราตรีสวัสดิ์นะ|Good night.`;
