// Thai patterns (C4): @id|pattern|note, then example lines with the pattern word in [brackets].
export const PATTERNS_SRC = `@mai|ไม่ + word|Put ไม่ right before a verb or describing word to say "not".
แม่ [ไม่] อยู่|Mum isn't home.
เขา [ไม่] กิน ปลา|He doesn't eat fish.
อาหาร [ไม่] เผ็ด|The food isn't spicy.
เขา [ไม่] มา|He isn't coming.
@mai-loei|ไม่ … เลย|Add เลย after it for "not at all".
ไม่ อร่อย [เลย]|Not tasty at all.
ฉัน ไม่ เข้าใจ [เลย]|I don't understand at all.
ไม่ แพง [เลย]|Not expensive at all.
@mai-chai|ไม่ใช่ + noun|For "isn't" before a noun, use ไม่ใช่, not ไม่ เป็น.
เขา [ไม่ใช่] ครู|He isn't a teacher.
นี่ [ไม่ใช่] ของ ฉัน|This isn't mine.
[ไม่ใช่] วันนี้|Not today.
@pen|เป็น + noun|เป็น links a person or thing to what it is. Describing words need no "be": อาหาร อร่อย is "the food is tasty".
ฉัน [เป็น] ครู|I'm a teacher.
เขา [เป็น] หมอ|He's a doctor.
เธอ [เป็น] เพื่อน ฉัน|She's my friend.
@khue|คือ (is, means)|คือ says what something is exactly, like an equals sign.
นี่ [คือ] บ้าน ฉัน|This is my house.
ความหมาย [คือ] อะไร|What does it mean?
ชื่อ ของ ฉัน [คือ] มาลี|My name is Malee.
@mii|มี (have, there is)|มี means both "have" and "there is".
ฉัน [มี] แมว|I have a cat.
[มี] น้ำ ไหม|Is there any water?
ที่นี่ [มี] ร้านอาหาร|There's a restaurant here.
@mai-q|… ไหม (yes/no question)|Put ไหม at the end to turn a line into a yes/no question.
ชอบ [ไหม]|Do you like it?
เผ็ด [ไหม]|Is it spicy?
ไป [ไหม]|Are you going?
@rue-plao|… หรือเปล่า (or not?)|หรือเปล่า at the end asks "… or not?", a little more direct than ไหม. For something already done, or with เป็น + noun, use หรือเปล่า or ใช่ไหม, not ไหม.
เขา มา [หรือเปล่า]|Is he coming or not?
หิว [หรือเปล่า]|Are you hungry?
แพง [หรือเปล่า]|Is it expensive?
@chai-mai|… ใช่ไหม (right?)|ใช่ ไหม at the end checks something you think is true.
คุณ เป็น คน ไทย [ใช่] ไหม|You're Thai, right?
นี่ ของ คุณ [ใช่] ไหม|This is yours, right?
พรุ่งนี้ ไป [ใช่] ไหม|We're going tomorrow, right?
@ja|จะ + verb (will)|จะ before a verb points to the future.
พรุ่งนี้ ฉัน [จะ] ไป|I'll go tomorrow.
เขา [จะ] มา|He'll come.
เขา [จะ] กลับ บ้าน|He'll go home.
@laeo|… แล้ว (already)|แล้ว at the end says it has happened, or that things have changed.
ฉัน กิน [แล้ว]|I've eaten already.
เขา มา [แล้ว]|He's here now.
หิว [แล้ว]|I'm hungry now.
@yang-mai|ยัง ไม่ (not yet)|ยัง ไม่ before a verb: it hasn't happened yet.
ฉัน [ยัง] ไม่ ได้ กิน|I haven't eaten yet.
เขา [ยัง] ไม่ มา|He hasn't come yet.
[ยัง] ไม่ รู้|I don't know yet.
@rue-yang|… หรือยัง (yet?)|หรือยัง at the end asks whether it has happened yet.
กิน ข้าว [หรือยัง]|Have you eaten yet?
เขา มา [หรือยัง]|Has he come yet?
พร้อม [หรือยัง]|Are you ready yet?
@kamlang|กำลัง + verb (right now)|กำลัง before a verb: it's happening right now. อยู่ often follows.
ฉัน [กำลัง] กิน ข้าว อยู่|I'm eating right now.
เขา [กำลัง] ทำงาน อยู่|He's working right now.
เด็ก [กำลัง] นอน|The child is sleeping right now.
@yuu|verb + อยู่ (ongoing)|อยู่ after a verb says it's still going on.
เขา นอน [อยู่]|He's sleeping.
แม่ ทำอาหาร [อยู่]|Mum is cooking.
ฉัน ทำงาน [อยู่]|I'm working.
@khoei|เคย + verb (ever)|เคย: have done it before. ไม่ เคย: never.
คุณ [เคย] ไป ลาว ไหม|Have you ever been to Laos?
ฉัน [เคย] กิน ส้มตำ|I've had som tam before.
เขา ไม่ [เคย] มา|He's never come.
@dai|verb + ได้ (can)|ได้ after the verb (and anything after it) says you can. ไม่ ได้ there: can't.
ฉัน พูด ภาษาไทย [ได้]|I can speak Thai.
ไป [ได้] ไหม|Can I go?
ฉัน ไป ไม่ [ได้]|I can't go.
@mai-dai|ไม่ได้ + verb (didn't)|ไม่ได้ before a verb says it didn't happen.
ฉัน [ไม่ได้] ไป|I didn't go.
เขา [ไม่ได้] พูด|He didn't say so.
ฉัน [ไม่ได้] กิน|I didn't eat.
@tong|ต้อง + verb (must)|ต้อง before a verb: have to.
ฉัน [ต้อง] ไป|I have to go.
คุณ [ต้อง] จ่าย|You have to pay.
[ต้อง] รอ|You have to wait.
@yaak|อยาก + verb (want to)|อยาก before a verb: want to do it. For things, use อยาก ได้.
ฉัน [อยาก] ดื่ม กาแฟ|I want to drink coffee.
เขา [อยาก] ไป ทะเล|He wants to go to the sea.
[อยาก] นอน|I want to sleep.
@khuan|ควร + verb (should)|ควร before a verb: should.
คุณ [ควร] พัก|You should rest.
[ควร] ไป หา หมอ|You should see a doctor.
เรา [ควร] ไป แล้ว|We should go now.
@aat-ja|อาจจะ (might)|อาจจะ before the verb: maybe, might.
[อาจจะ] ฝนตก|It might rain.
เขา [อาจจะ] มา สาย|He might be late.
ฉัน [อาจจะ] ไป|I might go.
@hai|ให้ (give, for, let)|ให้ means give, and after a verb "for someone". At the start: let.
แม่ [ให้] เงิน ฉัน|Mum gave me money.
ฉัน ซื้อ [ให้] คุณ|I bought it for you.
[ให้] ฉัน ช่วย|Let me help.
@chuay|ช่วย … หน่อย (please do)|ช่วย at the start and หน่อย at the end make a polite request.
[ช่วย] ปิด ประตู หน่อย|Please close the door.
[ช่วย] พูด ช้า หน่อย|Please speak slowly.
[ช่วย] ถือ หน่อย|Please hold this.
@khor|ขอ + thing (may I have)|ขอ before a thing asks for it.
[ขอ] น้ำ หน่อย|Some water, please.
[ขอ] เมนู|The menu, please.
[ขอ] เช็คบิล|The bill, please.
@noi|… หน่อย (a little, softer)|หน่อย at the end softens a request.
ขอ น้ำ [หน่อย]|Some water, please.
รอ [หน่อย]|Wait a moment.
ลด [หน่อย] ได้ ไหม|Can you lower the price a little?
@classifier|noun + number + counting word|Thai counts with a counting word after the number: noun, number, counter.
กาแฟ สอง [แก้ว]|Two cups of coffee.
แมว สาม [ตัว]|Three cats.
หนังสือ สอง [เล่ม]|Two books.
@nii|noun + นี้ (this …)|นี้ after a noun (or its counting word): this one.
คน [นี้]|this person
เสื้อ ตัว [นี้]|this shirt
ร้าน [นี้] อร่อย|This shop is good.
@thii|ที่ (that, which, who)|ที่ after a noun starts a description: the one that ….
คน [ที่] ใส่ เสื้อ แดง|the person in the red shirt
ร้าน [ที่] ฉัน ชอบ|the shop that I like
อาหาร [ที่] อร่อย|food that tastes good
@khong|ของ (of, 's)|ของ links a thing to its owner: thing ของ owner. In speech it's often dropped: บ้าน ฉัน is "my house" too.
บ้าน [ของ] ฉัน|my house
เพื่อน [ของ] เขา|his friend
[ของ] ใคร|Whose is it?
@kwaa|… กว่า (more than)|กว่า after a describing word: more … than.
นี่ ถูก [กว่า]|This one is cheaper.
เขา สูง [กว่า] ฉัน|He's taller than me.
วันนี้ ร้อน [กว่า] เมื่อวาน|Today is hotter than yesterday.
@thii-sut|… ที่สุด (the most)|ที่สุด after a describing word: the most.
อร่อย [ที่สุด]|the tastiest
เขา สูง [ที่สุด]|He's the tallest.
ร้าน นี้ ถูก [ที่สุด]|This shop is the cheapest.
@maak|… มาก (very)|มาก after the word: very, a lot.
อร่อย [มาก]|Very tasty.
ร้อน [มาก]|Very hot.
ขอบคุณ [มาก]|Thank you very much.
@koen-pai|… เกินไป (too)|เกินไป after a describing word: too much.
แพง [เกินไป]|Too expensive.
เผ็ด [เกินไป]|Too spicy.
ไกล [เกินไป]|Too far.
@duay|… ด้วย (too, also)|ด้วย at the end: as well. After a request it also means please: ขอ น้ำ ด้วย.
ฉัน ไป [ด้วย]|I'm coming too.
ขอ น้ำ [ด้วย]|Water too, please.
เขา ชอบ [ด้วย]|He likes it too.
@ko|ก็ (also, then)|ก็ before the verb: also, or "then" after an if.
ฉัน [ก็] ชอบ|I like it too.
เขา [ก็] ไป|He's going too.
ถ้า ว่าง [ก็] มา|If you're free, then come.
@thaa|ถ้า … (if)|ถ้า starts the condition; ก็ can start the result.
[ถ้า] ฝนตก ฉัน ไม่ ไป|If it rains, I won't go.
[ถ้า] หิว กิน เลย|If you're hungry, go ahead and eat.
[ถ้า] ไม่ แพง ฉัน ซื้อ|If it's not expensive, I'll buy it.
@phro|เพราะ (because)|เพราะ starts the reason.
ฉัน ไม่ ไป [เพราะ] ฝนตก|I'm not going because it's raining.
เขา มา สาย [เพราะ] รถ ติด|He's late because of the traffic.
ฉัน ชอบ [เพราะ] อร่อย|I like it because it's tasty.
@tae|แต่ (but)|แต่ joins two opposite ideas.
อร่อย [แต่] แพง|Tasty but expensive.
ฉัน อยาก ไป [แต่] ไม่ ว่าง|I want to go but I'm busy.
เล็ก [แต่] ดี|Small but good.
@rue|หรือ (or)|หรือ between two choices.
ชา [หรือ] กาแฟ|Tea or coffee?
ร้อน [หรือ] เย็น|Hot or cold?
วันนี้ [หรือ] พรุ่งนี้|Today or tomorrow?
@kan|… กัน (together, each other)|กัน at the end: together. ไป กัน: let's go.
ไป [กัน]|Let's go.
กิน ข้าว [กัน]|Let's eat together.
เรา เป็น เพื่อน [กัน]|We're friends.
@q-end|question word at the end|Thai question words stay where the answer goes, usually at the end.
คุณ ชื่อ [อะไร]|What's your name?
คุณ ไป [ที่ไหน]|Where are you going?
นี่ ราคา [เท่าไร]|How much is this?
@yaa|อย่า + verb (don't)|อย่า before a verb tells someone not to.
[อย่า] ไป|Don't go.
[อย่า] ลืม|Don't forget.
[อย่า] กลัว|Don't be afraid.
@loei|verb + เลย (go ahead)|เลย after a verb: go ahead, right away.
กิน [เลย]|Go ahead and eat.
ไป [เลย]|Go ahead.
นั่ง [เลย]|Have a seat.
@na|… นะ (softener)|นะ at the end makes a line warmer: a request, a goodbye, a reminder.
ไป ก่อน [นะ]|I'm off now, okay?
อย่า ลืม [นะ]|Don't forget, okay?
รอ ก่อน [นะ]|Wait a moment, okay?
@si|… สิ (go on!)|สิ after a verb urges someone: go on, do it.
กิน [สิ]|Go on, eat!
มา [สิ]|Come on!
ลอง [สิ]|Go on, try it.
@la|… ล่ะ (what about…?)|ล่ะ turns the question to someone or something new.
คุณ [ล่ะ]|And you?
แล้ว แม่ [ล่ะ]|What about Mum?
ทำไม [ล่ะ]|Why, then?
@thoe|… เถอะ (let's)|เถอะ at the end suggests: let's do it, just do it.
ไป กัน [เถอะ]|Let's go.
กิน [เถอะ]|Just eat.
พัก [เถอะ]|Get some rest.
@rok|ไม่ … หรอก (not really)|หรอก after a "not" line softens it: not really, not that much.
ไม่ แพง [หรอก]|It's not that expensive.
ไม่ ยาก [หรอก]|It's not hard, really.
ไม่เป็นไร [หรอก]|It's really fine.
@roe|… เหรอ (really?)|เหรอ checks what you just heard: really? is that so?
จริง [เหรอ]|Really?
เขา ไม่ มา [เหรอ]|He's not coming? Really?
อร่อย [เหรอ]|It's tasty? Really?
@mai-khoi|ไม่ค่อย (not very)|ไม่ค่อย before a describing word or verb: not very, not often.
[ไม่ค่อย] เผ็ด|Not very spicy.
ฉัน [ไม่ค่อย] หิว|I'm not very hungry.
เขา [ไม่ค่อย] มา|He doesn't come often.
@phoeng|เพิ่ง (just now)|เพิ่ง before a verb: it happened a moment ago.
ฉัน [เพิ่ง] กิน|I've just eaten.
เขา [เพิ่ง] มา|He's only just arrived.
ฉัน [เพิ่ง] ตื่น|I've just woken up.
@mai-tong|ไม่ต้อง (no need)|ไม่ต้อง before a verb: there's no need to.
[ไม่ต้อง] รอ|No need to wait.
[ไม่ต้อง] ทอน|Keep the change.
[ไม่ต้อง] ห่วง|Don't worry.
@waa|คิด / บอก + ว่า (that)|ว่า after think, say or know brings in what was thought or said.
ฉัน คิด [ว่า] อร่อย|I think it's tasty.
เขา บอก [ว่า] ไม่ มา|He said he isn't coming.
ฉัน รู้ [ว่า] เขา หิว|I know he's hungry.
@serial|ไป / มา + verb|Thai chains verbs: ไป before a verb is "go and do it", มา after one brings it here.
[ไป] กิน ข้าว|Go and eat.
เอา น้ำ [มา]|Bring some water.
กลับ [มา] แล้ว|I'm back.
@iik|อีก (more, again)|อีก means more or again: ขอ อีก is "more, please".
ขอ [อีก] หนึ่ง แก้ว|One more glass, please.
พูด [อีก] ครั้ง|Say it again.
มา [อีก] นะ|Come again!
@thuk|ทุก (every)|ทุก goes before the noun or time word: every.
ฉัน กิน ข้าว [ทุก] วัน|I eat rice every day.
[ทุก] คน|everyone
[ทุก] เช้า|every morning
@kii|กี่ + counting word|กี่ asks how many, and takes the counting word after it.
[กี่] คน|How many people?
กาแฟ [กี่] แก้ว|How many coffees?
[กี่] โมง|What time is it?
@khrai|ใคร / ทำไม (who, why)|A question word sits where the answer would go: ใคร มา is "who's coming?". ทำไม goes first.
[ใคร] มา|Who's coming?
[ทำไม] ไม่ มา|Why didn't you come?
นี่ [ใคร]|Who's this?
@muean-kan|เหมือนกัน (too, the same)|เหมือนกัน at the end: me too, the same.
ฉัน ก็ ชอบ [เหมือนกัน]|I like it too.
ขอบคุณ [เหมือนกัน]|Thank you too.
ไม่ ชอบ [เหมือนกัน]|I don't like it either.
@nan|นั้น (that, after a noun)|นั้น after a noun points to it: that one there.
คน [นั้น]|that person
วัน [นั้น]|that day
ร้าน [นั้น] แพง|That shop is expensive.`;
