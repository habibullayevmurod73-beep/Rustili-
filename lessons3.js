"use strict";
/* ============================================================
   📚 CHUQURLASHTIRILGAN DARSLAR: kelishiklar, muloqot, B2, C1
   ============================================================ */
const L3 = LESSONS.length, D3 = DIALOGS.length, T3 = TEXTS.length;

LESSONS.push(
/* ---------- A2: kelishiklar chuqur ---------- */
L("Родительный — chuqur","🅁","Kimning? Nimaning? Nima yoʻq? Nechta?",`
<p>Родительный — eng koʻp ishlatiladigan kelishik. U 5 ta asosiy vazifani bajaradi:</p>
<table><tr><th>Vazifa</th><th>Misol</th></tr>
<tr><td>Egalik (-ning)</td><td class="ru">машина брата, дом друга</td></tr>
<tr><td>Yoʻqlik</td><td class="ru">нет времени, нет машины</td></tr>
<tr><td>Miqdor</td><td class="ru">много людей, мало денег, стакан воды</td></tr>
<tr><td>Son bilan</td><td class="ru">два брата, пять книг</td></tr>
<tr><td>Predloglar</td><td class="ru">у, из, от, до, без, для, после, около</td></tr></table>
<h3>Birlik qoʻshimchalari</h3>
<table><tr><td>Erkak / oʻrta</td><td><b>-а / -я</b></td><td class="ru">стол → стола, окно → окна, музей → музея</td></tr>
<tr><td>Ayol</td><td><b>-ы / -и</b></td><td class="ru">мама → мамы, неделя → недели, ночь → ночи</td></tr></table>
<h3>Koʻplik — eng qiyin qism</h3>
<table><tr><td>Undosh bilan tugagan erkak</td><td><b>-ов</b></td><td class="ru">стол → столов, брат → братьев</td></tr>
<tr><td>-ь, -ж, -ш, -ч, -щ</td><td><b>-ей</b></td><td class="ru">день → дней, врач → врачей</td></tr>
<tr><td>-а, -о (ayol/oʻrta)</td><td><b>qoʻshimchasiz</b></td><td class="ru">книга → книг, окно → окон, место → мест</td></tr>
<tr><td>-я, -ь (ayol)</td><td><b>-ь / -ей</b></td><td class="ru">неделя → недель, ночь → ночей</td></tr></table>
<div class="warn">⚠️ Yodlang: <span class="ru">человек → людей, ребёнок → детей, год → лет, друг → друзей, деньги → денег</span>.</div>`,
[["Это машина моего брата.","Bu akamning mashinasi."],["У меня нет времени.","Mening vaqtim yoʻq."],["В городе много людей.","Shaharda odam koʻp."],["Дайте, пожалуйста, стакан воды.","Iltimos, bir stakan suv bering."],["Я живу здесь пять лет.","Men bu yerda besh yildan beri yashayman."],["После работы я иду домой.","Ishdan keyin uyga ketaman."]],
[["«koʻp odam»","много людей","много человеков","много люди"],["«besh kitob»","пять книг","пять книги","пять книгов"],["«Menda mashina yoʻq»","У меня нет машины","У меня нет машина","У меня не машину"],["«стол» koʻplik Родительный","столов","столы","столей"],["«после» qaysi kelishik bilan?","Родительный","Дательный","Предложный"]]),

L("Дательный — chuqur","🄳","Kimga? Nimaga? Mening yoshim, kayfiyatim",`
<p>Дательный — «-ga» va <b>holat egasi</b> kelishigi.</p>
<table><tr><th>Vazifa</th><th>Misol</th></tr>
<tr><td>Kimga (berish, aytish)</td><td class="ru">дать брату, сказать маме, позвонить другу</td></tr>
<tr><td>Yosh</td><td class="ru">Мне 20 лет. Брату 15 лет.</td></tr>
<tr><td>Holat / his</td><td class="ru">Мне холодно. Тебе скучно? Ей плохо.</td></tr>
<tr><td>Kerak / mumkin</td><td class="ru">Мне нужно, тебе можно, ему нельзя</td></tr>
<tr><td>Yoqish</td><td class="ru">Мне нравится, ему нравятся</td></tr>
<tr><td>Predloglar</td><td class="ru">к (…ga, tomon), по (boʻylab, orqali)</td></tr></table>
<h3>Qoʻshimchalar</h3>
<table><tr><td>Erkak / oʻrta</td><td><b>-у / -ю</b></td><td class="ru">брату, окну, музею</td></tr>
<tr><td>Ayol</td><td><b>-е / -и</b></td><td class="ru">маме, неделе, ночи</td></tr>
<tr><td>Koʻplik</td><td><b>-ам / -ям</b></td><td class="ru">друзьям, детям, людям</td></tr></table>
<div class="tip">💡 <span class="ru">по</span> + Д.: <span class="ru">гулять по городу</span> (shahar boʻylab sayr), <span class="ru">говорить по телефону</span> (telefonda gaplashmoq), <span class="ru">урок по математике</span> (matematika darsi).</div>`,
[["Я подарил маме цветы.","Onamga gul sovgʻa qildim."],["Моему брату пятнадцать лет.","Akam (ukam) oʻn besh yoshda."],["Детям нравятся мультфильмы.","Bolalarga multfilmlar yoqadi."],["Мне сегодня грустно.","Bugun kayfiyatim yoʻq (menga gʻamgin)."],["Я иду к врачу.","Men shifokorga ketyapman."],["Мы гуляли по парку.","Biz park boʻylab sayr qildik."]],
[["«Akamga 15 yosh»","Брату пятнадцать лет","Брат пятнадцать лет","Брата пятнадцать лет"],["«Bolalarga yoqadi»","Детям нравится","Дети нравится","Детей нравится"],["«Men sovqotyapman»","Мне холодно","Я холодно","Меня холодно"],["«telefonda gaplashmoq»","говорить по телефону","говорить на телефоне","говорить в телефон"],["Ayol jins Дательный qoʻshimchasi","-е / -и","-у / -ю","-ой"]]),

L("Винительный — chuqur","🅅","Kimni? Nimani? Qayerga? Jonli va jonsiz",`
<p>Винительный — harakat <b>obyekti</b> (-ni) va <b>yoʻnalish</b> (qayerga).</p>
<div class="rule"><b>Asosiy qoida:</b><br>• Ayol <b>-а → -у</b>, <b>-я → -ю</b>: <span class="ru">мама → маму, неделя → неделю</span><br>• Erkak <b>jonsiz</b> — oʻzgarmaydi: <span class="ru">Я вижу стол.</span><br>• Erkak <b>jonli</b> — Родительный kabi: <span class="ru">Я вижу брата, друга, врача.</span><br>• Oʻrta jins — oʻzgarmaydi: <span class="ru">окно, море</span></div>
<h3>Yoʻnalish: в / на + В.</h3>
<p><span class="ru">Я иду в школу, на работу, в магазин, на рынок.</span><br>Taqqoslang: <span class="ru">Я в школе</span> (joy, П.) ↔ <span class="ru">Я иду в школу</span> (yoʻnalish, В.).</p>
<h3>Vaqt</h3>
<p><span class="ru">в понедельник, в среду, в субботу</span> · <span class="ru">каждый день, всю неделю, весь год</span> · <span class="ru">через неделю</span> (bir haftadan keyin) · <span class="ru">неделю назад</span> (bir hafta oldin)</p>
<div class="tip">💡 Koʻplik jonli: <span class="ru">Я люблю детей. Я жду друзей.</span> Jonsiz: <span class="ru">Я люблю книги.</span></div>`,
[["Я люблю свою маму.","Men onamni yaxshi koʻraman."],["Я вижу твоего брата.","Men akangni koʻryapman."],["Он купил новый телефон.","U yangi telefon sotib oldi."],["Мы едем на море.","Biz dengizga ketyapmiz."],["Я работал всю неделю.","Men butun hafta ishladim."],["Через месяц я поеду домой.","Bir oydan keyin uyga ketaman."]],
[["«Men doʻstimni kutyapman»","Я жду друга","Я жду друг","Я жду другу"],["«Men stolni koʻryapman»","Я вижу стол","Я вижу стола","Я вижу столу"],["«Dengizga ketyapmiz»","Мы едем на море","Мы едем в море","Мы едем в морем"],["«bir haftadan keyin»","через неделю","неделю назад","в неделе"],["Erkak jonli Винительный qaysi kelishikka oʻxshaydi?","Родительный","Именительный","Дательный"]]),

L("Творительный — chuqur","🅃","Kim bilan? Nima bilan? Kim boʻlib?",`
<table><tr><th>Vazifa</th><th>Misol</th></tr>
<tr><td>Vosita (nima bilan)</td><td class="ru">писать ручкой, есть ложкой</td></tr>
<tr><td>Birga (с + Т.)</td><td class="ru">с другом, с мамой, кофе с молоком</td></tr>
<tr><td>Kasb, holat</td><td class="ru">работать врачом, стать учителем, быть студентом</td></tr>
<tr><td>Qiziqish</td><td class="ru">заниматься спортом, интересоваться музыкой</td></tr>
<tr><td>Joy predloglari</td><td class="ru">над, под, за, перед, между, рядом с</td></tr>
<tr><td>Fasl va kun qismi</td><td class="ru">утром, днём, вечером, ночью, летом, зимой</td></tr></table>
<h3>Qoʻshimchalar</h3>
<table><tr><td>Erkak / oʻrta</td><td><b>-ом / -ем</b></td><td class="ru">другом, окном, музеем</td></tr>
<tr><td>Ayol</td><td><b>-ой / -ей</b></td><td class="ru">мамой, неделей</td></tr>
<tr><td>-ь (ayol)</td><td><b>-ью</b></td><td class="ru">ночью, солью</td></tr>
<tr><td>Koʻplik</td><td><b>-ами / -ями</b></td><td class="ru">друзьями, детьми (!)</td></tr></table>
<div class="tip">💡 Olmoshlar: <span class="ru">со мной, с тобой, с ним, с ней, с нами, с вами, с ними</span>.</div>`,
[["Я пишу карандашом.","Men qalam bilan yozyapman."],["Мы с другом ходили в кино.","Doʻstim bilan kinoga bordik."],["Мой брат хочет стать врачом.","Akam shifokor boʻlmoqchi."],["Я занимаюсь плаванием.","Men suzish bilan shugʻullanaman."],["Кошка спит под столом.","Mushuk stol ostida uxlayapti."],["Пойдёшь со мной?","Men bilan borasanmi?"]],
[["«doʻstim bilan»","с другом","с друга","с другу"],["«Shifokor boʻlmoqchi»","Хочет стать врачом","Хочет стать врач","Хочет стать врача"],["«kechqurun»","вечером","вечер","в вечер"],["«men bilan»","со мной","с меня","с мне"],["«bolalar bilan» (koʻplik)","с детьми","с детями","с детей"]]),

L("Предложный — chuqur","🄿","Qayerda? Kim haqida? в или на?",`
<p>Предложный doim <b>predlog bilan</b> keladi: <span class="ru">в, на, о (об), при</span>.</p>
<h3>в yoki на?</h3>
<table><tr><th class="ru">в</th><th class="ru">на</th></tr>
<tr><td>Yopiq joy, ichida: <span class="ru">в доме, в школе, в магазине, в городе, в стране</span></td><td>Ochiq joy, sirt: <span class="ru">на улице, на рынке, на площади, на столе</span></td></tr>
<tr><td></td><td>Tadbir: <span class="ru">на работе, на уроке, на концерте, на свадьбе</span></td></tr>
<tr><td></td><td>Tomonlar: <span class="ru">на севере, на юге, на востоке, на западе</span></td></tr></table>
<div class="warn">⚠️ Istisno — yodlang: <span class="ru">на почте, на вокзале, на заводе, на стадионе, на этаже</span>.</div>
<h3>Qoʻshimchalar</h3>
<p>Koʻpchilik soʻzda <b>-е</b>: <span class="ru">в доме, о маме</span>. <b>-ии</b> bilan tugaganlar: <span class="ru">в России, в аудитории</span>. Koʻplik: <b>-ах / -ях</b>: <span class="ru">в городах, о детях</span>.</p>
<div class="rule">Baʼzi erkak soʻzlar joy maʼnosida urgʻuli <b>-у</b> oladi: <span class="ru">в лесу, в саду, на мосту, в аэропорту, на берегу, в шкафу</span>.</div>`,
[["Я живу в России.","Men Rossiyada yashayman."],["Мама сейчас на работе.","Onam hozir ishda."],["Мы гуляли в лесу.","Biz oʻrmonda sayr qildik."],["Встретимся на вокзале.","Vokzalda uchrashamiz."],["Я часто думаю о детях.","Men tez-tez bolalar haqida oʻylayman."],["Самолёт в аэропорту.","Samolyot aeroportda."]],
[["«ishda»","на работе","в работе","на работу"],["«oʻrmonda»","в лесу","в лесе","на лесу"],["«vokzalda»","на вокзале","в вокзале","на вокзал"],["«Rossiyada»","в России","в Россие","в Россию"],["«bolalar haqida»","о детях","о детей","о детям"]]),

L("Vaqt ifodalari","📆","через, назад, на, за, в течение",`
<table><tr><td class="ru">через неделю</td><td>bir haftadan keyin</td></tr>
<tr><td class="ru">неделю назад</td><td>bir hafta oldin</td></tr>
<tr><td class="ru">в понедельник, в 5 часов</td><td>dushanba kuni, soat 5 da</td></tr>
<tr><td class="ru">на этой неделе, на прошлой неделе</td><td>shu hafta, oʻtgan hafta</td></tr>
<tr><td class="ru">в этом месяце, в прошлом году</td><td>shu oy, oʻtgan yil</td></tr>
<tr><td class="ru">в 2025 году</td><td>2025-yilda</td></tr>
<tr><td class="ru">с понедельника до пятницы</td><td>dushanbadan jumagacha</td></tr>
<tr><td class="ru">в течение часа</td><td>bir soat davomida</td></tr></table>
<div class="rule"><b>за</b> ↔ <b>на</b>:<br><span class="ru">Я прочитал книгу за неделю.</span> — Kitobni bir haftada oʻqib tugatdim (qancha vaqtda).<br><span class="ru">Я приехал на неделю.</span> — Bir haftaga keldim (qancha muddatga).</div>
<div class="tip">💡 <span class="ru">Как долго?</span> — Qancha vaqt? → <span class="ru">два часа, всю ночь</span> (predlogsiz, В.).</div>`,
[["Через два дня у меня экзамен.","Ikki kundan keyin imtihonim bor."],["Я был в Москве год назад.","Men bir yil oldin Moskvada boʻlganman."],["На прошлой неделе я болел.","Oʻtgan hafta kasal boʻldim."],["Я выучил эти слова за час.","Bu soʻzlarni bir soatda yodladim."],["Мы приехали в Ташкент на месяц.","Biz Toshkentga bir oyga keldik."],["Я работаю с девяти до шести.","Men toʻqqizdan oltigacha ishlayman."]],
[["«bir yil oldin»","год назад","через год","за год"],["«oʻtgan hafta»","на прошлой неделе","в прошлую неделю","прошлая неделя"],["«Bir haftaga keldim»","Я приехал на неделю","Я приехал за неделю","Я приехал через неделю"],["«Bir soatda yodladim»","Выучил за час","Выучил на час","Выучил час назад"],["«2025-yilda»","в 2025 году","в 2025 год","на 2025 году"]]),

/* ---------- B1: muloqot strategiyalari ---------- */
L("Maslahat va taklif","💡","стоит, лучше, советую, давайте",`
<table><tr><td class="ru">Вам стоит + inf.</td><td>…ishingizga arziydi</td><td class="ru">Вам стоит отдохнуть.</td></tr>
<tr><td class="ru">Лучше + inf.</td><td>…gan yaxshiroq</td><td class="ru">Лучше взять такси.</td></tr>
<tr><td class="ru">Советую + inf.</td><td>maslahat beraman</td><td class="ru">Советую посмотреть этот фильм.</td></tr>
<tr><td class="ru">Почему бы не + inf.?</td><td>nega …masligimiz kerak?</td><td class="ru">Почему бы не пойти в парк?</td></tr>
<tr><td class="ru">Давай(те) + СВ</td><td>keling…</td><td class="ru">Давайте встретимся завтра.</td></tr>
<tr><td class="ru">Не стоит + inf.</td><td>…ishning hojati yoʻq</td><td class="ru">Не стоит волноваться.</td></tr></table>
<h3>Javob berish</h3>
<p>Rozi: <span class="ru">Хорошая идея! · С удовольствием! · Почему бы и нет?</span><br>Rad: <span class="ru">Спасибо, но я не могу. · Давай в другой раз. · К сожалению, я занят.</span></p>`,
[["Тебе стоит больше спать.","Koʻproq uxlashing kerak (arziydi)."],["Лучше поехать на метро — быстрее.","Metroda borgan yaxshiroq — tezroq."],["Советую тебе выучить русский.","Senga rus tilini oʻrganishni maslahat beraman."],["Почему бы не пойти в кино?","Nega kinoga bormaylik?"],["С удовольствием! Во сколько?","Jon deb! Soat nechada?"],["Давай в другой раз.","Keyingi safar boʻlaqolsin."]],
[["«Dam olishingiz kerak (arziydi)»","Вам стоит отдохнуть","Вам стоит отдыхаете","Вы стоите отдохнуть"],["«Taksi olgan yaxshiroq»","Лучше взять такси","Хорошо взять такси","Лучше такси взял"],["«С удовольствием!» maʼnosi","Jon deb! / Mamnuniyat bilan!","Yoʻq, rahmat","Bilmayman"],["Muloyim rad","Спасибо, но я не могу","Нет!","Не хочу и всё"],["«Не стоит волноваться»","Xavotir olishga hojat yoʻq","Xavotirlanish kerak","Xavotir olmang, turmang"]]),

L("Buyruq va feʼl turi","🎯","Читай! — Прочитай! — Не читай!",`
<p>Buyruq maylida feʼl turi (НСВ / СВ) maʼnoni oʻzgartiradi:</p>
<table><tr><th>СВ — bir martalik aniq iltimos</th><th>НСВ — jarayon, taklif, takror</th></tr>
<tr><td class="ru">Закрой окно, пожалуйста.</td><td class="ru">Проходите, садитесь!</td></tr>
<tr><td class="ru">Позвони мне вечером.</td><td class="ru">Звони мне каждый день.</td></tr>
<tr><td class="ru">Скажите, где метро?</td><td class="ru">Говорите громче!</td></tr></table>
<div class="rule"><b>Inkor buyruqda — odatda НСВ:</b><br><span class="ru">Не открывай окно! Не опаздывай! Не говори ему!</span><br>СВ inkor = ogohlantirish (ehtiyot boʻl): <span class="ru">Не упади! Не потеряй ключи! Не забудь!</span></div>
<div class="tip">💡 Mehmonga: <span class="ru">Проходите! Садитесь! Угощайтесь!</span> (Kiring! Oʻtiring! Olinglar!) — НСВ bu yerda samimiy taklif.</div>`,
[["Закрой, пожалуйста, дверь.","Iltimos, eshikni yop."],["Не закрывай дверь, жарко!","Eshikni yopma, issiq!"],["Не забудь купить хлеб!","Non olishni unutma!"],["Проходите, садитесь, пожалуйста!","Kiring, oʻtiring, marhamat!"],["Не опаздывай завтра!","Ertaga kechikma!"]],
[["Inkor buyruqda odatda qaysi tur?","НСВ","СВ","Farqi yoʻq"],["«Unutma!» (ogohlantirish)","Не забудь!","Не забывай!","Не забыл!"],["Mehmonga «Oʻtiring!»","Садитесь!","Сядьте и всё!","Сидите!"],["«Iltimos, derazani yop» (bir marta)","Закрой окно","Закрывай окно всегда","Не закрой окно"],["«Не опаздывай!» maʼnosi","Kechikma!","Kechikding!","Kechikmaysan"]]),

L("Shart gaplar — chuqur","🔀","если, если бы, а то, иначе",`
<div class="rule"><b>Real shart</b> — <span class="ru">если</span> + kelasi/hozirgi zamon:<br><span class="ru">Если будет время, я позвоню.</span> — Vaqtim boʻlsa, qoʻngʻiroq qilaman.</div>
<div class="rule"><b>Noreal shart</b> — <span class="ru">если бы</span> + oʻtgan shakl, <span class="ru">бы</span> ikkinchi qismda ham:<br><span class="ru">Если бы у меня было время, я бы позвонил.</span> — Vaqtim boʻlganida, qoʻngʻiroq qilardim (lekin yoʻq).</div>
<table><tr><td class="ru">а то / иначе</td><td>aks holda</td><td class="ru">Одевайся теплее, а то заболеешь.</td></tr>
<tr><td class="ru">в случае если</td><td>…gan taqdirda</td><td class="ru">В случае если будет дождь, мы останемся дома.</td></tr>
<tr><td class="ru">при условии что</td><td>…sharti bilan</td><td class="ru">Я помогу, при условии что ты придёшь вовремя.</td></tr></table>
<div class="warn">⚠️ <span class="ru">если</span> dan keyin <b>будет</b> kerak (kelasi maʼno): ✔ <span class="ru">Если завтра будет дождь…</span> ✘ <span class="ru">Если завтра идёт дождь…</span></div>`,
[["Если будет хорошая погода, мы пойдём в парк.","Havo yaxshi boʻlsa, parkka boramiz."],["Если бы я знал, я бы помог.","Bilganimda, yordam bergan boʻlardim."],["Одевайся теплее, а то заболеешь.","Issiqroq kiyin, aks holda kasal boʻlasan."],["В случае если опоздаешь, позвони мне.","Kechiksang, menga qoʻngʻiroq qil."],["Если бы не ты, я бы не справился.","Sen boʻlmaganingda, uddalay olmasdim."]],
[["«Vaqtim boʻlsa, kelaman»","Если будет время, я приду","Если бы время, приду","Если есть время, я пришёл"],["Noreal shart","Если бы я знал, я бы сказал","Если я знаю, я скажу","Если знал, скажу"],["«а то» maʼnosi","aks holda","shuning uchun","agar"],["«Ertaga yomgʻir yogʻsa…»","Если завтра будет дождь","Если завтра идёт дождь","Если бы завтра дождь"],["«при условии что»","…sharti bilan","…ga qaramay","…gani uchun"]]),

L("Kirish soʻzlar","🗝","конечно, кажется, видимо, к сожалению",`
<p>Kirish soʻzlar gapga <b>munosabat</b> qoʻshadi va vergul bilan ajratiladi:</p>
<table><tr><th>Maʼno</th><th>Soʻzlar</th></tr>
<tr><td>Ishonch</td><td class="ru">конечно, безусловно, несомненно, разумеется</td></tr>
<tr><td>Taxmin</td><td class="ru">кажется, наверное, видимо, по-видимому, возможно</td></tr>
<tr><td>His</td><td class="ru">к счастью, к сожалению, к удивлению</td></tr>
<tr><td>Manba</td><td class="ru">по-моему, по словам врача, говорят</td></tr>
<tr><td>Tartib</td><td class="ru">во-первых, во-вторых, наконец, итак</td></tr>
<tr><td>Aniqlashtirish</td><td class="ru">например, то есть, иначе говоря, в частности</td></tr></table>
<div class="tip">💡 <span class="ru">Видимо, он заболел.</span> — Aftidan, u kasal boʻlib qolgan. <span class="ru">По словам врача, всё в порядке.</span> — Shifokorning soʻziga koʻra, hammasi joyida.</div>`,
[["К сожалению, я не смогу прийти.","Afsuski, kela olmayman."],["Видимо, автобус уже ушёл.","Aftidan, avtobus allaqachon ketib qolgan."],["Конечно, я тебе помогу.","Albatta, senga yordam beraman."],["К счастью, всё закончилось хорошо.","Baxtimizga, hammasi yaxshi tugadi."],["Говорят, завтра будет снег.","Aytishlaricha, ertaga qor yogʻar ekan."],["То есть ты не придёшь?","Yaʼni, sen kelmaysanmi?"]],
[["«Afsuski»","к сожалению","к счастью","конечно"],["«Aftidan»","видимо","безусловно","итак"],["«Aytishlaricha»","говорят","скажи","говорю"],["«То есть» maʼnosi","yaʼni","masalan","nihoyat"],["Kirish soʻz qanday ajratiladi?","Vergul bilan","Nuqta bilan","Ajratilmaydi"]]),

L("Suhbatni boshqarish","🎛","Soʻrash, aniqlashtirish, mavzuni oʻzgartirish",`
<p>Ravon suhbatdosh boʻlish uchun suhbatni <b>boshqarish iboralari</b> kerak:</p>
<h3>Tushunmasangiz</h3><p><span class="ru">Простите, я не расслышал. · Что вы имеете в виду? · Не могли бы вы объяснить? · Как это сказать по-русски?</span></p>
<h3>Aniqlashtirish</h3><p><span class="ru">Правильно ли я понял, что…? · То есть вы хотите сказать, что…? · Вы имеете в виду…?</span></p>
<h3>Vaqt yutish (oʻylab olish)</h3><p><span class="ru">Как бы это сказать… · Дайте подумать… · Хороший вопрос…</span></p>
<h3>Mavzuni oʻzgartirish va qaytish</h3><p><span class="ru">Кстати, … · Да, и ещё… · Вернёмся к нашему вопросу. · Если честно, …</span></p>
<h3>Yakunlash</h3><p><span class="ru">Ну, мне пора. · Было приятно поговорить! · Давай на связи!</span></p>
<div class="tip">💡 Soʻz esdan chiqsa — tasvirlang: <span class="ru">Это такая вещь, которой… / Это человек, который…</span></div>`,
[["Простите, я не расслышал. Повторите, пожалуйста.","Kechirasiz, eshitmay qoldim. Iltimos, takrorlang."],["Что вы имеете в виду?","Nimani nazarda tutyapsiz?"],["Правильно ли я понял, что встреча завтра?","Uchrashuv ertaga ekanini toʻgʻri tushundimmi?"],["Дайте подумать… Да, я согласен.","Oʻylab olay… Ha, roziman."],["Ну, мне пора. Было приятно поговорить!","Xoʻp, men ketishim kerak. Suhbatlashganimdan xursandman!"]],
[["«Nimani nazarda tutyapsiz?»","Что вы имеете в виду?","Что вы имеете?","Что вы видите?"],["«Eshitmay qoldim»","Я не расслышал","Я не слушал","Я не слышу"],["«Oʻylab olay…»","Дайте подумать…","Дайте думать…","Думайте…"],["«Мне пора» maʼnosi","Ketishim kerak","Menga vaqt keldi tushlikka","Men tayyorman"],["Soʻz esdan chiqsa nima qilinadi?","Tasvirlab beriladi","Jim turiladi","Inglizcha aytiladi"]]),

/* ---------- B2 ---------- */
L("Majhul nisbat (-ся)","🏗","Дом строится · Магазин открывается",`
<p>Harakatni <b>kim</b> bajargani emas, <b>nima</b> boʻlayotgani muhim boʻlsa, majhul nisbat ishlatiladi.</p>
<table><tr><th>Turi</th><th>Shakl</th><th>Misol</th></tr>
<tr><td>Jarayon (НСВ)</td><td>feʼl + <b>-ся</b></td><td class="ru">Дом строится. Вопрос обсуждается.</td></tr>
<tr><td>Natija (СВ)</td><td>qisqa sifatdosh</td><td class="ru">Дом построен. Вопрос решён.</td></tr>
<tr><td>Noaniq shaxs</td><td>3-shaxs koʻplik</td><td class="ru">Здесь строят дом. Говорят, что…</td></tr></table>
<div class="rule">Bajaruvchi kerak boʻlsa — <b>Творительный</b>: <span class="ru">Книга написана Толстым.</span> — Kitob Tolstoy tomonidan yozilgan.</div>
<div class="tip">💡 Eʼlon va yangiliklarda: <span class="ru">Вход воспрещён. Магазин закрывается в 22:00. Мероприятие отменено.</span></div>`,
[["В нашем районе строится новая школа.","Mahallamizda yangi maktab qurilmoqda."],["Магазин открывается в девять.","Doʻkon soat toʻqqizda ochiladi."],["Эта книга была написана в 1869 году.","Bu kitob 1869-yilda yozilgan."],["Проблема уже решена.","Muammo allaqachon hal qilingan."],["Здесь говорят по-русски.","Bu yerda ruscha gaplashishadi."]],
[["«Uy qurilmoqda» (jarayon)","Дом строится","Дом построен","Дом строит"],["«Muammo hal qilingan» (natija)","Проблема решена","Проблема решается","Проблема решила"],["«Толстым tomonidan yozilgan»","написана Толстым","написана Толстой","написана от Толстого"],["«Говорят, что…» maʼnosi","Aytishlaricha…","Men aytyapman…","Gapiring…"],["«Мероприятие отменено»","Tadbir bekor qilindi","Tadbir boshlandi","Tadbir koʻchirildi"]]),

L("Ishbilarmonlik nutqi","📊","Uchrashuv, taklif, kelishuv",`
<h3>Uchrashuvni boshlash</h3><p><span class="ru">Позвольте представиться… · Рад(а) познакомиться. · Давайте перейдём к делу.</span></p>
<h3>Taklif berish</h3><p><span class="ru">Мы предлагаем… · Наше предложение состоит в том, чтобы… · Это выгодно для обеих сторон.</span></p>
<h3>Muhokama</h3><p><span class="ru">Какие у вас условия? · Можно ли обсудить цену? · Нас интересует… · Это нас не устраивает.</span></p>
<h3>Kelishuv</h3><p><span class="ru">Договорились. · Подпишем договор. · Будем на связи. · Жду вашего ответа.</span></p>
<table><tr><td class="ru">условия</td><td>shartlar</td><td class="ru">срок</td><td>muddat</td></tr>
<tr><td class="ru">скидка</td><td>chegirma</td><td class="ru">поставка</td><td>yetkazib berish</td></tr>
<tr><td class="ru">оплата</td><td>toʻlov</td><td class="ru">сотрудничество</td><td>hamkorlik</td></tr></table>`,
[["Позвольте представиться: Азиз Каримов, менеджер компании.","Tanishtirishga ijozat bering: Aziz Karimov, kompaniya menejeri."],["Давайте перейдём к делу.","Keling, asosiy masalaga oʻtaylik."],["Мы предлагаем скидку десять процентов.","Biz oʻn foiz chegirma taklif qilamiz."],["Какие у вас условия оплаты?","Toʻlov shartlaringiz qanday?"],["Это нас не совсем устраивает.","Bu bizga unchalik toʻgʻri kelmaydi."],["Надеемся на долгое сотрудничество.","Uzoq hamkorlikka umid qilamiz."]],
[["«Asosiy masalaga oʻtaylik»","Давайте перейдём к делу","Давайте делать","Перейдите дело"],["«скидка»","chegirma","muddat","shartnoma"],["«Bu bizga toʻgʻri kelmaydi»","Это нас не устраивает","Это нам не нравятся","Это не наш"],["«сотрудничество»","hamkorlik","raqobat","xodim"],["«Будем на связи»","Aloqada boʻlamiz","Bogʻlanmaymiz","Telefon qiling"]]),

/* ---------- C1 ---------- */
L("Feʼl prefikslari maʼnosi","🧭","до-, пере-, про-, за-, от-, раз-, с-",`
<p>Bitta feʼlga prefiks qoʻshib, oʻnlab yangi maʼno hosil qilish mumkin. Bu — C1 darajaning kaliti:</p>
<table><tr><th>Prefiks</th><th>Maʼno</th><th>Misol (писать / делать / ехать)</th></tr>
<tr><td class="ru">до-</td><td>oxiriga yetkazish</td><td class="ru">дописать (yozib tugatmoq), доехать (yetib bormoq)</td></tr>
<tr><td class="ru">пере-</td><td>qaytadan; kesib oʻtish</td><td class="ru">переписать (qayta yozmoq), переехать (koʻchmoq)</td></tr>
<tr><td class="ru">про-</td><td>yonidan oʻtish; oʻtkazib yuborish</td><td class="ru">проехать (oʻtib ketmoq), пропустить (oʻtkazib yubormoq)</td></tr>
<tr><td class="ru">за-</td><td>yoʻl-yoʻlakay kirish; boshlash</td><td class="ru">заехать (kirib oʻtmoq), записать (yozib qoʻymoq)</td></tr>
<tr><td class="ru">от-</td><td>uzoqlashish; javob</td><td class="ru">отъехать (bir chetga surilmoq), ответить (javob bermoq)</td></tr>
<tr><td class="ru">раз- / рас-</td><td>har tomonga; boʻlish</td><td class="ru">разъехаться (tarqalib ketmoq), рассказать (hikoya qilmoq)</td></tr>
<tr><td class="ru">с-</td><td>birlashish; pastga</td><td class="ru">съехаться (yigʻilmoq), спуститься (tushmoq)</td></tr>
<tr><td class="ru">под-</td><td>yaqinlashish; ostidan</td><td class="ru">подъехать (yaqinlashmoq), подписать (imzolamoq)</td></tr></table>
<div class="tip">💡 Yangi feʼl uchratsangiz, uni prefiks + ildizga ajrating — maʼnosini koʻpincha oʻzingiz topasiz!</div>`,
[["Я дописал письмо и отправил его.","Xatni yozib tugatdim va joʻnatdim."],["Мы переехали в новую квартиру.","Biz yangi kvartiraga koʻchdik."],["Извините, я проехал свою остановку.","Kechirasiz, bekatimdan oʻtib ketibman."],["Я заеду к тебе после работы.","Ishdan keyin senikiga kirib oʻtaman."],["Подпишите, пожалуйста, здесь.","Iltimos, shu yerga imzo qoʻying."],["Расскажи, как ты провёл отпуск.","Taʼtilni qanday oʻtkazganingni gapirib ber."]],
[["«koʻchmoq (yangi uyga)»","переехать","проехать","заехать"],["«yozib tugatmoq»","дописать","переписать","записать"],["«Bekatimdan oʻtib ketibman»","Я проехал свою остановку","Я переехал остановку","Я доехал остановку"],["«подписать» maʼnosi","imzolamoq","qayta yozmoq","yozib qoʻymoq"],["«заехать к другу»","doʻstnikiga kirib oʻtmoq","doʻstdan uzoqlashmoq","doʻstni bosib ketmoq"]]),

L("Emotsional yuklamalar","✨","же, ведь, разве, неужели, вот, ну и",`
<p>Bu kichik soʻzlar nutqqa <b>his-tuygʻu va tabiiylik</b> beradi — ona tili egalari ularni doim ishlatadi:</p>
<table><tr><td class="ru">же</td><td>urgʻu, «axir»</td><td class="ru">Я же тебе говорил! — Axir senga aytgandim-ku!</td></tr>
<tr><td class="ru">ведь</td><td>«axir» (sababni eslatish)</td><td class="ru">Ведь уже поздно. — Axir kech boʻldi.</td></tr>
<tr><td class="ru">разве</td><td>«nahotki?» (shubha)</td><td class="ru">Разве ты не знал? — Nahotki bilmagan boʻlsang?</td></tr>
<tr><td class="ru">неужели</td><td>«rostdanmi?!» (hayrat)</td><td class="ru">Неужели ты сам это сделал? — Rostdan oʻzing qildingmi?!</td></tr>
<tr><td class="ru">вот</td><td>«mana», urgʻu</td><td class="ru">Вот это да! — Mana bu boshqa gap!</td></tr>
<tr><td class="ru">ну и</td><td>hayrat/norozilik</td><td class="ru">Ну и погода! — Voy, bu qanday havo!</td></tr>
<tr><td class="ru">-то</td><td>urgʻu, qarama-qarshilik</td><td class="ru">Я-то знаю, а он нет. — Men-ku bilaman, u esa yoʻq.</td></tr></table>
<div class="tip">💡 Ohang juda muhim: <span class="ru">Неужели?!</span> hayrat bilan yuqoriga koʻtarilib aytiladi.</div>`,
[["Я же тебе говорил!","Axir senga aytgandim-ku!"],["Не волнуйся, ведь всё хорошо.","Xavotir olma, axir hammasi yaxshi."],["Разве ты не идёшь с нами?","Nahotki biz bilan bormasang?"],["Неужели уже десять часов?!","Rostdanmi, soat oʻn boʻlib qoldimi?!"],["Вот это да! Какой красивый вид!","Mana bu boshqa gap! Qanday goʻzal manzara!"],["Ну и жара сегодня!","Voy, bugun qanday jazirama!"]],
[["«Axir aytgandim-ku!»","Я же говорил!","Я ведь говорить!","Разве я говорил"],["Hayrat: «Rostdanmi?!»","Неужели?!","Разве.","Вот."],["«разве» qanday maʼno beradi?","Shubha: «nahotki?»","Buyruq","Sanash"],["«Ну и погода!»","Voy, bu qanday havo!","Yaxshi havo","Havo qanday?"],["«ведь» maʼnosi","axir","yoki","keyin"]]),

L("Soʻz yasash","🧱","-ость, -ние, -тель, -ница, -ство",`
<p>Soʻz yasash qoidalarini bilsangiz, lugʻatingiz <b>bir necha barobar</b> oshadi:</p>
<table><tr><th>Qoʻshimcha</th><th>Nimadan → nima</th><th>Misol</th></tr>
<tr><td class="ru">-ость</td><td>sifat → mavhum ot</td><td class="ru">радостный → радость, быстрый → скорость, честный → честность</td></tr>
<tr><td class="ru">-ние / -ение</td><td>feʼl → jarayon oti</td><td class="ru">решать → решение, читать → чтение, изучать → изучение</td></tr>
<tr><td class="ru">-тель</td><td>feʼl → bajaruvchi</td><td class="ru">учить → учитель, водить → водитель, строить → строитель</td></tr>
<tr><td class="ru">-ница / -ка</td><td>ayol jinsi</td><td class="ru">учительница, студентка, продавщица</td></tr>
<tr><td class="ru">-ство</td><td>holat, jamoa</td><td class="ru">детство, богатство, руководство</td></tr>
<tr><td class="ru">-щик / -чик</td><td>kasb</td><td class="ru">переводчик, лётчик, каменщик</td></tr>
<tr><td class="ru">не-</td><td>inkor sifat</td><td class="ru">интересный → неинтересный, удобный → неудобный</td></tr></table>
<div class="tip">💡 Bitta ildizdan butun oila: <span class="ru">учить → учитель, учительница, учёба, учебник, учёный, изучение</span>.</div>`,
[["Скорость машины — сто километров в час.","Mashina tezligi soatiga yuz kilometr."],["Чтение — моё любимое хобби.","Kitob oʻqish — sevimli mashgʻulotim."],["Мой брат работает переводчиком.","Akam tarjimon boʻlib ishlaydi."],["Детство — самое счастливое время.","Bolalik — eng baxtli davr."],["Это решение было непростым.","Bu qaror oson boʻlmagan."]],
[["«радостный» → mavhum ot","радость","радостность","радостие"],["«водить» → bajaruvchi","водитель","водильщик","водение"],["«решать» → ot","решение","решатель","решость"],["«tarjimon»","переводчик","переводитель","переводство"],["«детство» maʼnosi","bolalik","bolalar","bolajon"]])
);
LESSON_LV.push("A2","A2","A2","A2","A2","A2","B1","B1","B1","B1","B1","B2","B2","C1","C1","C1");
LEVEL_INFO.C1 = ["🏔","C1 — Ilgʻor","Ona tili egasidek nozik nutq: prefikslar, yuklamalar, soʻz yasash"];

DIALOGS.push({ t:"Biznes uchrashuv", i:"🤝", lv:"C1", roles:["Hamkor","Siz"], l:[
 [1,"Добрый день! Позвольте представиться: Азиз Каримов, директор по продажам.","Xayrli kun! Tanishtirishga ijozat bering: Aziz Karimov, savdo boʻyicha direktor."],
 [0,"Очень приятно. Давайте сразу перейдём к делу. Что вы нам предлагаете?","Juda xursandman. Keling, darhol asosiy masalaga oʻtaylik. Bizga nima taklif qilasiz?"],
 [1,"Мы предлагаем поставки хлопка напрямую из Узбекистана, без посредников.","Biz paxtani toʻgʻridan-toʻgʻri Oʻzbekistondan, vositachilarsiz yetkazib berishni taklif qilamiz."],
 [0,"Интересно. А какие у вас условия оплаты?","Qiziq. Toʻlov shartlaringiz qanday?"],
 [1,"Пятьдесят процентов предоплаты, остальное — после доставки.","Ellik foiz oldindan toʻlov, qolgani — yetkazib berilgandan keyin."],
 [0,"Это нас не совсем устраивает. Можно ли обсудить тридцать процентов?","Bu bizga unchalik toʻgʻri kelmaydi. Oʻttiz foizni muhokama qilsak boʻladimi?"],
 [1,"Если вы подпишете договор на год, мы готовы пойти вам навстречу.","Agar bir yilga shartnoma imzolasangiz, biz sizga yon berishga tayyormiz."],
 [0,"Договорились. Пришлите, пожалуйста, проект договора.","Kelishdik. Iltimos, shartnoma loyihasini yuboring."]]});

TEXTS.push({ t:"Искусственный интеллект и мы", i:"🤖", lv:"C1", s:[
 ["За последние годы искусственный интеллект стал неотъемлемой частью нашей жизни.","Soʻnggi yillarda sunʼiy intellekt hayotimizning ajralmas qismiga aylandi."],
 ["Он помогает врачам ставить диагнозы, а студентам — изучать языки.","U shifokorlarga tashxis qoʻyishda, talabalarga esa til oʻrganishda yordam beradi."],
 ["Однако вместе с возможностями появляются и новые вопросы.","Biroq imkoniyatlar bilan birga yangi savollar ham paydo boʻlmoqda."],
 ["Неужели машины когда-нибудь заменят человека?","Nahotki mashinalar qachondir insonni almashtirsa?"],
 ["Большинство учёных считает, что это маловероятно.","Olimlarning aksariyati buni ehtimoldan uzoq deb hisoblaydi."],
 ["Ведь творчество, сочувствие и ответственность остаются человеческими качествами.","Axir ijodkorlik, hamdardlik va masʼuliyat insoniy fazilatlar boʻlib qolmoqda."],
 ["Тем не менее, чтобы не отстать, нам стоит учиться пользоваться новыми технологиями.","Shunga qaramay, ortda qolmaslik uchun yangi texnologiyalardan foydalanishni oʻrganishimiz kerak."],
 ["Иначе говоря, будущее за теми, кто умеет сочетать знания человека и возможности машин.","Boshqacha aytganda, kelajak inson bilimi va mashina imkoniyatlarini uygʻunlashtira oladiganlarniki."]],
 q:[["Olimlarning koʻpchiligi nima deb hisoblaydi?","Mashina insonni almashtirishi ehtimoldan uzoq","Mashinalar albatta insonni almashtiradi","Sunʼiy intellekt kerak emas"],["Qaysi fazilatlar insoniy boʻlib qoladi?","Ijodkorlik, hamdardlik, masʼuliyat","Tezlik va kuch","Xotira va hisob"],["Kelajak kimlarniki?","Inson bilimi va mashina imkoniyatlarini uygʻunlashtira oladiganlarniki","Faqat mashinalarniki","Faqat olimlarniki"]]});

ACH.push(["c1","🏔","C1 darajasi","C1 darslarining hammasi", s => LESSON_LV.every((l, i) => l !== "C1" || s.lessons[i])]);
