"use strict";
/* ============================================================
   🏔 5-TOʻPLAM: C1 chuqur + yangi suhbatlar, matnlar, lugʻat,
   harakat feʼllari va feʼl turi trenajyorlari
   ============================================================ */
const L5 = LESSONS.length;

LESSONS.push(
L("Feʼl turi: nozik holatlar","🔬","Вы читали эту книгу? · Не надо звонить",`
<p>C1 darajasida <b>несовершенный</b> va <b>совершенный</b> turlarning nozik farqlarini bilish kerak.</p>
<h3>1. Umumiy fakt — несовершенный</h3>
<div class="rule"><span class="ru">Вы читали «Войну и мир»?</span> — Umuman oʻqiganmisiz? (natija emas, tajriba)<br><span class="ru">Кто строил этот дом?</span> — Bu uyni kim qurgan?</div>
<h3>2. Bekor qilingan natija</h3>
<div class="rule"><span class="ru">Ко мне приходил друг.</span> — Doʻstim kelib ketdi (hozir yoʻq).<br><span class="ru">Ко мне пришёл друг.</span> — Doʻstim keldi (hozir shu yerda).</div>
<h3>3. Inkor + infinitiv</h3>
<table><tr><td class="ru">Не надо звонить.</td><td>Qoʻngʻiroq qilish shart emas (несов.)</td></tr>
<tr><td class="ru">Нельзя открыть окно.</td><td>Derazani ochib boʻlmaydi — imkonsiz (сов.)</td></tr>
<tr><td class="ru">Нельзя открывать окно.</td><td>Derazani ochish mumkin emas — taqiq (несов.)</td></tr></table>
<h3>4. Buyruqda muloyimlik</h3>
<p><span class="ru">Садитесь, пожалуйста!</span> (несов.) — mehmonga taklif, iliq. <span class="ru">Сядьте!</span> (сов.) — qatʼiy buyruq.</p>
<div class="tip">💡 Inkorli buyruq deyarli har doim несовершенный: <span class="ru">Не опаздывай! Не забывай!</span> Lekin ogohlantirishda — совершенный: <span class="ru">Не упади!</span> (Yiqilib tushma!)</div>`,
[["Вы когда-нибудь были в Самарканде?","Siz hech Samarqandda boʻlganmisiz?"],["Кто вам рассказывал об этом?","Bu haqda sizga kim gapirib bergan?"],["Ко мне вчера приходила сестра.","Kecha singlim kelib ketdi."],["Не надо ничего покупать, у нас всё есть.","Hech narsa olish shart emas, bizda hammasi bor."],["Этот текст нельзя перевести дословно.","Bu matnni soʻzma-soʻz tarjima qilib boʻlmaydi."],["Проходите, садитесь, пожалуйста!","Kiring, oʻtiring, marhamat!"]],
[["«Siz bu filmni koʻrganmisiz?» (tajriba)","Вы смотрели этот фильм?","Вы посмотрели этот фильм?","Вы смотрите этот фильм?"],["«Derazani ochish mumkin emas» (taqiq)","Нельзя открывать окно","Нельзя открыть окно","Не надо открыть окно"],["«Kechikma!»","Не опаздывай!","Не опоздай!","Не опоздаешь!"],["«Doʻstim kelib ketdi» (hozir yoʻq)","Ко мне приходил друг","Ко мне пришёл друг","Ко мне придёт друг"],["Mehmonga iliq taklif:","Садитесь, пожалуйста!","Сядьте!","Сесть!"]]),

L("Soʻz tartibi va maʼno","🔀","Gapdagi yangi maʼlumot oxirida",`
<p>Rus tilida soʻz tartibi erkin, lekin <b>maʼnosiz emas</b>. Qoida: <b>maʼlum narsa — boshida, yangi maʼlumot — oxirida</b>.</p>
<table><tr><td class="ru">В комнату вошла девушка.</td><td>Xonaga <b>bir qiz</b> kirdi (qiz — yangi)</td></tr>
<tr><td class="ru">Девушка вошла в комнату.</td><td>Qiz <b>xonaga</b> kirdi (qiz — maʼlum)</td></tr></table>
<h3>Savolga javob</h3>
<div class="rule"><span class="ru">Кто написал «Онегина»?</span> → <span class="ru">«Онегина» написал Пушкин.</span><br><span class="ru">Что написал Пушкин?</span> → <span class="ru">Пушкин написал «Онегина».</span></div>
<h3>Taʼkid uchun teskari tartib</h3>
<p><span class="ru">Прекрасный был вечер!</span> — Ajoyib oqshom edi! · <span class="ru">Не люблю я эти разговоры.</span> — Bu gaplarni yoqtirmayman-da.</p>
<div class="tip">💡 Ogʻzaki nutqda taʼkid <b>intonatsiya</b> bilan ham beriladi: <span class="ru">Я вчера видел Анну</span> — qaysi soʻzni urgʻu bilan aytsangiz, oʻsha soʻz muhim boʻladi.</div>`,
[["В комнату вошёл незнакомый человек.","Xonaga notanish odam kirdi."],["Незнакомый человек подошёл ко мне.","Notanish odam menga yaqinlashdi."],["Эту картину написал Левитан.","Bu rasmni Levitan chizgan."],["Чудесная стояла погода!","Ajoyib ob-havo edi!"],["Не нравится мне эта идея.","Bu gʻoya menga yoqmayapti-da."],["Вчера в Ташкенте прошёл сильный дождь.","Kecha Toshkentda kuchli yomgʻir yogʻdi."]],
[["Yangi maʼlumot gapning qayerida?","oxirida","boshida","oʻrtasida"],["«Bu romanni kim yozgan?» — javob:","Этот роман написал Толстой","Толстой написал этот роман","Написал роман Толстой этот"],["«Xonaga bir bola kirdi» (bola — yangi)","В комнату вошёл мальчик","Мальчик вошёл в комнату","Вошёл мальчик комнату в"],["Teskari tartib nima beradi?","Taʼkid va hissiyot","Xato","Savol"],["Ogʻzaki nutqda taʼkid yana nima bilan beriladi?","intonatsiya","kelishik","prefiks"]]),

L("Uslublar: kitobiy ↔ soʻzlashuv","🎩","получить / достать, ребёнок / малыш / дитя",`
<p>Bitta fikr turli vaziyatda turlicha aytiladi. C1 — bu toʻgʻri <b>uslubni</b> tanlay olish.</p>
<table><tr><th>Neytral</th><th>Rasmiy / kitobiy</th><th>Soʻzlashuv</th></tr>
<tr><td class="ru">получить</td><td class="ru">получить, приобрести</td><td class="ru">достать</td></tr>
<tr><td class="ru">ребёнок</td><td class="ru">дитя, несовершеннолетний</td><td class="ru">малыш, ребятёнок</td></tr>
<tr><td class="ru">лицо</td><td class="ru">лик</td><td class="ru">физиономия</td></tr>
<tr><td class="ru">есть</td><td class="ru">питаться, вкушать</td><td class="ru">лопать, перекусить</td></tr>
<tr><td class="ru">говорить</td><td class="ru">заявлять, сообщать</td><td class="ru">болтать</td></tr>
<tr><td class="ru">деньги</td><td class="ru">денежные средства</td><td class="ru">бабки (jargon)</td></tr>
<tr><td class="ru">работа</td><td class="ru">трудовая деятельность</td><td class="ru">работёнка</td></tr></table>
<h3>Bir fikr — uch uslubda</h3>
<div class="rule"><b>Rasmiy:</b> <span class="ru">Прошу предоставить мне отпуск.</span><br><b>Neytral:</b> <span class="ru">Я хочу взять отпуск.</span><br><b>Soʻzlashuv:</b> <span class="ru">Надо бы отдохнуть, махну-ка в отпуск.</span></div>
<div class="warn">⚠️ Jargon soʻzlar (<span class="ru">бабки, тачка, прикольно</span>) faqat yaqin doʻstlar orasida! Ishda va rasmiy joyda ishlatmang.</div>`,
[["Прошу предоставить мне отпуск с первого июня.","Birinchi iyundan menga taʼtil berishingizni soʻrayman."],["Я хочу взять отпуск в июне.","Iyunda taʼtil olmoqchiman."],["Давай перекусим где-нибудь.","Keling, biror joyda yengil tamaddi qilamiz."],["Министр заявил о новых реформах.","Vazir yangi islohotlar haqida bayonot berdi."],["Хватит болтать, давай работать!","Boʻldi, valdirama, ishlaylik!"],["Где ты достал билеты?","Chiptalarni qayerdan topding?"]],
[["Rasmiy: «Men taʼtil olmoqchiman»","Прошу предоставить мне отпуск","Махну в отпуск","Дай отпуск"],["«болтать» qaysi uslub?","soʻzlashuv","rasmiy","ilmiy"],["«деньги» ning rasmiy shakli","денежные средства","бабки","деньжата"],["«Biror joyda tamaddi qilamiz» (soʻzlashuv)","Давай перекусим","Давайте вкусим пищу","Предлагаю осуществить приём пищи"],["Jargonni qayerda ishlatish mumkin?","Yaqin doʻstlar orasida","Ish suhbatida","Rasmiy xatda"]]),

L("Murakkab qoʻshma gaplar","🏛","то, что · тем, что · вместо того чтобы",`
<p>C1 nutqida bogʻlovchilar olmosh bilan birga keladi: <span class="ru">то, что; тем, что; о том, что</span>. Olmosh asosiy gapdagi feʼl talab qilgan kelishikda turadi.</p>
<table><tr><td class="ru">Я горжусь тем, что…</td><td>…ligidan faxrlanaman (гордиться чем)</td></tr>
<tr><td class="ru">Речь идёт о том, что…</td><td>Gap shundaki…</td></tr>
<tr><td class="ru">Всё зависит от того, как…</td><td>Hammasi qanday …ga bogʻliq</td></tr>
<tr><td class="ru">Я привык к тому, что…</td><td>…ga koʻnikkanman</td></tr>
<tr><td class="ru">Дело в том, что…</td><td>Gap shundaki…</td></tr></table>
<h3>Yana muhim bogʻlovchilar</h3>
<table><tr><td class="ru">в то время как</td><td>…holbuki, …paytda</td></tr>
<tr><td class="ru">по мере того как</td><td>…sari, …gan sayin</td></tr>
<tr><td class="ru">вместо того чтобы</td><td>…ning oʻrniga</td></tr>
<tr><td class="ru">прежде чем</td><td>…dan oldin</td></tr>
<tr><td class="ru">для того чтобы</td><td>…ish uchun</td></tr>
<tr><td class="ru">в случае если</td><td>agar …boʻlsa</td></tr></table>
<div class="tip">💡 <span class="ru">Прежде чем говорить, подумай.</span> — Gapirishdan oldin oʻyla. Bu ruslar sevgan maslahat!</div>`,
[["Я горжусь тем, что мой сын стал врачом.","Oʻgʻlim shifokor boʻlganidan faxrlanaman."],["Дело в том, что я потерял ключи.","Gap shundaki, kalitlarimni yoʻqotib qoʻydim."],["Всё зависит от того, как ты к этому относишься.","Hammasi bunga qanday munosabatda boʻlishingga bogʻliq."],["По мере того как он рос, менялись его интересы.","U ulgʻaygan sayin qiziqishlari oʻzgarib bordi."],["Вместо того чтобы жаловаться, давай действовать.","Shikoyat qilish oʻrniga, keling, harakat qilaylik."],["Прежде чем подписать договор, прочитайте его внимательно.","Shartnomani imzolashdan oldin uni diqqat bilan oʻqing."]],
[["«…ligidan faxrlanaman»","Я горжусь тем, что","Я горжусь то, что","Я горжусь о том, что"],["«Gap shundaki»","Дело в том, что","Дело на том, что","Дело то, что"],["«Shikoyat qilish oʻrniga»","Вместо того чтобы жаловаться","Вместо того жаловаться","Вместо чтобы жаловался"],["«Ketishdan oldin»","Прежде чем уйти","Прежде того уйти","Прежде чтобы уйти"],["«…ga bogʻliq» qolipi","зависит от того","зависит того","зависит к тому"]]),

L("Kinoya va hazil","😏","Ещё бы! · Как бы не так! · Нашёл время!",`
<p>Jonli rus nutqi kinoya va hazilga boy. Bu iboralarni tushunmasangiz, gapning asl maʼnosi yoʻqoladi!</p>
<table><tr><th>Ibora</th><th>Asl maʼnosi</th></tr>
<tr><td class="ru">Ещё бы!</td><td>Boʻlmasam-chi! Albatta!</td></tr>
<tr><td class="ru">Как бы не так!</td><td>Qayoqda! Hech qachon!</td></tr>
<tr><td class="ru">Нашёл время!</td><td>Vaqtini topibdi-da! (notoʻgʻri vaqt)</td></tr>
<tr><td class="ru">Очень надо!</td><td>Menga nima keragi bor! (umuman kerak emas)</td></tr>
<tr><td class="ru">Ну ты даёшь!</td><td>Voy, qoyil! / Ana xolos!</td></tr>
<tr><td class="ru">Тоже мне, специалист!</td><td>Mutaxassis boʻlmay qol! (kinoya)</td></tr>
<tr><td class="ru">Да ладно!</td><td>Rostdanmi?! / Qoʻysang-chi!</td></tr>
<tr><td class="ru">Размечтался!</td><td>Orzu qilib yur!</td></tr>
<tr><td class="ru">Спасибо, утешил!</td><td>Rahmat, juda yupatding! (kinoya)</td></tr></table>
<div class="warn">⚠️ <span class="ru">Да нет</span> = yoʻq · <span class="ru">Нет, да</span> = ha · <span class="ru">Да нет, наверное</span> = yoʻq, shekilli. Bu ruslar haqidagi mashhur hazil!</div>
<div class="tip">💡 Kinoyani <b>intonatsiya</b> bildiradi: <span class="ru">Отлично!</span> sekin, choʻzib aytilsa — «juda yomon» degani.</div>`,
[["— Ты рад отпуску? — Ещё бы!","— Taʼtildan xursandmisan? — Boʻlmasam-chi!"],["— Он вернёт долг? — Как бы не так!","— U qarzni qaytaradimi? — Qayoqda!"],["Нашёл время звонить — три часа ночи!","Qoʻngʻiroq qilishga vaqt topibdi — tungi soat uch!"],["Ну ты даёшь! Сам всё приготовил?","Voy, qoyil! Hammasini oʻzing tayyorladingmi?"],["— Я выиграл миллион. — Да ладно!","— Million yutdim. — Rostdanmi?!"],["Спасибо, утешил!","Rahmat, juda yupatding!"]],
[["«Ещё бы!» maʼnosi","Albatta! Boʻlmasam-chi!","Yana bir marta","Kerak emas"],["«Как бы не так!» maʼnosi","Qayoqda! Hech qachon!","Xuddi shunday","Qanday qilib?"],["«Да нет» maʼnosi","yoʻq","ha","balki"],["«Нашёл время!»","Notoʻgʻri vaqtni tanlabdi","Vaqtni topdi, yaxshi","Soat qayerda?"],["Kinoyani asosan nima bildiradi?","intonatsiya","kelishik","feʼl turi"]]),

L("Taqdimot va nutq soʻzlash","🎤","Позвольте начать с… · Перейдём к…",`
<p>Konferensiya, ish yigʻilishi yoki himoyada nutq soʻzlash uchun tayyor qoliplar:</p>
<h3>Boshlash</h3>
<table><tr><td class="ru">Уважаемые коллеги!</td><td>Hurmatli hamkasblar!</td></tr>
<tr><td class="ru">Позвольте начать с…</td><td>…dan boshlashga ijozat bering</td></tr>
<tr><td class="ru">Тема моего доклада — …</td><td>Maʼruzamning mavzusi — …</td></tr>
<tr><td class="ru">Мой доклад состоит из трёх частей.</td><td>Maʼruzam uch qismdan iborat.</td></tr></table>
<h3>Oʻtish va diagramma</h3>
<table><tr><td class="ru">Перейдём к следующему вопросу.</td><td>Keyingi masalaga oʻtamiz.</td></tr>
<tr><td class="ru">Обратите внимание на график.</td><td>Grafikka eʼtibor bering.</td></tr>
<tr><td class="ru">Как видно из таблицы, …</td><td>Jadvaldan koʻrinib turibdiki, …</td></tr>
<tr><td class="ru">Приведу пример.</td><td>Misol keltiraman.</td></tr></table>
<h3>Yakun va savollar</h3>
<table><tr><td class="ru">Подведём итоги.</td><td>Xulosa qilamiz.</td></tr>
<tr><td class="ru">Спасибо за внимание!</td><td>Eʼtiboringiz uchun rahmat!</td></tr>
<tr><td class="ru">Я готов ответить на ваши вопросы.</td><td>Savollaringizga javob berishga tayyorman.</td></tr>
<tr><td class="ru">Хороший вопрос! / Позвольте уточнить…</td><td>Yaxshi savol! / Aniqlashtirishga ruxsat bering…</td></tr></table>
<div class="tip">💡 Savolga darhol javob topa olmasangiz: <span class="ru">Это интересный вопрос, мне нужно подумать. Я отвечу вам позже.</span></div>`,
[["Уважаемые коллеги, позвольте начать.","Hurmatli hamkasblar, boshlashga ijozat bering."],["Тема моего доклада — развитие туризма в Узбекистане.","Maʼruzamning mavzusi — Oʻzbekistonda turizmning rivojlanishi."],["Обратите внимание на этот график.","Ushbu grafikka eʼtibor bering."],["Как видно из таблицы, число туристов растёт.","Jadvaldan koʻrinib turibdiki, sayyohlar soni oʻsmoqda."],["Перейдём к следующему вопросу.","Keyingi masalaga oʻtamiz."],["Спасибо за внимание! Я готов ответить на вопросы.","Eʼtiboringiz uchun rahmat! Savollarga javob berishga tayyorman."]],
[["«Grafikka eʼtibor bering»","Обратите внимание на график","Обратите внимание графику","Посмотрите вниманием на график"],["«Keyingi masalaga oʻtamiz»","Перейдём к следующему вопросу","Перейдём на следующий вопрос к","Пройдём следующий вопрос"],["«Jadvaldan koʻrinib turibdiki»","Как видно из таблицы","Как видно с таблицей","Как видим таблица"],["«Eʼtiboringiz uchun rahmat»","Спасибо за внимание","Спасибо для внимания","Спасибо вниманию"],["«Maʼruzam uch qismdan iborat»","Мой доклад состоит из трёх частей","Мой доклад состоит в трёх частях","Мой доклад есть три части"]]),

L("Diplomatik nutq","🕊","Muloyim rad, tanqid va kelishmovchilik",`
<p>Rus ish madaniyatida toʻgʻridan-toʻgʻri «yoʻq» deyish qoʻpol tuyulishi mumkin. Diplomatik iboralar:</p>
<h3>Muloyim rad</h3>
<table><tr><td class="ru">К сожалению, это вряд ли возможно.</td><td>Afsuski, bu imkonsiz boʻlsa kerak.</td></tr>
<tr><td class="ru">Боюсь, что мы не сможем…</td><td>Qoʻrqamanki, biz …a olmaymiz.</td></tr>
<tr><td class="ru">Мне нужно это обдумать.</td><td>Buni oʻylab koʻrishim kerak.</td></tr>
<tr><td class="ru">Давайте вернёмся к этому позже.</td><td>Keling, bunga keyinroq qaytamiz.</td></tr></table>
<h3>Yumshoq tanqid</h3>
<table><tr><td class="ru">Мне кажется, здесь можно кое-что улучшить.</td><td>Menimcha, bu yerda baʼzi narsalarni yaxshilash mumkin.</td></tr>
<tr><td class="ru">Не могли бы вы ещё раз проверить…?</td><td>…ni yana bir bor tekshira olmaysizmi?</td></tr>
<tr><td class="ru">Я бы предложил другой вариант.</td><td>Men boshqa variantni taklif qilgan boʻlardim.</td></tr></table>
<h3>Kelishmovchilik</h3>
<table><tr><td class="ru">Я понимаю вашу позицию, но…</td><td>Pozitsiyangizni tushunaman, lekin…</td></tr>
<tr><td class="ru">Позвольте с вами не согласиться.</td><td>Siz bilan kelishmaslikka ruxsat bering.</td></tr>
<tr><td class="ru">Давайте найдём компромисс.</td><td>Keling, murosaga kelaylik.</td></tr></table>
<div class="tip">💡 <span class="ru">бы</span> + oʻtgan zamon nutqni yumshatadi: <span class="ru">Я хотел бы…, Я бы посоветовал…, Не могли бы вы…?</span></div>`,
[["К сожалению, это вряд ли возможно в такие сроки.","Afsuski, bunday muddatda bu imkonsiz boʻlsa kerak."],["Боюсь, что мы не сможем снизить цену.","Qoʻrqamanki, narxni tushira olmaymiz."],["Не могли бы вы прислать документы ещё раз?","Hujjatlarni yana bir bor yubora olmaysizmi?"],["Я понимаю вашу позицию, но у нас другие данные.","Pozitsiyangizni tushunaman, lekin bizda boshqa maʼlumotlar bor."],["Позвольте с вами не согласиться.","Siz bilan kelishmaslikka ruxsat bering."],["Давайте найдём компромисс, который устроит обе стороны.","Keling, ikkala tomonni ham qoniqtiradigan murosa topaylik."]],
[["Muloyim rad:","К сожалению, это вряд ли возможно","Нет, это невозможно и всё","Даже не просите"],["«…a olmaysizmi?» (muloyim)","Не могли бы вы…?","Не можете ли вы бы…?","Можете ли не вы…?"],["«Murosaga kelaylik»","Давайте найдём компромисс","Давайте найдём компромиссом","Давайте ищем компромисс найти"],["Nutqni nima yumshatadi?","бы + oʻtgan zamon","buyruq mayli","inkor"],["«Siz bilan kelishmaslikka ruxsat bering»","Позвольте с вами не согласиться","Позвольте вам не согласиться","Разрешите не согласиться вас"]]),

L("Rus adabiyotidan iqtiboslar","📜","Pushkin, Chexov, Tolstoy, Dostoyevskiy",`
<p>Ruslar nutqida klassik adabiyotdan iqtiboslar koʻp uchraydi. Ularni bilish — madaniyatni tushunish demak.</p>
<table><tr><th>Iqtibos</th><th>Maʼnosi</th></tr>
<tr><td class="ru">Краткость — сестра таланта.</td><td>Qisqalik — isteʼdodning singlisi. <i>(Chexov)</i></td></tr>
<tr><td class="ru">Все счастливые семьи похожи друг на друга, каждая несчастливая семья несчастлива по-своему.</td><td>Barcha baxtli oilalar bir-biriga oʻxshaydi, har bir baxtsiz oila oʻzicha baxtsiz. <i>(Tolstoy)</i></td></tr>
<tr><td class="ru">Красота спасёт мир.</td><td>Goʻzallik dunyoni qutqaradi. <i>(Dostoyevskiy)</i></td></tr>
<tr><td class="ru">Мороз и солнце; день чудесный!</td><td>Ayoz va quyosh; ajoyib kun! <i>(Pushkin)</i></td></tr>
<tr><td class="ru">В человеке всё должно быть прекрасно.</td><td>Insonda hamma narsa goʻzal boʻlishi kerak. <i>(Chexov)</i></td></tr>
<tr><td class="ru">Счастливые часов не наблюдают.</td><td>Baxtlilar soatga qaramaydi. <i>(Griboyedov)</i></td></tr>
<tr><td class="ru">Рукописи не горят.</td><td>Qoʻlyozmalar yonmaydi. <i>(Bulgakov)</i></td></tr></table>
<div class="tip">💡 Bu iqtiboslar kundalik nutqda ham ishlatiladi: kimdir uzun xat yozsa — <span class="ru">Краткость — сестра таланта!</span> deyishadi.</div>`,
[["Краткость — сестра таланта.","Qisqalik — isteʼdodning singlisi."],["Красота спасёт мир.","Goʻzallik dunyoni qutqaradi."],["Счастливые часов не наблюдают.","Baxtlilar soatga qaramaydi."],["Рукописи не горят.","Qoʻlyozmalar yonmaydi."],["Мороз и солнце; день чудесный!","Ayoz va quyosh; ajoyib kun!"],["В человеке всё должно быть прекрасно.","Insonda hamma narsa goʻzal boʻlishi kerak."]],
[["«Qisqalik — isteʼdodning singlisi» muallifi","Chexov","Tolstoy","Pushkin"],["«Красота спасёт мир» maʼnosi","Goʻzallik dunyoni qutqaradi","Dunyo goʻzal","Goʻzallikni asrang"],["«Счастливые часов не наблюдают»","Baxtlilar soatga qaramaydi","Baxtli soatlar kam","Soat baxt keltirmaydi"],["Bulgakov iqtibosi","Рукописи не горят","Мороз и солнце","Красота спасёт мир"],["«Мороз и солнце; день чудесный!» muallifi","Pushkin","Dostoyevskiy","Chexov"]]),

L("Zamonaviy soʻzlashuv nutqi","📱","норм, щас, спс, прикол, залипать",`
<p>Yoshlar va internetdagi rus tili kitobdagidan farq qiladi. Ularni <b>tushunish</b> uchun bilish kerak (lekin rasmiy joyda ishlatmang!).</p>
<h3>Qisqartmalar (yozishmalarda)</h3>
<table><tr><td class="ru">спс / спасибки</td><td>rahmat</td></tr>
<tr><td class="ru">пжл / плиз</td><td>iltimos</td></tr>
<tr><td class="ru">норм</td><td>normal, yaxshi</td></tr>
<tr><td class="ru">щас</td><td>hozir (сейчас)</td></tr>
<tr><td class="ru">чё / чего</td><td>nima? (что)</td></tr>
<tr><td class="ru">инфа</td><td>maʼlumot (информация)</td></tr></table>
<h3>Mashhur soʻzlar</h3>
<table><tr><td class="ru">прикол / прикольно</td><td>qiziq hazil / qiziqarli</td></tr>
<tr><td class="ru">залипать</td><td>(telefonga) yopishib qolmoq</td></tr>
<tr><td class="ru">тусоваться</td><td>davra qurmoq, vaqt oʻtkazmoq</td></tr>
<tr><td class="ru">зависнуть</td><td>qotib qolmoq (kompyuter); uzoq qolib ketmoq</td></tr>
<tr><td class="ru">лайкнуть, репостнуть</td><td>layk bosmoq, ulashmoq</td></tr>
<tr><td class="ru">без проблем</td><td>muammo yoʻq</td></tr>
<tr><td class="ru">в шоке</td><td>hayratdaman</td></tr></table>
<div class="warn">⚠️ <span class="ru">чё, щас, спс</span> — faqat doʻstlarga xabarda. Ishda, oʻqituvchiga yoki notanish odamga toʻliq shaklda yozing.</div>`,
[["Спс за помощь, ты лучший!","Yordaming uchun rahmat, sen eng zoʻrisan!"],["Щас приду, подожди пять минут.","Hozir boraman, besh daqiqa kut."],["Всё норм, не волнуйся.","Hammasi joyida, xavotir olma."],["Я вчера весь вечер залипал в телефоне.","Kecha butun oqshom telefonga yopishib qoldim."],["Давай в субботу потусуемся вместе.","Shanba kuni birga vaqt oʻtkazamiz."],["Компьютер опять завис.","Kompyuter yana qotib qoldi."]],
[["«щас» toʻliq shakli","сейчас","счастье","щёки"],["«спс» maʼnosi","rahmat","iltimos","salom"],["«залипать в телефоне»","telefonga yopishib qolmoq","telefonni sindirmoq","telefonni yoqmoq"],["«Kompyuter qotib qoldi»","Компьютер завис","Компьютер залип","Компьютер потусовался"],["Qisqartmalarni qayerda ishlatish mumkin?","Doʻstlarga xabarda","Rasmiy xatda","Imtihonda"]])
);
LESSON_LV.push("C1","C1","C1","C1","C1","C1","C1","C1","C1");

/* ---------- Yangi suhbatlar ---------- */
DIALOGS.push(
{ t:"Mehmonga borish", i:"🏡", lv:"A1", roles:["Mezbon","Siz"], l:[
 [0,"Здравствуй! Проходи, пожалуйста!","Salom! Kir, marhamat!"],
 [1,"Здравствуйте! Это вам — торт к чаю.","Assalomu alaykum! Bu sizga — choyga tort."],
 [0,"Спасибо, не стоило! Разувайся, вот тапочки.","Rahmat, ovora boʻlmasang boʻlardi! Poyabzalingni yech, mana shippak."],
 [1,"Какая у вас красивая квартира!","Kvartirangiz qanday chiroyli!"],
 [0,"Спасибо! Садись за стол. Чай или кофе?","Rahmat! Dasturxonga oʻtir. Choymi yoki qahva?"],
 [1,"Чай, пожалуйста. С сахаром.","Choy, iltimos. Shakar bilan."],
 [0,"Угощайся! Вот плов, салат и лепёшки.","Olib oʻtir! Mana palov, salat va non."],
 [1,"Очень вкусно! Спасибо за гостеприимство.","Juda mazali! Mehmondoʻstligingiz uchun rahmat."]]},
{ t:"Vokzalda", i:"🚉", lv:"A2", roles:["Kassir","Siz"], l:[
 [1,"Здравствуйте! Мне нужен билет до Бухары.","Assalomu alaykum! Menga Buxorogacha chipta kerak."],
 [0,"На какое число?","Qaysi sanaga?"],
 [1,"На завтра, на утро, если можно.","Ertaga, iloji boʻlsa, ertalabga."],
 [0,"Есть поезд «Афросиаб» в семь тридцать. Купе или плацкарт?","Soat yettiyu oʻttizda «Afrosiyob» poyezdi bor. Kupemi yoki plaskart?"],
 [1,"«Афросиаб» — это скоростной? Тогда второй класс, пожалуйста.","«Afrosiyob» — tezyurarmi? Unda ikkinchi sinf, iltimos."],
 [0,"Да. Ваш паспорт, пожалуйста. Место у окна?","Ha. Pasportingiz, iltimos. Deraza yonidagi joymi?"],
 [1,"Да, у окна. Сколько с меня?","Ha, deraza yonida. Qancha toʻlayman?"],
 [0,"Двести пятьдесят тысяч сумов. Поезд отправляется с первой платформы.","Ikki yuz ellik ming soʻm. Poyezd birinchi platformadan joʻnaydi."]]},
{ t:"Dorixonada", i:"💊", lv:"B1", roles:["Farmatsevt","Siz"], l:[
 [1,"Добрый день! У меня болит горло и небольшая температура.","Xayrli kun! Tomogʻim ogʻriyapti va biroz isitmam bor."],
 [0,"Давно болеете? Кашель есть?","Kasal boʻlganingizga koʻp boʻldimi? Yoʻtal bormi?"],
 [1,"Со вчерашнего дня. Кашля нет, но трудно глотать.","Kechadan beri. Yoʻtal yoʻq, lekin yutish qiyin."],
 [0,"Могу предложить спрей для горла и таблетки для рассасывания.","Tomoq uchun sprey va soʻriladigan tabletkalarni taklif qilishim mumkin."],
 [1,"А нужен ли рецепт?","Retsept kerakmi?"],
 [0,"Нет, они продаются без рецепта. Но если через три дня не станет лучше, обратитесь к врачу.","Yoʻq, ular retseptsiz sotiladi. Lekin uch kundan keyin yaxshilanmasa, shifokorga murojaat qiling."],
 [1,"Как их принимать?","Ularni qanday qabul qilish kerak?"],
 [0,"Спрей — три раза в день после еды. Выздоравливайте!","Sprey — kuniga uch marta ovqatdan keyin. Tuzalib keting!"]]},
{ t:"Jurnalist bilan intervyu", i:"🎙", lv:"B2", roles:["Jurnalist","Siz"], l:[
 [0,"Расскажите, пожалуйста, как вы начали свой бизнес.","Iltimos, biznesingizni qanday boshlaganingizni aytib bering."],
 [1,"Всё началось с хобби: я пекла торты для друзей.","Hammasi qiziqishdan boshlandi: men doʻstlarim uchun tort pishirardim."],
 [0,"А в какой момент вы поняли, что это может стать делом жизни?","Qaysi paytda bu hayotingiz ishi boʻlishi mumkinligini tushundingiz?"],
 [1,"Когда заказов стало больше, чем я успевала выполнять.","Buyurtmalar men ulgura oladiganimdan koʻp boʻlib ketganda."],
 [0,"С какими трудностями вы столкнулись?","Qanday qiyinchiliklarga duch keldingiz?"],
 [1,"Прежде всего, не хватало опыта в бухгалтерии и маркетинге.","Avvalo, buxgalteriya va marketingda tajriba yetishmasdi."],
 [0,"Что бы вы посоветовали начинающим предпринимателям?","Yangi boshlayotgan tadbirkorlarga nima maslahat bergan boʻlardingiz?"],
 [1,"Не бояться ошибок и постоянно учиться. Ошибки — лучший учитель.","Xatolardan qoʻrqmaslik va doimo oʻrganish. Xatolar — eng yaxshi ustoz."]]},
{ t:"Konferensiyada savol-javob", i:"🎓", lv:"C1", roles:["Tinglovchi","Siz"], l:[
 [1,"Спасибо за внимание! Я готов ответить на ваши вопросы.","Eʼtiboringiz uchun rahmat! Savollaringizga javob berishga tayyorman."],
 [0,"Благодарю за интересный доклад. Позвольте уточнить: на чём основаны ваши прогнозы?","Qiziqarli maʼruza uchun rahmat. Aniqlashtirishga ruxsat bering: bashoratlaringiz nimaga asoslangan?"],
 [1,"Хороший вопрос. Мы опирались на данные за последние десять лет.","Yaxshi savol. Biz soʻnggi oʻn yil maʼlumotlariga tayandik."],
 [0,"Но ведь ситуация на рынке за это время кардинально изменилась.","Ammo bu vaqt ichida bozordagi vaziyat tubdan oʻzgardi-ku."],
 [1,"Совершенно верно, поэтому мы учитывали и сценарий резкого спада.","Mutlaqo toʻgʻri, shuning uchun biz keskin pasayish ssenariysini ham hisobga oldik."],
 [0,"А насколько вероятен такой сценарий, по вашему мнению?","Sizningcha, bunday ssenariy qanchalik ehtimolli?"],
 [1,"Я бы оценил его как маловероятный, но исключать его нельзя.","Men uni ehtimoli past deb baholagan boʻlardim, lekin uni istisno qilib boʻlmaydi."],
 [0,"Спасибо, исчерпывающий ответ.","Rahmat, toʻliq javob."]]},
{ t:"Doʻstona bahs: kitob yoki kino?", i:"🎬", lv:"C1", roles:["Doʻst","Siz"], l:[
 [0,"Слушай, зачем читать книгу, если можно посмотреть фильм за два часа?","Qara, ikki soatda kino koʻrish mumkin boʻlsa, kitob oʻqishning nima keragi bor?"],
 [1,"Ну ты даёшь! Фильм — это лишь чужая интерпретация.","Ana xolos! Kino — bu faqat birovning talqini."],
 [0,"Зато экономия времени. Да и актёры прекрасные.","Buning oʻrniga vaqt tejaladi. Aktyorlar ham ajoyib."],
 [1,"Допустим. Но книга развивает воображение — ты сам режиссёр.","Faraz qilaylik. Lekin kitob tasavvurni rivojlantiradi — rejissyor oʻzingsan."],
 [0,"Ещё бы, если у тебя есть свободный месяц на «Войну и мир»!","Boʻlmasam-chi, agar «Urush va tinchlik» uchun bir oy boʻsh vaqting boʻlsa!"],
 [1,"Не обязательно сразу Толстого. Начни с рассказов Чехова — краткость сестра таланта.","Darhol Tolstoydan boshlash shart emas. Chexov hikoyalaridan boshla — qisqalik isteʼdodning singlisi."],
 [0,"Ладно, убедил. Что посоветуешь для начала?","Mayli, ishontirding. Boshlash uchun nima maslahat berasan?"],
 [1,"«Толстый и тонкий». Пятнадцать минут — и ты влюбишься в русскую классику.","«Semiz va oriq». Oʻn besh daqiqa — va rus klassikasini sevib qolasan."]]}
);

/* ---------- Yangi matnlar ---------- */
TEXTS.push(
{ t:"Мой друг", i:"🤝", lv:"A1", s:[
 ["У меня есть друг. Его зовут Бобур.","Mening doʻstim bor. Uning ismi Bobur."],
 ["Ему двадцать лет. Он студент.","U yigirma yoshda. U talaba."],
 ["Бобур высокий и весёлый.","Bobur baland boʻyli va quvnoq."],
 ["Он любит футбол и музыку.","U futbol va musiqani yaxshi koʻradi."],
 ["Каждую субботу мы играем в футбол в парке.","Har shanba biz parkda futbol oʻynaymiz."],
 ["Потом мы пьём чай и разговариваем.","Keyin choy ichib, suhbatlashamiz."],
 ["Бобур — мой лучший друг.","Bobur — mening eng yaqin doʻstim."]],
 q:[["Boburning yoshi nechada?","20","18","25"],["Bobur nimani yaxshi koʻradi?","Futbol va musiqani","Kitob va kinoni","Shaxmatni"],["Ular qachon futbol oʻynaydi?","Har shanba","Har kuni","Yakshanba kechqurun"]]},
{ t:"Самарканд", i:"🕌", lv:"A2", s:[
 ["Самарканд — один из самых древних городов мира.","Samarqand — dunyodagi eng qadimiy shaharlardan biri."],
 ["Ему больше двух тысяч семисот лет.","Uning yoshi ikki ming yetti yuz yildan ortiq."],
 ["Главная площадь города называется Регистан.","Shaharning bosh maydoni Registon deb ataladi."],
 ["На площади стоят три красивых медресе.","Maydonda uchta chiroyli madrasa turibdi."],
 ["Каждый год сюда приезжают тысячи туристов.","Har yili bu yerga minglab sayyohlar keladi."],
 ["Туристы покупают сувениры и пробуют самаркандский хлеб.","Sayyohlar esdalik sovgʻalari sotib olib, Samarqand nonini tatib koʻradi."],
 ["Если вы были в Узбекистане, но не видели Самарканд, вы не видели ничего!","Agar Oʻzbekistonda boʻlib, Samarqandni koʻrmagan boʻlsangiz, hech narsani koʻrmabsiz!"]],
 q:[["Samarqandning yoshi qancha?","2700 yildan ortiq","500 yil","1000 yil"],["Bosh maydon qanday ataladi?","Registon","Amir Temur maydoni","Chorsu"],["Maydonda nechta madrasa bor?","3","2","5"]]},
{ t:"Навруз", i:"🌷", lv:"B1", s:[
 ["Навруз — это праздник весны и нового года по солнечному календарю.","Navroʻz — bahor va quyosh taqvimi boʻyicha yangi yil bayrami."],
 ["Его отмечают двадцать первого марта, когда день становится равен ночи.","U 21-martda, kun tun bilan tenglashganda nishonlanadi."],
 ["Накануне праздника люди убирают дома и прощают друг другу обиды.","Bayram arafasida odamlar uylarini tozalaydi va bir-birining xafagarchiliklarini kechiradi."],
 ["Главное блюдо Навруза — сумаляк, который варят всю ночь.","Navroʻzning asosiy taomi — tun boʻyi pishiriladigan sumalak."],
 ["Женщины по очереди мешают его и загадывают желания.","Ayollar navbat bilan uni aralashtirib, tilak tilashadi."],
 ["Говорят, что если найти в сумаляке камешек, желание обязательно сбудется.","Aytishlaricha, sumalakdan tosh topilsa, tilak albatta amalga oshadi."],
 ["Навруз объединяет людей разных национальностей и возрастов.","Navroʻz turli millat va yoshdagi odamlarni birlashtiradi."]],
 q:[["Navroʻz qachon nishonlanadi?","21-mart","1-yanvar","9-may"],["Sumalak qancha vaqt pishiriladi?","Tun boʻyi","Bir soat","Uch kun"],["Sumalakdan tosh topilsa nima boʻladi?","Tilak amalga oshadi","Omad ketadi","Yangi yil boshlanadi"]]},
{ t:"Работа мечты", i:"💼", lv:"B1", s:[
 ["Многие думают, что работа мечты — это высокая зарплата.","Koʻpchilik orzudagi ish — bu yuqori maosh deb oʻylaydi."],
 ["Однако исследования показывают, что деньги — не главное.","Biroq tadqiqotlar pul asosiy narsa emasligini koʻrsatadi."],
 ["Людям важно чувствовать, что их работа приносит пользу.","Odamlar uchun ishi foyda keltirayotganini his qilish muhim."],
 ["Кроме того, ценятся хороший коллектив и возможность расти.","Bundan tashqari, yaxshi jamoa va oʻsish imkoniyati qadrlanadi."],
 ["Молодые специалисты всё чаще выбирают гибкий график и удалённую работу.","Yosh mutaxassislar tobora koʻproq moslashuvchan jadval va masofaviy ishni tanlamoqda."],
 ["Конфуций говорил: «Выбери работу по душе, и тебе не придётся работать ни дня».","Konfutsiy aytgan: «Koʻngling tortgan ishni tanla, shunda bir kun ham ishlashingga toʻgʻri kelmaydi»."]],
 q:[["Tadqiqotlar nimani koʻrsatadi?","Pul asosiy narsa emas","Maosh eng muhim","Hamma masofadan ishlaydi"],["Yosh mutaxassislar nimani tanlamoqda?","Moslashuvchan jadval va masofaviy ish","Faqat katta maosh","Davlat ishini"],["Konfutsiy nima degan?","Koʻngling tortgan ishni tanla","Koʻp ishlash kerak","Pul — baxt"]]},
{ t:"Аральское море", i:"🌊", lv:"B2", s:[
 ["Ещё полвека назад Аральское море было четвёртым по величине озером в мире.","Yarim asr oldin Orol dengizi dunyodagi kattaligi boʻyicha toʻrtinchi koʻl edi."],
 ["Однако в результате интенсивного орошения хлопковых полей реки перестали доходить до моря.","Biroq paxta dalalarini jadal sugʻorish natijasida daryolar dengizga yetib bormay qoldi."],
 ["За несколько десятилетий площадь моря сократилась более чем в десять раз.","Bir necha oʻn yil ichida dengiz maydoni oʻn barobardan koʻproq qisqardi."],
 ["На месте бывшего дна образовалась новая пустыня — Аралкум.","Sobiq tub oʻrnida yangi choʻl — Orolqum paydo boʻldi."],
 ["Ветер разносит соль и пыль на сотни километров, что вредит здоровью людей.","Shamol tuz va changni yuzlab kilometrga tarqatadi, bu odamlar salomatligiga zarar yetkazadi."],
 ["Сейчас на дне моря высаживают саксаул, чтобы остановить пески.","Hozir qumlarni toʻxtatish uchun dengiz tubiga saksovul ekilmoqda."],
 ["Трагедия Арала напоминает: природа не прощает легкомысленного отношения.","Orol fojiasi eslatadiki: tabiat yengiltak munosabatni kechirmaydi."]],
 q:[["Orolning qurishiga nima sabab boʻldi?","Paxta dalalarini jadal sugʻorish","Zilzila","Issiq iqlim"],["Dengiz tubida qanday choʻl paydo boʻldi?","Orolqum","Qizilqum","Qoraqum"],["Qumni toʻxtatish uchun nima ekilmoqda?","Saksovul","Paxta","Bugʻdoy"]]},
{ t:"Город будущего", i:"🏙", lv:"B2", s:[
 ["Каким будет город через пятьдесят лет?","Ellik yildan keyin shahar qanday boʻladi?"],
 ["Урбанисты считают, что главным станет не автомобиль, а человек.","Urbanistlar asosiy oʻrinni avtomobil emas, inson egallaydi, deb hisoblaydi."],
 ["Улицы превратятся в пешеходные зоны с деревьями и скамейками.","Koʻchalar daraxt va oʻrindiqli piyodalar zonasiga aylanadi."],
 ["Беспилотный транспорт сделает поездки безопасными и дешёвыми.","Haydovchisiz transport safarlarni xavfsiz va arzon qiladi."],
 ["Здания будут сами производить энергию благодаря солнечным панелям.","Binolar quyosh panellari tufayli energiyani oʻzi ishlab chiqaradi."],
 ["Впрочем, некоторые опасаются, что технологии лишат город души.","Darvoqe, baʼzilar texnologiyalar shaharni ruhdan mahrum qilishidan xavotirda."],
 ["Видимо, задача архитекторов — найти баланс между удобством и уютом.","Koʻrinishidan, meʼmorlarning vazifasi qulaylik va shinamlik oʻrtasida muvozanat topishdir."]],
 q:[["Urbanistlarcha kelajak shaharida asosiy nima boʻladi?","Inson","Avtomobil","Zavod"],["Binolar energiyani qanday oladi?","Quyosh panellaridan","Koʻmirdan","Shamoldan emas"],["Baʼzilar nimadan xavotirda?","Shahar ruhini yoʻqotishidan","Narxlardan","Sovuqdan"]]},
{ t:"Чехов о краткости", i:"📜", lv:"C1", s:[
 ["Антон Павлович Чехов был не только великим писателем, но и врачом.","Anton Pavlovich Chexov nafaqat buyuk yozuvchi, balki shifokor ham edi."],
 ["Возможно, именно поэтому его рассказы точны, как диагноз.","Ehtimol, aynan shuning uchun uning hikoyalari tashxisdek aniq."],
 ["Он умел в нескольких строках передать целую человеческую судьбу.","U bir necha satrda butun bir inson taqdirini ifoda eta olardi."],
 ["Его знаменитая фраза «Краткость — сестра таланта» стала крылатой.","Uning mashhur «Qisqalik — isteʼdodning singlisi» iborasi qanotli soʻzga aylandi."],
 ["Чехов советовал начинающим авторам вычёркивать всё лишнее.","Chexov yangi boshlovchi mualliflarga ortiqcha narsalarning hammasini oʻchirib tashlashni maslahat bergan."],
 ["По его словам, если в первом акте на стене висит ружьё, то в последнем оно должно выстрелить.","Uning soʻzlariga koʻra, agar birinchi pardada devorda miltiq osilib tursa, oxirgisida u otilishi kerak."],
 ["Этот принцип, известный как «чеховское ружьё», изучают сценаристы всего мира.","«Chexov miltigʻi» nomi bilan mashhur bu tamoyilni butun dunyo ssenaristlari oʻrganadi."]],
 q:[["Chexov yozuvchilikdan tashqari kim boʻlgan?","Shifokor","Muhandis","Oʻqituvchi"],["«Chexov miltigʻi» tamoyili nima haqida?","Asardagi har bir detal ishlashi kerak","Urush haqida yozish","Uzun yozish kerak"],["Chexov yangi mualliflarga nima maslahat bergan?","Ortiqcha narsani oʻchirish","Koʻproq yozish","Sheʼr yozish"]]},
{ t:"Цифровая зависимость", i:"📵", lv:"C1", s:[
 ["Согласно исследованиям, среднестатистический человек проверяет телефон более ста раз в день.","Tadqiqotlarga koʻra, oʻrtacha inson telefonini kuniga yuz martadan koʻp tekshiradi."],
 ["Социальные сети устроены так, чтобы удерживать наше внимание как можно дольше.","Ijtimoiy tarmoqlar diqqatimizni iloji boricha uzoq ushlab turish uchun shunday tuzilgan."],
 ["Каждое уведомление вызывает выброс дофамина — гормона удовольствия.","Har bir bildirishnoma dofamin — huzur gormoni ajralishiga sabab boʻladi."],
 ["В результате нам всё труднее сосредоточиться на книге или разговоре.","Natijada kitob yoki suhbatga diqqat qaratish tobora qiyinlashmoqda."],
 ["Психологи советуют устраивать «цифровой детокс» — хотя бы один день без гаджетов.","Psixologlar «raqamli detoks» — hech boʻlmasa bir kunni gadjetlarsiz oʻtkazishni maslahat beradi."],
 ["Парадоксально, но многие приложения для борьбы с зависимостью тоже живут в телефоне.","Gʻalati, lekin qaramlikka qarshi koʻplab ilovalar ham telefonda yashaydi."],
 ["Вопрос не в том, отказаться ли от технологий, а в том, как ими разумно пользоваться.","Masala texnologiyalardan voz kechishda emas, balki ulardan oqilona foydalanishda."]],
 q:[["Oʻrtacha inson telefonini kuniga necha marta tekshiradi?","100 martadan koʻp","10 marta","5 marta"],["Bildirishnoma qaysi gormonni ajratadi?","Dofamin","Adrenalin","Insulin"],["Psixologlar nima maslahat beradi?","Raqamli detoks","Telefonni sotish","Koʻproq ijtimoiy tarmoq"]]},
{ t:"Язык и мышление", i:"🧠", lv:"C1", s:[
 ["Учёные давно спорят о том, влияет ли язык на то, как мы мыслим.","Olimlar til fikrlashimizga taʼsir qiladimi, degan masalada anchadan beri bahslashadi."],
 ["Например, в русском языке есть два слова для синего цвета: «синий» и «голубой».","Masalan, rus tilida koʻk rang uchun ikki soʻz bor: «siniy» va «goluboy»."],
 ["Эксперименты показали, что русскоговорящие быстрее различают оттенки синего.","Tajribalar rus tilida soʻzlashuvchilar koʻk rang tuslarini tezroq farqlashini koʻrsatdi."],
 ["В то же время язык не тюрьма: мы способны понять и то, для чего нет слова.","Shu bilan birga til qamoqxona emas: soʻzi yoʻq narsani ham tushuna olamiz."],
 ["Изучая иностранный язык, мы словно получаем вторую пару глаз.","Chet tilini oʻrganib, goʻyo ikkinchi juft koʻzga ega boʻlamiz."],
 ["Недаром говорят: сколько языков ты знаешь, столько раз ты человек.","Bejiz aytishmaydi: nechta til bilsang, shuncha inson."]],
 q:[["Rus tilida koʻk rang uchun nechta soʻz bor?","2","1","3"],["Tajribalar nimani koʻrsatdi?","Ruslar koʻk tuslarni tezroq farqlaydi","Ruslar rang koʻrmaydi","Til taʼsir qilmaydi"],["Matn oxiridagi maqol maʼnosi?","Nechta til bilsang, shuncha inson","Til — qamoqxona","Bitta til yetarli"]]}
);

/* ---------- Yangi lugʻat mavzulari ---------- */
Object.assign(VOCAB_RAW, {
 "🚆 Transport":"поезд|poyezd;вокзал|vokzal;платформа|platforma;вагон|vagon;билет туда и обратно|borib-kelish chiptasi;расписание|jadval (qatnov);пересадка|transportdan transportga oʻtish;остановка|bekat;водитель|haydovchi;пассажир|yoʻlovchi;пробка|tirbandlik;перекрёсток|chorraha;светофор|svetofor;тротуар|piyodalar yoʻlagi;мост|koʻprik;самолёт|samolyot;рейс|reys;посадка|samolyotga chiqish / qoʻnish;багаж|yuk (bagaj);такси|taksi;велосипед|velosiped;заправка|yoqilgʻi quyish shoxobchasi;парковка|avtoturargoh;штраф|jarima;опоздать на поезд|poyezdga kechikmoq",
 "🛒 Xarid va pul":"цена|narx;скидка|chegirma;касса|kassa;чек|chek;сдача|qaytim;наличные|naqd pul;карта|karta;купить|sotib olmoq;продать|sotmoq;платить|toʻlamoq;дорогой|qimmat;дешёвый|arzon;размер|oʻlcham;примерить|kiyib koʻrmoq;вернуть|qaytarmoq;обменять|almashtirmoq;очередь|navbat;рынок|bozor;торговаться|savdolashmoq;кошелёк|hamyon;банкомат|bankomat;кредит|kredit;копить|jamgʻarmoq;тратить|sarflamoq;в рассрочку|boʻlib toʻlashga",
 "🍳 Oshxona":"кастрюля|qozon (kastryulya);сковорода|tova;нож|pichoq;ложка|qoshiq;вилка|vilka;тарелка|tarelka;чашка|piyola, chashka;варить|qaynatmoq;жарить|qovurmoq;печь|pishirmoq (pechda);резать|kesmoq;мешать|aralashtirmoq;солить|tuzlamoq;соль|tuz;перец|qalampir;масло|yogʻ;мука|un;сахар|shakar;рецепт|retsept;вкус|taʼm;сладкий|shirin;острый|achchiq (qalampirli);солёный|shoʻr;кислый|nordon;горький|achchiq (taʼm)",
 "🏡 Uy-roʻzgʻor":"квартира|kvartira;этаж|qavat;лифт|lift;подъезд|podʼezd;балкон|balkon;стена|devor;пол|pol;потолок|shift;дверь|eshik;окно|deraza;ключ|kalit;шкаф|shkaf;полка|tokcha, javon;диван|divan;кровать|karavot;зеркало|oyna (koʻzgu);ковёр|gilam;холодильник|muzlatgich;стиральная машина|kir yuvish mashinasi;пылесос|changyutgich;убирать|yigʻishtirmoq;стирать|kir yuvmoq;гладить|dazmollamoq;ремонт|taʼmirlash;соседи|qoʻshnilar",
 "👤 Xarakter":"добрый|mehribon;злой|jahldor;умный|aqlli;глупый|ahmoq;честный|halol;хитрый|ayyor;щедрый|saxiy;жадный|xasis;вежливый|xushmuomala;грубый|qoʻpol;трудолюбивый|mehnatkash;ленивый|dangasa;смелый|jasur;трусливый|qoʻrqoq;скромный|kamtar;гордый|magʻrur;спокойный|xotirjam;нервный|asabiy;терпеливый|sabrli;общительный|kirishimli;застенчивый|tortinchoq;весёлый|quvnoq;серьёзный|jiddiy;надёжный|ishonchli;упрямый|qaysar",
 "🧍 Tashqi koʻrinish":"высокий|baland boʻyli;низкий|past boʻyli;худой|ozgʻin;полный|toʻla;стройный|qomatli;красивый|chiroyli;симпатичный|yoqimtoy;молодой|yosh;пожилой|keksa;волосы|soch;светлые волосы|och rang soch;тёмные волосы|qora soch;кудрявый|jingalak;борода|soqol;усы|moʻylov;глаза|koʻzlar;улыбка|tabassum;похож на|…ga oʻxshaydi;выглядеть|koʻrinmoq;одет|kiyingan",
 "⚖️ Huquq va davlat":"закон|qonun;право|huquq;обязанность|majburiyat;суд|sud;судья|sudya;адвокат|advokat;преступление|jinoyat;наказание|jazo;полиция|politsiya;гражданин|fuqaro;гражданство|fuqarolik;паспорт|pasport;виза|viza;налог|soliq;выборы|saylov;голосовать|ovoz bermoq;президент|prezident;правительство|hukumat;министр|vazir;депутат|deputat;конституция|konstitutsiya;свобода|erkinlik;документ|hujjat;заявление|ariza;подпись|imzo",
 "📰 OAV":"новости|yangiliklar;газета|gazeta;журнал|jurnal;статья|maqola;заголовок|sarlavha;журналист|jurnalist;интервью|intervyu;репортаж|reportaj;передача|koʻrsatuv;ведущий|boshlovchi;зритель|tomoshabin;читатель|oʻquvchi (gazeta);сообщать|xabar bermoq;источник|manba;слух|mish-mish;реклама|reklama;эфир|efir;прямой эфир|jonli efir;подписчик|obunachi;блогер|bloger;пост|post;комментарий|izoh;опубликовать|eʼlon qilmoq;фейк|soxta xabar;цензура|senzura",
 "🔬 Fan va texnika":"наука|fan;учёный|olim;исследование|tadqiqot;опыт|tajriba;открытие|kashfiyot;изобретение|ixtiro;теория|nazariya;доказать|isbotlamoq;результат|natija;данные|maʼlumotlar;лаборатория|laboratoriya;технология|texnologiya;устройство|qurilma;программа|dastur;искусственный интеллект|sunʼiy intellekt;робот|robot;энергия|energiya;космос|koinot;планета|sayyora;спутник|sunʼiy yoʻldosh;микроскоп|mikroskop;формула|formula;эксперимент|eksperiment;развитие|rivojlanish;прогресс|taraqqiyot",
 "🌍 Ekologiya":"природа|tabiat;окружающая среда|atrof-muhit;загрязнение|ifloslanish;мусор|axlat;переработка|qayta ishlash;климат|iqlim;потепление|isish;засуха|qurgʻoqchilik;наводнение|suv toshqini;лес|oʻrmon;пустыня|choʻl;вода|suv;воздух|havo;беречь|asramoq;экономить|tejamoq;выброс|chiqindi (havoga);солнечная энергия|quyosh energiyasi;исчезать|yoʻqolib ketmoq;животный мир|hayvonot olami;охрана природы|tabiatni muhofaza qilish",
 "🎭 Madaniyat":"театр|teatr;спектакль|spektakl;актёр|aktyor;режиссёр|rejissyor;сцена|sahna;роль|rol;концерт|konsert;певец|qoʻshiqchi;оркестр|orkestr;выставка|koʻrgazma;картина|rasm (asar);художник|rassom;скульптура|haykal;писатель|yozuvchi;поэт|shoir;стихи|sheʼrlar;роман|roman;рассказ|hikoya;сюжет|syujet;герой|qahramon;традиция|anʼana;праздник|bayram;обычай|odat;наследие|meros;аплодисменты|olqishlar",
 "💰 Iqtisod va biznes":"экономика|iqtisodiyot;бизнес|biznes;компания|kompaniya;фирма|firma;предприятие|korxona;предприниматель|tadbirkor;клиент|mijoz;партнёр|hamkor;сделка|bitim;договор|shartnoma;прибыль|foyda;убыток|zarar;доход|daromad;расход|xarajat;бюджет|budjet;инвестиции|investitsiyalar;рынок|bozor;спрос|talab;предложение|taklif;конкуренция|raqobat;производство|ishlab chiqarish;экспорт|eksport;импорт|import;инфляция|inflyatsiya;кризис|inqiroz;банк|bank;процент|foiz;валюта|valyuta;отчёт|hisobot;переговоры|muzokaralar",
 "🧩 Bogʻlovchi iboralar":"во-первых|birinchidan;во-вторых|ikkinchidan;кроме того|bundan tashqari;более того|bundan ham koʻproq;однако|biroq;тем не менее|shunga qaramay;поэтому|shuning uchun;следовательно|demak;таким образом|shunday qilib;в итоге|natijada;в результате|natijasida;например|masalan;в частности|xususan;то есть|yaʼni;иначе говоря|boshqacha aytganda;с одной стороны|bir tomondan;с другой стороны|boshqa tomondan;по-моему|menimcha;на мой взгляд|mening nazarimda;безусловно|shubhasiz;вероятно|ehtimol;к сожалению|afsuski;к счастью|baxtga;в заключение|xulosa oʻrnida;в общем|umuman olganda;несмотря на это|bunga qaramay;благодаря этому|buning sharofati bilan;в то же время|shu bilan birga;прежде всего|avvalo;в конце концов|oxir-oqibat",
 "🏃 Harakat feʼllari":"идти|(piyoda) bormoq (hozir);ходить|(piyoda) yurmoq, borib turmoq;ехать|(transportda) bormoq;ездить|(transportda) qatnamoq;лететь|uchib bormoq;летать|uchmoq (umuman);плыть|suzib bormoq;плавать|suzmoq (umuman);бежать|yugurib bormoq;бегать|yugurmoq (umuman);нести|koʻtarib bormoq;носить|koʻtarib yurmoq, kiyib yurmoq;везти|olib bormoq (transportda);возить|tashimoq;вести|yetaklab bormoq;водить|yetaklab yurmoq, haydamoq;прийти|kelmoq;уйти|ketmoq;войти|kirmoq;выйти|chiqmoq;зайти|kirib oʻtmoq;перейти|kesib oʻtmoq;подойти|yaqinlashmoq;отойти|uzoqlashmoq;дойти|yetib bormoq;пройти|oʻtib ketmoq;приехать|(transportda) yetib kelmoq;уехать|(transportda) ketmoq;обойти|aylanib oʻtmoq;сойти|tushmoq (transportdan)",
 "🗯 Soʻzlashuv iboralari":"ну ладно|xoʻp mayli;да ну!|qoʻysang-chi!;ещё бы!|boʻlmasam-chi!;вот это да!|voy-boʻ!;ничего себе!|hoʻy, qara-ya!;так себе|unchalik emas;без разницы|farqi yoʻq;какая разница?|nima farqi bor?;не за что|arzimaydi;ничего страшного|hech qisi yoʻq;всё в порядке|hammasi joyida;да ладно!|rostdanmi?!;не может быть!|boʻlishi mumkin emas!;как дела?|ishlar qalay?;как жизнь?|hayot qalay?;давно не виделись!|koʻrishmaganimizga ancha boʻldi!;сколько лет, сколько зим!|qancha yillar oʻtdi!;с ума сойти!|aqldan ozish mumkin!;честное слово|chin soʻzim;между прочим|aytgancha;кто его знает|kim biladi;была не была|nima boʻlsa boʻldi;так и быть|mayli, shunday boʻla qolsin;ни пуха ни пера!|omad!",
 "📚 Akademik soʻzlar":"анализ|tahlil;гипотеза|gipoteza;аргумент|dalil;вывод|xulosa;понятие|tushuncha;явление|hodisa;процесс|jarayon;фактор|omil;аспект|jihat;тенденция|tendensiya;структура|tuzilma;функция|vazifa;метод|usul;подход|yondashuv;критерий|mezon;признак|belgi;свойство|xususiyat;сущность|mohiyat;содержание|mazmun;значение|ahamiyat;роль|rol;влияние|taʼsir;взаимосвязь|oʻzaro bogʻliqlik;сравнение|qiyoslash;оценка|baho;определение|taʼrif;рассматривать|koʻrib chiqmoq;утверждать|taʼkidlamoq;опровергать|rad etmoq;обосновать|asoslamoq",
 "💞 Munosabatlar":"любовь|muhabbat;дружба|doʻstlik;уважение|hurmat;доверие|ishonch;забота|gʻamxoʻrlik;ссора|janjal;мириться|yarashmoq;обижаться|xafa boʻlmoq;прощать|kechirmoq;скучать|sogʻinmoq;влюбиться|sevib qolmoq;жениться|uylanmoq;выйти замуж|turmushga chiqmoq;свадьба|toʻy;развод|ajrashish;родственники|qarindoshlar;помолвка|unashtiruv;поддержка|qoʻllab-quvvatlash;ревность|rashk;верность|sadoqat;знакомство|tanishuv;встречаться|uchrashib yurmoq;доверять|ishonmoq;ценить|qadrlamoq;понимание|tushunish",
 "🏅 Sport":"спорт|sport;футбол|futbol;баскетбол|basketbol;теннис|tennis;бокс|boks;борьба|kurash;плавание|suzish;бег|yugurish;тренировка|mashgʻulot;тренер|murabbiy;команда|jamoa;игрок|oʻyinchi;матч|oʻyin (match);счёт|hisob;гол|gol;победа|gʻalaba;поражение|magʻlubiyat;ничья|durang;чемпион|chempion;соревнование|musobaqa;стадион|stadion;болельщик|muxlis;заниматься спортом|sport bilan shugʻullanmoq;выиграть|yutmoq;проиграть|yutqazmoq"
});
VOCAB_RAW["👤 Xarakter"] = VOCAB_RAW["👤 Xarakter"].replace("magʻrur", "magʻrur");

/* ---------- Feʼl tuslash: yangi feʼllar ---------- */
VERBS.push(
 ["ходить","yurmoq, borib turmoq","хожу|ходишь|ходит|ходим|ходите|ходят"],["ездить","qatnamoq","езжу|ездишь|ездит|ездим|ездите|ездят"],
 ["летать","uchmoq","летаю|летаешь|летает|летаем|летаете|летают"],["бежать","yugurmoq","бегу|бежишь|бежит|бежим|бежите|бегут"],
 ["нести","koʻtarib bormoq","несу|несёшь|несёт|несём|несёте|несут"],["вести","yetaklamoq","веду|ведёшь|ведёт|ведём|ведёте|ведут"],
 ["просить","soʻramoq","прошу|просишь|просит|просим|просите|просят"],["платить","toʻlamoq","плачу|платишь|платит|платим|платите|платят"],
 ["готовить","tayyorlamoq","готовлю|готовишь|готовит|готовим|готовите|готовят"],["отвечать","javob bermoq","отвечаю|отвечаешь|отвечает|отвечаем|отвечаете|отвечают"],
 ["спрашивать","soʻramoq (savol)","спрашиваю|спрашиваешь|спрашивает|спрашиваем|спрашиваете|спрашивают"],["открывать","ochmoq","открываю|открываешь|открывает|открываем|открываете|открывают"],
 ["стоять","turmoq","стою|стоишь|стоит|стоим|стоите|стоят"],["сидеть","oʻtirmoq","сижу|сидишь|сидит|сидим|сидите|сидят"],
 ["лежать","yotmoq","лежу|лежишь|лежит|лежим|лежите|лежат"],["искать","qidirmoq","ищу|ищешь|ищет|ищем|ищете|ищут"],
 ["петь","kuylamoq","пою|поёшь|поёт|поём|поёте|поют"],["рисовать","rasm chizmoq","рисую|рисуешь|рисует|рисуем|рисуете|рисуют"],
 ["танцевать","raqsga tushmoq","танцую|танцуешь|танцует|танцуем|танцуете|танцуют"],["советовать","maslahat bermoq","советую|советуешь|советует|советуем|советуете|советуют"],
 ["плакать","yigʻlamoq","плачу|плачешь|плачет|плачем|плачете|плачут"],["вставать","turmoq (oʻrindan)","встаю|встаёшь|встаёт|встаём|встаёте|встают"],
 ["одеваться","kiyinmoq","одеваюсь|одеваешься|одевается|одеваемся|одеваетесь|одеваются"],["заниматься","shugʻullanmoq","занимаюсь|занимаешься|занимается|занимаемся|занимаетесь|занимаются"],
 ["мыть","yuvmoq","мою|моешь|моет|моем|моете|моют"],["звать","chaqirmoq","зову|зовёшь|зовёт|зовём|зовёте|зовут"],
 ["ждать","kutmoq","жду|ждёшь|ждёт|ждём|ждёте|ждут"]
);
/* takror boʻlganlarini olib tashlash */
{ const seen = new Set(); for (let i = 0; i < VERBS.length; i++) { if (seen.has(VERBS[i][0])) { VERBS.splice(i, 1); i--; } else seen.add(VERBS[i][0]); } }

/* ---------- 🏃 Harakat feʼllari trenajyori ---------- */
const MOTION = [
 ["Сейчас я ___ в магазин. (piyoda, hozir)","иду","хожу","еду","Men hozir doʻkonga ketyapman.","Bir yoʻnalish, hozir → идти"],
 ["Каждый день я ___ в школу пешком.","хожу","иду","езжу","Har kuni maktabga piyoda boraman.","Takroriy harakat → ходить"],
 ["Завтра мы ___ в Самарканд на поезде.","едем","ездим","идём","Ertaga Samarqandga poyezdda ketamiz.","Transport, bir yoʻnalish → ехать"],
 ["Летом мы часто ___ на море.","ездим","едем","ходим","Yozda tez-tez dengizga boramiz.","Transport, takroriy → ездить"],
 ["Смотри, птицы ___ на юг!","летят","летают","едут","Qara, qushlar janubga uchib ketyapti!","Bir yoʻnalish → лететь"],
 ["Птицы умеют ___.","летать","лететь","ехать","Qushlar ucha oladi.","Umumiy qobiliyat → летать"],
 ["Мой брат хорошо ___.","плавает","плывёт","ходит","Akam yaxshi suzadi.","Qobiliyat → плавать"],
 ["Куда ты ___? — На работу. (transportda, hozir)","едешь","ездишь","идёшь","Qayerga ketyapsan? — Ishga.","Hozir, transport → ехать"],
 ["Вчера я ___ в театр. (borib keldim)","ходил","шёл","пошёл","Kecha teatrga borib keldim.","Borib-qaytish (oʻtgan) → ходить"],
 ["Когда я ___ домой, я встретил друга.","шёл","ходил","пришёл","Uyga ketayotganimda doʻstimni uchratdim.","Jarayon (yoʻlda) → идти"],
 ["Он ___ домой в шесть часов. (yetib keldi)","пришёл","ушёл","вышел","U soat oltida uyga keldi.","Kelish → прийти"],
 ["Мама ___ на работу рано утром. (ketdi)","ушла","пришла","вошла","Onam ertalab erta ishga ketdi.","Ketish → уйти"],
 ["Мы ___ из дома в восемь.","вышли","ушли в","вошли","Biz uydan sakkizda chiqdik.","Chiqish → выйти из"],
 ["Учитель ___ в класс.","вошёл","вышел","дошёл","Oʻqituvchi sinfga kirdi.","Kirish → войти в"],
 ["По дороге домой я ___ в аптеку.","зашёл","перешёл","отошёл","Uyga ketayotib dorixonaga kirib oʻtdim.","Yoʻl-yoʻlakay → зайти"],
 ["Осторожно ___ улицу!","переходите","заходите","подходите","Koʻchani ehtiyotkorlik bilan kesib oʻting!","Kesib oʻtish → переходить"],
 ["___ ко мне, пожалуйста.","Подойдите","Отойдите","Перейдите","Iltimos, menga yaqinlashing.","Yaqinlashish → подойти к"],
 ["___ от края платформы!","Отойдите","Подойдите","Зайдите","Platforma chetidan uzoqlashing!","Uzoqlashish → отойти от"],
 ["Как ___ до вокзала?","доехать","заехать","объехать","Vokzalgacha qanday borsa boʻladi?","Yetib borish → доехать до"],
 ["Извините, мы ___ свою остановку!","проехали","приехали","переехали","Kechirasiz, bekatimizdan oʻtib ketibmiz!","Oʻtib ketish → проехать"],
 ["В прошлом году семья ___ в новую квартиру.","переехала","приехала","заехала","Oʻtgan yili oila yangi kvartiraga koʻchdi.","Koʻchish → переехать"],
 ["Я ___ тебе подарок. (qoʻlda olib kelyapman)","несу","ношу","везу","Senga sovgʻa olib kelyapman.","Qoʻlda, hozir → нести"],
 ["Она всегда ___ очки.","носит","несёт","водит","U doim koʻzoynak taqib yuradi.","Kiyib yurish → носить"],
 ["Папа ___ детей в школу на машине.","везёт","несёт","ведёт","Dadam bolalarni maktabga mashinada olib ketyapti.","Transportda olib borish → везти"],
 ["Мама ___ сына за руку.","ведёт","везёт","несёт","Onam oʻgʻlini qoʻlidan yetaklab ketyapti.","Yetaklab borish → вести"],
 ["Ты умеешь ___ машину?","водить","вести","возить","Mashina haydashni bilasanmi?","Haydash (qobiliyat) → водить"],
 ["Смотри, мальчик ___ к нам!","бежит","бегает","ходит","Qara, bola biz tomonga yugurib kelyapti!","Bir yoʻnalish → бежать"],
 ["По утрам я ___ в парке.","бегаю","бегу","бежу","Ertalablari parkda yuguraman.","Takroriy/umumiy → бегать"],
 ["Самолёт ___ в Москву через час.","вылетает","вылетит из","улетать","Samolyot bir soatdan keyin Moskvaga uchadi.","Uchib ketish (jadval) → вылетать"],
 ["Мы ___ на остановке «Чорсу».","выходим","входим","уходим","Biz «Chorsu» bekatida tushamiz.","Transportdan tushish → выходить"]
];
/* ---------- 🔄 Feʼl turi trenajyori ---------- */
const ASPECT = [
 ["Вчера я весь вечер ___ книгу.","читал","прочитал","прочту","Kecha butun oqshom kitob oʻqidim.","Jarayon, davomiylik → несов."],
 ["Я ___ книгу и пошёл спать.","прочитал","читал","читаю","Kitobni oʻqib boʻlib, uxlashga ketdim.","Natija, ketma-ketlik → сов."],
 ["Каждый день он ___ маме.","звонит","позвонит","позвонил","U har kuni onasiga qoʻngʻiroq qiladi.","Takroriy → несов."],
 ["Завтра я обязательно тебе ___.","позвоню","звоню","звонил","Ertaga albatta senga qoʻngʻiroq qilaman.","Bir martalik natija (kelasi) → сов."],
 ["Не ___ дверь, здесь холодно!","открывай","открой","откроешь","Eshikni ochma, bu yer sovuq!","Inkorli buyruq → несов."],
 ["___, пожалуйста, окно.","Закройте","Закрывайте","Закрываете","Iltimos, derazani yoping.","Bir martalik iltimos → сов."],
 ["Он долго ___ ключи, но так и не нашёл.","искал","нашёл","поискал бы","U uzoq kalit qidirdi, lekin topmadi.","Jarayon → несов."],
 ["Наконец-то я ___ ключи!","нашёл","находил","нахожу","Nihoyat kalitlarni topdim!","Natija → сов."],
 ["Когда я ___ ужин, позвонил брат.","готовил","приготовил","приготовлю","Kechki ovqat tayyorlayotganimda akam qoʻngʻiroq qildi.","Fon jarayon → несов."],
 ["Я ___ ужин, давайте есть!","приготовил","готовил","готовлю","Kechki ovqatni tayyorladim, keling, yeymiz!","Natija tayyor → сов."],
 ["Вы ___ этот фильм? (umuman, tajriba)","смотрели","посмотрели","посмотрите","Siz bu filmni koʻrganmisiz?","Umumiy fakt → несов."],
 ["Я хочу ___ тебе один секрет.","рассказать","рассказывать","рассказал","Senga bitta sir aytmoqchiman.","Bir martalik → сов."],
 ["Он обычно ___ в семь часов.","встаёт","встанет","встал","U odatda soat yettida turadi.","Odat → несов."],
 ["Завтра я ___ в шесть, у меня поезд.","встану","встаю","вставал","Ertaga oltida turaman, poyezdim bor.","Bir martalik (kelasi) → сов."],
 ["Не ___ зонт, будет дождь!","забудь","забывай","забудешь","Soyabonni unutma, yomgʻir yogʻadi!","Ogohlantirish → сов."],
 ["Здесь нельзя ___. (taqiq)","курить","покурить","закурил","Bu yerda chekish mumkin emas.","Taqiq → несов."],
 ["Я ___ письмо целый час.","писал","написал","напишу","Bir soat davomida xat yozdim.","Davomiylik (целый час) → несов."],
 ["Я ___ письмо за час.","написал","писал","пишу","Xatni bir soatda yozib tugatdim.","Natija (за час) → сов."],
 ["Мы будем ___ русский каждый день.","учить","выучить","выучим","Har kuni rus tilini oʻrganamiz.","Takroriy kelasi → буду + несов."],
 ["Я уже ___ все слова!","выучил","учил","учу","Barcha soʻzlarni yodlab boʻldim!","Natija → сов."],
 ["Пока мама ___ посуду, папа читал газету.","мыла","помыла","помоет","Onam idish yuvayotganda dadam gazeta oʻqidi.","Parallel jarayonlar → несов."],
 ["___ мне, пожалуйста, соль.","Передайте","Передавайте","Передаёте","Iltimos, menga tuzni uzating.","Bir martalik iltimos → сов."],
 ["Сначала он ___ работу, потом пошёл домой.","закончил","заканчивал","закончит","Avval ishni tugatdi, keyin uyga ketdi.","Ketma-ketlik → сов."],
 ["Раньше я часто ___ в библиотеку.","ходил","пошёл","схожу","Ilgari kutubxonaga tez-tez borardim.","Takroriy oʻtgan → несов."],
 ["Сейчас я ___ в библиотеку, вернусь через час.","схожу","хожу","ходил","Hozir kutubxonaga borib kelaman, bir soatdan keyin qaytaman.","Bir martalik borib kelish → сов."]
];
