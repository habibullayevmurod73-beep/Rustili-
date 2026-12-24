"use strict";
/* ============================================================
   👑 7-TOʻPLAM: C1 — ekspert darajasi, 10 dars
   ============================================================ */
const L7 = LESSONS.length;

LESSONS.push(
L("Ot + feʼl birikmalari","🧱","Принять решение · Оказать помощь · Провести анализ",`
<p>Rasmiy va ilmiy nutqda oddiy feʼl oʻrniga <b>«feʼl + ot»</b> birikmasi ishlatiladi. Bu C1 uslubining asosiy belgisi.</p>
<h3>1. Asosiy birikmalar</h3>
<table><tr><th>Oddiy</th><th>Rasmiy</th><th>Maʼnosi</th></tr>
<tr><td class="ru">решить</td><td class="ru">принять решение</td><td>qaror qabul qilmoq</td></tr>
<tr><td class="ru">помочь</td><td class="ru">оказать помощь</td><td>yordam koʻrsatmoq</td></tr>
<tr><td class="ru">проанализировать</td><td class="ru">провести анализ</td><td>tahlil oʻtkazmoq</td></tr>
<tr><td class="ru">влиять</td><td class="ru">оказывать влияние</td><td>taʼsir koʻrsatmoq</td></tr>
<tr><td class="ru">участвовать</td><td class="ru">принимать участие</td><td>ishtirok etmoq</td></tr>
<tr><td class="ru">контролировать</td><td class="ru">осуществлять контроль</td><td>nazoratni amalga oshirmoq</td></tr></table>
<h3>2. Feʼlni toʻgʻri tanlash</h3>
<div class="rule"><span class="ru">играть роль</span> (rol oʻynamoq), <span class="ru">иметь значение</span> (ahamiyatga ega boʻlmoq), <span class="ru">нести ответственность</span> (masʼuliyatni zimmasiga olmoq), <span class="ru">одержать победу</span> (gʻalaba qozonmoq), <span class="ru">потерпеть поражение</span> (magʻlubiyatga uchramoq), <span class="ru">задать вопрос</span> (savol bermoq)</div>
<div class="warn">⚠️ Feʼlni almashtirib boʻlmaydi: «сделать решение» ❌ → <span class="ru">принять решение</span> ✅; «дать вопрос» ❌ → <span class="ru">задать вопрос</span> ✅.</div>`,
[["Правительство приняло важное решение.","Hukumat muhim qaror qabul qildi."],["Врачи оказали пострадавшим первую помощь.","Shifokorlar jabrlanganlarga birinchi yordam koʻrsatdi."],["Мы провели анализ рынка.","Biz bozor tahlilini oʻtkazdik."],["Климат оказывает влияние на экономику.","Iqlim iqtisodiyotga taʼsir koʻrsatadi."],["Студенты приняли участие в конференции.","Talabalar konferensiyada ishtirok etdi."],["Это не имеет значения.","Buning ahamiyati yoʻq."],["Наша команда одержала победу.","Jamoamiz gʻalaba qozondi."],["Директор несёт ответственность за всё.","Direktor hamma narsa uchun javobgar."]],
[["«qaror qabul qilmoq»","принять решение","сделать решение","взять решение"],["«yordam koʻrsatmoq»","оказать помощь","дать помощь сделать","показать помощь"],["«savol bermoq»","задать вопрос","дать вопрос","сделать вопрос"],["«taʼsir koʻrsatmoq»","оказывать влияние","делать влияние","давать влияние"],["«ishtirok etmoq»","принимать участие","брать участие","делать участие"],["«gʻalaba qozonmoq»","одержать победу","взять победу","сделать победу"],["«magʻlubiyatga uchramoq»","потерпеть поражение","получить поражение бы","сделать поражение"],["«rol oʻynamoq»","играть роль","делать роль","иметь роль играть"],["«Buning ahamiyati yoʻq»","Это не имеет значения","Это не играет значения","Это не делает значение"],["«tahlil oʻtkazmoq»","провести анализ","сделать анализом","дать анализ"]]),

L("Kollokatsiyalar: крепкий чай","🍵","Крепкий чай · Сильный дождь · Глубокое уважение",`
<p>Soʻzlar oʻzaro maʼlum «juftlik»larda keladi. Oʻzbekchadan soʻzma-soʻz tarjima ularni buzadi.</p>
<h3>1. Sifat + ot</h3>
<table><tr><td class="ru">крепкий чай</td><td>quyuq choy (не «сильный»)</td></tr>
<tr><td class="ru">сильный дождь</td><td>kuchli yomgʻir</td></tr>
<tr><td class="ru">крепкий сон</td><td>qattiq uyqu</td></tr>
<tr><td class="ru">глубокое уважение</td><td>chuqur hurmat</td></tr>
<tr><td class="ru">горячая поддержка</td><td>qizgʻin qoʻllab-quvvatlash</td></tr>
<tr><td class="ru">высокая температура</td><td>baland harorat</td></tr>
<tr><td class="ru">тяжёлая болезнь</td><td>ogʻir kasallik</td></tr>
<tr><td class="ru">густой туман</td><td>quyuq tuman</td></tr></table>
<h3>2. Ravish + feʼl / sifat</h3>
<div class="rule"><span class="ru">горячо любить</span> — qizgʻin sevmoq<br><span class="ru">глубоко убеждён</span> — qatʼiy ishonaman<br><span class="ru">крайне важно</span> — oʻta muhim<br><span class="ru">полностью согласен</span> — toʻliq qoʻshilaman<br><span class="ru">наотрез отказаться</span> — keskin rad etmoq</div>
<div class="tip">💡 Oʻzbekcha «kuchli choy» rus tilida <span class="ru">крепкий чай</span>, «kuchli shamol» esa <span class="ru">сильный ветер</span>. Juftlikni lugʻat bilan yod oling.</div>`,
[["Я люблю крепкий чай без сахара.","Shakarsiz quyuq choyni yaxshi koʻraman."],["Ночью шёл сильный дождь.","Kechasi kuchli yomgʻir yogʻdi."],["С глубоким уважением, ваш коллега.","Chuqur hurmat bilan, hamkasbingiz."],["Он наотрез отказался от предложения.","U taklifni keskin rad etdi."],["Я полностью с вами согласен.","Sizga toʻliq qoʻshilaman."],["Утром был густой туман.","Ertalab quyuq tuman bor edi."],["Это крайне важный вопрос.","Bu oʻta muhim masala."],["Ребёнок спал крепким сном.","Bola qattiq uyquda yotardi."]],
[["«quyuq choy»","крепкий чай","сильный чай","толстый чай"],["«kuchli yomgʻir»","сильный дождь","крепкий дождь","толстый дождь"],["«chuqur hurmat»","глубокое уважение","высокое уважение бы","толстое уважение"],["«keskin rad etmoq»","наотрез отказаться","сильно отказаться","крепко отказаться"],["«quyuq tuman»","густой туман","толстый туман","крепкий туман"],["«oʻta muhim»","крайне важно","концом важно","крайне важный бы"],["«qattiq uyqu»","крепкий сон","сильный сон","тяжкий спать"],["«toʻliq qoʻshilaman»","полностью согласен","целиком согласный","полно согласен"],["«ogʻir kasallik»","тяжёлая болезнь","крепкая болезнь","толстая болезнь"],["«qatʼiy ishonaman»","глубоко убеждён","крепко убеждён","высоко убеждён"]]),

L("Paronimlar: одеть / надеть","🔀","Одеть ребёнка · Надеть пальто · Представить / предоставить",`
<p><b>Paronimlar</b> — tovushi oʻxshash, maʼnosi har xil soʻzlar. Ona tili egalari ham ularda xato qiladi!</p>
<table><tr><th>Soʻz</th><th>Maʼnosi</th><th>Misol</th></tr>
<tr><td class="ru">надеть</td><td>oʻziga kiymoq</td><td class="ru">надеть пальто</td></tr>
<tr><td class="ru">одеть</td><td>boshqani kiyintirmoq</td><td class="ru">одеть ребёнка</td></tr>
<tr><td class="ru">представить</td><td>tanishtirmoq, tasavvur qilmoq</td><td class="ru">представить коллегу</td></tr>
<tr><td class="ru">предоставить</td><td>taqdim etmoq, bermoq</td><td class="ru">предоставить документы</td></tr>
<tr><td class="ru">эффектный</td><td>taʼsirchan, koʻzni qamashtiruvchi</td><td class="ru">эффектное платье</td></tr>
<tr><td class="ru">эффективный</td><td>samarali</td><td class="ru">эффективный метод</td></tr>
<tr><td class="ru">абонент</td><td>abonent (odam)</td><td class="ru">абонент недоступен</td></tr>
<tr><td class="ru">абонемент</td><td>abonement (chipta)</td><td class="ru">абонемент в бассейн</td></tr>
<tr><td class="ru">командированный</td><td>xizmat safaridagi</td><td class="ru">командированный сотрудник</td></tr>
<tr><td class="ru">командировочный</td><td>xizmat safariga oid</td><td class="ru">командировочные расходы</td></tr></table>
<div class="tip">💡 Eslab qolish usuli: <span class="ru">Надеть одежду, одеть Надежду</span> — kiyimni kiyasiz, Nadejdani kiyintirasiz.</div>`,
[["Надень шапку, на улице холодно.","Shapkangni kiy, koʻchada sovuq."],["Мама одела ребёнка.","Onasi bolani kiyintirdi."],["Позвольте представить моего коллегу.","Hamkasbimni tanishtirishga ijozat bering."],["Прошу предоставить все документы.","Barcha hujjatlarni taqdim etishingizni soʻrayman."],["Это очень эффективный метод.","Bu juda samarali usul."],["На ней было эффектное платье.","Uning ustida koʻzni qamashtiruvchi koʻylak bor edi."],["Абонент временно недоступен.","Abonent vaqtincha mavjud emas."],["Я купил абонемент в спортзал.","Sport zaliga abonement sotib oldim."]],
[["«Paltoni kiymoq» (oʻziga)","надеть пальто","одеть пальто","одеться пальто"],["«Bolani kiyintirmoq»","одеть ребёнка","надеть ребёнка","наодеть ребёнка"],["«Hujjatlarni taqdim etmoq»","предоставить документы","представить документам","поставить документы"],["«Hamkasbni tanishtirmoq»","представить коллегу","предоставить коллегу","поставить коллегу"],["«samarali usul»","эффективный метод","эффектный метод","эффектуальный метод"],["«taʼsirchan koʻylak»","эффектное платье","эффективное платье","эффектированное платье"],["«Abonent mavjud emas»","Абонент недоступен","Абонемент недоступен","Абонентство недоступно"],["«Basseynga abonement»","абонемент в бассейн","абонент в бассейн","абонементы бассейну"],["«Shapkangni kiy!»","Надень шапку!","Одень шапку!","Оденься шапку!"],["«Tasavvur qil!»","Представь!","Предоставь!","Поставь!"]]),

L("Ilmiy uslub: annotatsiya","🔬","В статье рассматривается · Автор приходит к выводу",`
<p>Ilmiy maqola, diplom ishi va konferensiya uchun maxsus qoliplar mavjud.</p>
<h3>1. Mavzu va maqsad</h3>
<div class="rule"><span class="ru">В статье рассматривается проблема…</span> — Maqolada … muammosi koʻrib chiqiladi.<br><span class="ru">Цель исследования — выявить…</span> — Tadqiqot maqsadi — … aniqlash.<br><span class="ru">Работа посвящена…</span> — Ish … ga bagʻishlangan.</div>
<h3>2. Usul va natija</h3>
<table><tr><td class="ru">На основе анализа данных…</td><td>Maʼlumotlar tahlili asosida…</td></tr>
<tr><td class="ru">Было установлено, что…</td><td>…ligi aniqlandi</td></tr>
<tr><td class="ru">Результаты свидетельствуют о…</td><td>Natijalar … dan dalolat beradi</td></tr>
<tr><td class="ru">Автор приходит к выводу, что…</td><td>Muallif … degan xulosaga keladi</td></tr>
<tr><td class="ru">Полученные данные позволяют…</td><td>Olingan maʼlumotlar … imkonini beradi</td></tr></table>
<h3>3. Ilmiy uslub belgilari</h3>
<div class="rule">• Shaxssiz va majhul gaplar: <span class="ru">рассматривается, отмечается</span><br>• «Biz» muallif nomidan: <span class="ru">Мы полагаем…</span><br>• Ot birikmalari: <span class="ru">проведение исследования</span></div>
<div class="tip">💡 Ilmiy matnda «я» deyarli ishlatilmaydi — oʻrniga <span class="ru">мы</span> yoki shaxssiz shakl.</div>`,
[["В статье рассматривается проблема изменения климата.","Maqolada iqlim oʻzgarishi muammosi koʻrib chiqiladi."],["Цель исследования — выявить основные факторы.","Tadqiqot maqsadi — asosiy omillarni aniqlash."],["Работа посвящена истории Самарканда.","Ish Samarqand tarixiga bagʻishlangan."],["Было установлено, что уровень воды снизился.","Suv sathi pasayganligi aniqlandi."],["Результаты свидетельствуют о росте интереса.","Natijalar qiziqish ortganidan dalolat beradi."],["Автор приходит к выводу, что реформа необходима.","Muallif islohot zarur degan xulosaga keladi."],["Мы полагаем, что данный метод эффективен.","Biz ushbu usul samarali deb hisoblaymiz."],["Полученные данные требуют дальнейшего изучения.","Olingan maʼlumotlar qoʻshimcha oʻrganishni talab qiladi."]],
[["«Maqolada … koʻrib chiqiladi»","В статье рассматривается…","В статье рассматривает…","Статья рассматриваются…"],["«Ish … ga bagʻishlangan»","Работа посвящена…","Работа посвятила…","Работа посвящает…"],["«…ligi aniqlandi»","Было установлено, что…","Было установить, что…","Установилось, что бы…"],["«… dan dalolat beradi»","свидетельствуют о…","свидетельствуют на…","свидетельствуют к…"],["«Muallif … xulosaga keladi»","Автор приходит к выводу","Автор приходит на вывод","Автор приходит выводом"],["Ilmiy matnda muallif odatda…","мы","я","ты"],["«Tadqiqot maqsadi — …»","Цель исследования — …","Цели исследований это есть…","Цель для исследования…"],["«…tahlili asosida»","на основе анализа","на основании анализом","на основу анализа"],["«imkonini beradi»","позволяет","позволяется","позволит бы"],["Ilmiy uslub belgisi","shaxssiz va majhul gaplar","jargon","undov soʻzlar"]]),

L("Publitsistika va ritorika","📢","Разве можно молчать? · Не только…, но и…",`
<p>Gazeta, nutq va bloglarda tinglovchiga <b>taʼsir qilish</b> uchun ritorik vositalar ishlatiladi.</p>
<h3>1. Ritorik savol</h3>
<div class="rule"><span class="ru">Разве можно молчать, когда…?</span> — …da jim turish mumkinmi?<br><span class="ru">Кто, если не мы?</span> — Biz boʻlmasak, kim?</div>
<h3>2. Parallelizm va takror</h3>
<div class="rule"><span class="ru">Мы должны думать. Мы должны действовать. Мы должны победить.</span></div>
<h3>3. Kuchaytiruvchi qoliplar</h3>
<table><tr><td class="ru">не только…, но и…</td><td>nafaqat…, balki…</td></tr>
<tr><td class="ru">как…, так и…</td><td>…ham, …ham</td></tr>
<tr><td class="ru">не столько…, сколько…</td><td>…dan koʻra koʻproq…</td></tr>
<tr><td class="ru">чем…, тем…</td><td>qancha…, shuncha…</td></tr>
<tr><td class="ru">именно поэтому</td><td>aynan shuning uchun</td></tr></table>
<h3>4. Antiteza</h3>
<div class="rule"><span class="ru">Богатые богатеют, бедные беднеют.</span> — Boylar boyib, kambagʻallar qashshoqlashmoqda.</div>
<div class="tip">💡 Kuchli nutq formulasi: muammo → ritorik savol → dalil → chaqiriq (<span class="ru">Давайте вместе…</span>).</div>`,
[["Разве можно молчать, когда страдают дети?","Bolalar azob chekayotganda jim turish mumkinmi?"],["Кто, если не мы, изменит этот мир?","Biz boʻlmasak, bu dunyoni kim oʻzgartiradi?"],["Это важно не только для нас, но и для наших детей.","Bu nafaqat biz uchun, balki farzandlarimiz uchun ham muhim."],["Это проблема не столько экономическая, сколько моральная.","Bu muammo iqtisodiydan koʻra koʻproq axloqiy."],["Как молодёжь, так и пожилые поддержали идею.","Yoshlar ham, keksalar ham gʻoyani qoʻllab-quvvatladi."],["Именно поэтому мы должны действовать сейчас.","Aynan shuning uchun biz hozir harakat qilishimiz kerak."],["Давайте вместе сделаем наш город чище!","Keling, birgalikda shahrimizni tozaroq qilaylik!"],["Чем раньше мы начнём, тем лучше.","Qancha erta boshlasak, shuncha yaxshi."]],
[["«nafaqat…, balki…»","не только…, но и…","не только…, а только…","не столько…, но и…"],["«…ham, …ham»","как…, так и…","так…, как и бы…","как…, так же…"],["«…dan koʻra koʻproq…»","не столько…, сколько…","не только…, сколько…","не так…, как столько…"],["Ritorik savol","Разве можно молчать?","Который час?","Где метро?"],["«Biz boʻlmasak, kim?»","Кто, если не мы?","Кто, если мы не?","Кого, если не нас?"],["«aynan shuning uchun»","именно поэтому","именно потому что бы","как раз поэтомуже"],["«Keling, birgalikda…»","Давайте вместе…","Дайте вместе…","Давай вместе бы…"],["Antiteza misoli","Богатые богатеют, бедные беднеют","Я иду домой","Сегодня хорошая погода"],["«Qancha erta, shuncha yaxshi»","Чем раньше, тем лучше","Как раньше, так лучше","Чем раньше, чем лучше"],["Parallelizm nima?","bir xil qurilishli gaplar takrori","qarama-qarshi soʻzlar","savol gap"]]),

L("Intonatsiya konstruksiyalari","🎵","Это Анна. · Это Анна? · Какая погода!",`
<p>Rus tilida bir xil gap <b>ohangga</b> qarab har xil maʼno beradi. Fonetistlar 5 asosiy intonatsiya turini (ИК) ajratadi.</p>
<table><tr><th>Tur</th><th>Qayerda</th><th>Misol</th></tr>
<tr><td>ИК-1</td><td>darak gap — oxirida ohang pasayadi</td><td class="ru">Это Анна.</td></tr>
<tr><td>ИК-2</td><td>soʻroq soʻzli savol, buyruq</td><td class="ru">Кто это?</td></tr>
<tr><td>ИК-3</td><td>soʻroq soʻzsiz savol — urgʻuli soʻzda keskin koʻtariladi</td><td class="ru">Это Анна?</td></tr>
<tr><td>ИК-4</td><td>«…-chi?» savoli</td><td class="ru">А вы?</td></tr>
<tr><td>ИК-5</td><td>hayajon, baho</td><td class="ru">Какая погода!</td></tr></table>
<h3>Mantiqiy urgʻu</h3>
<div class="rule"><span class="ru">Вы были в Москве?</span> — urgʻu qaysi soʻzda boʻlsa, savol shu haqida:<br>• «<b>Вы</b> были…?» — aynan sizmi?<br>• «Вы <b>были</b>…?» — boʻlganmisiz?<br>• «…в <b>Москве</b>?» — aynan Moskvadami?</div>
<div class="tip">💡 Rus savol gapida soʻz tartibi oʻzgarmaydi — farq faqat <b>ohangda</b>! Shuning uchun intonatsiyani diktor ortidan takrorlab mashq qiling.</div>`,
[["Это Анна.","Bu Anna."],["Это Анна?","Bu Annami?"],["Кто это?","Bu kim?"],["А вы?","Siz-chi?"],["Какая чудесная погода!","Qanday ajoyib ob-havo!"],["Вы были в Москве?","Moskvada boʻlganmisiz?"],["Он уже пришёл?","U allaqachon keldimi?"],["Как она поёт!","U qanday kuylaydi-ya!"]],
[["Darak gapda ohang oxirida…","pasayadi","koʻtariladi","oʻzgarmaydi"],["«Это Анна?» qaysi tur?","ИК-3","ИК-1","ИК-5"],["«Какая погода!» qaysi tur?","ИК-5","ИК-2","ИК-4"],["«А вы?» qaysi tur?","ИК-4","ИК-1","ИК-3"],["Soʻroq soʻzli savol qaysi tur?","ИК-2","ИК-3","ИК-5"],["Rus savol gapida soʻz tartibi…","oʻzgarmaydi","teskari boʻladi","ega oxiriga oʻtadi"],["«Вы были в Москве?» — urgʻu «вы» soʻzida boʻlsa, maʼnosi:","Aynan sizmi?","Qachon boʻlgansiz?","Moskvadami?"],["Savol va darak gapni nima farqlaydi?","ohang","kelishik","feʼl shakli"],["ИК-3 da ohang qayerda koʻtariladi?","urgʻuli soʻzda","gap boshida","har doim oxirida"],["Hayajon gap misoli","Как она поёт!","Как она поёт?","Она поёт."]]),

L("Tarixiy va afsonaviy iboralar","🏛","Ахиллесова пята · Сизифов труд · Дамоклов меч",`
<p>Bilimli odam nutqida afsona, tarix va adabiyotdan olingan iboralar koʻp uchraydi.</p>
<table><tr><th>Ibora</th><th>Maʼnosi</th></tr>
<tr><td class="ru">ахиллесова пята</td><td>zaif joy</td></tr>
<tr><td class="ru">сизифов труд</td><td>befoyda, cheksiz mehnat</td></tr>
<tr><td class="ru">дамоклов меч</td><td>doimiy xavf</td></tr>
<tr><td class="ru">яблоко раздора</td><td>janjal sababi</td></tr>
<tr><td class="ru">троянский конь</td><td>yashirin xavfli sovgʻa</td></tr>
<tr><td class="ru">перейти Рубикон</td><td>qaytib boʻlmas qaror qabul qilmoq</td></tr>
<tr><td class="ru">гордиев узел</td><td>chigal muammo</td></tr>
<tr><td class="ru">танталовы муки</td><td>yaqin turgan narsaga yetolmaslik azobi</td></tr>
<tr><td class="ru">прокрустово ложе</td><td>sunʼiy qolip, majburiy chegaralash</td></tr>
<tr><td class="ru">вавилонское столпотворение</td><td>tartibsizlik, toʻpolon</td></tr>
<tr><td class="ru">манна небесная</td><td>osmondan tushgan neʼmat</td></tr>
<tr><td class="ru">крокодиловы слёзы</td><td>soxta koʻz yoshlari</td></tr></table>
<div class="tip">💡 Bu iboralar matbuot va siyosiy nutqda juda koʻp: <span class="ru">Коррупция — ахиллесова пята экономики.</span></div>`,
[["Математика — моя ахиллесова пята.","Matematika — mening zaif joyim."],["Убирать здесь — сизифов труд.","Bu yerni tozalash — befoyda mehnat."],["Над компанией висит дамоклов меч банкротства.","Kompaniya ustida bankrotlik xavfi osilib turibdi."],["Наследство стало яблоком раздора.","Meros janjal sababiga aylandi."],["Мы перешли Рубикон — назад пути нет.","Biz qaytib boʻlmas qadam qoʻydik."],["Он разрубил гордиев узел одним решением.","U chigal muammoni bitta qaror bilan hal qildi."],["Не верь его крокодиловым слезам.","Uning soxta koʻz yoshlariga ishonma."],["Этот грант стал для нас манной небесной.","Bu grant biz uchun osmondan tushgan neʼmat boʻldi."]],
[["«ахиллесова пята»","zaif joy","kuchli tomon","tovon ogʻrigʻi"],["«сизифов труд»","befoyda cheksiz mehnat","yengil ish","tez ish"],["«дамоклов меч»","doimiy xavf","qimmat qilich","gʻalaba"],["«яблоко раздора»","janjal sababi","sovgʻa","shirin meva"],["«перейти Рубикон»","qaytib boʻlmas qaror","daryodan suzib oʻtmoq","sayohat qilmoq"],["«крокодиловы слёзы»","soxta koʻz yoshlari","katta qaygʻu","kulgi"],["«гордиев узел»","chigal muammo","mustahkam doʻstlik","tugun bogʻlash"],["«троянский конь»","yashirin xavfli sovgʻa","chiroyli ot","gʻalaba ramzi"],["«манна небесная»","osmondan tushgan neʼmat","yomgʻir","jazo"],["«вавилонское столпотворение»","toʻpolon, tartibsizlik","baland bino","tinchlik"]]),

L("Rus muloqot madaniyati","🤝","Имя-отчество · Ты или вы · Small talk",`
<p>Tilni bilish — yarmi. Qolgan yarmi — <b>muloqot madaniyati</b>ni bilish.</p>
<h3>1. Murojaat</h3>
<div class="rule">• Ish va rasmiy joyda: <span class="ru">Иван Петрович, Анна Сергеевна</span> (ism + otasining ismi)<br>• <span class="ru">ты</span> ga oʻtishni odatda katta yoki ayol taklif qiladi: <span class="ru">Давай на «ты»?</span><br>• Notanishga: <span class="ru">Извините, …</span> («девушка», «мужчина» — soʻzlashuv, rasmiy emas)</div>
<h3>2. Odatlar</h3>
<table><tr><td>Tabassum</td><td>Notanishga sababsiz jilmayish kam; samimiylik yaqinlashgach koʻrinadi</td></tr>
<tr><td>Mehmonga</td><td>Boʻsh qoʻl bilan bormaydi: <span class="ru">торт, цветы</span> (gullar soni toq!)</td></tr>
<tr><td>Ostona</td><td>Ostona orqali qoʻl berib salomlashilmaydi — irim</td></tr>
<tr><td>Poyabzal</td><td>Uyda yechiladi, <span class="ru">тапочки</span> beriladi</td></tr></table>
<h3>3. Small talk mavzulari</h3>
<div class="rule">✅ <span class="ru">погода, работа, дети, отпуск, кино</span><br>⚠️ Ehtiyot: <span class="ru">зарплата, политика, возраст</span></div>
<div class="tip">💡 «Как дела?» ga rus odami rostini aytishi mumkin — bu oddiy salom emas, haqiqiy savol!</div>`,
[["Анна Сергеевна, можно вас на минутку?","Anna Sergeyevna, bir daqiqaga mumkinmi?"],["Давай перейдём на «ты»?","Keling, «sen»ga oʻtamizmi?"],["Извините, вы не подскажете, где вокзал?","Kechirasiz, vokzal qayerdaligini aytib yubormaysizmi?"],["Мы принесли торт к чаю.","Choyga tort olib keldik."],["Разувайтесь, вот тапочки.","Poyabzalingizni yeching, mana shippak."],["Через порог не здороваются.","Ostona orqali salomlashilmaydi."],["Как прошёл ваш отпуск?","Taʼtilingiz qanday oʻtdi?"],["Нечётное число цветов дарят на радость.","Quvonchli kunlarda toq sonli gul sovgʻa qilinadi."]],
[["Rasmiy murojaat","Иван Петрович","Ваня","Иванчик"],["«sen»ga oʻtishni taklif qilish","Давай на «ты»?","Давай тыкать?","Ты будешь мне ты?"],["Mehmonga gul soni","toq","juft","farqi yoʻq"],["Ostona orqali…","salomlashilmaydi","qoʻl berish shart","quchoqlashiladi"],["Small talk uchun xavfsiz mavzu","погода","зарплата","возраст"],["Notanishga muloyim murojaat","Извините, …","Эй, ты!","Слушай!"],["Uyga kirganda","poyabzal yechiladi","poyabzal yechilmaydi","shlyapa kiyiladi"],["«Как дела?» rus madaniyatida…","haqiqiy savol boʻlishi mumkin","faqat salom","odobsizlik"],["«Вы не подскажете…?» maʼnosi","Aytib yubormaysizmi…?","Siz bilmaysiz","Siz eslatmang"],["«девушка» murojaati","soʻzlashuv, rasmiy emas","eng rasmiy","haqorat"]]),

L("Murakkab inkor: не мог не…","➖➕","Не мог не сказать · Нельзя не признать · Не без…",`
<p>Ikki inkor rus tilida koʻpincha <b>kuchli tasdiq</b> beradi. Bu C1 nutqining eng nozik joylaridan biri.</p>
<h3>1. не мочь не + infinitiv = majbur, albatta</h3>
<div class="rule"><span class="ru">Я не мог не сказать.</span> — Aytmay ilojim yoʻq edi.<br><span class="ru">Он не может не знать.</span> — U bilmasligi mumkin emas (albatta biladi).</div>
<h3>2. нельзя не = albatta kerak</h3>
<div class="rule"><span class="ru">Нельзя не признать, что…</span> — … ni tan olmaslik mumkin emas.<br><span class="ru">Нельзя не согласиться.</span> — Rozi boʻlmaslikning iloji yoʻq.</div>
<h3>3. Boshqa qoliplar</h3>
<table><tr><td class="ru">не без интереса</td><td>ancha qiziqish bilan</td></tr>
<tr><td class="ru">не без труда</td><td>qiyinchilik bilan</td></tr>
<tr><td class="ru">небезызвестный</td><td>mashhur (kinoya bilan)</td></tr>
<tr><td class="ru">не раз</td><td>koʻp marta</td></tr>
<tr><td class="ru">ни разу</td><td>bir marta ham</td></tr>
<tr><td class="ru">не случайно</td><td>bejiz emas</td></tr></table>
<div class="warn">⚠️ <span class="ru">не раз</span> = koʻp marta, <span class="ru">ни разу</span> = hech qachon. Ularni chalkashtirmang!</div>`,
[["Я не мог не рассказать тебе об этом.","Bu haqda senga aytmasdan ilojim yoʻq edi."],["Нельзя не признать, что он талантлив.","Uning isteʼdodli ekanini tan olmaslik mumkin emas."],["Он не может не знать правду.","U haqiqatni bilmasligi mumkin emas."],["Я прочитал вашу статью не без интереса.","Maqolangizni ancha qiziqish bilan oʻqidim."],["Мы не без труда нашли этот дом.","Bu uyni qiyinchilik bilan topdik."],["Я не раз был в Москве.","Men Moskvada koʻp marta boʻlganman."],["Я ни разу не был в Москве.","Men Moskvada bir marta ham boʻlmaganman."],["Не случайно этот город называют жемчужиной Востока.","Bu shaharni Sharq gavhari deb atashlari bejiz emas."]],
[["«Aytmay ilojim yoʻq edi»","Я не мог не сказать","Я не мог сказать","Я мог не сказать"],["«Tan olmaslik mumkin emas»","Нельзя не признать","Нельзя признать","Можно не признать"],["«koʻp marta»","не раз","ни разу","ни раз"],["«bir marta ham»","ни разу","не раз","не разу"],["«qiyinchilik bilan»","не без труда","без труда","ни без труда"],["«bejiz emas»","не случайно","ни случайно","случайно не бы"],["«U albatta biladi» (ikki inkor)","Он не может не знать","Он не может знать","Он может не знать"],["«не без интереса» maʼnosi","ancha qiziqish bilan","qiziqishsiz","zerikib"],["Ikki inkor rus tilida koʻpincha…","kuchli tasdiq beradi","xato hisoblanadi","inkorni kuchaytiradi"],["«Rozi boʻlmaslikning iloji yoʻq»","Нельзя не согласиться","Нельзя согласиться","Можно не соглашаться"]]),

L("Bahsda ustalik: hedging va eʼtiroz","🧠","Насколько я знаю · Если я не ошибаюсь · Позвольте не согласиться",`
<p>Yuqori darajadagi bahsda fikrni <b>yumshatish</b> (hedging) va eʼtirozga <b>muloyim javob</b> berish kerak.</p>
<h3>1. Fikrni yumshatish</h3>
<div class="rule"><span class="ru">Насколько я знаю, …</span> — Bilishimcha, …<br><span class="ru">Если я не ошибаюсь, …</span> — Adashmasam, …<br><span class="ru">Как мне представляется, …</span> — Menga koʻrinishicha, …<br><span class="ru">Я бы сказал, что…</span> — Men … der edim</div>
<h3>2. Muloyim eʼtiroz</h3>
<table><tr><td class="ru">Позвольте с вами не согласиться.</td><td>Sizga qoʻshilmaslikka ijozat bering.</td></tr>
<tr><td class="ru">Я понимаю вашу позицию, однако…</td><td>Pozitsiyangizni tushunaman, ammo…</td></tr>
<tr><td class="ru">В чём-то вы правы, но…</td><td>Qaysidir maʼnoda haqsiz, lekin…</td></tr>
<tr><td class="ru">Это спорный вопрос.</td><td>Bu bahsli masala.</td></tr></table>
<h3>3. Vaqt yutish va aniqlashtirish</h3>
<div class="rule"><span class="ru">Хороший вопрос.</span> — Yaxshi savol.<br><span class="ru">Если я вас правильно понял, …</span> — Sizni toʻgʻri tushungan boʻlsam…<br><span class="ru">Давайте разберёмся.</span> — Keling, oydinlashtiraylik.</div>
<div class="tip">💡 Kuchli javob tuzilishi: rozilik qismi → «однако» → dalil → misol → xulosa.</div>`,
[["Насколько я знаю, встреча перенесена.","Bilishimcha, uchrashuv koʻchirilgan."],["Если я не ошибаюсь, это было в 2015 году.","Adashmasam, bu 2015-yilda boʻlgan."],["Позвольте с вами не согласиться.","Sizga qoʻshilmaslikka ijozat bering."],["Я понимаю вашу позицию, однако факты говорят об обратном.","Pozitsiyangizni tushunaman, ammo faktlar teskarisini koʻrsatadi."],["В чём-то вы правы, но есть и другая сторона.","Qaysidir maʼnoda haqsiz, ammo boshqa tomoni ham bor."],["Если я вас правильно понял, вы против реформы?","Sizni toʻgʻri tushungan boʻlsam, islohotga qarshimisiz?"],["Давайте разберёмся по порядку.","Keling, tartib bilan oydinlashtiraylik."],["Как мне представляется, решение есть.","Menga koʻrinishicha, yechim bor."]],
[["«Bilishimcha»","Насколько я знаю","Сколько я знаю","Насколько знаю я ли"],["«Adashmasam»","Если я не ошибаюсь","Если я не ошибусь бы","Если я ошибаюсь не"],["«Sizga qoʻshilmaslikka ijozat bering»","Позвольте с вами не согласиться","Позвольте вам не соглашать","Разрешите не согласие"],["«Qaysidir maʼnoda haqsiz»","В чём-то вы правы","Что-то вы правые","В чём вы право"],["«Bu bahsli masala»","Это спорный вопрос","Это спортивный вопрос","Это спорящий вопрос"],["«Sizni toʻgʻri tushungan boʻlsam»","Если я вас правильно понял","Если я вам правильно понял","Если я понял вас правый"],["«Keling, oydinlashtiraylik»","Давайте разберёмся","Давайте разберём себя","Дайте разобраться"],["Hedging nima?","fikrni yumshatish","baqirish","rozilik"],["«однако» maʼnosi","ammo","shuning uchun","masalan"],["Muloyim eʼtirozdan oldin…","rozilik qismi aytiladi","darhol rad etiladi","mavzu oʻzgartiriladi"]])
);
LESSON_LV.push("C1","C1","C1","C1","C1","C1","C1","C1","C1","C1");
