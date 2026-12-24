"use strict";
/* ============================================================
   💎 6-TOʻPLAM: B2 — chuqurlashtirilgan 10 dars
   ============================================================ */
const L6 = LESSONS.length;

LESSONS.push(
L("Majhul nisbatning 3 yoʻli","🏗","Дом построен · Дом строится · Дом строят",`
<p>Rus tilida «…ildi / …inmoqda» maʼnosini <b>uch xil</b> yoʻl bilan ifodalash mumkin. Ularni farqlash B2 darajasining asosiy belgisi.</p>
<h3>1. Qisqa sifatdosh — natija (сов.)</h3>
<div class="rule"><span class="ru">Дом построен.</span> — Uy qurildi (tayyor).<br><span class="ru">Письмо написано.</span> — Xat yozildi.<br><span class="ru">Магазин закрыт.</span> — Doʻkon yopiq.</div>
<h3>2. -ся feʼl — jarayon, odat (несов.)</h3>
<div class="rule"><span class="ru">Дом строится.</span> — Uy qurilmoqda.<br><span class="ru">Здесь продаются билеты.</span> — Bu yerda chipta sotiladi.</div>
<h3>3. Noaniq shaxs (они) — soʻzlashuvda eng koʻp</h3>
<div class="rule"><span class="ru">Здесь строят школу.</span> — Bu yerda maktab quryapti(lar).<br><span class="ru">Меня зовут Азиз.</span> — Meni Aziz deb chaqirishadi.<br><span class="ru">Говорят, завтра будет снег.</span> — Ertaga qor yogʻar ekan.</div>
<table><tr><th>Yoʻl</th><th>Misol</th><th>Uslub</th></tr>
<tr><td>построен</td><td class="ru">Мост построен в 2020 году.</td><td>rasmiy, natija</td></tr>
<tr><td>строится</td><td class="ru">Мост строится уже год.</td><td>yangilik, jarayon</td></tr>
<tr><td>строят</td><td class="ru">Мост строят турецкие рабочие.</td><td>soʻzlashuv</td></tr></table>
<div class="tip">💡 Bajaruvchi Творительный kelishikda: <span class="ru">Роман написан Толстым.</span> Soʻzlashuvda esa: <span class="ru">Этот роман написал Толстой.</span></div>`,
[["Музей открыт с девяти до шести.","Muzey toʻqqizdan oltigacha ochiq."],["Новая школа строится в нашем районе.","Tumanimizda yangi maktab qurilmoqda."],["В Ташкенте строят новое метро.","Toshkentda yangi metro qurishyapti."],["Решение уже принято.","Qaror allaqachon qabul qilingan."],["Говорят, он уехал за границу.","Aytishlaricha, u chet elga ketgan."],["Эта картина написана в XIX веке.","Bu rasm XIX asrda chizilgan."],["Здесь не курят.","Bu yerda chekilmaydi."],["Все билеты проданы.","Hamma chiptalar sotilgan."]],
[["«Xat yozildi» (natija)","Письмо написано","Письмо пишется","Письмо пишет"],["«Uy qurilmoqda» (jarayon)","Дом строится","Дом построен","Дом построился бы"],["«Ertaga qor yogʻar ekan» (eshitgan gap)","Говорят, завтра будет снег","Говорится, завтра будет снег","Сказано завтра снег"],["«Roman Tolstoy tomonidan yozilgan»","Роман написан Толстым","Роман написан Толстой","Роман написан Толстого"],["«Doʻkon yopiq»","Магазин закрыт","Магазин закрывает","Магазин закрытый есть"],["«Qaror qabul qilindi»","Решение принято","Решение принялось","Решение принимает"],["«Bu yerda chipta sotiladi»","Здесь продаются билеты","Здесь продают себя билеты","Здесь проданы билеты всегда"],["Soʻzlashuvda eng koʻp qaysi yoʻl?","noaniq shaxs (они)","qisqa sifatdosh","-ся feʼl"],["«Hamma chiptalar sotilgan»","Все билеты проданы","Все билеты продали себя","Все билеты продаются уже"],["«Uni Anna deb chaqirishadi»","Её зовут Анна","Её зовётся Анна","Она зовут Анна"]]),

L("Koʻchma maʼnoli feʼllar","🎭","Дождь идёт · Тебе идёт · Фильм идёт",`
<p>Eng oddiy feʼllar ham rus tilida <b>koʻchma maʼnolarda</b> ishlatiladi. Ularni bilmasangiz, oddiy gaplarni ham tushunmay qolasiz.</p>
<h3>1. идти</h3>
<table><tr><td class="ru">Идёт дождь.</td><td>Yomgʻir yogʻyapti.</td></tr>
<tr><td class="ru">Тебе идёт это платье.</td><td>Bu koʻylak senga yarashadi.</td></tr>
<tr><td class="ru">Сейчас идёт фильм.</td><td>Hozir film namoyish etilmoqda.</td></tr>
<tr><td class="ru">Время идёт.</td><td>Vaqt oʻtyapti.</td></tr>
<tr><td class="ru">Речь идёт о деньгах.</td><td>Gap pul haqida ketyapti.</td></tr></table>
<h3>2. стоять, лежать, сидеть</h3>
<table><tr><td class="ru">Стоит жара.</td><td>Jazirama turibdi.</td></tr>
<tr><td class="ru">Ответственность лежит на нас.</td><td>Masʼuliyat bizning zimmamizda.</td></tr>
<tr><td class="ru">Он сидит без работы.</td><td>U ishsiz yuribdi.</td></tr>
<tr><td class="ru">Этот фильм стоит посмотреть.</td><td>Bu filmni koʻrishga arziydi.</td></tr></table>
<h3>3. брать, держать, ходить</h3>
<div class="rule"><span class="ru">Он берёт пример с отца.</span> — U otasidan oʻrnak oladi.<br><span class="ru">Держи меня в курсе.</span> — Meni xabardor qilib tur.<br><span class="ru">Ходят слухи…</span> — Mish-mishlar yuribdi…</div>
<div class="tip">💡 Bunday iboralarni soʻzma-soʻz tarjima qilmang — butunligicha yod oling.</div>`,
[["Снег идёт третий день.","Uchinchi kundan beri qor yogʻyapti."],["Тебе очень идёт эта причёска.","Bu soch turmagi senga juda yarashadi."],["О чём идёт речь?","Gap nima haqida?"],["В кинотеатре идёт новый фильм.","Kinoteatrda yangi film namoyish etilmoqda."],["Вся ответственность лежит на директоре.","Butun masʼuliyat direktorning zimmasida."],["Эту книгу стоит прочитать.","Bu kitobni oʻqishga arziydi."],["Держи меня в курсе событий.","Voqealardan meni xabardor qilib tur."],["Ходят слухи, что завод закроют.","Zavod yopilarkan degan mish-mishlar yuribdi."]],
[["«Bu rang senga yarashadi»","Тебе идёт этот цвет","Тебя идёт этот цвет","Ты идёшь этот цвет"],["«Gap nima haqida?»","О чём идёт речь?","Что идёт речь?","О чём речь ходит?"],["«Masʼuliyat bizning zimmamizda»","Ответственность лежит на нас","Ответственность стоит на нас","Ответственность сидит у нас"],["«Bu filmni koʻrishga arziydi»","Этот фильм стоит посмотреть","Этот фильм лежит посмотреть","Этот фильм идёт смотреть"],["«Meni xabardor qilib tur»","Держи меня в курсе","Бери меня в курсе","Стой меня в курсе"],["«Mish-mishlar yuribdi»","Ходят слухи","Идут слухи","Бегут слухи"],["«Время идёт» maʼnosi","Vaqt oʻtyapti","Vaqt keldi","Soat yuryapti"],["«U otasidan oʻrnak oladi»","Он берёт пример с отца","Он берёт пример от отца","Он держит пример отца"],["«Сидеть без работы» maʼnosi","ishsiz yurmoq","ishda oʻtirmoq","dam olmoq"],["«Hozir yangi spektakl qoʻyilmoqda»","Сейчас идёт новый спектакль","Сейчас стоит новый спектакль","Сейчас ходит новый спектакль"]]),

L("Jamlovchi sonlar: двое, трое, оба","👥","Нас было трое · Оба брата · Двое детей",`
<p>Odamlar sonini aytganda rus tili maxsus <b>jamlovchi sonlardan</b> foydalanadi.</p>
<h3>1. двое, трое, четверо…</h3>
<table><tr><td class="ru">двое</td><td>ikkovi</td></tr><tr><td class="ru">трое</td><td>uchovi</td></tr><tr><td class="ru">четверо</td><td>toʻrtovi</td></tr><tr><td class="ru">пятеро</td><td>beshovi</td></tr></table>
<div class="rule">Qachon ishlatiladi:<br>• erkaklar va bolalar uchun: <span class="ru">двое мужчин, трое детей</span><br>• «нас, вас, их» bilan: <span class="ru">Нас было пятеро.</span><br>• faqat koʻplikda boʻladigan otlar bilan: <span class="ru">двое суток, трое ножниц</span></div>
<h3>2. оба / обе — ikkalasi</h3>
<div class="rule"><span class="ru">оба брата</span> — ikkala aka-uka (erkak / oʻrta jins)<br><span class="ru">обе сестры</span> — ikkala opa-singil (ayol jinsi)<br><span class="ru">с обеих сторон</span> — ikkala tomondan</div>
<div class="warn">⚠️ Ayollar uchun jamlovchi son ishlatilmaydi: <span class="ru">три женщины</span> ✅, «трое женщин» ❌.</div>`,
[["У нас двое детей.","Bizning ikkita farzandimiz bor."],["Нас было трое.","Biz uch kishi edik."],["Оба брата живут в Москве.","Ikkala aka-uka Moskvada yashaydi."],["Обе девушки говорят по-русски.","Ikkala qiz ham ruscha gapiradi."],["Мы ехали двое суток.","Biz ikki sutka yoʻl yurdik."],["К нам пришли четверо друзей.","Bizga toʻrt doʻst keldi."],["С обеих сторон стояли деревья.","Ikkala tomonda daraxtlar turardi."],["Их было пятеро.","Ular besh kishi edi."]],
[["«Bizning uchta farzandimiz bor»","У нас трое детей","У нас три детей","У нас трое ребёнка"],["«Ikkala opa-singil»","обе сестры","оба сестры","обои сестры"],["«Ikkala aka-uka»","оба брата","обе брата","оба братья"],["«Biz besh kishi edik»","Нас было пятеро","Нас было пять","Мы было пятеро"],["«ikki sutka»","двое суток","два суток","две сутки"],["«uch ayol»","три женщины","трое женщин","третье женщины"],["«ikkala tomondan»","с обеих сторон","с обоих сторон","с обе стороны"],["«двое» kimlar uchun ishlatiladi?","erkaklar va bolalar","faqat ayollar","narsalar"],["«toʻrt doʻst»","четверо друзей","четыре друзья","четверо друга"],["«Ikkalasi ham haq» (erkaklar)","Оба правы","Обе правы","Обои правы"]]),

L("Nozik predloglar: по приезде, сквозь","🧭","По приезде · Сквозь туман · Вдоль реки",`
<p>B2 darajasida predloglarning kamroq uchraydigan, lekin muhim maʼnolarini bilish kerak.</p>
<h3>1. по + Предложный = «…gandan keyin» (rasmiy)</h3>
<div class="rule"><span class="ru">по приезде</span> — kelgandan keyin<br><span class="ru">по окончании университета</span> — universitetni tugatgach<br><span class="ru">по возвращении домой</span> — uyga qaytgach</div>
<h3>2. Makon predloglari</h3>
<table><tr><td class="ru">вдоль реки</td><td>daryo boʻylab</td></tr>
<tr><td class="ru">сквозь туман</td><td>tuman orasidan</td></tr>
<tr><td class="ru">вокруг дома</td><td>uy atrofida</td></tr>
<tr><td class="ru">среди друзей</td><td>doʻstlar orasida</td></tr>
<tr><td class="ru">напротив школы</td><td>maktab qarshisida</td></tr>
<tr><td class="ru">посреди площади</td><td>maydon oʻrtasida</td></tr></table>
<h3>3. в или на?</h3>
<div class="rule"><span class="ru">на Кавказе, на Урале, на Камчатке</span> — togʻ, hudud<br><span class="ru">в Узбекистане, в Москве</span> — davlat, shahar<br><span class="ru">на почте, на вокзале, на заводе</span> — maxsus joylar<br><span class="ru">на концерте, на уроке</span> — tadbirlar</div>
<div class="tip">💡 «через» = ustidan, orqali (lekin toʻsiqsiz): <span class="ru">через мост</span>; «сквозь» = toʻsiqni yorib: <span class="ru">сквозь толпу</span>.</div>`,
[["По приезде в Москву позвони мне.","Moskvaga kelgach, menga qoʻngʻiroq qil."],["По окончании университета он стал врачом.","Universitetni tugatgach, u shifokor boʻldi."],["Мы гуляли вдоль реки.","Biz daryo boʻylab sayr qildik."],["Солнце светило сквозь облака.","Quyosh bulutlar orasidan nur sochardi."],["Напротив школы есть парк.","Maktab qarshisida park bor."],["Среди моих друзей много врачей.","Doʻstlarim orasida shifokorlar koʻp."],["Он работает на заводе.","U zavodda ishlaydi."],["Посреди площади стоит памятник.","Maydon oʻrtasida haykal turibdi."]],
[["«kelgach» (rasmiy)","по приезде","по приезду","на приезде"],["«daryo boʻylab»","вдоль реки","вдоль реку","сквозь реки"],["«tuman orasidan»","сквозь туман","сквозь тумана","через туманом"],["«maktab qarshisida»","напротив школы","напротив школу","напротив школе"],["«doʻstlar orasida»","среди друзей","среди друзья","среди друзьям"],["«pochtada»","на почте","в почте","на почту"],["«Uralda»","на Урале","в Урале","на Урал"],["«tugatgach» (rasmiy)","по окончании","по окончанию","по окончание"],["«maydon oʻrtasida»","посреди площади","посреди площадь","посредине площадью"],["Olomonni yorib oʻtmoq","пройти сквозь толпу","пройти через толпой","пройти вдоль толпа"]]),

L("Rasmiy elektron yozishma","📧","Добрый день! · Направляю вам · С уважением",`
<p>Ishda rus tilida email yozish — eng koʻp kerak boʻladigan koʻnikmalardan biri.</p>
<h3>1. Boshlanish</h3>
<div class="rule"><span class="ru">Добрый день, Иван Петрович!</span> — eng xavfsiz salom<br><span class="ru">Уважаемые коллеги!</span> — guruhga<br><span class="ru">Здравствуйте, Анна!</span> — yarim rasmiy</div>
<h3>2. Asosiy qism iboralari</h3>
<table><tr><td class="ru">Направляю вам отчёт.</td><td>Sizga hisobotni yuboryapman.</td></tr>
<tr><td class="ru">Во вложении — договор.</td><td>Ilovada — shartnoma.</td></tr>
<tr><td class="ru">Прошу подтвердить получение.</td><td>Olganingizni tasdiqlashingizni soʻrayman.</td></tr>
<tr><td class="ru">Сообщаю, что встреча переносится.</td><td>Uchrashuv koʻchirilganini maʼlum qilaman.</td></tr>
<tr><td class="ru">Буду признателен за ответ.</td><td>Javobingiz uchun minnatdor boʻlardim.</td></tr></table>
<h3>3. Yakun</h3>
<div class="rule"><span class="ru">Заранее спасибо.</span> — Oldindan rahmat.<br><span class="ru">С уважением, Азиз Каримов.</span> — Hurmat bilan…<br><span class="ru">Хорошего дня!</span> — Kuningiz xayrli oʻtsin!</div>
<div class="tip">💡 Rus ish yozishmasida ism + otasining ismi bilan murojaat qilish (<span class="ru">Иван Петрович</span>) — hurmat belgisi.</div>`,
[["Добрый день, Ольга Сергеевна!","Xayrli kun, Olga Sergeyevna!"],["Направляю вам презентацию к завтрашней встрече.","Ertangi uchrashuv uchun taqdimotni yuboryapman."],["Во вложении вы найдёте договор.","Shartnomani ilovada topasiz."],["Прошу подтвердить получение письма.","Xatni olganingizni tasdiqlashingizni soʻrayman."],["Буду признателен за быстрый ответ.","Tezkor javobingiz uchun minnatdor boʻlardim."],["К сожалению, я не смогу присутствовать.","Afsuski, ishtirok eta olmayman."],["Заранее спасибо за помощь.","Yordamingiz uchun oldindan rahmat."],["С уважением, Азиз Каримов.","Hurmat bilan, Aziz Karimov."]],
[["Eng xavfsiz rasmiy salom","Добрый день!","Привет!","Хай!"],["«Ilovada — shartnoma»","Во вложении — договор","В приложение договор","На вложении договор"],["«…yuboryapman» (rasmiy)","Направляю","Кидаю","Шлю тебе"],["«Javobingiz uchun minnatdor boʻlardim»","Буду признателен за ответ","Буду благодарный ответу","Благодарю ответ ваш"],["«Oldindan rahmat»","Заранее спасибо","Перед спасибо","Сначала благодарю"],["Hurmatli murojaat","Иван Петрович","Ванька","Иванушка"],["Xatni rasmiy yakunlash","С уважением","Целую","Пока-пока"],["«Uchrashuv koʻchirilganini maʼlum qilaman»","Сообщаю, что встреча переносится","Говорю, встреча двигается","Пишу, встреча идёт"],["«Olganingizni tasdiqlang»","Прошу подтвердить получение","Прошу утвердить получать","Прошу доказать получение"],["«Ishtirok eta olmayman»","Не смогу присутствовать","Не смогу присутствие","Не могу присутствующий"]]),

L("Mavzuni kiritish: что касается…","🎤","Что касается…, то… · Если говорить о…",`
<p>Nutqda yangi mavzuga silliq oʻtish uchun maxsus qoliplar ishlatiladi.</p>
<h3>1. Что касается + Родительный, то…</h3>
<div class="rule"><span class="ru">Что касается работы, то всё хорошо.</span> — Ishga kelsak, hammasi yaxshi.<br><span class="ru">Что касается меня, то я согласен.</span> — Menga kelsak, roziman.</div>
<h3>2. Boshqa qoliplar</h3>
<table><tr><td class="ru">Если говорить о…</td><td>…haqida gapiradigan boʻlsak</td></tr>
<tr><td class="ru">Говоря о…</td><td>…haqida gapirganda</td></tr>
<tr><td class="ru">Относительно…</td><td>…ga nisbatan</td></tr>
<tr><td class="ru">Кстати о…</td><td>…aytmoqchi</td></tr>
<tr><td class="ru">Перейдём к…</td><td>…ga oʻtaylik</td></tr>
<tr><td class="ru">Вернёмся к…</td><td>…ga qaytaylik</td></tr></table>
<h3>3. Fikrni tartiblash</h3>
<div class="rule"><span class="ru">Во-первых… Во-вторых… В-третьих…</span><br><span class="ru">Прежде всего…</span> — Avvalo…<br><span class="ru">Наконец…</span> — Nihoyat…<br><span class="ru">Подводя итог…</span> — Xulosa qilib…</div>
<div class="tip">💡 «Что касается…» dan keyin ikkinchi qismda «то» qoʻyiladi — buni unutmang!</div>`,
[["Что касается цены, то она нас устраивает.","Narxga kelsak, u bizni qoniqtiradi."],["Что касается меня, то я против.","Menga kelsak, men qarshiman."],["Если говорить о погоде, то лето было жарким.","Ob-havo haqida gapiradigan boʻlsak, yoz issiq boʻldi."],["Кстати о деньгах, ты вернул долг?","Aytmoqchi, pul masalasida — qarzni qaytardingmi?"],["Перейдём ко второму вопросу.","Ikkinchi masalaga oʻtaylik."],["Во-первых, это дорого, во-вторых, неудобно.","Birinchidan, bu qimmat, ikkinchidan, noqulay."],["Подводя итог, можно сказать, что проект успешен.","Xulosa qilib, loyiha muvaffaqiyatli deyish mumkin."],["Прежде всего, хочу поблагодарить всех.","Avvalo, barchaga minnatdorchilik bildirmoqchiman."]],
[["«Ishga kelsak, …»","Что касается работы, то…","Что касается работу, то…","Что касается работой…"],["«Menga kelsak»","Что касается меня","Что касается мне","Что касается я"],["«…ga oʻtaylik»","Перейдём к…","Перейдём на…","Пройдём к…"],["«Xulosa qilib…»","Подводя итог…","Подводить итог…","Подведя итога…"],["«Birinchidan»","Во-первых","В-первых","Во-первое"],["«Avvalo»","Прежде всего","Перед всем","Прежде всех"],["«Aytmoqchi, … haqida»","Кстати о…","Кстати про ли…","Кстатьи…"],["«Что касается…» dan keyin keladigan soʻz","то","что","так"],["«…ga qaytaylik»","Вернёмся к…","Вернёмся в…","Вернёмся на…"],["«…ga nisbatan» (rasmiy)","Относительно…","Отношением…","Относительный…"]]),

L("Taxmin va ehtimollik","🤔","Должно быть · Вряд ли · Наверняка",`
<p>Ona tili egalari kamdan-kam «aniq» gapiradi — ular <b>taxmin darajasini</b> nozik ifodalaydi.</p>
<h3>Ishonch shkalasi</h3>
<table><tr><th>Ishonch</th><th>Ibora</th><th>Maʼnosi</th></tr>
<tr><td>100%</td><td class="ru">несомненно, безусловно</td><td>shubhasiz</td></tr>
<tr><td>90%</td><td class="ru">наверняка, точно</td><td>aniq, albatta</td></tr>
<tr><td>75%</td><td class="ru">должно быть, видимо</td><td>shekilli, chamasi</td></tr>
<tr><td>50%</td><td class="ru">возможно, может быть</td><td>ehtimol</td></tr>
<tr><td>25%</td><td class="ru">вряд ли</td><td>…shi qiyin</td></tr>
<tr><td>0%</td><td class="ru">ни в коем случае</td><td>hech qachon</td></tr></table>
<h3>Misollar</h3>
<div class="rule"><span class="ru">Он, должно быть, устал.</span> — U charchagan boʻlsa kerak.<br><span class="ru">Вряд ли он придёт.</span> — U kelishi gumon.<br><span class="ru">Наверняка ты прав.</span> — Albatta, sen haqsan.<br><span class="ru">Неужели это правда?</span> — Nahotki bu rost boʻlsa?</div>
<div class="tip">💡 <span class="ru">наверное</span> — «ehtimol» (50–70%), <span class="ru">наверняка</span> — «aniq» (90%). Koʻpchilik ularni chalkashtiradi!</div>`,
[["Он, должно быть, забыл о встрече.","U uchrashuvni unutgan boʻlsa kerak."],["Вряд ли мы успеем к началу.","Boshlanishiga ulgurishimiz gumon."],["Наверняка завтра будет дождь.","Ertaga aniq yomgʻir yogʻadi."],["Возможно, я ошибаюсь.","Ehtimol, men adashayotgandirman."],["Видимо, никого нет дома.","Shekilli, uyda hech kim yoʻq."],["Безусловно, это важный вопрос.","Shubhasiz, bu muhim masala."],["Ни в коем случае не открывай эту дверь!","Hech qachon bu eshikni ochma!"],["Наверное, он уже спит.","Ehtimol, u allaqachon uxlayotgandir."]],
[["«…shi gumon»","вряд ли","наверняка","безусловно"],["«aniq, 90%»","наверняка","наверное","вряд ли"],["«…boʻlsa kerak»","должно быть","может ли","было бы"],["«Hech qachon!»","Ни в коем случае!","Ни в каком случай!","Не в коем случае!"],["«shubhasiz»","безусловно","возможно","видимо"],["«Ehtimol, men adashyapman»","Возможно, я ошибаюсь","Возможный, я ошибаюсь","Возможно, я ошибусь бы"],["«наверное» ishonch darajasi","50–70%","100%","0%"],["«Shekilli, uyda hech kim yoʻq»","Видимо, никого нет дома","Видно, никто нет дома","Видимо, ничего не дома"],["«U kelishi gumon»","Вряд ли он придёт","Вряд он придёт","Вряд ли он не придёт"],["«Nahotki bu rost?»","Неужели это правда?","Разве ли это правда?","Неуже это правда?"]]),

L("Qiyoslash va qarama-qarshilik","⚖️","В отличие от · По сравнению с · Тогда как",`
<p>Ikki narsani solishtirish — insho, imtihon va bahsda eng koʻp kerak boʻladigan koʻnikma.</p>
<h3>1. Predlog iboralari</h3>
<table><tr><td class="ru">в отличие от + Р.п.</td><td>…dan farqli oʻlaroq</td></tr>
<tr><td class="ru">по сравнению с + Т.п.</td><td>…ga nisbatan</td></tr>
<tr><td class="ru">подобно + Д.п.</td><td>…ga oʻxshab</td></tr>
<tr><td class="ru">наряду с + Т.п.</td><td>…bilan bir qatorda</td></tr></table>
<h3>2. Bogʻlovchilar</h3>
<div class="rule"><span class="ru">…, тогда как…</span> — …, holbuki…<br><span class="ru">…, в то время как…</span> — …, ayni paytda esa…<br><span class="ru">…, а…</span> — …, … esa<br><span class="ru">Если…, то…</span> — Agar …, unda…</div>
<h3>3. Oʻxshashlik</h3>
<div class="rule"><span class="ru">так же, как и…</span> — xuddi … kabi<br><span class="ru">точно так же</span> — aynan shunday<br><span class="ru">аналогично</span> — xuddi shunday</div>
<div class="tip">💡 <span class="ru">В отличие от города, в деревне тихо.</span> — Shahardan farqli oʻlaroq, qishloqda sokin.</div>`,
[["В отличие от брата, я люблю читать.","Akamdan farqli oʻlaroq, men oʻqishni yaxshi koʻraman."],["По сравнению с прошлым годом цены выросли.","Oʻtgan yilga nisbatan narxlar oshdi."],["Москва большая, тогда как Самарканд уютный.","Moskva katta, Samarqand esa shinam."],["Наряду с русским он знает английский.","Rus tili bilan bir qatorda u ingliz tilini biladi."],["Подобно отцу, он стал врачом.","Otasiga oʻxshab, u shifokor boʻldi."],["Летом здесь жарко, а зимой холодно.","Bu yerda yozda issiq, qishda esa sovuq."],["Он, так же как и я, любит футбол.","U ham xuddi men kabi futbolni yaxshi koʻradi."],["В то время как одни спорят, другие работают.","Biri bahslashayotganda, boshqalar ishlayapti."]],
[["«…dan farqli oʻlaroq»","в отличие от","в отличие с","по отличию от"],["«oʻtgan yilga nisbatan»","по сравнению с прошлым годом","по сравнению прошлого года","в сравнении к прошлому году"],["«holbuki»","тогда как","когда так","потому как"],["«otasiga oʻxshab»","подобно отцу","подобно отца","подобный отцом"],["«…bilan bir qatorda»","наряду с","рядом от","наряду к"],["«xuddi men kabi»","так же, как и я","также, как я бы","такой же я"],["«в отличие от» qaysi kelishik talab qiladi?","Родительный","Творительный","Дательный"],["«по сравнению с» qaysi kelishik?","Творительный","Родительный","Предложный"],["«Shahardan farqli oʻlaroq»","В отличие от города","В отличие города","В отличии от город"],["«aynan shunday»","точно так же","точно такой","так точно же"]]),

L("Sabab: вследствие, ввиду, в силу","🔎","Вследствие аварии · Ввиду того что",`
<p>Rasmiy va ilmiy nutqda «sabab» uchun oddiy «потому что» dan boshqa koʻplab vositalar bor.</p>
<h3>1. Rasmiy predloglar (+ Родительный)</h3>
<table><tr><td class="ru">вследствие аварии</td><td>avariya oqibatida</td></tr>
<tr><td class="ru">ввиду плохой погоды</td><td>yomon ob-havo sababli</td></tr>
<tr><td class="ru">в силу обстоятельств</td><td>vaziyat taqozosi bilan</td></tr>
<tr><td class="ru">по причине болезни</td><td>kasallik sababli</td></tr>
<tr><td class="ru">в связи с ремонтом</td><td>taʼmir munosabati bilan (+Т.п.)</td></tr></table>
<h3>2. Bogʻlovchilar</h3>
<div class="rule"><span class="ru">поскольку</span> — chunki (rasmiy)<br><span class="ru">ввиду того что</span> — …ligi sababli<br><span class="ru">в силу того что</span> — …ligi tufayli<br><span class="ru">ибо</span> — zero (kitobiy)</div>
<h3>3. Soʻzlashuvda</h3>
<div class="rule"><span class="ru">из-за</span> (salbiy), <span class="ru">благодаря</span> (ijobiy), <span class="ru">от</span> (holat: <span class="ru">дрожать от холода</span>), <span class="ru">с</span> (<span class="ru">с горя</span>), <span class="ru">по</span> (<span class="ru">по ошибке</span>)</div>
<div class="tip">💡 <span class="ru">от</span> — ixtiyorsiz holat sababi: <span class="ru">плакать от радости</span> — xursandlikdan yigʻlamoq.</div>`,
[["Вследствие аварии движение было остановлено.","Avariya oqibatida harakat toʻxtatildi."],["Ввиду плохой погоды рейс отменили.","Yomon ob-havo sababli reys bekor qilindi."],["В связи с ремонтом магазин закрыт.","Taʼmir munosabati bilan doʻkon yopiq."],["Поскольку времени мало, начнём сразу.","Vaqt kam boʻlgani uchun darhol boshlaymiz."],["Он не пришёл по причине болезни.","U kasallik sababli kelmadi."],["Дети дрожали от холода.","Bolalar sovuqdan titrardi."],["Я взял твою ручку по ошибке.","Ruchkangni adashib oldim."],["В силу обстоятельств я вынужден отказаться.","Vaziyat taqozosi bilan rad etishga majburman."]],
[["«avariya oqibatida»","вследствие аварии","вследствие аварию","следствием аварии"],["«yomon ob-havo sababli»","ввиду плохой погоды","в виду плохая погода","ввиду плохой погодой"],["«taʼmir munosabati bilan»","в связи с ремонтом","в связи ремонта","в связке с ремонтом"],["«sovuqdan titramoq»","дрожать от холода","дрожать из-за холод","дрожать с холодом"],["«adashib»","по ошибке","от ошибки","с ошибкой"],["«kasallik sababli» (rasmiy)","по причине болезни","по причину болезни","причиной болезнь"],["«chunki» (rasmiy)","поскольку","поэтому","потом"],["«xursandlikdan yigʻlamoq»","плакать от радости","плакать из-за радости","плакать благодаря радости"],["«zero» (kitobiy)","ибо","либо","дабы"],["«vaziyat taqozosi bilan»","в силу обстоятельств","в силе обстоятельств","силой обстоятельства"]]),

L("Oʻzini taqdim etish va intervyu","💼","Мои сильные стороны · Я умею работать в команде",`
<p>Ish suhbatida oʻzingiz haqingizda ishonchli va aniq gapirish — B2 darajasi talabi.</p>
<h3>1. Tajriba</h3>
<div class="rule"><span class="ru">У меня пятилетний опыт работы в сфере IT.</span> — IT sohasida 5 yillik tajribam bor.<br><span class="ru">Я отвечал за продажи.</span> — Men savdo uchun masʼul edim.<br><span class="ru">Я руководил командой из десяти человек.</span> — 10 kishilik jamoaga rahbarlik qilganman.</div>
<h3>2. Kuchli va zaif tomonlar</h3>
<table><tr><td class="ru">Мои сильные стороны — …</td><td>Mening kuchli tomonlarim — …</td></tr>
<tr><td class="ru">Я умею работать в команде.</td><td>Jamoada ishlay olaman.</td></tr>
<tr><td class="ru">Я быстро обучаюсь.</td><td>Tez oʻrganaman.</td></tr>
<tr><td class="ru">Я стрессоустойчив.</td><td>Stressga chidamliman.</td></tr>
<tr><td class="ru">Мне иногда не хватает терпения.</td><td>Baʼzan sabrim yetishmaydi.</td></tr></table>
<h3>3. Motivatsiya</h3>
<div class="rule"><span class="ru">Меня привлекает ваша компания, потому что…</span><br><span class="ru">Я хотел бы развиваться в этой области.</span><br><span class="ru">Через пять лет я вижу себя руководителем отдела.</span></div>
<div class="tip">💡 Har bir kuchli tomonni misol bilan isbotlang: <span class="ru">Например, в прошлом году я…</span></div>`,
[["У меня трёхлетний опыт работы бухгалтером.","Menda buxgalter sifatida 3 yillik tajriba bor."],["Я отвечал за работу с клиентами.","Men mijozlar bilan ishlash uchun masʼul edim."],["Мои сильные стороны — ответственность и пунктуальность.","Kuchli tomonlarim — masʼuliyat va aniqlik."],["Я умею работать в команде и под давлением.","Jamoada va bosim ostida ishlay olaman."],["Мне иногда не хватает опыта публичных выступлений.","Baʼzan omma oldida chiqish tajribam yetishmaydi."],["Меня привлекает возможность профессионального роста.","Meni kasbiy oʻsish imkoniyati jalb qiladi."],["Через пять лет я вижу себя руководителем.","Besh yildan keyin oʻzimni rahbar sifatida koʻraman."],["Какие у вас есть вопросы к нам?","Bizga qanday savollaringiz bor?"]],
[["«5 yillik tajribam bor»","У меня пятилетний опыт","У меня пять лет опыт","У меня пятилетнего опыта"],["«…uchun masʼul edim»","Я отвечал за…","Я отвечал на…","Я ответственный к…"],["«kuchli tomonlarim»","мои сильные стороны","мои крепкие бока","мои сильные места"],["«Jamoada ishlay olaman»","Я умею работать в команде","Я могу работать с командой бы","Я знаю работать в команде"],["«Sabrim yetishmaydi»","Мне не хватает терпения","Я не хватаю терпения","Мне не хватает терпение"],["«Tez oʻrganaman»","Я быстро обучаюсь","Я быстро обучаю","Я скоро учу"],["«…ga rahbarlik qilganman»","Я руководил командой","Я руководил команду","Я руководил команды"],["«Besh yildan keyin oʻzimni … koʻraman»","Через пять лет я вижу себя…","Через пять лет я смотрю меня…","Пять лет спустя видеть себе…"],["«Meni … jalb qiladi»","Меня привлекает…","Мне привлекает…","Я привлекаю…"],["«стрессоустойчивый» maʼnosi","stressga chidamli","stressga moyil","stressdan qochuvchi"]])
);
LESSON_LV.push("B2","B2","B2","B2","B2","B2","B2","B2","B2","B2");
