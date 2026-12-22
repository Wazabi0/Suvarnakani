// The Words list, most useful first. One word per line: number|thai|reading|meaning|kind|example thai|example english|scenes.
// A scene is English with the word left out as "_"; "^" stands between two scenes.
// It joins the 1,010 words of Mali with the course and the Word Garden. An empty reading and meaning
// means the word is in the course too, and both come from its card, so each word has one entry.
// The number names the word in the answer log and the sprint, so never change or reuse one.
export const WORDS_SRC = `1|สวัสดี|||greeting|สวัสดีครับ สบายดีไหม|Hello, how are you?|It’s your first morning at a new gym. The trainer smiles. “_! I’m Sam.”^Your friend is staying on the island. You wave from the deck and call out “_!” as you leave.^Your new neighbour waves from the lift. Say “_!” as you step inside.
2|ขอบคุณ|||phrase|ขอบคุณมากครับ|Thank you very much.|The gym receptionist runs out with your keys. “_ for keeping them safe.”^A vendor counts out your change. You smile and say “_” before moving on.^Your coach puts your water bottle aside for you. Say “_” when you get it back.
212|ครับ|||particle|ขอบคุณครับ|Thank you (polite).|A man wants to thank the driver politely. He ends with “ขอบคุณ_”.^A man confirms his name politely. Complete “ใช่_” at the reception desk.^A man finishes a polite farewell. “สวัสดี_”
939|ขอโทษ|||phrase|ขอโทษที่มาช้า|Sorry for being late.|The doors open. You need to squeeze past a crowd. “_, this is my stop.”^Your friends have finished their starters. “_ I kept you waiting.”^You step on someone’s shoe. Say “_!”
3|ไม่เป็นไร|||phrase|ขอโทษครับ / ไม่เป็นไรครับ|Sorry! / No worries.|Your friend apologises for being late. You wave it off. “_, I just got here.”^A passenger bumps into you and apologises. You aren’t hurt. “_, it’s fine.”^A friend thanks you for the ride. Reply “_” to put them at ease.
165|ใช่|||particle|ใช่ครับ ถูกต้อง|Yes, that's correct.|The boat operator points to the far bank. “You want that pier?” You nod. “_, that’s right.”^“Is this yours?” You nod. “_.”
211|ไม่|||particle|ไม่เป็นไร ไม่ต้องห่วง|It's fine, don't worry.|Your friend asks if you’re done. You shake your head. “_, one more kilometre.”^I’m _ ready to leave yet.
215|ไหม|||particle|ชอบไหม|Do you like it?|You want a yes or no answer. Ask your friend “หิว_” to find out if they’re hungry.^Ask “Is it delicious?” Complete “อร่อย_”.
213|ค่ะ|||particle|สวัสดีค่ะ|Hello (polite).|A woman thanks the baker politely. Complete her reply. “ขอบคุณ_”^A woman answers a customer formally. “ได้_”
1010|คะ|||particle|เท่าไหร่คะ|How much is it?|A woman asks politely where the lift is. Finish the question. “ลิฟต์อยู่ไหน_”^A woman asks politely whether the seat is free. “ว่างไหม_”
9|ขอ|||v|ขอเมนูหน่อยครับ|Could I have the menu, please?|The bus is nearly full. You spot one free seat. “_ I have that one?”^The table is missing cutlery. “_ I have a spoon?”
7|น้ำ|||n|ขอน้ำเปล่าหนึ่งขวด|A bottle of plain water, please.|Your bottle is empty and the sun is beating down. At the finish line, all you want is _.^The florist fills the vase from the tap. The stems need fresh _.^Fill the kettle with drinking _.
4|กิน|||v|กินข้าวหรือยัง|Have you eaten yet?|The food has just arrived. You put your phone down. “Let’s _ while it’s hot.”^I skipped breakfast. Let’s find somewhere to _.
5|ข้าว|||n|ข้าวผัดกุ้งหนึ่งจาน|One plate of shrimp fried rice.|You have a fried egg and some chicken. The vendor asks what goes underneath. “Steamed _, please.”^The curry comes with a bowl of jasmine _.
6|อร่อย|||adj|อาหารร้านนี้อร่อยมาก|The food at this place is really good.|Your friend tries a new recipe. You go back for seconds. “That was _!”^The cook asks for your verdict. “Absolutely _!”
10|เท่าไหร่|||question word|อันนี้เท่าไหร่|How much is this one?|You point to the station and reach for your wallet. “_ for the ride?”^There’s no price on the shirt. “_ does it cost?”
302|บาท||baht (Thai money)|n|ห้าสิบบาท|Fifty baht.|The vendor holds up a Thai banknote. Your mangoes cost twenty _.^The taxi meter reads 100 THB. A hundred what? _
11|แพง|||adj|แพงไปหน่อย ลดได้ไหม|A bit pricey. Can you knock it down?|The rooftop pool is great, but the rent is twice your budget. “It’s too _.”^Double the usual fare? Too _!
571|จ่าย|||v|จ่ายด้วยบัตรได้ไหม|Can I pay by card?|The cashier hands you the bill. “Can I _ with my phone?”^Who will _ the bill?
34|เงิน|||n|ไม่มีเงินสด|I don't have any cash.|The ferry only takes cash. You forgot your wallet and have no _.^The ATM won’t give me any _.
13|ไป|||v|คุณจะไปไหน|Where are you going?|Everyone else wants to stay, but your train leaves in ten minutes. “I need to _.”^I need to _ to the station.
15|ที่ไหน|||question word|ห้องน้ำอยู่ที่ไหน|Where's the bathroom?|You parked on the fourth floor. The car is gone. “_ did I leave it?”^I lost the tickets. _ are they?
887|ห้องน้ำ|||n|ขอใช้ห้องน้ำหน่อย|May I use the bathroom?|The bus stops for five minutes. Look for the sign with a toilet symbol. You need the _.^Excuse me. Where’s the nearest _?
495|อยู่|||v|อยู่ที่ไหน|Where are you?|A new neighbour asks which building you call home. “I _ in the one with the blue door.”^My parents _ in Sweden.
715|นี่|||pronoun|นี่คือเพื่อนผม|This is my friend.|Point to the photo in your hand. “_ is my favourite.”^Point to the ticket you’re holding. “_ is mine.”
61|ผม|||pronoun|ผมหิวแล้ว|I'm hungry now.|A man introduces himself to the group. Complete “_ชื่อจอช” using the polite male pronoun for I.^The barber is cutting my _.
63|คุณ|||pronoun|คุณชื่ออะไร|What's your name?|The guide asks your group to pair up. You turn to the person beside you. “Are _ ready?”^Is this seat taken by _?
679|ชื่อ|||n|ชื่อเล่นอะไร|What's your nickname?|The barista has a pen ready to label your cup. “What’s your _?”^What’s your first _?
114|อะไร|||question word|นี่คืออะไร|What is this?|A vendor offers you a purple fruit you’ve never seen. “_ is that?”^You’re carrying a box. _ is inside?
62|ฉัน|||pronoun|ฉันชอบกาแฟ|I like coffee.|A woman volunteers to go first. “_ can start.” Use the informal first-person pronoun.^My sister sings and _ play guitar.
20|พูด|||v|พูดช้าๆ ได้ไหม|Could you speak slowly?|The signal keeps cutting out. “Can you _ a little louder?”^Is it okay to _ English here?
21|ภาษา|||n|ผมกำลังเรียนภาษาไทย|I'm learning Thai.|The passenger beside you switches from Swedish to Thai. “Which _ do you use at home?”^Thai is my third _.
19|เข้าใจ|||v|ขอโทษ ไม่เข้าใจครับ|Sorry, I don't understand.|The map finally makes sense. You nod. “Now I _.”^Subtitles help me _ the film.
911|หน่อย|||particle|รอหน่อยนะ|Wait a bit, please.|The server asks you to move your bag. Soften the request with “ขยับกระเป๋า_”.^Ask to borrow a pen politely. “ขอยืมปากกา_”
55|ช้า|||adj|ช้าๆ ได้พร้าเล่มงาม|Go slowly and you get a fine blade.|You’ve been in the taxi for half an hour and barely moved. The traffic is _.^This lift is painfully _. Let’s walk.
291|เอา|||v|เอาอันนี้ครับ|I'll take this one.|The vendor holds up two shirts. You point at the blue one. “I’ll _ this one.”^I’ve decided. I’ll _ the red one.
209|ไม่ต้อง|mâi-tɔ̂ng|no need; don't|phrase|ไม่ต้องห่อ|No need to wrap it.|You have your own bag. Tell the cashier “_ใส่ถุง” to say there’s no need to bag it.^I brought a towel. There’s _ to lend me one.
8|เผ็ด|||adj|ไม่เผ็ดได้ไหม|Can you make it not spicy?|You bite into a red chilli. Your eyes start watering. “That’s really _!”^The curry has ten chillies. It’s too _ for me.
561|มาก|||adv|ขอบคุณมาก|Thanks a lot.|You’ve never seen colours like these. “The view is _ beautiful.”^I slept two hours. I’m _ tired.
562|น้อย|||adj|คนน้อยวันนี้|There are few people today.|Most seats are empty. There are very _ passengers on board.^So _ tickets remain that we should hurry.
541|มี|||v|มีห้องว่างไหม|Are there any rooms free?|Your phone is at one percent. “Do you _ a charger I could borrow?”^Do you _ a spare pen?
311|ได้|||v|พูดไทยได้นิดหน่อย|I can speak a little Thai.|Your friend points at the deep end. “_ you swim that far?”^I practised for months. Now I _ swim.
42|อยาก|||v|อยากไปทะเล|I want to go to the beach.|You’re staring at photos of the islands. “I _ spend the weekend by the sea.”^I _ learn to surf this year.
41|ชอบ|||v|ชอบอาหารไทยไหม|Do you like Thai food?|The DJ starts a new track. You turn up the volume. “I really _ this one.”^I _ the blue one better.
261|แล้ว|||particle|กินแล้ว|I've already eaten.|Your friend texts that the doors just opened. You’re inside. “I’m _ here.”^Stop pouring. The glass is _ full.
22|ช่วย|||v|ช่วยพูดอีกครั้งได้ไหม|Could you say that again?|Your suitcase is too heavy to lift. “Could you _ me with it?”^Can you _ me lift this?
515|ด้วย|||particle|ผมไปด้วย|I'll come too.|Two friends are heading to the cinema. You grab your jacket. “I’ll come _.”^You’re going? I’ll come _.
256|ได้เลย|dâi-ləəi|sure; no problem|phrase|ได้เลยครับ|Sure thing.|A friend asks to borrow a pen. You hand it over. “_, go ahead!”^“Can you cover my shift?” You agree. “_.”
716|รอ|||v|รอสักครู่นะครับ|Please wait a moment.|The light is still red. Tell your friend to _.^My friend is late. I’ll _ here.
974|ขอบใจ|khɔ̀ɔp-jai|thanks (to a younger person)|phrase|ขอบใจนะน้อง|Thanks, kiddo.|Your little cousin hands you a napkin. Give them a friendly “_” as the older person.^Your young nephew brings water. Say a friendly “_”.
66|หนึ่ง|||number|ขอกาแฟหนึ่งแก้ว|One coffee, please.|Only _ slice of pizza remains.
67|สอง|||number|สองคนครับ|Two people, please.|A pair means _ socks.
68|สาม|||number|สามวันสองคืน|Three days, two nights.|A triangle has _ sides.
69|สี่|||number|ชั้นสี่|Fourth floor.|A square has _ corners.
70|ห้า|||number|ห้าโมงเย็น|Five in the evening.|One hand has _ fingers.
116|หก|||number|หกโมงเช้า|Six in the morning.|Half a dozen eggs is _.
117|เจ็ด|||number|เจ็ดวัน|Seven days.|There are _ days in a week.
118|แปด|||number|แปดบาท|Eight baht.|An octopus has _ arms.
119|เก้า|||number|เก้าโมงเช้า|Nine in the morning.|Three times three makes _.
120|สิบ|||number|สิบนาที|Ten minutes.|Count all your toes. There are _.
23|วันนี้|||n|วันนี้วันอะไร|What day is it today?|The concert is tonight. Buy tickets _.
24|พรุ่งนี้|||n|เจอกันพรุ่งนี้|See you tomorrow.|It’s Friday. See you _ on Saturday.
163|กี่|||question word|มีกี่คน|How many people are there?|We need chairs. _ guests are coming?
318|โมง|||n|ตอนนี้กี่โมง|What time is it now?|Nine in the morning. Complete “เก้า_เช้า”.
665|ตอนนี้|||adv|ตอนนี้อยู่ที่ไหน|Where are you now?|The timer rang. Stop _!
16|ซ้าย|||n|เลี้ยวซ้ายตรงนี้|Turn left here.|Turn _ opposite the right arrow.
483|ขวา|||n|อยู่ทางขวามือ|It's on the right-hand side.|Turn left, then take the first street on the _.
484|ตรงไป|||phrase|ตรงไปอีกห้าร้อยเมตร|Straight on another 500 metres.|Don’t turn here. _ ahead.
17|ใกล้|||adj|ใกล้ไหม|Is it close?|We live _ enough to walk.
583|ไกล|||adj|ไกลแค่ไหน|How far is it?|The station is too _ to walk.
542|เป็น|||v|เป็นคนไทย|He's Thai.|I _ swim without help. Use the skill verb.
91|ทำ|||v|ทำอะไรอยู่|What are you doing?|What do you _ for a living?
104|งาน|||n|ไปงานแต่งงาน|Going to a wedding.|I got a new _ as a chef.
38|บ้าน|||n|กลับบ้านกี่โมง|What time are you going home?|After a month away, I’m finally _.
544|กลับ|||v|กลับมาอีกนะ|Come back again!|When will you _ home?
764|คน|||n|โต๊ะสำหรับสี่คน|A table for four.|Three people. Complete “สาม_”.
1001|นี้|||determiner|ร้านนี้อร่อย|The food at this place is good.|Point at the book in your hand. “หนังสือ_” means this book.
1002|นั้น|||determiner|คนนั้นเป็นเพื่อนผม|That person is my friend.|Point at a house across the street. “บ้าน_” means that house.
96|ดี|||adj|ความคิดดี|Good idea.|Five stars. The service was really _.
48|สวย|||adj|วิวสวยจัง|What a beautiful view!|What a _ sunset!
64|เขา|||pronoun|เขาไม่อยู่|He's not here.|Mali is out. _ will call later.
65|เรา|||pronoun|เราไปด้วยกัน|Let's go together.|You and I are a team. _ can do this.
412|กับ|||preposition|ไปกับเพื่อน|I'm going with a friend.|Come _ me to the beach.
361|และ|||conjunction|ข้าวและน้ำ|Rice and water.|I ordered eggs _ toast.
363|แต่|||conjunction|อร่อยแต่เผ็ด|Tasty but spicy.|I’m tired _ happy.
14|มา|||v|มาจากไหน|Where are you from?|Can you _ over tonight?
512|จาก|||preposition|ผมมาจากอังกฤษ|I'm from England.|Where are you _ originally?
513|ถึง|||v|ถึงบ้านแล้ว|I've got home.|Wait here _ the boat comes.
414|ที่|||preposition|เจอกันที่ร้านกาแฟ|See you at the café.|Meet _ the front gate.
415|ใน|||preposition|อยู่ในกระเป๋า|It's in the bag.|My phone is _ my pocket.
32|ร้าน|||n|ร้านนี้เปิดกี่โมง|What time does this shop open?|The souvenir _ closes at six.
71|อาหาร|||n|ชอบอาหารอีสาน|I love Isan food.|The fridge is empty. Let’s order _.
122|ไก่|||n|ข้าวมันไก่|Chicken rice.|The bird laying this egg is a _.
123|หมู|||n|หมูกระทะ|Thai barbecue hotpot.|Meat from a pig is _.
172|ไข่|||n|ข้าวผัดใส่ไข่ดาว|Fried rice with a fried egg on top.|Crack an _ into the pan.
252|ราคา|||n|ราคาเท่าไหร่|What's the price?|Check the tag to find the _.
12|ถูก|||adj|ราคาถูกมาก|The price is very cheap.|Half price? That’s _!
243|ซื้อ|||v|ซื้อของฝาก|Buy souvenirs.|I saved enough to _ a bike.
255|บัตร|||n|รับบัตรเครดิตไหม|Do you take credit cards?|Tap your travel _ at the gate.
305|สแกน|sà-kɛɛn|to scan|v|สแกนจ่ายได้ไหม|Can I pay by QR?|Point your camera at the QR code to _ it.
332|รถ|||n|รถติดมาก|The traffic is terrible.|We rented a _ for the road trip.
382|แท็กซี่|||n|แท็กซี่ไปไหม|Taxi, will you go?|Hail a yellow _ outside arrivals.
334|รถไฟ|||n|นั่งรถไฟไปเชียงใหม่|Take the train to Chiang Mai.|The _ arrives on platform three.
182|สถานี|||n|สถานีรถไฟฟ้าอยู่ไหน|Where's the skytrain station?|Exit at the next train _.
181|สนามบิน|||n|ไปสนามบินสุวรรณภูมิ|To Suvarnabhumi Airport.|Our flight leaves soon. Head to the _.
113|ใคร|||question word|นั่นใคร|Who's that?|Someone knocked. _ is there?
115|ทำไม|||question word|ทำไมไม่มา|Why didn't you come?|The shop closed early. Do you know _?
161|เมื่อไหร่|||question word|จะกลับเมื่อไหร่|When will you come back?|I know the place. _ do we meet?
162|ยังไง|||question word|ไปสนามบินยังไง|How do I get to the airport?|Show me _ to use the ticket machine.
164|ไหน|||question word|อันไหนดีกว่า|Which one is better?|Two doors. _ one should we use?
210|ไม่ใช่|||phrase|ไม่ใช่อันนี้|Not this one.|“Is this bus going north?” It’s heading south. Reply “_”.
262|ยัง|||adv|ยังไม่ได้กิน|I haven't eaten yet.|It’s midnight and you’re _ awake.
362|หรือ|||conjunction|ชาหรือกาแฟ|Tea or coffee?|Would you prefer tea _ coffee?
315|ก็|||conjunction|ผมก็ชอบ|I like it too.|I ordered coffee. I _ ordered toast.
263|จะ|||particle|พรุ่งนี้จะไปตลาด|Tomorrow I'll go to the market.|Our flight _ land at noon.
35|เพื่อน|||n|เขาเป็นเพื่อนสนิทของผม|He's my close friend.|I’ve known my best _ since school.
293|เจอ|||v|เจอแล้ว|Found it!|Where can I _ a cash machine?
861|กัน|||particle|รักกัน|To love each other.|We write letters to _.
964|สบายดี|sà-baai-dii|fine; well|phrase|สบายดีครับ ขอบคุณ|I'm fine, thanks.|How are you? I’m _, thanks.
207|ยินดี|||adj|ยินดีด้วย|Congratulations!|I’m _ you made it safely.
366|เช้า|||n|ตอนเช้าชอบดื่มกาแฟ|In the morning I like to drink coffee.|Breakfast is served every _.
368|บ่าย|||n|บ่ายสามโมง|3 pm.|See you at three in the _.
29|เย็น|||adj|เจอกันตอนเย็น|See you this evening.|The drink is warm. Let it get _.
370|คืน|||n|พักสองคืน|Staying two nights.|Spend one more _ at the hotel.
54|นอน|||v|เมื่อคืนนอนกี่ชั่วโมง|How many hours did you sleep last night?|Turn the light off. I need to _.
59|ร้อน|||adj|วันนี้อากาศร้อนมาก|The weather is really hot today.|Wait before sipping. The tea is _.
28|ฝน|||n|ฝนตกแล้ว|It's started raining.|Dark clouds gather. Here comes the _.
434|เดิน|||v|เดินไปได้ไหม|Can I walk there?|It’s close. Let’s _ there.
52|หิว|||adj|หิวข้าวแล้ว|I'm hungry now.|My stomach is growling. I’m _.
53|เหนื่อย|||adj|วันนี้เหนื่อยมาก|I'm really tired today.|After a double shift I’m too _ to train.
327|แพ้|||v|แพ้ถั่ว|I'm allergic to peanuts.|If we score fewer points, we _.
228|เจ็บ|||v|เจ็บตรงไหน|Where does it hurt?|Does it _ to move your ankle?
278|หมอ|||n|ไปหาหมอ|To go see a doctor.|I have an appointment with the _.
279|โรงพยาบาล|||n|โรงพยาบาลอยู่ไกลไหม|Is the hospital far?|The ambulance pulls up at the _.
827|ฉุกเฉิน|||n|ห้องฉุกเฉินอยู่ไหน|Where's the emergency room?|An ambulance rushed to the _.
524|เมนู|||n|มีเมนูภาษาอังกฤษไหม|Do you have an English menu?|Ask the waiter for the _.
525|สั่ง|||v|สั่งอาหารหรือยัง|Have you ordered yet?|We’re ready to _ lunch.
31|หวาน|||adj|หวานน้อยครับ|Less sweet, please.|Too much sugar. It’s too _.
624|น้ำแข็ง|||n|ไม่ใส่น้ำแข็ง|No ice, please.|No _ in my drink, please.
605|เก็บเงิน|kèp-ngəən|to save money; to collect payment|v|เก็บเงินไปเที่ยวญี่ปุ่น|Saving up for a trip to Japan.|I want to _ for a new laptop.
958|เข้า|||v|เข้ามาเลย|Come on in.|Use the front door to _ the building.
957|ออก|||v|รถออกกี่โมง|What time does the bus leave?|Let’s _ for dinner tonight.
585|ตรงข้าม|||preposition|อยู่ตรงข้ามตลาด|It's opposite the market.|The pharmacy is directly _ the hotel.
481|จอด|||v|จอดตรงนี้ครับ|Pull over here, please.|Where can I _ the car?
482|เลี้ยว|||v|เลี้ยวขวาที่ไฟแดง|Turn right at the traffic lights.|At the junction, _ left.
93|ดู|||v|ดูหนังกันไหม|Want to watch a film?|Let’s _ the match on TV.
143|รู้|||v|ไม่รู้|I don't know.|Do you _ the answer?
145|คิด|||v|คิดว่ายังไง|What do you think?|I need time to _ before deciding.
312|ต้อง|||v|ต้องไปแล้ว|I have to go now.|Entry is restricted. You _ show a ticket.
245|ให้|||v|ให้คุณ|For you.|I’d like to _ you a present.
37|แม่|||n|แม่ของฉันทำอาหารเก่ง|My mother is a great cook.|My sister and I share a _.
266|วัน|||n|วันละสองครั้ง|Twice a day.|We spent a whole _ at the zoo.
58|จริง|||adj|จริงเหรอ|Really?|Is that story _ or made up?
292|หา|||v|หาอะไรอยู่|What are you looking for?|I lost my ring. Help me _ it.
111|มัน|||pronoun|มันแพงเกินไป|It's too expensive.|I found the wallet. _ was under the bed.
92|เห็น|||v|เห็นกุญแจผมไหม|Have you seen my keys?|Can you _ the tower in the distance?
269|ปี|||n|อายุยี่สิบห้าปี|Twenty-five years old.|Earth circles the sun once a _.
411|ว่า|||conjunction|เขาบอกว่าจะมา|He said that he'd come.|She said _ the train was late.
195|บอก|||v|บอกทางหน่อยได้ไหม|Could you give me directions?|Please _ me your name.
413|ของ|||preposition|นี่ของใคร|Whose is this?|The handle _ the suitcase broke.
317|เวลา|||n|ไม่มีเวลา|I don't have time.|My watch stopped. What _ is it?
392|ใช้|||v|ใช้ได้ไหม|Can I use it?|How do I _ this machine?
214|นะ|||particle|ไปก่อนนะ|I'm heading off, OK?|Soften “see you tomorrow” in “เจอกันพรุ่งนี้_”.
298|เหมือน|||adj|เหมือนกัน|Same here; you too.|Our shoes match. We have the _ pair.
485|ทาง|||n|หลงทาง|To get lost.|Which _ leads to the pier?
364|เพราะ|||conjunction|ไม่ไปเพราะฝนตก|I'm not going because it's raining.|I stayed home _ it rained.
429|ลูก|||n|มีลูกกี่คน|How many children do you have?|Our son is our only _.
365|ถ้า|||conjunction|ถ้าว่างโทรมานะ|If you're free, give me a call.|Call me _ you need help.
405|เสียง|||n|เสียงเพราะมาก|A lovely voice.|Turn down the _ on the TV.
563|ทุก|||adj|ทุกคนสบายดี|Everyone is well.|I practise _ morning.
426|พ่อ|||n|พ่อเป็นครู|My dad is a teacher.|My dad is my _.
565|อีก|||adv|ขออีกหนึ่ง|One more, please.|I missed that. Say it _.
612|เลย|||adv|ไม่เผ็ดเลย|Not spicy at all.|I don’t know him _.
543|คือ|||v|นี่คือบ้านผม|This is my house.|Introduce a definition. “A triangle _ a shape with three sides.”
18|ใจ|||n|เขาใจดีมาก|He's really kind.|A kind message warms my _.
40|เรียน|||v|ฉันเรียนภาษาไทยทุกวัน|I study Thai every day.|We meet at the library to _ together.
609|ทั้ง|||adv|ทั้งวัน|All day.|I need _ hands to lift it.
577|เด็ก|||n|เด็กๆ เล่นอยู่ข้างนอก|The kids are playing outside.|A young _ is playing outside.
713|ก่อน|||adv|กินก่อนนะ|Go ahead and eat first.|Take your shoes off _ entering.
649|กว่า|||adv|ที่นี่ถูกกว่า|It's cheaper here.|This bag weighs _ the other one.
765|ตัว|||classifier|เสื้อตัวนี้สวย|This shirt is nice.|Two cats. Complete “แมวสอง_”.
657|ต่อ|||v|ทำต่อเลย|Carry on.|After the break, let’s _.
127|มือ|||n|ล้างมือก่อนกินข้าว|Wash your hands before eating.|Shake my _ when we meet.
129|ขา|||n|เดินเยอะจนปวดขา|I walked so much my legs ache.|I stand on one _ to balance.
46|เที่ยว|||v|อยากไปเที่ยวเชียงใหม่|I want to take a trip to Chiang Mai.|I save every month so I can _.
77|ตา|||n|ตาสวยมาก|You have beautiful eyes.|Close one _ to look through the telescope.
47|ทะเล|||n|ทะเลที่นี่สวยมาก|The sea here is beautiful.|You can smell salt by the _.
39|ทำงาน|||v|คุณทำงานอะไร|What do you do for work?|I _ at a bank on weekdays.
131|ใหม่|||adj|สวัสดีปีใหม่|Happy New Year!|The old phone broke. I bought a _ one.
33|ตลาด|||n|ไปตลาดกันไหม|Shall we go to the market?|Buy vegetables at the weekend _.
43|รัก|||v|ฉันรักเมืองไทย|I love Thailand.|I _ you more than words can say.
81|เมือง|||n|ในเมืองรถติด|Traffic's jammed in town.|The skyline lights up across the _.
811|ครั้ง|||n|ครั้งแรกที่มาไทย|My first time in Thailand.|This is my first _ in Thailand.
36|ครอบครัว|||n|ครอบครัวของคุณมีกี่คน|How many people are in your family?|Meet my whole _ including my cousins.
97|ใหญ่|||adj|ขอแก้วใหญ่|A large cup, please.|That suitcase is too _ for the locker.
82|ประเทศ|||n|มาจากประเทศอะไร|Which country are you from?|Sweden is my home _.
56|เร็ว|||adj|รถไฟสายนี้เร็วมาก|This train line is really fast.|The express train is twice as _.
76|หัว|||n|ปวดหัวนิดหน่อย|I have a slight headache.|A helmet protects your _.
280|ยา|||n|กินยาหลังอาหาร|Take the medicine after meals.|The pharmacist handed me my _.
283|ห้อง|||n|มีห้องว่างไหม|Do you have a room available?|There’s a sofa in the living _.
125|ปลา|||n|ปลาทอดน้ำปลา|Fried fish with fish sauce.|We caught a _ in the lake.
196|ว่าง|||adj|พรุ่งนี้ว่างไหม|Are you free tomorrow?|Is this seat _ or taken?
98|เล็ก|||adj|ห้องเล็กไปหน่อย|The room's a bit small.|I need a _ coffee, not a large one.
295|ปิด|||v|ร้านปิดกี่โมง|What time does the shop close?|It’s noisy outside. Please _ the window.
99|ยาว|||adj|ผมยาวสวย|Beautiful long hair.|The queue stretches around the block. It’s _.
150|ยาก|||adj|วรรณยุกต์ยากมาก|Tones are really hard.|Five failed attempts. This puzzle is _.
813|อย่าง|||n|อย่างนี้ไม่ได้|You can't do it like this.|Show me how. I want to do it that _.
192|ลืม|||v|อย่าลืมนะ|Don't forget, OK?|Don’t _ your passport.
80|ปาก|||n|ปากหวาน|A sweet talker.|Open your _ for the dentist.
100|สั้น|||adj|เรื่องสั้น|Short story.|This cable is too _ to reach.
84|ถนน|||n|ข้ามถนนระวังนะ|Be careful crossing the road.|Look both ways before crossing the _.
103|ประชุม|||n|ติดประชุมอยู่|I'm stuck in a meeting.|The team has a _ at noon.
94|ฟัง|||v|ฟังเพลงไทย|Listening to Thai music.|Put on your headphones and _ carefully.
132|แม่น้ำ|||n|แม่น้ำเจ้าพระยา|The Chao Phraya River.|The boat travels downstream along the _.
992|ลง|||v|ลงตรงนี้ครับ|I'll get off here.|This is our stop. Time to _ the train.
106|บุญ|bun|merit; good karma|n|ได้บุญ|You've earned merit.|They give offerings to make _.
900|เรื่อง|||n|เรื่องอะไร|What's it about?|Tell me a bedtime _.
141|อ่าน|||v|อ่านภาษาไทยออกไหม|Can you read Thai?|I use glasses to _ the newspaper.
338|สี|||n|ชอบสีอะไร|What's your favourite colour?|What _ should we paint the wall?
142|เขียน|||v|เขียนชื่อตรงนี้|Write your name here.|Take a pen and _ your address.
95|ได้ยิน|||v|ได้ยินไหม|Can you hear me?|It’s noisy. I can’t _ you.
959|ขึ้น|||v|ขึ้นรถเมล์สาย 8|Take bus number 8.|We need to _ the bus here.
101|บริษัท|||n|ทำงานบริษัทไอที|I work at an IT company.|Our _ hired six employees.
183|วัด|||n|แต่งตัวสุภาพเข้าวัด|Dress modestly to enter the temple.|Remove your shoes before entering the _.
107|กรรม|kam|karma; deed|n|กรรมตามทัน|Karma caught up.|She believes in good and bad _.
124|เนื้อ|||n|ก๋วยเตี๋ยวเนื้อ|Beef noodle soup.|Steak from a cow is _.
112|พวกเขา|||pronoun|พวกเขามาจากลาว|They're from Laos.|My parents landed. _ are at baggage claim.
147|หนัก|||adj|กระเป๋าหนักมาก|This bag is really heavy.|Can you lift this _ suitcase?
149|ง่าย|||adj|ภาษาไทยไม่ง่าย|Thai isn't easy.|Even beginners can solve it. It’s _.
156|ผี|phǐi|ghost; spirit|n|บ้านนี้มีผี|This house is haunted.|A _ haunts the old hotel.
294|เปิด|||v|เปิดแอร์หน่อย|Turn on the air-con, please.|It’s stuffy. Please _ the window.
956|ไว้|||v|เก็บไว้ก่อน|Keep it for now.|I’ll _ this slice for you.
246|จน|jon|poor; until|adj|สิ้นเดือนจนมาก|So broke at the end of the month.|The family was too _ to afford rent.
133|โรงเรียน|||n|ลูกไปโรงเรียนแล้ว|The kids have gone to school.|Children wear uniforms to _.
134|มหาวิทยาลัย|má-hǎa-wít-thá-yaa-lai|university|n|เรียนมหาวิทยาลัยที่ไหน|Which university did you go to?|She’s studying for a degree at _.
152|อาชีพ|aa-chîip|occupation; career|n|อาชีพอะไร|What's your job?|The form asks for my _ beside my employer.
186|หนังสือ|||n|อ่านหนังสือก่อนนอน|I read before bed.|Borrow a _ from the library.
236|เสื้อ|||n|เสื้อตัวนี้มีไซส์ใหญ่ไหม|Does this shirt come in a bigger size?|Button up your white _ for work.
138|โทรศัพท์|||n|เบอร์โทรศัพท์อะไร|What's your phone number?|The office _ is ringing. Pick up the receiver.
191|จำ|||v|จำผมได้ไหม|Do you remember me?|Do you _ our first teacher’s name?
30|กาแฟ|||n|ขอกาแฟร้อนหนึ่งแก้ว|One hot coffee, please.|Brew me a black _.
144|รู้จัก|||v|ยินดีที่ได้รู้จัก|Nice to meet you.|Do you _ the woman at reception?
146|ต่ำ|tàm|low|adj|ราคาต่ำ|A low price.|Duck under the _ ceiling.
198|เต็ม|||adj|ห้องเต็มแล้ว|We're fully booked.|The car park has no spaces. It’s _.
151|ธุรกิจ|thú-rá-kìt|business|n|เปิดธุรกิจของตัวเอง|Start your own business.|My aunt runs a baking _.
193|ถาม|||v|ขอถามหน่อย|Can I ask something?|Raise your hand to _ a question.
168|พัน|||number|สองพันบาท|Two thousand baht.|Ten hundreds make a _.
169|หมื่น|||number|หนึ่งหมื่นบาท|Ten thousand baht.|The odometer reads 10,000 kilometres. Name the ten-thousand unit. _
170|แสน|||number|แสนสวย|Extremely beautiful.|Tickets sold reach 100,000. Name the hundred-thousand unit. _
320|ตี|||v|ตีสองยังไม่นอน|It's 2 am and I'm still up.|We leave at 4 am. Complete “_สี่”.
372|ชา|||n|ชาเย็นหวานน้อย|Thai iced tea, less sweet.|Brew a pot of green _.
259|เปล่า|plàao|no; empty; nothing|adj|เปล่าครับ|No, nothing.|“Did you call?” Shake your head. “_.”
180|หัวใจ|||n|หัวใจเต้นแรง|My heart's pounding.|My _ beats faster after the sprint.
267|อาทิตย์|aa-thít|week; sun; Sunday|n|อาทิตย์หน้าว่างไหม|Are you free next week?|Seven days make one _.
194|ตอบ|||v|ตอบไลน์ด้วย|Reply to my LINE message.|The phone is ringing. Can you _ it?
244|ขาย|||v|ร้านนี้ขายอะไร|What does this shop sell?|We no longer need the car. Let’s _ it.
408|ตก|tòk|to fall; to drop|v|มือถือตก|I dropped my phone.|Hold on so you don’t _.
264|กำลัง|||particle|กำลังกินข้าวอยู่|I'm eating right now.|I’m _ cooking dinner. Call later.
199|เก่า|||adj|เมืองเก่า|The old town.|We replaced the _ sofa after twenty years.
121|นึ่ง|nʉ̂ng|to steam|v|ปลานึ่งมะนาว|Steamed fish with lime.|Use a basket over boiling water to _ dumplings.
219|แรก|||adj|วันแรกของปี|The first day of the year.|No one arrived before you. You were _.
247|ดัง|||adj|ร้านนี้ดังมาก|This place is really famous.|The band is so _ I need earplugs.
232|สวน|sǔan|garden; park; orchard|n|วิ่งที่สวนลุมพินี|Running in Lumphini Park.|Meet by the fountain in the public _.
216|ล้าน|||number|ล้านช้าง|Lan Xang, the million elephants (old Lao kingdom).|A thousand thousands make a _.
217|ศูนย์|||number|ศูนย์การค้า|Shopping centre.|The match starts with both scores at _.
218|ครึ่ง|||number|บ่ายสองโมงครึ่ง|Half past two in the afternoon.|Cut the sandwich in two. Take _.
268|เดือน|||n|เดือนหน้าจะไปเชียงใหม่|Next month I'm going to Chiang Mai.|Rent is due once a _.
220|สุดท้าย|sùt-tháai|last; final|adj|รอบสุดท้าย|The last round.|The doors close after the _ passenger boards.
270|ชั่วโมง|||n|ใช้เวลาสองชั่วโมง|It takes two hours.|Sixty minutes make one _.
242|สอน|||v|สอนภาษาไทยให้หน่อย|Teach me some Thai.|Could you _ me to swim?
265|เคย|||v|เคยไปภูเก็ตไหม|Have you ever been to Phuket?|Have you _ been to Chiang Mai?
234|เกาะ|||n|นั่งเรือไปเกาะ|Take a boat to the island.|Water surrounds the entire _.
241|เล่า|lâo|to tell (a story)|v|เล่าให้ฟังหน่อย|Tell me about it.|Grandpa likes to _ stories from childhood.
297|ผิด|||adj|ขึ้นรถผิดคัน|I got on the wrong bus.|The key doesn’t fit. It’s the _ one.
299|ต่าง|||adj|ไทยกับลาวต่างกันนิดเดียว|Thai and Lao are only a little different.|We ordered two _ flavours to share.
337|ผ้า|phâa|cloth; fabric|n|ผ้าไหมไทย|Thai silk.|The tailor cuts the _ with scissors.
341|เล่น|||v|เล่นฟุตบอล|Play football.|Shall we _ a game of chess?
316|นาที|||n|รอห้านาที|Wait five minutes.|Wait sixty seconds. That’s one _.
285|ประตู|||n|ปิดประตูด้วย|Close the door, please.|Knock before opening the _.
26|หนาว|||adj|ตอนเช้าหนาวนิดหน่อย|It's a little cold in the morning.|Winter mornings here are _.
281|ป่า|||n|เดินป่า|Trekking.|Tall trees surround us in the _.
282|หมู่บ้าน|mùu-bâan|village; housing estate|n|หมู่บ้านเล็กๆ ริมแม่น้ำ|A small village by the river.|Only thirty families live in this _.
72|ผัด|||v|ผัดไทยกุ้งสด|Pad thai with fresh prawns.|Heat a wok to _ vegetables.
306|ชีวิต|chii-wít|life|n|ชีวิตดีๆ|The good life.|Moving abroad changed my _.
309|ความคิด|khwaam-khít|idea; thought|n|ความคิดดีมาก|Great idea.|Your plan just gave me an _.
310|ฝัน|||v|ฝันดีนะ|Sweet dreams.|I had a strange _ last night.
296|สำคัญ|||adj|เรื่องนี้สำคัญมาก|This is very important.|Don’t lose this document. It’s _.
461|บน|||preposition|วางไว้บนโต๊ะ|I put it on the table.|The cup is _ the table.
300|กว้าง|kwâang|wide; spacious|adj|ห้องกว้างมาก|The room is very spacious.|There’s space for four lanes. This road is _.
464|หน้า|||n|เจอกันอาทิตย์หน้า|See you next week.|Meet at the _ of the building.
74|ทอด|||v|ไก่ทอด|Fried chicken.|Use a pot of oil to _ the fish.
307|โลก|lôok|world; earth|n|เที่ยวรอบโลก|Travel around the world.|They sailed around the _.
329|สุขภาพ|sùk-khà-phâap|health|n|ดูแลสุขภาพด้วย|Take care of your health.|My annual checkup is about my _.
313|ควร|||v|ควรพักผ่อนบ้าง|You should get some rest.|What time _ we leave to catch the train?
57|เก่ง|||adj|พูดไทยเก่งจัง|You speak Thai so well!|She’s a _ pianist who plays by ear.
139|มือถือ|||n|มือถือแบตหมด|My phone's dead.|My _ has no signal here.
75|ย่าง|||v|หมูย่างกับข้าวเหนียว|Grilled pork with sticky rice.|Light the charcoal to _ skewers.
401|คำ|||n|คำนี้แปลว่าอะไร|What does this word mean?|Look up this unfamiliar _.
27|สะพาน|||n|ข้ามสะพานแล้วเลี้ยวขวา|Cross the bridge, then turn right.|Cross the river on the wooden _.
45|สนุก|||adj|เที่ยวสนุกไหม|Was your trip fun?|That roller coaster was so much _!
339|แดง|||adj|ไฟแดง|Red light.|Stop when the traffic light turns _.
389|ฟ้า|||n|ท้องฟ้าสวย|The sky is beautiful.|The clear _ stretches overhead.
340|ขาว|||adj|เสื้อสีขาว|A white shirt.|Fresh snow looks bright _.
51|น่ารัก|||adj|เด็กคนนั้นน่ารักมาก|That child is so cute.|Look at those tiny paws. So _!
573|ใส่|||v|ไม่ใส่ผงชูรส|No MSG, please.|Which shirt should I _ today?
345|ล้าง|||v|ล้างจาน|Wash the dishes.|Use detergent to _ these clothes.
86|โต๊ะ|||n|จองโต๊ะริมน้ำ|Book a riverside table.|Dinner is on the kitchen _.
25|เมื่อวาน|||n|เมื่อวานฝนตกหนัก|It rained hard yesterday.|Today is Sunday. What happened _ on Saturday?
44|คิดถึง|||v|คิดถึงนะ|I miss you.|I haven’t seen my sister in months. I _ her.
354|สอบ|||v|สอบผ่านแล้ว|I passed the exam.|Tomorrow we _ in maths.
49|ยิ้ม|yím|to smile|v|เมืองไทยเมืองยิ้ม|Thailand, the land of smiles.|The photographer asks everyone to _.
588|นก|||n|นกร้องตอนเช้า|Birds sing in the morning.|A _ built a nest here.
50|แมว|||n|แมวตัวนี้ชื่ออะไร|What's this cat's name?|A tiny animal is meowing under the mailboxes. The guard asks what you found. “A _.”^Your neighbour says the dog needs a walk. The other pet is purring on the sofa. Feed the _ first.^The dog barks and the _ meows.
381|เรือ|||n|เรือข้ามฟาก|Cross-river ferry.|Take a _ across the canal.
73|ต้ม|||v|ต้มไข่ให้หน่อย|Could you boil an egg for me?|Wait for the water to _.
432|นั่ง|||v|นั่งตรงนี้ได้ไหม|Can I sit here?|Find a bench to _ on.
386|ดำ|||adj|กาแฟดำไม่ใส่น้ำตาล|Black coffee, no sugar.|I like my coffee _ without milk.
387|เขียว|||adj|แกงเขียวหวาน|Green curry.|Fresh leaves look bright _.
78|หู|||n|ปวดหู|Earache.|Put one earbud in each _.
357|ความจริง|khwaam-jing|truth; actually|n|ความจริงแล้วผมไม่ชอบ|Actually, I don't like it.|Tell the _ under oath.
83|กรุงเทพฯ|krung-thêep|Bangkok|n|กรุงเทพฯ ร้อนมาก|Bangkok is very hot.|Thailand’s capital is _.
557|อย่า|||particle|อย่าไปเลย|Don't go.|The paint is wet. _ touch it!
394|ลอง|||v|ลองใส่ได้ไหม|Can I try it on?|Can I _ these shoes on?
85|ซอย|||n|บ้านอยู่ในซอยสิบ|My house is on soi 10.|Leave the main road for the little _.
378|สูง|||adj|ตึกนี้สูงมาก|This building is very tall.|The basketball player is very _.
88|เตียง|||n|ห้องเตียงคู่|A twin room.|I’m going straight to _ after work.
60|โชคดี|chôok-dii|good luck|phrase|โชคดีนะ|Good luck!|Your exam starts soon. _!
130|เท้า|||n|ถอดรองเท้าก่อนเข้าบ้าน|Take your shoes off before going in.|My left shoe is rubbing my _.
79|จมูก|||n|คัดจมูก|A blocked nose.|I smell jasmine through my _.
439|อากาศ|||n|อากาศดีจัง|What nice weather.|Check the _ before our picnic.
1006|ความ|||prefix|ความสุขคืออะไร|What is happiness?|Make “good” into “goodness”. “_ดี”
395|เปลี่ยน|||v|เปลี่ยนห้องได้ไหม|Can I change rooms?|I need to _ my flight date.
428|น้อง|||n|น้องสาวของผม|My younger sister.|My sister is three years younger. She’s my _.
87|เก้าอี้|||n|ขอเก้าอี้เพิ่มอีกตัว|One more chair, please.|Pull up a _ and sit down.
89|หมอน|mɔ̌ɔn|pillow|n|ขอหมอนเพิ่มหนึ่งใบ|One more pillow, please.|Rest your head on this _.
90|ผ้าห่ม|phâa-hòm|blanket|n|หนาว ขอผ้าห่มหน่อย|It's cold, could I have a blanket?|I’m chilly. Pass me a _.
465|หลัง|||n|ปวดหลัง|My back hurts.|The garden is _ the house.
108|สงกรานต์|sǒng-kraan|Songkran (Thai New Year)|n|สงกรานต์เล่นน้ำ|Water fights at Songkran.|Thai New Year water fights mark _.
126|ฟัน|||n|แปรงฟันก่อนนอน|Brush your teeth before bed.|A dentist filled my broken _.
110|พุทธ|phút|Buddhist; Buddha|n|พระพุทธรูป|A Buddha image.|We see a golden statue of the _.
403|ความหมาย|||n|ความหมายเหมือนกัน|Same meaning.|What is the _ of this sign?
406|พื้น|phʉ́ʉn|floor; ground|n|พื้นลื่น|The floor is slippery.|The keys fell to the _.
474|แก้ว|||n|น้ำแข็งเปล่าหนึ่งแก้ว|A glass of plain ice.|Pour water into a _.
1008|ตอน|||n|ตอนเช้าผมดื่มกาแฟ|I drink coffee in the morning.|We first met _ the festival.
102|ออฟฟิศ|ɔ́ɔp-fít|office|n|เข้าออฟฟิศวันจันทร์|I go into the office on Monday.|I left my laptop at the _.
137|แอร์|||n|แอร์เย็นเกินไป|The air-con is too cold.|Set the _ to 24 degrees.
105|เงินเดือน|||n|เงินเดือนออกวันที่ยี่สิบห้า|Pay day is the 25th.|My monthly _ arrives on payday.
435|วิ่ง|||v|วิ่งทุกเช้า|I run every morning.|Tie your shoes. Let’s _ five kilometres.
177|คอ|||n|เจ็บคอ|Sore throat.|Wrap a scarf around your _.
1007|เพื่อ|||preposition|ทำเพื่อครอบครัว|I do it for my family.|I practise daily _ improve.
166|ยี่สิบ|||number|ยี่สิบบาท|Twenty baht.|Two tens make _.
427|พี่|||n|พี่ครับ ขอเมนูหน่อย|Excuse me, could I have the menu?|My brother is two years older. He’s my _.
493|เกิด|||v|เกิดอะไรขึ้น|What happened?|Where will the baby _?
430|สามี|||n|สามีทำงานที่กรุงเทพฯ|My husband works in Bangkok.|She introduced the man she married as her _.
463|ข้าง|||n|ร้านอยู่ข้างธนาคาร|The shop is next to the bank.|Sit _ me on this bench.
433|ยืน|||v|ยืนรอรถเมล์|Standing waiting for the bus.|All seats are taken. We’ll have to _.
175|มะม่วง|||n|ข้าวเหนียวมะม่วง|Mango sticky rice.|I’d like sticky rice with ripe yellow _.
550|สบาย|||adj|เตียงนี้นอนสบาย|This bed is comfy.|This soft chair feels _.
373|นม|||n|นมจืดหนึ่งกล่อง|One carton of plain milk.|Pour _ over the cereal.
128|แขน|||n|เจ็บแขน|My arm hurts.|My watch sits on my left _ above the wrist.
454|เรียนรู้|rian-rúu|to learn|v|เรียนรู้ทุกวัน|Learn something every day.|I want to _ Thai.
488|ดาว|||n|ดูดาวบนดอย|Stargazing in the mountains.|Make a wish on a shooting _.
442|คุย|||v|คุยกันทั้งคืน|We talked all night.|Let’s _ over coffee.
167|ร้อย|||number|หนึ่งร้อยบาท|One hundred baht.|Ten times ten is a _.
135|โรงแรม|||n|โรงแรมอยู่ใกล้ทะเล|The hotel is near the beach.|Check in at the _ for our room key.
445|กลัว|||v|กลัวผี|Scared of ghosts.|As a child, I used to _ of the dark.
136|พัดลม|phát-lom|fan (electric)|n|เปิดพัดลมหน่อย|Turn the fan on, please.|Switch on the electric _ to move air.
171|กุ้ง|||n|ต้มยำกุ้ง|Tom yum with prawns.|Peel the shell off the pink _.
140|คอมพิวเตอร์|khɔɔm-phíw-tə̂ə|computer|n|คอมพิวเตอร์ค้าง|The computer froze.|I need a keyboard for my _.
174|ผลไม้|||n|ผลไม้ไทยอร่อยมาก|Thai fruit is delicious.|A pineapple is a tropical _.
176|ท้อง|||n|ปวดท้อง|Stomach ache.|I ate too much. My _ feels full.
486|ลม|||n|ลมเย็นสบาย|A pleasant cool breeze.|The _ is blowing my hat away.
520|สาย|||adj|ขอโทษที่มาสาย|Sorry I'm late.|I missed the start. I’m _.
456|เชิญ|chəən|please; to invite|v|เชิญนั่งครับ|Please have a seat.|The host gestures inside. “_, come in.”
229|ปวด|||v|ปวดฟันมาก|I have a bad toothache.|My legs _ after the run.
148|เบา|||adj|พูดเบาๆ หน่อย|Speak a bit more quietly.|The parcel weighs almost nothing. It’s _.
462|ใต้|||preposition|แมวอยู่ใต้เตียง|The cat is under the bed.|The cat is hiding _ the bed.
153|ลูกน้อง|lûuk-nɔ́ɔng|subordinate; team member|n|มีลูกน้องสิบคน|I have ten people on my team.|Our manager checks in with each _.
154|เพื่อนร่วมงาน|phʉ̂an-rûam-ngaan|colleague|n|เพื่อนร่วมงานน่ารัก|My colleagues are lovely.|The person at the next desk is my _.
155|อีเมล|ii-meew|email|n|ส่งอีเมลให้แล้ว|I've sent you the email.|Send the attachment by _.
173|ผัก|||n|ไม่ใส่ผักชี|No coriander, please.|A carrot is a root _.
190|ร่ม|||n|นั่งในร่ม|Sit in the shade.|It’s pouring. Open the _.
158|พวงมาลัย|phuang-maa-lai|garland; steering wheel|n|ซื้อพวงมาลัยไหว้พระ|Buy a garland to offer at the temple.|Keep both hands on the _ while driving.
159|ประเพณี|prà-phee-nii|tradition; custom|n|ประเพณีไทย|Thai traditions.|We follow a family _ every New Year.
160|เทศกาล|thêet-sà-kaan|festival|n|เทศกาลกินเจ|The vegetarian festival.|Music fills the streets during the annual _.
600|หมด|||v|ขายหมดแล้ว|Sold out.|We ate every slice. The cake is _.
476|ภรรยา|||n|ภรรยาเป็นคนไทย|My wife is Thai.|He introduced the woman he married as his _.
185|ธนาคาร|||n|ธนาคารเปิดวันเสาร์ไหม|Is the bank open on Saturday?|Deposit the cash at the _.
545|พัก|||v|พักผ่อนเยอะๆ|Get plenty of rest.|After the hike we need to _.
204|ถ่ายรูป|thàai-rûup|to take a photo|v|ถ่ายรูปด้วยกันไหม|Shall we take a photo together?|Hold still. I want to _ of the group.
628|พระ|phrá|monk; holy|n|พระมาบิณฑบาตตอนเช้า|Monks come for alms in the morning.|The _ wears saffron robes.
498|แปลก|plɛ̀ɛk|strange; unusual|adj|แปลกดี|Interesting, unusual.|That’s a _ noise from the engine.
189|กุญแจ|||n|ลืมกุญแจไว้ในห้อง|I left my key in the room.|I can’t unlock my room without the _.
499|พิเศษ|||adj|ข้าวผัดพิเศษ|Fried rice, large.|We saved this cake for a _ occasion.
223|ทุเรียน|thú-rian|durian|n|ห้ามนำทุเรียนเข้า|No durians allowed.|This spiky fruit smells powerful. It’s _.
178|ไหล่|lài|shoulder|n|นวดไหล่ให้หน่อย|Could you massage my shoulders?|Carry the bag over one _.
733|รับ|||v|จะไปรับที่สนามบิน|I'll pick you up at the airport.|I’ll _ you at the airport.
179|นิ้ว|níw|finger; inch|n|ทีวีห้าสิบนิ้ว|A fifty-inch TV.|Slide the ring onto your _.
506|ดวง|duang|fortune; luck; classifier for stars|n|ดูดวง|Have your fortune told.|The fortune teller predicts good _.
197|ยุ่ง|||adj|ช่วงนี้ยุ่งมาก|I'm very busy lately.|I’m _ with a client. Call later.
491|เชื่อ|||v|ไม่เชื่อ|I don't believe it.|Do you _ his story?
492|หวัง|||v|หวังว่าจะเจอกันอีก|I hope we meet again.|I _ we meet again.
184|ห้าง|||n|ไปเดินห้างกัน|Let's go walk around the mall.|The cinema is in the shopping _.
494|ตาย|||v|ร้อนจะตายแล้ว|I'm dying of heat.|Without water these flowers will _.
187|ปากกา|||n|ขอยืมปากกาหน่อย|Can I borrow a pen?|Sign here with a blue _.
188|กระดาษ|||n|กระดาษทิชชู่|Tissue paper.|Print on A4 _.
514|สำหรับ|||preposition|อันนี้สำหรับคุณ|This one is for you.|This present is _ my sister.
239|รองเท้า|||n|ถอดรองเท้าตรงนี้|Take your shoes off here.|Take off your _ at the entrance.
500|ธรรมดา|tham-má-daa|normal; ordinary|adj|ธรรมดาหรือพิเศษ|Regular or large?|After the holidays, hours return to _.
208|สุขสันต์|sùk-sǎn|happy (greetings)|adj|สุขสันต์วันปีใหม่|Happy New Year.|_ birthday to you!
509|ชวน|chuan|to invite; to ask along|v|ชวนเพื่อนมาด้วย|Bring a friend along.|Remember to _ your neighbours.
200|รวย|ruai|rich|adj|ขอให้รวยๆ|Wishing you wealth!|He has millions. He’s _.
201|อินเทอร์เน็ต|in-thəə-nét|internet|n|อินเทอร์เน็ตช้ามาก|The internet is really slow.|The router is off. We have no _.
560|พอ|||adj|พอแล้ว ขอบคุณ|That's enough, thanks.|No more rice. I have _.
511|ระหว่าง|||preposition|ระหว่างทางแวะกินข้าว|We stopped to eat on the way.|The bank is _ two shops.
202|รหัส|||n|รหัสไวไฟอะไร|What's the Wi-Fi password?|I need the Wi-Fi _ to connect.
203|ข้อความ|||n|อ่านข้อความแล้ว|I've read the message.|Leave a _ after the beep.
205|วิดีโอ|wí-dii-oo|video|n|ดูวิดีโอในยูทูบ|Watch videos on YouTube.|Press record to make a short _.
564|บาง|||adj|บางคนไม่ชอบเผ็ด|Some people don't like spicy food.|Could I have _ water?
206|ยินดีต้อนรับ|yin-dii-tɔ̂ɔn-ráp|welcome|phrase|ยินดีต้อนรับสู่ประเทศไทย|Welcome to Thailand.|The host says “_ to our home!”
240|หมวก|||n|ใส่หมวกกันน็อก|Wear a helmet.|Wear a wide-brimmed _ in the sun.
224|ส้ม|||n|น้ำส้มคั้น|Fresh orange juice.|This round citrus fruit is an _.
567|นาน|||adj|รอนานไหม|Did you wait long?|Have you been waiting _?
226|ป่วย|||adj|วันนี้ป่วย ไม่ไปทำงาน|I'm sick today, not going to work.|She’s too _ to attend school.
537|ต้นไม้|||n|รดน้ำต้นไม้|Water the plants.|A tall _ shades our garden.
1005|เมื่อ|||conjunction|โทรมาเมื่อถึงบ้าน|Call when you get home.|Call me _ you arrive.
233|ชายหาด|chaai-hàat|beach|n|ชายหาดคนเยอะ|The beach is crowded.|Build sandcastles on the _.
237|กางเกง|||n|กางเกงขาสั้น|Shorts.|Thread a belt through the loops of your _.
579|ครู|||n|ครูสอนภาษาไทย|A Thai teacher.|Our _ explains the lesson.
530|ผู้ชาย|||n|ห้องน้ำผู้ชาย|Men's toilet.|The boy grew into a _.
221|กล้วย|||n|กล้วยทอด|Fried banana.|Peel a yellow _ before making a smoothie.
222|มะพร้าว|||n|น้ำมะพร้าวเย็นๆ|Ice-cold coconut water.|The vendor puts a straw into a green _.
225|แตงโม|tɛɛng-moo|watermelon|n|แตงโมปั่น|Watermelon shake.|The green fruit is red inside. Slice the _.
1003|การ|||prefix|การเดินทางใช้เวลานาน|The journey takes a long time.|Turn “eat” into the activity of eating. “_กิน”
227|ไม่สบาย|mâi-sà-baai|unwell|adj|ไม่สบายเหรอ|Are you not feeling well?|I feel _ and need to go home.
230|ไข้|||n|มีไข้สูง|I have a high fever.|My temperature is high. I have a _.
231|ไปรษณีย์|||n|ส่งไปรษณีย์ไปต่างประเทศ|Send it abroad by post.|Buy stamps at the _.
248|เงียบ|||adj|ห้องเงียบดี|The room is nice and quiet.|Please be _ in the library.
249|มืด|mʉ̂ʉt|dark|adj|ฟ้ามืดแล้ว|It's dark already.|It’s too _ to see the stairs.
479|ย่า|||n|ย่าทำขนมเก่ง|Grandma makes great sweets.|My father’s mother is my _.
559|แค่|||adv|แค่นี้พอ|This much is enough.|I have _ five minutes.
250|สว่าง|sà-wàang|bright; light|adj|ห้องสว่างดี|The room is nice and bright.|The midday sun is incredibly _.
235|ภูเขา|||n|ขึ้นภูเขาดูพระอาทิตย์ขึ้น|Go up the mountain to watch the sunrise.|We climbed to the summit of the _.
546|จำเป็น|jam-pen|necessary|adj|ไม่จำเป็น|Not necessary.|Is a reservation _?
547|พร้อม|||adj|พร้อมหรือยัง|Are you ready?|Shoes on. I’m _ to go.
238|กระโปรง|||n|กระโปรงยาว|A long skirt.|She paired her blouse with a knee-length _.
646|เพิ่ม|||v|เพิ่มไข่ดาว|Add a fried egg.|Please _ a little milk.
549|สะดวก|sà-dùak|convenient|adj|สะดวกไหม|Is that convenient for you?|The station next door is very _.
273|น้ำตาล|||n|ไม่ใส่น้ำตาล|No sugar, please.|No _ in my coffee, please.
795|ยก|yók|to lift; to raise|v|ยกมือถ้ามีคำถาม|Raise your hand if you have a question.|Bend your knees to _ the box.
258|หรือเปล่า|||particle|ว่างหรือเปล่า|Are you free or not?|Ask if they’ve eaten or not. “กินข้าวแล้ว_”
584|แถว|thɛ̌ɛw|area; row; line|n|แถวนี้มีเซเว่นไหม|Is there a 7-Eleven around here?|We’re sitting in the front _.
558|เกือบ|kʉ̀ap|almost|adv|เกือบลืม|I almost forgot.|One page left. I’m _ finished.
591|ตัด|tàt|to cut|v|ตัดเล็บ|Cut your nails.|Use scissors to _ the paper.
592|เก็บ|||v|เก็บเงินด้วยครับ|Could I pay, please?|Can I _ this ticket as a souvenir?
251|แอป|ɛ̀ɛp|app|n|โหลดแอปนี้สิ|Download this app.|Install the banking _ on your phone.
253|ส่วนลด|sùan-lót|discount|n|มีส่วนลดไหม|Is there a discount?|Can students get a ten percent _?
254|ใบเสร็จ|||n|ขอใบเสร็จด้วย|A receipt, please.|Keep your _ for returns.
582|เช่า|châo|to rent|v|เช่ารถวันละเท่าไหร่|How much is car hire per day?|How much to _ a scooter?
257|เป็นอะไร|pen-à-rai|what's wrong?|phrase|เป็นอะไรหรือเปล่า|Are you OK?|Your friend looks upset. Ask “_”
323|ก๋วยเตี๋ยว|||n|ก๋วยเตี๋ยวเส้นเล็กน้ำใส|Thin rice noodles in clear soup.|The street cart serves bowls of steaming _.
274|พริก|||n|ใส่พริกสองเม็ด|Add two chillies.|The red _ made my eyes water.
276|หวัด|||n|เป็นหวัด|I've got a cold.|A runny nose? I think I caught _.
260|เมา|mao|drunk; motion sick|adj|เมารถ|Carsick.|Riding a boat makes me motion _.
277|ไอ|||v|ไอทั้งคืน|Coughing all night.|Smoke makes me _.
570|อนาคต|à-naa-khót|future|n|ในอนาคตอยากอยู่ที่ไทย|In the future I'd like to live in Thailand.|I’m saving for the _.
587|ช้าง|||n|ช้างเป็นสัตว์ประจำชาติ|The elephant is the national animal.|An _ has a long trunk.
347|หนา|nǎa|thick|adj|เสื้อหนาๆ|A thick jacket.|I need a _ coat for winter.
607|อาจ|àat|may; might|v|อาจไม่ทัน|I might not make it.|Clouds are gathering. It _ rain.
576|ผู้หญิง|||n|ห้องน้ำผู้หญิง|Women's toilet.|The girl grew into a _.
578|ผู้ใหญ่|||n|ตั๋วผู้ใหญ่สองใบ|Two adult tickets.|Children must bring an _.
286|กล่อง|klɔ̀ng|box|n|ใส่กล่องให้หน่อย|Could you put it in a box?|Pack books in a cardboard _.
580|นักเรียน|||n|นักเรียนใส่ชุดนักเรียน|Students wear school uniforms.|Each _ gets a workbook.
271|สับปะรด|sàp-pà-rót|pineapple|n|ข้าวผัดสับปะรด|Pineapple fried rice.|This fruit has a spiky crown and yellow flesh. It’s a _.
272|เกลือ|||n|ใส่เกลือนิดเดียว|Just a pinch of salt.|Sprinkle sea _ on the chips.
614|เกินไป|||adv|หวานเกินไป|Too sweet.|This bag is _ heavy to lift.
275|กระเทียม|krà-thiam|garlic|n|หมูทอดกระเทียม|Pork fried with garlic.|Peel two cloves of _.
1004|เธอ|||pronoun|เธออยู่ไหน|Where are you?|Your friend arrives with a new bag. Ask “Is that yours?” using the familiar word for you. _
360|ระวัง|||v|ระวังรถ|Watch out for cars.|The path is icy. Remember to _.
1009|ซึ่ง|sʉ̂ng|which or who (linking clauses)|pronoun|ผมมีเพื่อนซึ่งอยู่ที่เชียงใหม่|I have a friend who lives in Chiang Mai.|That’s the person _ helped me.
593|จับ|||v|จับมือ|Hold hands; shake hands.|Try to _ the ball.
284|ห้องนอน|||n|คอนโดสองห้องนอน|A two-bedroom condo.|My bed is in the _.
287|สบู่|||n|สบู่หมดแล้ว|We're out of soap.|Wash your hands with _ and water.
288|ผ้าเช็ดตัว|||n|ขอผ้าเช็ดตัวใหม่|Could I have a fresh towel?|Dry off with a clean _.
289|แปรงสีฟัน|prɛɛng-sǐi-fan|toothbrush|n|ลืมแปรงสีฟัน|I forgot my toothbrush.|Put toothpaste on your _.
371|ขนม|||n|ซื้อขนมมาฝาก|I bought you some snacks.|Grab a quick _ between meals.
599|ทั้งหมด|||adv|ทั้งหมดเท่าไหร่|How much is it altogether?|What’s the cost _?
290|กระจก|||n|ส่องกระจก|Look in the mirror.|I see my reflection in the _.
633|ชั้น|||n|ห้องน้ำอยู่ชั้นสอง|The toilets are on the second floor.|Our flat is on the sixth _.
325|แกง|||n|แกงเขียวหวานไก่|Green curry with chicken.|I ordered green _ with rice.
685|ข้าม|||v|ข้ามแม่น้ำโขงไปลาว|Cross the Mekong into Laos.|Look both ways before you _ the street.
606|พอใจ|phɔɔ-jai|satisfied|adj|พอใจมาก|Very satisfied.|The service was good. I’m _.
623|เส้น|sên|noodle; line; strand|n|เอาเส้นใหญ่|I'll have the wide noodles.|One long _ hangs from my chopsticks.
314|อาจจะ|||adv|อาจจะฝนตก|It might rain.|I’m not certain. It _ rain.
608|คง|||adv|คงจะฝนตก|It'll probably rain.|No one’s home. They’re _ at work.
333|รถเมล์|||n|รถเมล์สายนี้ไปสยามไหม|Does this bus go to Siam?|Take the local _ from the bus stop.
626|พยาบาล|phá-yaa-baan|nurse|n|พยาบาลใจดีมาก|The nurse is very kind.|The _ brings a thermometer to the ward.
301|แลกเงิน|lɛ̂ɛk-ngəən|to exchange money|v|แลกเงินที่ไหนดี|Where's good to change money?|I have euros and need baht. Where can I _?
611|เท่านั้น|||adv|รับเงินสดเท่านั้น|Cash only.|Entry is for members _.
319|ทุ่ม|||n|สองทุ่มเจอกัน|See you at 8 pm.|The film starts at 8 pm. Complete “สอง_”.
303|สตางค์|sà-taang|satang; money (casual)|n|ไม่มีสตางค์|I've got no money.|A hundred _ make one baht.
613|ค่อนข้าง|khɔ̂ɔn-khâang|fairly; rather|adv|ค่อนข้างแพง|Rather expensive.|The climb was _ steep.
304|โอน|||v|โอนเงินให้แล้ว|I've transferred the money.|Use your bank app to _ the rent.
321|มะนาว|||n|บีบมะนาวเพิ่ม|Squeeze in more lime.|Squeeze a _ over the noodles.
322|น้ำปลา|||n|ขอน้ำปลาพริกหน่อย|Could I have some fish sauce with chilli?|The salty seasoning made from fermented fish is _.
308|ความรัก|khwaam-rák|love (noun)|n|เพลงความรัก|A love song.|The song is about falling in _.
667|เสร็จ|||adj|ทำงานเสร็จแล้ว|I've finished work.|The work is complete. I’m _.
343|เต้น|||v|เต้นไม่เป็น|I can't dance.|The DJ starts and everyone wants to _.
620|ตั้งแต่|||preposition|เปิดตั้งแต่เก้าโมง|Open from nine o'clock.|I’ve lived here _ March.
328|ชนะ|chá-ná|to win|v|ทีมเราชนะ|Our team won.|Score more than the other side and we _.
330|ออกกำลังกาย|ɔ̀ɔk-kam-lang-kaai|to exercise|v|ไปออกกำลังกายที่สวน|I go to exercise in the park.|I use the gym to _ before work.
787|ดิน|din|soil; earth; ground|n|ดินเปียก|The ground is wet.|Plant the seeds in rich _.
627|ตำรวจ|||n|เรียกตำรวจ|Call the police.|Report the theft to the _.
351|เงินสด|||n|จ่ายเงินสด|Pay in cash.|Cards aren’t accepted. Pay in _.
336|ตู้|tûu|cabinet; cupboard|n|ตู้เสื้อผ้า|Wardrobe.|Keep the plates in the kitchen _.
631|มุม|mum|corner; angle|n|ร้านอยู่ตรงหัวมุม|The shop's on the corner.|Turn at the street _.
324|ส้มตำ|||n|ส้มตำไม่ใส่ปูปลาร้า|Papaya salad without pickled crab or fermented fish.|Shred green papaya to make _.
326|ร้านขายยา|||n|แถวนี้มีร้านขายยาไหม|Is there a pharmacy around here?|Fill your prescription at the _.
670|หยุด|||v|หยุดตรงนี้ครับ|Stop here, please.|The red light means _.
331|หน้าต่าง|||n|เปิดหน้าต่างหน่อย|Open the window a bit.|I see the runway from my _ seat.
348|สุภาพ|sù-phâap|polite|adj|พูดสุภาพ|Speak politely.|Say please and thank you to be _.
788|ไม้|||n|บ้านไม้สัก|A teak house.|The carpenter makes tables from _.
641|เลือก|||v|เลือกไม่ถูก|I can't decide.|Only one flavour. You must _.
642|ตัดสินใจ|tàt-sǐn-jai|to decide|v|ยังตัดสินใจไม่ได้|I still can't decide.|I need a minute to _ what to do.
643|พยายาม|phá-yaa-yaam|to try (hard)|v|พยายามพูดไทยทุกวัน|I try to speak Thai every day.|Don’t give up. _ your best.
709|ชาติ|châat|nation; life (rebirth)|n|เพลงชาติ|National anthem.|The anthem represents the whole _.
644|ฝึก|||v|ฝึกพูดกับคนไทย|Practise speaking with Thai people.|Athletes _ before a race.
335|เครื่องบิน|||n|เครื่องบินดีเลย์|The flight is delayed.|We board the _ through the departure gate.
648|ที่สุด|||adv|อร่อยที่สุด|The tastiest.|Of all the places, I like this one _.
763|อัน|||classifier|เอาอันนี้|I'll take this one.|One eraser. Complete “ยางลบหนึ่ง_”.
356|เป็นห่วง|pen-hùang|to worry about (someone)|v|แม่เป็นห่วง|Mum's worried about you.|Parents _ their children.
342|ร้องเพลง|||v|ไปร้องเพลงคาราโอเกะ|Go sing karaoke.|Can you _ the chorus for me?
359|ขโมย|khà-mooi|to steal; thief|v|กระเป๋าโดนขโมย|My bag was stolen.|Someone tried to _ my bike.
652|ค่า|||n|ค่าเข้าเท่าไหร่|How much is the entrance fee?|Is there an entrance _?
393|ถอด|||v|ถอดหมวกด้วย|Take your hat off, please.|Please _ your jacket before swimming.
344|อาบน้ำ|||v|อาบน้ำวันละสองครั้ง|Shower twice a day.|After the gym I need to _.
346|แคบ|khɛ̂ɛp|narrow|adj|ซอยแคบมาก|The lane is very narrow.|Only one bike fits down this _ alley.
656|อื่น|||adj|มีสีอื่นไหม|Do you have other colours?|Do you have any _ colours?
528|น้า|||n|น้าสาวมาเยี่ยม|My aunt came to visit.|My mother’s younger brother is my _.
658|ต่อไป|||adv|ป้ายต่อไป|Next stop.|Who’s _ in line?
349|ขี้เกียจ|khîi-kìat|lazy|adj|วันนี้ขี้เกียจทำงาน|I can't be bothered to work today.|I feel too _ to get off the sofa.
350|ขยัน|khà-yǎn|hard-working|adj|เขาขยันมาก|She's very hard-working.|She studies every day and never misses practice. She’s _.
352|ภาษี|phaa-sǐi|tax|n|รวมภาษีแล้ว|Tax included.|The price includes sales _.
662|เสมอ|sà-mə̌ə|always; equal|adv|เขามาสายเสมอ|He's always late.|He never misses class. He’s _ there.
353|ข้อสอบ|khɔ̂ɔ-sɔ̀ɔp|exam paper|n|ข้อสอบยากมาก|The exam was really hard.|Write your candidate number on the _.
663|บ่อย|bɔ̀i|often|adv|มาที่นี่บ่อยไหม|Do you come here often?|How _ do you travel?
355|การบ้าน|||n|ทำการบ้านเสร็จหรือยัง|Have you finished your homework?|After school I finish my _.
666|จนถึง|jon-thʉ̌ng|until|preposition|เปิดจนถึงสี่ทุ่ม|Open until 10 pm.|The shop stays open _ midnight.
683|น้ำมัน|náam-man|oil; petrol|n|น้ำมันหมด|Out of petrol.|The tank is almost empty. We need _.
358|โกหก|koo-hòk|to lie|v|อย่าโกหก|Don't lie.|Don’t _ to me. Be honest.
668|เริ่ม|||v|หนังเริ่มกี่โมง|What time does the film start?|At nine the class will _.
669|จบ|||v|เรื่องนี้จบไม่ดี|This story ends badly.|When does the film _?
686|สัตว์|||n|ชอบสัตว์ไหม|Do you like animals?|An elephant is a large _.
753|เสีย|||adj|แอร์เสีย|The air-con is broken.|The screen cracked. My phone is _.
706|ส่วน|sùan|part; as for|n|ส่วนผมไม่ไป|As for me, I'm not going.|The ending is my favourite _ of the story.
383|มอเตอร์ไซค์|||n|วินมอเตอร์ไซค์|Motorbike taxi stand.|The delivery rider parks his _.
367|เที่ยง|||n|กินข้าวเที่ยงหรือยัง|Have you had lunch?|Lunch starts at twelve _.
384|จักรยาน|jàk-krà-yaan|bicycle|n|เช่าจักรยานปั่นรอบเมือง|Rent a bike to ride around town.|Pedal your _ uphill.
385|ขับ|||v|ขับรถเป็นไหม|Can you drive?|Can you _ a manual car?
678|ฝรั่ง|||n|ฝรั่งชอบกินเผ็ดไหม|Do Westerners like spicy food?|The vendor slices a green _ with white flesh.
369|กลางคืน|||n|ตลาดกลางคืน|Night market.|The stars shine at _.
437|ม่วง|||adj|ข้าวเหนียวดำสีม่วง|Purple black sticky rice.|Mix red and blue paint to make _.
421|ดื่ม|||v|ดื่มน้ำเยอะๆ|Drink lots of water.|I’d like something cold to _.
374|เบียร์|||n|เบียร์เย็นๆ สองขวด|Two cold beers.|The brewery makes craft _.
407|ลื่น|lʉ̂ʉn|slippery|adj|ระวังลื่น|Caution, slippery.|Wet tiles can be _.
391|ซัก|||v|ร้านซักรีด|Laundry shop.|It’s laundry day. Time to _ my shirts.
375|เหล้า|lâo|alcohol; liquor|n|ไม่ดื่มเหล้า|I don't drink alcohol.|This punch contains no _.
441|โทร|||v|เดี๋ยวโทรกลับ|I'll call you back.|I’ll _ you after landing.
376|อ้วน|||adj|กินเยอะจนอ้วน|Eating so much I'm getting chubby.|The kitten has a _ little belly.
377|ผอม|||adj|ผอมลงนะ|You've slimmed down!|That stray dog looks too _.
379|เตี้ย|||adj|โต๊ะเตี้ยไปหน่อย|The table's a bit low.|I’m too _ to reach the shelf.
380|แข็งแรง|||adj|ขอให้แข็งแรง|Wishing you good health.|Lifting weights makes you _.
398|เบื่อ|||adj|เบื่อรถติด|Fed up with the traffic.|Nothing to do. I’m _.
691|แบ่ง|bɛ̀ng|to share; to divide|v|แบ่งกันกิน|Share it between us.|Cut the cake to _ it with friends.
741|แปล|||v|คำนี้แปลว่าอะไร|What does this word mean?|Can you _ this Thai menu into English?
791|แก้|kɛ̂ɛ|to fix; to correct; to untie|v|ช่วยแก้ให้หน่อย|Could you correct it for me?|Can you _ this spelling mistake?
726|อายุ|||n|อายุเท่าไหร่|How old are you?|How old are you? Write your _.
694|ช่วยเหลือ|chûai-lʉ̌a|to help; assistance|v|ขอบคุณที่ช่วยเหลือ|Thanks for your help.|Thank you for your _ with the move.
388|น้ำเงิน|||adj|กางเกงสีน้ำเงิน|Navy trousers.|His navy uniform is _.
730|สาว|sǎaw|young woman|n|สาวเชียงใหม่สวย|Chiang Mai girls are pretty.|The girl in the photo is now a _.
390|เหลือง|||adj|ดอกไม้สีเหลือง|Yellow flowers.|A ripe banana turns _.
732|ส่ง|||v|ส่งที่นี่ก็ได้|You can drop me here.|Please _ this parcel to my sister.
701|แก้ไข|kɛ̂ɛ-khǎi|to fix; to edit|v|แก้ไขข้อผิดพลาด|Fix the error.|I need to _ the text before sending.
702|บันทึก|ban-thʉ́k|to save; to record; a note|v|อย่าลืมบันทึกไฟล์|Don't forget to save the file.|Click the disk icon to _ the file.
704|ค้นหา|khón-hǎa|to search|v|ค้นหาในกูเกิล|Search on Google.|Tap the magnifying glass to _.
705|ข้อมูล|khɔ̂ɔ-muun|information; data|n|ขอข้อมูลเพิ่มเติม|I'd like more information.|The guide has useful _ for tourists.
396|ตลก|tà-lòk|funny|adj|หนังเรื่องนี้ตลกมาก|This film is really funny.|That joke was really _.
397|น่าเบื่อ|nâa-bʉ̀a|boring|adj|ประชุมน่าเบื่อ|A boring meeting.|The lecture put me to sleep. It was _.
707|ส่วนตัว|sùan-tua|personal; private|adj|เรื่องส่วนตัว|A private matter.|Please keep my address _.
399|ตื่นเต้น|||adj|ตื่นเต้นมาก|I'm so excited.|Tomorrow’s my first concert. I’m _!
416|เมื่อคืน|mʉ̂a-khʉʉn|last night|n|เมื่อคืนนอนไม่หลับ|I couldn't sleep last night.|I went to bed late _.
400|เศร้า|||adj|เพลงเศร้า|A sad song.|The film’s ending made me _.
727|แต่งงาน|||v|แต่งงานแล้วหรือยัง|Are you married?|They plan to _ next summer.
418|วันจันทร์|||n|เจอกันวันจันทร์|See you Monday.|The day after Sunday is _.
402|ประโยค|||n|แต่งประโยค|Make a sentence.|A full stop ends a _.
712|ทันที|than-thii|immediately|adv|ต้องไปทันที|I have to go right away.|It’s urgent. Come _!
404|ตัวอักษร|tua-àk-sɔ̌ɔn|letter; character|n|ตัวอักษรเล็กมาก|The letters are very small.|Write one _ in each square.
714|หลังจาก|lǎng-jàak|after|conjunction|หลังจากเลิกงานไปยิม|After work I go to the gym.|Dessert comes _ dinner.
425|จืด|jʉ̀ʉt|bland; plain|adj|แกงจืดเต้าหู้|Mild tofu soup.|This soup has no seasoning. It’s _.
409|ตกใจ|||adj|ตกใจหมดเลย|You scared me!|The sudden bang left me _.
639|มด|||n|มดขึ้นขนม|Ants got into the snacks.|An _ carries a crumb home.
410|แปลกใจ|plɛ̀ɛk-jai|surprised|adj|แปลกใจที่เจอ|Surprised to see you.|I was _ by the unexpected gift.
752|เครื่อง|khrʉ̂ang|machine; device|n|เครื่องนี้เสีย|This machine is broken.|Put the coins in the vending _.
431|ขี่|khìi|to ride|v|ขี่มอเตอร์ไซค์ต้องใส่หมวก|You must wear a helmet to ride a motorbike.|Can you _ a horse?
417|สุดสัปดาห์|sùt-sàp-daa|weekend|n|สุดสัปดาห์นี้ทำอะไร|What are you doing this weekend?|I’m free this Saturday and Sunday. Let’s meet at the _.
597|เยอะ|||adj|คนเยอะมาก|So many people.|The guests brought so _ bags!
419|วันอังคาร|||n|วันอังคารร้านปิด|The shop is closed on Tuesday.|The day after Monday is _.
745|ตรวจ|trùat|to check; to examine|v|หมอตรวจแล้ว|The doctor examined me.|Please _ my booking details.
729|ญาติ|||n|ญาติเยอะมาก|So many relatives.|My cousin is a close _.
420|วันพุธ|||n|วันพุธมีประชุม|There's a meeting on Wednesday.|Between Tuesday and Thursday comes _.
422|เปรี้ยว|||adj|มะม่วงเปรี้ยวมาก|This mango is very sour.|The lemon tastes _.
472|จาน|||n|ขอจานเพิ่มอีกใบ|One more plate, please.|Put the sandwich on a _.
423|เค็ม|||adj|ซุปนี้เค็มไป|This soup is too salty.|There’s too much salt. It’s _.
440|แดด|||n|แดดแรงมาก|The sun's really strong.|Open the curtains to let in the _.
424|ขม|khǒm|bitter|adj|กาแฟดำขมมาก|Black coffee is very bitter.|Black coffee can taste _.
737|ธรรมชาติ|tham-má-châat|nature; natural|n|ชอบธรรมชาติ|I love nature.|We hike to spend time in _.
744|ซ้ำ|sám|to repeat; again|v|พูดซ้ำอีกครั้ง|Say it again.|I didn’t hear you. Could you _ that?
436|ชมพู|||adj|แท็กซี่สีชมพู|A pink taxi.|Mix red and white to make _.
746|เรียบร้อย|||adj|เรียบร้อยแล้วครับ|All done.|Fold the towels so they look _.
470|วันเกิด|wan-kə̀ət|birthday|n|สุขสันต์วันเกิด|Happy birthday!|Blow out the candles. It’s your _!
438|เทา|||adj|ฟ้าสีเทา ฝนจะตก|Grey sky, rain's coming.|The storm clouds look _.
457|กรุณา|||adv|กรุณาถอดรองเท้า|Please remove your shoes.|A formal sign reads “_ keep quiet.”
751|ระบบ|rá-bòp|system|n|ระบบล่ม|The system is down.|The booking _ is offline.
443|หัวเราะ|hǔa-rɔ́|to laugh|v|หัวเราะจนท้องแข็ง|Laughing till my stomach hurts.|That joke made us _.
444|ร้องไห้|rɔ́ɔng-hâi|to cry|v|อย่าร้องไห้|Don't cry.|Peeling onions makes me _.
446|โกรธ|||adj|อย่าโกรธนะ|Don't be angry.|He slammed the door. He’s _.
496|อาย|||adj|ไม่ต้องอาย|Don't be shy.|He blushes around strangers. He’s _.
447|กังวล|kang-won|worried; anxious|adj|ไม่ต้องกังวล|No need to worry.|She’s late and I’m getting _.
480|ยาย|||n|ไปเยี่ยมยายที่อีสาน|Visiting Grandma in Isan.|My mother’s mother is my _.
757|รัฐบาล|rát-thà-baan|government|n|รัฐบาลใหม่|A new government.|The elected _ announced a new policy.
448|เครียด|khrîat|stressed|adj|งานเยอะ เครียดมาก|So much work, so stressed.|Three deadlines today. I feel _.
758|กฎหมาย|kòt-mǎai|law|n|ผิดกฎหมาย|Illegal.|Parliament passed a new _.
449|สบายใจ|sà-baai-jai|at ease; relieved|adj|ตามสบายใจ|Whatever you're comfortable with.|I found my passport. I’m so _.
450|เหงา|||adj|อยู่คนเดียวเหงา|It's lonely living alone.|I miss company. I feel _.
760|สังคม|sǎng-khom|society|n|โซเชียลมีเดียหรือสังคมออนไลน์|Social media, or online society.|People living together form a _.
533|กระเป๋า|||n|กระเป๋าหาย|My bag is lost.|Pack clothes in your travel _.
697|ใส|sǎi|clear; transparent|adj|น้ำทะเลใสมาก|The sea is crystal clear.|I can see the bottom. The water is _.
468|วันเสาร์|||n|วันเสาร์ไปตลาดนัด|On Saturday I go to the market.|The day before Sunday is _.
452|สระ|sà-rà|vowel|n|สระว่ายน้ำ|Swimming pool.|In English, A is a _.
453|พจนานุกรม|phót-jà-naa-nú-krom|dictionary|n|เปิดพจนานุกรม|Look it up in the dictionary.|Check the spelling in a _.
455|ห้องเรียน|||n|ห้องเรียนเงียบ|The classroom is quiet.|Pupils enter the _ for class.
815|เอง|||pronoun|ทำเองได้|I can do it myself.|I can fix it by _.
458|รบกวน|róp-kuan|to bother; could I trouble you|v|รบกวนหน่อยนะครับ|Sorry to bother you.|_ to open the door for me?
475|ช้อน|||n|ขอช้อนส้อมหน่อย|Could I have a spoon and fork?|Stir the tea with a _.
459|ด้วยความยินดี|dûai-khwaam-yin-dii|with pleasure|phrase|ด้วยความยินดีครับ|It's my pleasure.|“Can you help?” Reply warmly. “_!”
460|โชคร้าย|chôok-ráai|bad luck; unlucky|adj|โชคร้ายจัง|What bad luck.|Two flat tyres in one day. What _!
527|ป้า|||n|ป้าครับ อันนี้เท่าไหร่|Auntie, how much is this?|My mother’s older sister is my _.
466|วันพฤหัส|||n|วันพฤหัสว่างไหม|Are you free on Thursday?|The day after Wednesday is _.
776|หนุ่ม|nùm|young man|n|หนุ่มคนนั้นเป็นใคร|Who's that young guy?|The boy grew into a _.
467|วันศุกร์|||n|วันศุกร์ไปเที่ยวกัน|Let's go out on Friday.|The workweek ends on _.
777|แก่|||adj|ยังไม่แก่เลย|You're not old at all.|At ninety, he calls himself an _ man.
794|วาง|||v|วางไว้ตรงนี้|Put it here.|Please _ the vase on the shelf.
469|วันอาทิตย์|||n|วันอาทิตย์พักผ่อน|Sunday is for resting.|The day before Monday is _.
844|นำ|nam|to lead; to bring|v|ไกด์นำเที่ยว|A tour guide.|The guide will _ the tour.
780|ผิว|||n|ผิวไหม้แดด|Sunburnt skin.|The sun warmed my bare _.
471|อิ่ม|||adj|อิ่มแล้ว ขอบคุณ|I'm full, thank you.|No more food. I’m _.
831|ชน|chon|to crash; to bump|v|รถชนกัน|The cars collided.|Careful not to _ into the post.
962|ไฟ|||n|ปิดไฟด้วย|Turn off the light, please.|The camp _ keeps us warm.
473|ชาม|||n|ก๋วยเตี๋ยวสองชาม|Two bowls of noodle soup.|Serve soup in a deep _.
490|พระอาทิตย์|phrá-aa-thít|sun|n|พระอาทิตย์ตกสวยมาก|The sunset is beautiful.|The _ rises in the east.
832|เดินทาง|dəən-thaang|to travel; journey|v|เดินทางปลอดภัยนะ|Have a safe trip.|I love to _ by train.
673|สด|sòt|fresh; raw; live|adj|อาหารทะเลสดๆ|Really fresh seafood.|This fish was caught today. It’s _.
477|แฟน|||n|มีแฟนหรือยัง|Are you seeing anyone?|I’m dating her. She’s my _.
478|ปู่|||n|ปู่อายุแปดสิบ|Grandpa is eighty.|My father’s father is my _.
806|ภาค|phâak|region; part|n|ภาคอีสาน|The northeast region.|We toured the northern _ of the country.
793|สร้าง|||v|สร้างบ้านใหม่|Build a new house.|We want to _ a house here.
843|ตาม|||v|ตามมาเลย|Follow me.|I know the way. _ me.
487|เมฆ|||n|เมฆเยอะ|It's cloudy.|A white _ hides the sun.
504|ของฝาก|khɔ̌ɔng-fàak|souvenir; gift from a trip|n|ซื้อของฝากให้ที่ทำงาน|Buy souvenirs for the office.|I brought back a _ from Japan.
489|พระจันทร์|phrá-jan|moon|n|คืนนี้พระจันทร์เต็มดวง|Tonight is a full moon.|Tonight there’s a full _.
508|งานเลี้ยง|ngaan-líang|party|n|มางานเลี้ยงนะ|Come to the party.|We’re hosting a birthday _.
804|เป้าหมาย|pâo-mǎai|goal; target|n|เป้าหมายปีนี้คือพูดไทยคล่อง|This year's goal is to speak Thai fluently.|Remembering all the words is my _.
497|ภูมิใจ|||adj|ภูมิใจในตัวคุณ|I'm proud of you.|She won the race. I’m _ of her.
807|จังหวัด|jang-wàt|province|n|มาจากจังหวัดอะไร|Which province are you from?|Which Thai _ do you live in?
842|เลิก|lə̂ək|to quit; to finish; to break up|v|เลิกงานกี่โมง|What time do you finish work?|He decided to _ his job.
501|คะแนน|khá-nɛɛn|score; points|n|ได้คะแนนเต็ม|Got full marks.|What’s the _ at halftime?
502|การ์ด|káat|card (greeting)|n|เขียนการ์ดวันเกิด|Write a birthday card.|Send Grandma a birthday _.
812|แบบ|||n|ชอบแบบนี้|I like this kind.|Which _ of haircut would you like?
503|ของขวัญ|khɔ̌ɔng-khwǎn|gift; present|n|ซื้อของขวัญให้เพื่อน|Buy a present for a friend.|Unwrap your Christmas _.
845|แนะนำ|||v|แนะนำเมนูหน่อย|What do you recommend?|Can you _ a good local café?
829|ปลอดภัย|plɔ̀ɔt-phai|safe|adj|ที่นี่ปลอดภัยไหม|Is it safe here?|Is the path _ to walk on?
521|ส้อม|||n|ใช้ส้อมดันข้าวใส่ช้อน|Use the fork to push rice onto the spoon.|Put the knife beside the _.
814|ประมาณ|||adv|ประมาณสิบนาที|About ten minutes.|It takes _ ten minutes, give or take.
505|ลดราคา|lót-raa-khaa|on sale; to discount|v|ลดราคาห้าสิบเปอร์เซ็นต์|Fifty percent off.|The price dropped. These shoes are _.
507|ฉลอง|chà-lɔ̌ɔng|to celebrate|v|ฉลองวันเกิด|Celebrate a birthday.|Let’s _ your promotion.
510|ไชโย|chai-yoo|hooray; cheers|interjection|ไชโย ชนะแล้ว|Hooray, we won!|Our team won! _!
904|เพลง|phleeng|song; music|n|เพลงลูกทุ่ง|Thai country music.|I know the lyrics to this _.
548|ฟรี|frii|free (of charge)|adj|ไวไฟฟรี|Free Wi-Fi.|Admission costs nothing. It’s _.
532|ตั๋ว|||n|ซื้อตั๋วไปกลับ|Buy a return ticket.|Buy a _ for the train.
516|วันหยุด|wan-yùt|holiday; day off|n|วันหยุดยาว|A long weekend.|No work tomorrow. It’s my _.
517|ปีหน้า|pii-nâa|next year|n|ปีหน้าจะมาอีก|I'll come again next year.|This year ends soon. See you _.
534|หนังสือเดินทาง|nǎng-sʉ̌ʉ-dəən-thaang|passport|n|อย่าลืมหนังสือเดินทาง|Don't forget your passport.|Show your _ at immigration.
876|หาย|||v|หายป่วยแล้ว|I've recovered.|The magician makes a coin _.
518|ที่แล้ว|thîi-lɛ́ɛw|last (week, month, year)|adj|อาทิตย์ที่แล้วไปภูเก็ต|Last week I went to Phuket.|I moved here _ month.
535|เที่ยวบิน|thîaw-bin|flight|n|เที่ยวบินกี่โมง|What time is the flight?|My _ boards at gate six.
519|เร็วๆ นี้|rew-rew-níi|soon|adv|เจอกันเร็วๆ นี้|See you soon.|The train is approaching. It’ll arrive _.
536|ดอกไม้|||n|ซื้อดอกไม้ให้แม่|Buy flowers for Mum.|Pick a jasmine _ for the vase.
830|อันตราย|||adj|ขับเร็วอันตราย|Driving fast is dangerous.|That cliff edge is _.
945|หนัง|nǎng|film; leather; skin|n|ไปดูหนังกัน|Let's go to the cinema.|We watched a new _ at the cinema.
538|หญ้า|yâa|grass|n|ห้ามเหยียบหญ้า|Keep off the grass.|Mow the _ on the lawn.
522|ตะเกียบ|||n|กินก๋วยเตี๋ยวด้วยตะเกียบ|Eat noodles with chopsticks.|Pick up noodles with _.
523|ห้องครัว|||n|แม่อยู่ในห้องครัว|Mum's in the kitchen.|We cook in the _.
574|ข้าวเหนียว|||n|ข้าวเหนียวหนึ่งห่อ|One pack of sticky rice.|Mango pairs well with _.
526|ลุง|||n|ลุงขายก๋วยเตี๋ยว|The old man sells noodles.|My father’s older brother is my _.
529|หลาน|||n|หลานน่ารักมาก|My niece is so cute.|My daughter’s child is my _.
531|แผนที่|||n|ดูแผนที่ในมือถือ|Check the map on your phone.|Follow the route on the _.
892|ห้าม|||v|ห้ามสูบบุหรี่|No smoking.|The sign says “_ park here.”
552|ไซส์|sái|size|n|มีไซส์ใหญ่กว่านี้ไหม|Do you have a bigger size?|Do you have my shoe _?
553|ตลาดนัด|tà-làat-nát|weekly or pop-up market|n|ตลาดนัดจตุจักร|Chatuchak weekend market.|Every Sunday the square becomes a _.
586|หมา|||n|ระวังหมากัด|Beware of the dog.|The _ barks at the gate.
554|เซเว่น|see-wên|7-Eleven|n|แวะเซเว่นแป๊บนึง|Quick stop at 7-Eleven.|The convenience store sign reads 7 and Eleven. Say _.
539|หิน|hǐn|stone; rock|n|ระวังหินลื่น|Watch out, the rocks are slippery.|Skip a flat _ across the pond.
540|ทราย|||n|ทรายขาวน้ำใส|White sand and clear water.|My shoes are full of beach _.
866|ประจำ|prà-jam|regular; routine|adj|ร้านประจำ|My usual place.|The morning run is my _ exercise.
851|สำเร็จ|sǎm-rèt|successful; achieved|adj|ขอให้ประสบความสำเร็จ|Wishing you success.|The plan worked. Our project was _.
852|โอกาส|||n|ขอบคุณที่ให้โอกาส|Thank you for the opportunity.|Give me one more _ to try.
853|ปัญหา|||n|ไม่มีปัญหา|No problem.|The ticket won’t scan. There’s a _.
854|วิธี|||n|วิธีทำง่ายๆ|An easy way to make it.|What _ do you use to study?
855|ตัวอย่าง|||n|ยกตัวอย่างหน่อย|Give me an example.|Show me one _ of this word in use.
551|ต่อราคา|tɔ̀ɔ-raa-khaa|to bargain|v|ต่อราคาได้ไหม|Can I bargain?|Can I _ for a lower price?
555|ร้านค้า|ráan-kháa|shop; store|n|ร้านค้าปิดหมดแล้ว|The shops are all closed.|The corner _ sells batteries.
881|เหนือ|nʉ̌a|north; above|n|ภาคเหนือหนาวกว่า|The north is colder.|Travel up the map towards the _.
556|สู้ๆ|sûu-sûu|keep going; you can do it|phrase|สู้ๆ นะ|You've got this!|Your friend is on the final lap. Shout “_!”
915|เลี้ยง|líang|to treat; to raise; to feed|v|วันนี้ฉันเลี้ยงเอง|Today's my treat.|It’s my turn to _ you to lunch.
867|บางที|baang-thii|sometimes; perhaps|adv|บางทีเขาอาจจะลืม|Perhaps he forgot.|Not always, but _ I take the ferry.
869|ตลอด|tà-lɔ̀ɔt|all the time; throughout|adv|เปิดตลอดยี่สิบสี่ชั่วโมง|Open around the clock.|That music plays here _.
905|ตั้ง|tâng|to set up; to place|v|ตั้งนาฬิกาปลุก|Set an alarm.|Please _ the alarm for six.
581|จอง|jɔɔng|to book; to reserve|v|จองโต๊ะสองที่|Book a table for two.|Can I _ a table for two?
598|นิดเดียว|nít-diaw|just a little|adv|ขอนิดเดียว|Just a tiny bit.|No big serving. _ will do.
615|ด้วยกัน|dûai-kan|together|adv|กินข้าวด้วยกันไหม|Shall we eat together?|Let’s travel _.
566|ตรงเวลา|trong-wee-laa|on time|adv|รถไฟมาตรงเวลา|The train came on time.|The train arrived exactly _.
568|เดี๋ยวนี้|dǐaw-níi|right now; these days|adv|เดี๋ยวนี้ไม่ค่อยว่าง|I'm not very free these days.|Can you talk _?
910|บ้าง|||particle|มีอะไรบ้าง|What is there?|Do you have _ questions?
569|สมัยก่อน|sà-mǎi-kɔ̀ɔn|in the old days|adv|สมัยก่อนไม่มีมือถือ|In the old days there were no mobile phones.|_ people sent letters more often.
750|เท่|thêe|cool; stylish|adj|แต่งตัวเท่|Dressed stylishly.|Your sunglasses look really _.
572|ทอน|||v|ไม่ต้องทอน|Keep the change.|Can you _ for a large note?
898|รู้สึก|||v|รู้สึกดีขึ้นไหม|Are you feeling better?|How do you _ today?
575|ข้าวสวย|khâaw-sǔai|steamed rice|n|ข้าวสวยเพิ่มหนึ่งจาน|One more plate of rice.|I want plain _ with my curry.
967|รูป|||n|ถ่ายรูปให้หน่อยได้ไหม|Could you take a photo for me?|Take a _ with your camera.
903|พิมพ์|phim|to type; to print|v|พิมพ์ภาษาไทยไม่เป็น|I can't type in Thai.|Use the keyboard to _ a reply.
890|สัญญา|sǎn-yaa|to promise; contract|v|สัญญานะ|Promise?|Both parties signed the _.
893|อนุญาต|à-nú-yâat|to allow; permission|v|ไม่อนุญาตให้ถ่ายรูป|Photography not allowed.|Do you _ pets in this hotel?
602|แถม|thɛ̌ɛm|to throw in for free|v|ซื้อสองแถมหนึ่ง|Buy two, get one free.|You’re buying two. Ask the seller to _ a third as a bonus.
897|ความรู้สึก|khwaam-rúu-sʉ̀k|feeling|n|เข้าใจความรู้สึก|I understand how you feel.|I have a strange _ about this.
589|ลิง|||n|ระวังลิงขโมยของ|Watch out, the monkeys steal things.|The _ swings between the branches.
590|งู|||n|งูเห่า|Cobra.|The _ slithers through grass.
901|ข่าว|khàaw|news|n|ดูข่าวตอนเย็น|Watch the evening news.|What’s happening? Turn on the _.
902|หนังสือพิมพ์|nǎng-sʉ̌ʉ-phim|newspaper|n|อ่านหนังสือพิมพ์ทุกเช้า|Read the newspaper every morning.|Read today’s printed _.
594|ดึง|||v|ดึงประตู|Pull the door.|The door says to _ it towards you.
595|ผลัก|||v|ผลักเข้า|Push to enter.|Move the door away from you. _.
596|ยิ่งใหญ่|yîng-yài|great; grand|adj|งานยิ่งใหญ่|A grand event.|The palace has a _ entrance.
925|ต่างประเทศ|tàang-prà-thêet|abroad; foreign|n|เคยไปต่างประเทศไหม|Have you been abroad?|I want to study _ for a year.
601|แม่ค้า|mɛ̂ɛ-kháa|market vendor (woman)|n|แม่ค้าใจดีแถมให้|The kind vendor threw in an extra.|The woman selling mangoes is a _.
619|นาฬิกา|||n|นาฬิกาเดินช้า|The clock is slow.|Check your wrist _ for the time.
603|คุ้ม|khúm|worth it; good value|adj|ราคานี้คุ้มมาก|Great value at this price.|A two-hour wait? The view was _!
604|ประหยัด|prà-yàt|to save; thrifty|v|ประหยัดเงิน|Save money.|Take the bus to _ money.
622|ซุป|súp|soup|n|ซุปร้อนๆ|Piping hot soup.|Eat the hot _ with a spoon.
610|เฉยๆ|chə̌əi-chə̌əi|so-so; just because|adv|ถามเฉยๆ|Just asking.|“How was it?” I shrug. “_.”
616|มกราคม|||n|มกราคมอากาศเย็นสบาย|January weather is pleasantly cool.|The year starts in _.
617|เมษายน|||n|สงกรานต์อยู่ในเดือนเมษายน|Songkran is in April.|Songkran falls in _.
699|แข็ง|khɛ̌ng|hard; stiff|adj|เนื้อแข็งไป|The meat's too tough.|This mattress feels like stone. It’s _.
863|สิ|||particle|นั่งสิ|Sit down, go on.|Encourage a friend to try it. “ลองดู_”
618|ธันวาคม|||n|ธันวาคมเป็นหน้าหนาว|December is the cool season.|Christmas falls in _.
930|ปลูก|plùuk|to plant; to grow|v|ปลูกต้นไม้|Plant a tree.|I want to _ vegetables in the garden.
621|กะเพรา|||n|ผัดกะเพราหมูสับไข่ดาว|Stir-fried minced pork with holy basil and a fried egg.|Thai pad kra pao uses _.
638|ยุง|||n|ยุงกัดเต็มขา|Mosquito bites all over my legs.|A tiny _ buzzed and bit me.
625|มังสวิรัติ|mang-sà-wí-rát|vegetarian|adj|มีอาหารมังสวิรัติไหม|Do you have vegetarian food?|I don’t eat meat. I’m _.
935|สนใจ|sǒn-jai|to be interested|v|สนใจเรียนภาษาลาว|I'm interested in learning Lao.|The course looks exciting. I’m starting to _ in joining.
936|ตั้งใจ|tâng-jai|to intend; to concentrate|v|ตั้งใจเรียน|Study hard.|My plan is clear. I _ to train every morning.
937|สงสัย|||v|สงสัยฝนจะตก|Looks like it's going to rain.|I _ why the shop is closed.
645|ยืม|yʉʉm|to borrow|v|ขอยืมร่มหน่อย|Can I borrow an umbrella?|May I _ your pen and return it later?
629|เจ้านาย|||n|เจ้านายใจดี|My boss is nice.|My _ approved my leave.
630|ลูกค้า|||n|ลูกค้าเยอะวันนี้|Lots of customers today.|The cashier serves the next _.
647|ดีกว่า|dii-kwàa|better|phrase|ไปพรุ่งนี้ดีกว่า|Better to go tomorrow.|My cold is gone. I feel _.
941|สงบ|sà-ngòp|peaceful; calm|adj|วัดนี้สงบมาก|This temple is very peaceful.|The lake is still and _.
632|สี่แยก|sìi-yɛ̂ɛk|crossroads|n|ถึงสี่แยกแล้วเลี้ยวซ้าย|At the crossroads, turn left.|Four roads meet at the _.
634|ลิฟต์|líp|lift; elevator|n|ขึ้นลิฟต์ไปชั้นสิบ|Take the lift to the tenth floor.|Press the button to call the _.
684|แวะ|wɛ́|to stop by; to drop in|v|แวะซื้อกาแฟก่อน|Let's stop for coffee first.|I’ll _ your flat on my way home.
635|บันได|ban-dai|stairs; ladder|n|เดินขึ้นบันได|Walk up the stairs.|The lift is broken. Use the _.
636|ม้า|||n|ขี่ม้าที่ชายหาด|Horse riding on the beach.|A rider puts a saddle on a _.
637|วัว|||n|วัวกินหญ้า|The cows are grazing.|A _ gives milk and says moo.
654|โปรแกรม|proo-krɛɛm|program; software|n|ใช้โปรแกรมอะไร|What software do you use?|Install this _ on the computer.
640|เสือ|||n|เสือหลับอยู่|The tiger is asleep.|That striped big cat is a _.
969|ทิ้ง|||v|อย่าทิ้งขยะ|Don't litter.|Don’t _ the receipt yet.
970|สะอาด|||adj|ห้องสะอาดมาก|The room is very clean.|I just washed it. It’s _.
661|คนเดียว|khon-diaw|alone; by oneself|adv|มาคนเดียวเหรอ|You came alone?|No one came with me. I’m _.
954|ใกล้ชิด|klâi-chít|close (relationship)|adj|เพื่อนใกล้ชิด|A close friend.|We’ve known each other for years. We’re _.
650|เท่ากัน|thâo-kan|equal; the same amount|adv|ราคาเท่ากัน|The same price.|Both tickets cost an _ amount.
976|รีบ|||v|ไม่ต้องรีบ|No need to rush.|We’re late. We must _.
700|คม|khom|sharp|adj|มีดคมมาก|The knife is very sharp.|Careful of the _ edge of the paper.
651|หนี้|nîi|debt|n|ใช้หนี้หมดแล้ว|I've paid off the debt.|I borrowed money. Now I owe a _.
722|กลับบ้าน|klàp-bâan|to go home; takeaway|phrase|เอากลับบ้านครับ|To go, please.|Eating here? No, it’s for _.
659|สุดยอด|sùt-yɔ̂ɔt|awesome; the best|adj|อาหารสุดยอดมาก|The food is amazing.|That was amazing. Absolutely _!
660|เข้มข้น|khêm-khôn|rich; concentrated; intense|adj|กาแฟเข้มข้น|Strong coffee.|I like my coffee dark and _.
693|ไหว้|wâi|to wai; to greet with palms together|v|ไหว้พระ|Pay respect to the Buddha.|Press your palms together to _ politely.
762|ที่นี่|||adv|ที่นี่สวยมาก|It's beautiful here.|Come _ and sit beside me.
664|บางครั้ง|baang-khráng|sometimes|adv|บางครั้งก็ทำอาหารเอง|Sometimes I cook for myself.|Not every day. Just _.
978|แน่นอน|nɛ̂ɛ-nɔɔn|definitely; of course|adv|ไปแน่นอน|I'll definitely go.|Will you be there? Yes, _!
671|หอม|hɔ̌ɔm|fragrant; to kiss (sniff)|adj|ข้าวหอมมะลิ|Jasmine rice.|Jasmine smells sweet and _.
672|เหม็น|měn|smelly|adj|ทุเรียนเหม็นแต่อร่อย|Durian stinks but tastes great.|Those old socks are _.
689|อุ่น|ùn|warm|adj|อุ่นอาหารในไมโครเวฟ|Warm the food in the microwave.|The bath is neither hot nor cold. It’s _.
690|เปียก|pìak|wet|adj|เปียกหมดเลย|I'm soaked.|My socks got _ in the rain.
983|ศิลปะ|sǐn-lá-pà|art|n|ฉันชอบศิลปะ|I like art.|Painting is a form of _.
674|สุก|sùk|cooked; ripe|adj|มะม่วงสุกแล้ว|The mango is ripe.|The bananas are yellow and _.
984|ประวัติศาสตร์|prà-wàt-tì-sàat|history|n|ชอบประวัติศาสตร์ไทย|I love Thai history.|We study the past in _ class.
675|รสชาติ|rót-châat|taste; flavour|n|รสชาติเป็นยังไง|How does it taste?|What _ of ice cream is that?
692|เติม|təəm|to top up; to add|v|เติมเงินมือถือ|Top up my phone credit.|My phone credit ran out. I need to _.
985|วัฒนธรรม|wát-thá-ná-tham|culture|n|เรียนรู้วัฒนธรรมไทย|Learn about Thai culture.|Food and music are part of local _.
676|แขก|khɛ̀ɛk|guest|n|วันนี้มีแขกมาบ้าน|We have guests at home today.|We made a bed for our overnight _.
986|ศาสนา|sàat-sà-nǎa|religion|n|นับถือศาสนาพุทธ|Buddhist by religion.|Buddhism is a _.
677|เพื่อนบ้าน|||n|เพื่อนบ้านใจดี|The neighbours are nice.|The person living next door is my _.
711|เดี๋ยว|||adv|เดี๋ยวมานะ|Be right back.|I’ll be there _. Just finishing breakfast.
988|ดังนั้น|dang-nán|therefore; so|conjunction|ดังนั้นเราต้องรีบ|So we have to hurry.|It rained. _ the match was cancelled.
680|นามสกุล|naam-sà-kun|surname|n|นามสกุลยาวมาก|The surname is really long.|Your family name is your _.
990|อย่างไรก็ตาม|yàang-rai-kɔ̂-taam|however|conjunction|อย่างไรก็ตาม ขอบคุณมาก|However, thank you very much.|I wanted to stay. _, I had to leave.
681|ท่าเรือ|thâa-rʉa|pier; port|n|รอเรือที่ท่าเรือ|Wait for the boat at the pier.|Catch the river ferry at the _.
698|นุ่ม|nûm|soft|adj|ขนมปังนุ่ม|Soft bread.|The cushion is nice and _.
991|นอกจากนี้|nɔ̂ɔk-jàak-níi|besides; moreover|conjunction|นอกจากนี้ยังถูกด้วย|Besides, it's cheap too.|The room is spacious. _, it’s cheap.
682|ปั๊มน้ำมัน|pám-náam-man|petrol station|n|แวะปั๊มน้ำมันหน่อย|Let's stop at a petrol station.|Fill up at the next _.
718|หลับ|làp|to be asleep; to close (eyes)|v|หลับฝันดีนะ|Sleep well and sweet dreams.|The baby seems to _. Keep quiet.
687|น้ำท่วม|náam-thûam|flood|n|ฝนตกหนักน้ำท่วมถนน|Heavy rain flooded the roads.|Water filled the streets during the _.
997|เช่น|||preposition|ผลไม้ไทย เช่น มะม่วง ทุเรียน|Thai fruits such as mango and durian.|We sell fruit _ apples and pears.
688|ฟ้าร้อง|fáa-rɔ́ɔng|thunder|n|ฟ้าร้องเสียงดัง|Loud thunder.|Lightning flashed. Then we heard _.
721|ห่อ|hɔ̀ɔ|to wrap; pack (classifier)|v|ห่อกลับบ้าน|To take away.|The gift paper is ready. Could you _ this present?
725|ขวด|||n|น้ำสองขวด|Two bottles of water.|One _ of sparkling water, please.
695|เข้าใจผิด|khâo-jai-phìt|to misunderstand|v|ขอโทษ เข้าใจผิด|Sorry, I misunderstood.|Speak clearly so I don’t _ you.
696|สดใส|sòt-sǎi|bright; cheerful|adj|ยิ้มสดใส|A bright smile.|Her smile is bright and _.
717|ตื่น|||v|ตื่นกี่โมง|What time do you get up?|My alarm helps me _ at six.
703|ลบ|lóp|to delete; minus|v|ลบรูปนี้ด้วย|Please delete this photo.|Select unwanted photos and press _.
770|ทุกวัน|thúk-wan|every day|adv|ออกกำลังกายทุกวัน|I exercise every day.|I train on all seven days. That’s _.
708|สาธารณะ|sǎa-thaa-rá-ná|public|adj|ห้องน้ำสาธารณะ|Public toilet.|Anyone can visit this _ park.
710|ธง|thong|flag|n|ธงชาติไทย|The Thai flag.|Raise the national _ up the pole.
731|หลงทาง|lǒng-thaang|to get lost|v|ขอโทษ ผมหลงทาง|Excuse me, I'm lost.|Without a map we might _.
797|ใจดี|||adj|คุณใจดีมาก|You're very kind.|He helped a stranger. That was _.
719|ฤดู|||n|ไทยมีสามฤดู|Thailand has three seasons.|Spring is my favourite _.
916|หาร|hǎan|to divide; split the bill|v|หารกันนะ|Let's split it.|Let’s _ the bill equally.
720|หน้าฝน|nâa-fǒn|rainy season|n|หน้าฝนต้องพกร่ม|In the rainy season you need an umbrella.|I carry an umbrella throughout the _.
723|ทาน|||v|ทานข้าวด้วยกันไหมครับ|Would you like to eat together?|At a formal dinner, politely invite the guests to _.
724|หิวน้ำ|hǐw-náam|thirsty|adj|หิวน้ำมาก|I'm really thirsty.|I need water. I’m _.
728|โสด|sòot|single|adj|ยังโสดอยู่|I'm still single.|I’m not dating anyone. I’m _.
734|ถึงแล้ว|thʉ̌ng-lɛ́ɛw|we're here; I've arrived|phrase|ถึงแล้วโทรมานะ|Call me when you get there.|The car pulls up. Tell your friend “_!”
735|ทางออก|||n|ทางออกที่สามอยู่ไหน|Where's exit 3?|Leave through the rear _.
785|รถติด|rót-tìt|traffic jam|phrase|ขอโทษ รถติดมาก|Sorry, the traffic was awful.|Cars aren’t moving. We’re in a _.
736|แห้ง|hɛ̂ɛng|dry|adj|ผ้าแห้งแล้ว|The washing is dry.|Hang your wet clothes out to _.
738|ทะเลสาบ|thá-lee-sàap|lake|n|ปั่นจักรยานรอบทะเลสาบ|Cycling around the lake.|The still water is surrounded by land. It’s a _.
739|น้ำตก|||n|เล่นน้ำที่น้ำตก|Swim at the waterfall.|Water pours over a cliff at the _.
740|ถ้ำ|thâm|cave|n|ถ้ำนี้มืดมาก|This cave is very dark.|Bats sleep inside the _.
742|สะกด|sà-kòt|to spell|v|สะกดยังไง|How do you spell it?|How do you _ your surname?
743|ออกเสียง|ɔ̀ɔk-sǐang|to pronounce|v|ออกเสียงคำนี้ยังไง|How do you pronounce this word?|Show me how to _ this word aloud.
761|นั่น|||pronoun|นั่นอะไร|What's that?|Point to a boat in the distance. “_ is ours.”
747|ยอดเยี่ยม|yɔ̂ɔt-yîam|excellent|adj|ยอดเยี่ยมมาก|Excellent!|Top marks. Your work is _!
748|แย่|yɛ̂ɛ|bad; awful|adj|แย่แล้ว ลืมกระเป๋า|Oh no, I forgot my bag.|The food was cold. What an _ meal!
749|เก๋|kěe|chic; cool|adj|ร้านกาแฟเก๋ๆ|A trendy café.|The new café looks fashionably _.
766|หน้าหนาว|nâa-nǎaw|cool season|n|หน้าหนาวเที่ยวเหนือดี|The cool season is good for visiting the north.|The hottest months are over. Welcome the _.
783|ป้าย|||n|ลงป้ายหน้า|Get off at the next stop.|Read the street _ to find the address.
768|แป๊บนึง|pɛ́p-nʉng|just a moment|phrase|รอแป๊บนึงนะ|Wait just a sec.|Ask a caller to wait “_” politely.
834|เชียงใหม่|chiang-mài|Chiang Mai|n|เชียงใหม่อากาศดี|Chiang Mai has nice weather.|We’re flying north to the city of Doi Suthep. _.
769|สักครู่|||adv|กรุณารอสักครู่|Please wait a moment.|I’ll be back in _ after getting my keys.
819|ทัน|than|in time|adj|ไปทันไหม|Will we make it in time?|We arrived just _ to catch the boat.
754|ไฟดับ|fai-dàp|power cut|n|ไฟดับทั้งซอย|The whole street's lost power.|All the lights went out during a _.
755|ลายเซ็น|laai-sen|signature|n|ขอลายเซ็นหน่อยครับ|May I have your signature?|Sign your name here. We need your _.
775|ปิ้ง|pîng|to grill; to toast|v|หมูปิ้งห้าไม้|Five sticks of grilled pork.|Use the toaster to _ the bread.
759|สิทธิ์|sìt|right; entitlement|n|มีสิทธิ์ใช้ฟรี|Entitled to use it for free.|Everyone has a _ to speak.
778|นวด|nûat|massage|v|นวดเท้าชั่วโมงละเท่าไหร่|How much is a foot massage per hour?|Book a Thai _ at the spa.
880|ลาว|||n|ภาษาลาวกับภาษาไทยคล้ายกัน|Lao and Thai are similar.|Vientiane is the capital of _.
767|วินาที|wí-naa-thii|second (time)|n|แป๊บเดียว ไม่กี่วินาที|Just a sec, only a few seconds.|A minute contains sixty units. Name one _.
818|นัด|nát|appointment; to arrange to meet|n|มีนัดกับหมอ|I have a doctor's appointment.|I have a ten o’clock _ with my tutor.
771|ถุง|||n|ไม่เอาถุงครับ|No bag, thanks.|Could I have a paper _ for these books?
772|หลอด|lɔ̀ɔt|straw; tube|n|ขอหลอดด้วย|A straw too, please.|Sip your juice through a _.
773|ร้านอาหาร|||n|แนะนำร้านอาหารแถวนี้หน่อย|Could you recommend a restaurant around here?|We reserved a table at an Italian _.
774|เชฟ|chéep|chef|n|เชฟแนะนำอะไร|What does the chef recommend?|The head cook is the _.
779|เลือด|||n|เลือดออก|It's bleeding.|A donor gives _ at the hospital.
781|ทางเข้า|||n|ทางเข้าอยู่ด้านหลัง|The entrance is at the back.|Enter the museum at the main _.
782|ห้ามเข้า|hâam-khâo|no entry|phrase|ป้ายเขียนว่าห้ามเข้า|The sign says no entry.|A red sign tells drivers “_”.
865|ไง|ngai|how; hey (casual)|particle|เป็นไงบ้าง|How's it going?|Ask casually how to get there. “ไปยัง_”
784|ด่วน|dùan|urgent; express|adj|ทางด่วน|Expressway.|The letter must arrive today. It’s _.
835|อีสาน|ii-sǎan|Isan (northeast Thailand)|n|คนอีสานพูดภาษาลาว|People in Isan speak Lao.|The northeast of Thailand is called _.
786|ทุ่งนา|thûng-naa|rice field|n|ทุ่งนาเขียวขจี|Lush green rice fields.|Farmers grow rice in a flooded _.
820|ช่วงนี้|chûang-níi|lately; these days|adv|ช่วงนี้ยุ่งมาก|I'm really busy lately.|I’ve been training a lot _.
805|คล่อง|khlɔ̂ng|fluent; nimble|adj|พูดไทยคล่องมาก|You speak Thai very fluently.|She speaks _ Thai.
789|ใบไม้|bai-máai|leaf|n|ใบไม้ร่วง|Falling leaves.|A single _ fell from the tree.
790|ผีเสื้อ|phǐi-sʉ̂a|butterfly|n|ผีเสื้อสวยมาก|A beautiful butterfly.|A caterpillar becomes a _.
824|ขนมปัง|khà-nǒm-pang|bread|n|ขนมปังปิ้งกับกาแฟ|Toast with coffee.|Buy a loaf of _.
792|ซ่อม|sɔ̂ɔm|to repair|v|ร้านซ่อมมือถือ|Phone repair shop.|Take the bicycle to a workshop to _ it.
810|ภาษาอังกฤษ|||n|พูดภาษาอังกฤษได้ไหม|Can you speak English?|Can we switch from Thai to _?
796|ฉลาด|chà-làat|clever; smart|adj|เด็กคนนี้ฉลาดมาก|This kid is really smart.|She solved the riddle in seconds. How _!
798|ใจร้าย|||adj|อย่าใจร้ายนะ|Don't be mean.|Mocking a friend is _.
799|ใจเย็น|jai-yen|calm; patient|adj|ใจเย็นๆ|Calm down.|Stay _ and take your time.
800|ใจร้อน|jai-rɔ́ɔn|impatient; hot-headed|adj|อย่าใจร้อน|Don't be impatient.|He hates waiting and gets angry. He’s _.
801|เอกสาร|èek-kà-sǎan|document|n|เตรียมเอกสารให้ครบ|Have all your documents ready.|Print the _ before the meeting.
802|สำเนา|sǎm-nao|copy (of a document)|n|สำเนาหนังสือเดินทาง|A copy of your passport.|Keep the original. Give me a _.
803|ลงทะเบียน|long-thá-bian|to register|v|ลงทะเบียนที่นี่|Register here.|Fill in this form to _ for class.
837|ปู|||n|ปูผัดผงกะหรี่|Crab stir-fried with curry powder.|The _ walks sideways on the sand.
821|เต้าหู้|tâo-hûu|tofu|n|เต้าหู้ทอด|Fried tofu.|This soy milk curd is called _.
808|บ้านเกิด|bâan-kə̀ət|hometown|n|กลับบ้านเกิดช่วงปีใหม่|Going back to my hometown for New Year.|The town where I grew up is my _.
809|คิดถึงบ้าน|khít-thʉ̌ng-bâan|homesick|phrase|คิดถึงบ้านจัง|I miss home so much.|I miss home. I’m _.
864|เหรอ|||particle|จริงเหรอ|Really?|Sound surprised. Complete “จริง_” to ask “Really?”
816|ปฏิทิน|pà-tì-thin|calendar|n|ดูในปฏิทินก่อน|Let me check the calendar first.|Mark the date on your _.
817|คิว|khiw|queue; booking slot|n|ต่อคิวตรงนี้|Queue here.|Please wait at the back of the _.
822|ข้าวต้ม|khâaw-tôm|rice soup|n|ตอนเช้ากินข้าวต้ม|I have rice soup in the morning.|For breakfast I’d like a bowl of _.
823|บะหมี่|bà-mìi|egg noodles|n|บะหมี่เกี๊ยว|Egg noodles with wontons.|The soup comes with yellow _.
825|เนย|nəəi|butter|n|ขนมปังทาเนย|Bread spread with butter.|Spread _ on the toast.
826|กระดูก|krà-dùuk|bone|n|กระดูกหัก|A broken bone.|The dog buried a _.
828|ประกัน|prà-kan|insurance; guarantee|n|มีประกันสุขภาพไหม|Do you have health insurance?|I bought travel _ for my trip.
833|นักท่องเที่ยว|nák-thɔ̂ng-thîaw|tourist|n|นักท่องเที่ยวเยอะมาก|So many tourists.|A visitor on holiday is a _.
838|หอย|hɔ̌ɔi|shellfish; snail|n|หอยทอด|Fried mussel omelette.|A _ carries a spiral shell.
839|ปลาหมึก|plaa-mʉ̀k|squid|n|ปลาหมึกย่าง|Grilled squid.|The seafood stall serves grilled _ with tentacles.
840|เป็ด|||n|ข้าวหน้าเป็ด|Roast duck on rice.|The _ swims on the pond and quacks.
857|คำศัพท์|kham-sàp|vocabulary|n|เรียนคำศัพท์วันละห้าคำ|Learn five words a day.|Learning new words builds your _.
841|ยกเลิก|yók-lə̂ək|to cancel|v|เที่ยวบินถูกยกเลิก|The flight was cancelled.|I can’t attend. Please _ my booking.
891|ฝาก|fàak|to entrust; to leave with|v|ฝากกระเป๋าไว้ได้ไหม|Can I leave my bag here?|Can I _ my keys with you?
846|เกรงใจ|kreeng-jai|considerate; reluctant to impose|adj|ไม่ต้องเกรงใจ|Don't hold back; help yourself.|I don’t want to impose. I feel _.
847|น้ำใจ|náam-jai|kindness; generosity|n|คนไทยมีน้ำใจ|Thai people are generous.|Thank you for your _ in sharing your lunch.
848|ซื่อสัตย์|sʉ̂ʉ-sàt|honest; loyal|adj|เขาเป็นคนซื่อสัตย์|He's an honest person.|She returned the wallet. She’s _.
849|อดทน|òt-thon|patient; to endure|adj|ต้องอดทน|You have to be patient.|The queue is long. Please be _.
850|เข้มแข็ง|khêm-khɛ̌ng|strong (in spirit)|adj|เข้มแข็งไว้นะ|Stay strong.|Even in hard times, she stays _ in spirit.
871|น้ำเปล่า|||n|น้ำเปล่าไม่เย็น|Room-temperature water.|No soda. Just _ please.
856|สำเนียง|sǎm-niang|accent|n|สำเนียงดีมาก|Great accent.|I recognise your Swedish _.
858|ทบทวน|thóp-thuan|to review; to revise|v|ทบทวนคำศัพท์ทุกคืน|Review vocabulary every night.|Before the exam, _ your notes.
859|เก่งขึ้น|kèng-khʉ̂n|to get better at|phrase|พูดไทยเก่งขึ้นเยอะ|Your Thai has improved a lot.|With practice I’ll _ speaking Thai.
860|ทีละนิด|thii-lá-nít|little by little|adv|เรียนทีละนิด|Learn little by little.|A few words a day. I’m improving _.
862|เถอะ|||particle|กลับบ้านเถอะ|Let's go home.|We’re ready. “ไป_” means let’s go.
896|ความสุข|khwaam-sùk|happiness|n|ความสุขง่ายๆ|Simple happiness.|Seeing my family brings me _.
868|ไม่เคย|mâi-khəəi|never|adv|ไม่เคยกินทุเรียน|I've never eaten durian.|I’ve _ been abroad before.
870|น้ำผลไม้|náam-phǒn-lá-mái|fruit juice|n|น้ำผลไม้ปั่นหนึ่งแก้ว|One fruit smoothie.|They squeeze oranges to make _.
888|ผนัง|phà-nǎng|wall|n|แขวนรูปบนผนัง|Hang a picture on the wall.|Hang the picture on the _.
872|แช่|chɛ̂ɛ|to soak; to chill|v|แช่เย็นไว้|Keep it in the fridge.|Put the drinks on ice to _ them.
873|ตู้เย็น|||n|มีน้ำในตู้เย็น|There's water in the fridge.|Keep the milk in the _.
874|มื้อ|mʉ́ʉ|meal|n|มื้อนี้ผมเลี้ยง|This meal's on me.|Breakfast is the first _ of my day.
907|แต่งตัว|tɛ̀ng-tua|to get dressed|v|แต่งตัวเสร็จหรือยัง|Are you dressed yet?|After my shower I _ for work.
924|ห่วง|||v|เป็นห่วงนะ|I'm worried about you.|I _ you when you travel alone.
875|หายใจ|||v|หายใจลึกๆ|Breathe deeply.|We need air to _.
877|ฟื้น|fʉ́ʉn|to regain consciousness; to recover|v|เขาฟื้นแล้ว|He's come round.|After fainting, he began to _.
878|หน้ากาก|nâa-kàak|face mask|n|ใส่หน้ากากเพราะฝุ่น|Wear a mask because of the dust.|The commuter covers her mouth and nose with a _.
879|วัคซีน|wák-siin|vaccine|n|ฉีดวัคซีนแล้ว|I've had the vaccine.|The clinic has a new flu _.
882|ตะวันออก|tà-wan-ɔ̀ɔk|east|n|ทะเลฝั่งตะวันออก|The east coast.|The sun rises in the _.
883|ตะวันตก|tà-wan-tòk|west|n|ประเทศตะวันตก|Western countries.|The sun sets in the _.
884|ชนบท|chon-ná-bòt|countryside|n|ชอบชีวิตชนบท|I like country life.|Leave the city for the quiet _.
885|แพะ|phɛ́|goat; scapegoat|n|เขาเป็นแพะ|He's the scapegoat.|The animal with horns and a beard is a _.
886|ควาย|||n|ควายไถนา|A buffalo ploughing the field.|The farmer’s _ stands in a muddy rice field.
889|หลังคา|lǎng-khaa|roof|n|หลังคารั่ว|The roof leaks.|Rain is dripping through the _.
906|ปลุก|plùk|to wake (someone)|v|ปลุกตอนหกโมงนะ|Wake me at six.|Remember to _ me before breakfast.
894|เกลียด|||v|เกลียดยุง|I hate mosquitoes.|I can’t stand waiting. I _ it.
895|มีความสุข|||adj|ขอให้มีความสุข|Wishing you happiness.|The holiday made me _.
899|สนุกสนาน|sà-nùk-sà-nǎan|great fun|adj|งานเลี้ยงสนุกสนาน|A really fun party.|We laughed for hours. It was _!
909|ทำความสะอาด|||v|ทำความสะอาดห้องทุกวัน|Clean the room every day.|We need to _ the bathroom.
912|จ้ะ|jâ|yes; sweet polite ending|particle|ได้จ้ะ|Sure, dear.|A child answers sweetly. Complete “ได้_”.
913|ล่ะ|||particle|แล้วคุณล่ะ|And you?|I like tea. _ you?
914|มั้ง|máng|I guess; probably|particle|พรุ่งนี้มั้ง|Tomorrow, I guess.|Will it rain? _ so.
917|เช็คบิล|||phrase|เช็คบิลด้วยครับ|The bill, please.|We’re done eating. Ask the waiter for “_”.
918|ก้อน|kɔ̂ɔn|lump; cube|classifier|น้ำตาลสองก้อน|Two sugar cubes.|One _ of sugar, please.
919|สูตร|sùut|recipe; formula|n|สูตรของคุณยาย|Grandma's recipe.|I need a _ to bake this cake.
920|แผล|phlɛ̌ɛ|wound; cut|n|แผลยังไม่หาย|The cut hasn't healed yet.|A scratch is a small _.
921|ทันตแพทย์|than-tà-phɛ̂ɛt|dentist (formal)|n|นัดทันตแพทย์|A dentist appointment.|I’m seeing a _ about my teeth.
922|แว่นตา|||n|ลืมแว่นตา|I forgot my glasses.|I need my _ to read small print.
923|ตัดผม|tàt-phǒm|to get a haircut|v|อยากตัดผมสั้น|I want a short haircut.|I’m going to the barber to _.
926|ที่พัก|thîi-phák|accommodation|n|หาที่พักใกล้ทะเล|Looking for a place to stay by the sea.|We booked flights but still need _.
927|เช็คอิน|chék-in|to check in|v|เช็คอินได้กี่โมง|What time can I check in?|At the hotel desk we need to _.
928|วีซ่า|wii-sâa|visa|n|ต้องทำวีซ่าไหม|Do I need a visa?|The traveller applies for a tourist _.
929|ด่าน|dàan|checkpoint; border post|n|ด่านตรวจคนเข้าเมือง|Immigration checkpoint.|Cars queue at the border _.
947|ฟุตบอล|fút-bɔɔn|football|n|ดูฟุตบอลคืนนี้|Watching football tonight.|Two teams kick a ball into goals. It’s _.
931|เครื่องซักผ้า|khrʉ̂ang-sák-phâa|washing machine|n|เครื่องซักผ้าหยอดเหรียญ|Coin-operated washing machine.|Load the dirty towels into the _.
949|ว่ายน้ำ|wâai-náam|to swim|v|ว่ายน้ำเป็นไหม|Can you swim?|I learned to _ in the pool.
933|ปลั๊ก|plák|plug; socket|n|ปลั๊กอยู่ตรงไหน|Where's the socket?|Push the _ into the wall socket.
934|ชาร์จ|||v|ขอชาร์จมือถือหน่อย|Could I charge my phone?|My battery is low. I need to _ my phone.
938|เสียใจ|||v|เสียใจด้วยนะ|I'm so sorry (for your loss).|I’m _ to hear your bad news.
940|ประทับใจ|prà-tháp-jai|impressed; memorable|adj|ประทับใจมาก|Really impressed.|The performance was amazing. I was _.
942|วุ่นวาย|wûn-waai|chaotic; hectic|adj|กรุงเทพฯ วุ่นวาย|Bangkok is hectic.|Rush hour here is _.
943|อบอุ่น|òp-ùn|warm; cosy|adj|ครอบครัวอบอุ่น|A warm, loving family.|The cabin feels warm and _.
944|มั่นใจ|mân-jai|confident; sure|adj|มั่นใจไหม|Are you sure?|I practised a lot. I feel _.
946|กีฬา|kii-laa|sport|n|ชอบกีฬาอะไร|What sports do you like?|Tennis is my favourite _.
963|ผงชูรส|phǒng-chuu-rót|MSG|n|ใส่ผงชูรสไหม|Is there MSG in it?|No flavour enhancer, please. Leave out the _.
948|มวยไทย|muai-thai|Muay Thai|n|เรียนมวยไทย|Learn Muay Thai.|We’re watching Thai boxing, also called _.
966|วิว|wiw|view|n|ห้องวิวทะเล|A sea-view room.|The balcony has a great _ of the sea.
950|กวาด|kwàat|to sweep|v|กวาดบ้าน|Sweep the house.|Use the broom to _ the floor.
951|เหนื่อยใจ|nʉ̀ai-jai|emotionally drained|adj|ช่วงนี้เหนื่อยใจ|I've been feeling worn down lately.|After a hard week I feel _.
952|กำลังใจ|kam-lang-jai|encouragement; morale|n|เป็นกำลังใจให้นะ|I'm rooting for you.|Your kind words gave me _.
953|มิตรภาพ|mít-trà-phâap|friendship|n|สะพานมิตรภาพไทยลาว|The Thai–Lao Friendship Bridge.|Years of shared memories built our _.
955|ซะ|sá|just do it; finally|particle|กินซะ|Just eat it.|After waiting for hours, we _ left.
960|ชิม|chim|to taste; to sample|v|ลองชิมดูสิ|Have a taste.|Can I _ the soup first?
961|หั่น|hàn|to slice; to chop|v|หั่นผักให้หน่อย|Could you chop the vegetables?|Use a knife to _ the onions.
979|บางคน|baang-khon|some people|pronoun|บางคนชอบ บางคนไม่ชอบ|Some like it, some don't.|_ prefer tea, others coffee.
980|ทุกคน|||pronoun|สวัสดีทุกคน|Hello everyone.|The whole class came. That means _.
965|ชายแดน|chaai-dɛɛn|border|n|ชายแดนไทยลาว|The Thai–Lao border.|The river marks the _ between two countries.
968|ถังขยะ|thǎng-khà-yà|rubbish bin|n|ทิ้งในถังขยะ|Throw it in the bin.|Put the wrapper in the _.
971|สกปรก|||adj|รองเท้าสกปรก|Dirty shoes.|Mud covered my shoes. They’re _.
972|ดีใจ|||adj|ดีใจที่ได้เจอ|Glad to see you.|I’m so _ to see you again!
973|ห่วงใย|hùang-yai|to care about|v|ขอบคุณที่ห่วงใย|Thanks for caring.|I really _ my friends.
975|ทาย|thaai|to guess|v|ทายสิว่าอะไร|Guess what it is.|I don’t know. I’ll have to _.
977|แน่ใจ|nɛ̂ɛ-jai|certain|adj|ไม่แน่ใจ|I'm not sure.|Are you _ the shop is open?
981|สวยงาม|sǔai-ngaam|beautiful (formal)|adj|วัดสวยงาม|A beautiful temple.|Describe the temple as _ in formal language.
982|เกม|keem|game|n|เล่นเกมในมือถือ|Play games on the phone.|Would you like to play a board _?
987|จนกว่า|jon-kwàa|until (something happens)|conjunction|รอจนกว่าฝนจะหยุด|Wait until the rain stops.|We waited _ the rain stopped.
989|ก็เลย|kɔ̂-ləəi|so; that's why|conjunction|ฝนตกก็เลยไม่ไป|It rained, so I didn't go.|The bus broke down. _ we walked.
993|ราบรื่น|râap-rʉ̂ʉn|smooth; trouble-free|adj|ขอให้ราบรื่น|Hope it goes smoothly.|The whole trip went well. It was _.
994|ง่วง|||adj|ง่วงนอนมาก|I'm really sleepy.|I’m yawning. I feel _.
995|ทำบุญ|tham-bun|to make merit|v|ไปทำบุญที่วัด|Go make merit at the temple.|We visit a temple to _.
996|ถึงแม้ว่า|thʉ̌ng-mɛ́ɛ-wâa|although|conjunction|ถึงแม้ว่าจะยาก ก็สนุก|Although it's hard, it's fun.|_ it rained, we had fun.
998|สวัสดีตอนเช้า|sà-wàt-dii-tɔɔn-cháao|good morning|phrase|สวัสดีตอนเช้าครับ|Good morning.|Use the full morning greeting at breakfast. “_!”
1000|ลาก่อน|laa-kɔ̀ɔn|goodbye (for a long time)|phrase|ลาก่อนนะ เจอกันใหม่|Goodbye, see you again.|Your friend is leaving for years. Bid a formal _.
109|ลอยกระทง|lɔɔi-krà-thong|Loy Krathong festival|n|ไปลอยกระทงที่แม่น้ำ|Float a krathong on the river.|People float decorated baskets for _.
157|ศาลพระภูมิ|sǎan-phrá-phuum|spirit house|n|ไหว้ศาลพระภูมิทุกเช้า|Pay respects at the spirit house every morning.|A tiny _ stands on a pedestal outside the hotel, with flowers at its base.
451|วรรณยุกต์|wan-ná-yúk|tone mark; tone|n|ไทยมีห้าวรรณยุกต์|Thai has five tones.|The sign above the consonant is a _.
653|ฟรีแลนซ์|frii-lɛɛn|freelance|n|ทำงานฟรีแลนซ์|I work freelance.|I work _ for several clients.
655|เขียนโปรแกรม|khǐan-proo-krɛɛm|to code; to program|v|ผมเขียนโปรแกรมเป็นอาชีพ|I'm a programmer by trade.|I’m learning to _ in Python.
756|กษัตริย์|kà-sàt|king; monarch|n|พระมหากษัตริย์|His Majesty the King.|A male monarch is a _.
836|จิ้งจก|jîng-jòk|house lizard; gecko|n|มีจิ้งจกบนผนัง|There's a gecko on the wall.|A small _ clings to the ceiling.
908|รีด|rîit|to iron|v|รีดเสื้อให้หน่อย|Could you iron my shirt?|Use heat to _ the wrinkles out.
932|ไฟฉาย|fai-chǎai|torch; flashlight|n|เปิดไฟฉายในมือถือ|Turn on your phone torch.|It’s dark. Switch on a _.
999|ราตรีสวัสดิ์|raa-trii-sà-wàt|good night|phrase|ราตรีสวัสดิ์นะ|Good night.|Wish someone well before bed. “_!”`;
