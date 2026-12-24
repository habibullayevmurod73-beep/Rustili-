"use strict";
/* ============================================================
   📚 4-TOʻPLAM: A1–B1 boʻshliqlarini toʻldirish + B2 chuqur
   ============================================================ */
const L4 = LESSONS.length, D4 = DIALOGS.length, T4 = TEXTS.length;

LESSONS.push(
/* ---------- A1 ---------- */
L("Uy va xona","🏠","Где? — слева, справа, рядом, на столе",`
<p>Uyingizni tasvirlash uchun ikki narsa kerak: <b>narsalar nomi</b> va <b>joylashuv soʻzlari</b>.</p>
<h3>Joylashuv soʻzlari</h3>
<table><tr><td class="ru">здесь / тут</td><td>shu yerda</td></tr>
<tr><td class="ru">там</td><td>u yerda</td></tr>
<tr><td class="ru">слева / справа</td><td>chapda / oʻngda</td></tr>
<tr><td class="ru">рядом</td><td>yonida</td></tr>
<tr><td class="ru">наверху / внизу</td><td>tepada / pastda</td></tr>
<tr><td class="ru">в центре</td><td>oʻrtada</td></tr></table>
<h3>«Bor» — есть, lekin koʻpincha tushib qoladi</h3>
<p>Xonada nima borligini aytish uchun <span class="ru">В комнате есть…</span> yoki oddiygina <span class="ru">В комнате стол и стул.</span> deyiladi.</p>
<div class="rule"><b>Qayerda? → в / на + Предложный</b><br><span class="ru">в комнате, в шкафу, на столе, на стене, на полу</span></div>
<div class="tip">💡 <span class="ru">на полу</span> (polda), <span class="ru">в шкафу</span> (shkafda) — bu soʻzlarda maxsus <b>-у</b> qoʻshimchasi ishlatiladi.</div>`,
[["Это моя комната.","Bu mening xonam."],["Слева стоит кровать, справа — стол.","Chapda karavot, oʻngda — stol turibdi."],["Книги лежат на столе.","Kitoblar stol ustida yotibdi."],["Одежда висит в шкафу.","Kiyimlar shkafda osilgan."],["Рядом с окном стоит диван.","Deraza yonida divan turibdi."],["На стене висит картина.","Devorda rasm osilgan."]],
[["«chapda»","слева","справа","рядом"],["«Polda» qanday?","на полу","на поле","в пол"],["«Kitob stol ustida»","Книга на столе","Книга на стол","Книга в стол"],["«Kiyim shkafda»","в шкафу","в шкафе","на шкаф"],["«yonida»","рядом","там","внизу"]]),

L("Qayerga boryapsan? — идти / ехать","🚶","Я иду домой · Я еду на работу",`
<p>Rus tilida «bormoq» bitta feʼl emas! Avval <b>qanday</b> borayotganingizni tanlang:</p>
<table><tr><th>Piyoda</th><th>Transportda</th></tr>
<tr><td class="ru">я иду</td><td class="ru">я еду</td></tr>
<tr><td class="ru">ты идёшь</td><td class="ru">ты едешь</td></tr>
<tr><td class="ru">он идёт</td><td class="ru">он едет</td></tr>
<tr><td class="ru">мы идём</td><td class="ru">мы едем</td></tr>
<tr><td class="ru">вы идёте</td><td class="ru">вы едете</td></tr>
<tr><td class="ru">они идут</td><td class="ru">они едут</td></tr></table>
<h3>Куда? — qayerga?</h3>
<div class="rule"><b>в / на + Винительный</b><br><span class="ru">в школу, в магазин, на работу, на рынок</span><br><b>Istisno:</b> <span class="ru">домой</span> (uyga) — predlogsiz!</div>
<h3>Transport bilan</h3>
<p><span class="ru">на автобусе, на метро, на машине, на такси</span> — «…da» (Предложный).</p>
<div class="tip">💡 Savol: <span class="ru">Куда ты идёшь?</span> — Qayerga ketyapsan? Javob: <span class="ru">Я иду в магазин.</span></div>`,
[["Куда ты идёшь?","Qayerga ketyapsan?"],["Я иду домой.","Men uyga ketyapman."],["Мы едем на работу на метро.","Biz ishga metroda ketyapmiz."],["Она идёт в школу.","U maktabga ketyapti."],["Они едут в Самарканд на поезде.","Ular Samarqandga poyezdda ketyapti."],["Вы едете на машине?","Siz mashinada ketyapsizmi?"]],
[["Piyoda: «Men maktabga ketyapman»","Я иду в школу","Я еду в школу","Я иду в школе"],["Avtobusda: «Biz ishga ketyapmiz»","Мы едем на работу","Мы идём на работу","Мы едем в работу"],["«uyga»","домой","в дом","дома"],["«metroda»","на метро","в метро","метром"],["они … (ехать)","едут","едят","идут"]]),

/* ---------- A2 ---------- */
L("Harakat feʼllari + prefikslar","🚪","при-, у-, в-, вы-, за-, пере-, под-, от-",`
<p><span class="ru">идти</span> va <span class="ru">ехать</span> ga old qoʻshimcha (prefiks) qoʻshilsa, yoʻnalish aniqlanadi. Prefiksli feʼl <b>tugallangan</b> boʻladi: <span class="ru">прийти, уйти, приехать, уехать</span>.</p>
<table><tr><th>Prefiks</th><th>Maʼno</th><th>Misol</th></tr>
<tr><td class="ru">при-</td><td>kelmoq</td><td class="ru">Он пришёл домой.</td></tr>
<tr><td class="ru">у-</td><td>ketmoq</td><td class="ru">Она ушла на работу.</td></tr>
<tr><td class="ru">в- (во-)</td><td>ichkariga kirmoq</td><td class="ru">Он вошёл в комнату.</td></tr>
<tr><td class="ru">вы-</td><td>chiqmoq</td><td class="ru">Мы вышли из дома.</td></tr>
<tr><td class="ru">за-</td><td>yoʻl-yoʻlakay kirib oʻtmoq</td><td class="ru">Я зайду в магазин.</td></tr>
<tr><td class="ru">пере-</td><td>kesib oʻtmoq, koʻchmoq</td><td class="ru">Перейдите улицу.</td></tr>
<tr><td class="ru">под-</td><td>yaqinlashmoq</td><td class="ru">Подойдите ко мне.</td></tr>
<tr><td class="ru">от-</td><td>uzoqlashmoq</td><td class="ru">Отойдите от двери.</td></tr>
<tr><td class="ru">до-</td><td>yetib bormoq</td><td class="ru">Как доехать до вокзала?</td></tr>
<tr><td class="ru">про-</td><td>yonidan oʻtib ketmoq</td><td class="ru">Мы проехали остановку.</td></tr></table>
<h3>Predloglar juftligi</h3>
<div class="rule"><span class="ru">в / на</span> → kirish, kelish (<span class="ru">пришёл в школу</span>)<br><span class="ru">из / с</span> → chiqish (<span class="ru">вышел из школы, ушёл с работы</span>)<br><span class="ru">к</span> + odam → <span class="ru">пришёл к другу</span><br><span class="ru">от</span> + odam → <span class="ru">ушёл от друга</span></div>
<div class="warn">⚠️ <span class="ru">идти</span> + prefiks → <span class="ru">-йти</span>: <span class="ru">прийти, уйти, выйти, зайти, подойти</span>. Oʻtgan zamon: <span class="ru">пришёл, пришла, пришли</span>.</div>`,
[["Когда ты придёшь домой?","Uyga qachon kelasan?"],["Папа уже ушёл на работу.","Dadam allaqachon ishga ketdi."],["Выйдите, пожалуйста, на следующей остановке.","Iltimos, keyingi bekatda tushing."],["По дороге я зайду в аптеку.","Yoʻl-yoʻlakay dorixonaga kirib oʻtaman."],["Перейдите улицу и поверните налево.","Koʻchani kesib oʻting va chapga buriling."],["Мы приехали в Ташкент вчера вечером.","Biz Toshkentga kecha kechqurun yetib keldik."]],
[["«U uyga keldi» (piyoda, erkak)","Он пришёл домой","Он ушёл домой","Он вышел домой"],["«Biz uydan chiqdik»","Мы вышли из дома","Мы вошли из дома","Мы ушли в дом"],["«Yoʻl-yoʻlakay doʻkonga kiraman»","Я зайду в магазин","Я выйду в магазин","Я перейду в магазин"],["«Koʻchani kesib oʻting»","Перейдите улицу","Подойдите улицу","Пройдите в улицу"],["«Do‘stimnikiga keldim»","Я пришёл к другу","Я пришёл в друга","Я пришёл у друга"]]),

L("Notoʻgʻri feʼllar","🧩","хотеть, мочь, есть, давать, жить, брать",`
<p>Bu feʼllar qoidaga boʻysunmaydi, lekin juda koʻp ishlatiladi — ularni <b>yod olish</b> kerak.</p>
<table><tr><th></th><th class="ru">хотеть</th><th class="ru">мочь</th><th class="ru">есть</th></tr>
<tr><td class="ru">я</td><td class="ru">хочу</td><td class="ru">могу</td><td class="ru">ем</td></tr>
<tr><td class="ru">ты</td><td class="ru">хочешь</td><td class="ru">можешь</td><td class="ru">ешь</td></tr>
<tr><td class="ru">он</td><td class="ru">хочет</td><td class="ru">может</td><td class="ru">ест</td></tr>
<tr><td class="ru">мы</td><td class="ru">хотим</td><td class="ru">можем</td><td class="ru">едим</td></tr>
<tr><td class="ru">вы</td><td class="ru">хотите</td><td class="ru">можете</td><td class="ru">едите</td></tr>
<tr><td class="ru">они</td><td class="ru">хотят</td><td class="ru">могут</td><td class="ru">едят</td></tr></table>
<table><tr><th></th><th class="ru">давать</th><th class="ru">брать</th><th class="ru">жить</th></tr>
<tr><td class="ru">я</td><td class="ru">даю</td><td class="ru">беру</td><td class="ru">живу</td></tr>
<tr><td class="ru">ты</td><td class="ru">даёшь</td><td class="ru">берёшь</td><td class="ru">живёшь</td></tr>
<tr><td class="ru">он</td><td class="ru">даёт</td><td class="ru">берёт</td><td class="ru">живёт</td></tr>
<tr><td class="ru">они</td><td class="ru">дают</td><td class="ru">берут</td><td class="ru">живут</td></tr></table>
<div class="warn">⚠️ <span class="ru">хотеть</span> — birlikda I tuslanish (<span class="ru">хочешь</span>), koʻplikda II tuslanish (<span class="ru">хотим, хотят</span>).</div>
<div class="tip">💡 Oʻtgan zamon ham oʻziga xos: <span class="ru">мог, могла · ел, ела · жил, жила</span>.</div>`,
[["Я хочу пить.","Men chanqadim (ichgim keladi)."],["Ты можешь мне помочь?","Menga yordam bera olasanmi?"],["Что вы едите на завтрак?","Nonushtaga nima yeysiz?"],["Они живут в Бухаре.","Ular Buxoroda yashaydi."],["Мама даёт детям яблоки.","Onam bolalarga olma beryapti."],["Я беру такси.","Men taksi olaman (taksiga chiqaman)."]],
[["мы … (хотеть)","хотим","хочем","хотем"],["они … (мочь)","могут","можут","могят"],["ты … (есть — yemoq)","ешь","ест","едишь"],["я … (давать)","даю","даваю","дам"],["ты … (брать)","берёшь","брашь","берешь"]]),

L("Ravishlar: очень, слишком, уже, ещё","📏","Daraja va vaqt ravishlari",`
<p>Ravishlar nutqni aniq va jonli qiladi.</p>
<h3>Daraja</h3>
<table><tr><td class="ru">очень</td><td>juda</td><td class="ru">очень хорошо</td></tr>
<tr><td class="ru">слишком</td><td>haddan tashqari</td><td class="ru">слишком дорого</td></tr>
<tr><td class="ru">совсем</td><td>butunlay</td><td class="ru">совсем не устал</td></tr>
<tr><td class="ru">почти</td><td>deyarli</td><td class="ru">почти готово</td></tr>
<tr><td class="ru">довольно</td><td>ancha</td><td class="ru">довольно холодно</td></tr>
<tr><td class="ru">чуть-чуть</td><td>sal-pal</td><td class="ru">чуть-чуть устал</td></tr></table>
<h3>Уже ↔ ещё</h3>
<table><tr><td class="ru">уже</td><td>allaqachon</td><td class="ru">Я уже поел.</td></tr>
<tr><td class="ru">ещё</td><td>hali / yana</td><td class="ru">Он ещё спит. Ещё чаю?</td></tr>
<tr><td class="ru">уже не</td><td>endi … emas</td><td class="ru">Я уже не работаю там.</td></tr>
<tr><td class="ru">ещё не</td><td>hali … emas</td><td class="ru">Я ещё не знаю.</td></tr></table>
<div class="tip">💡 <span class="ru">тоже</span> = ham (men ham): <span class="ru">Я тоже.</span> · <span class="ru">только</span> = faqat: <span class="ru">только один раз</span> · <span class="ru">даже</span> = hatto: <span class="ru">даже дети знают</span>.</div>`,
[["Этот телефон слишком дорогой.","Bu telefon haddan tashqari qimmat."],["Обед почти готов.","Tushlik deyarli tayyor."],["Ты уже позавтракал?","Nonushta qilib boʻldingmi?"],["Нет, я ещё не завтракал.","Yoʻq, hali nonushta qilmadim."],["Я уже не живу в Ташкенте.","Men endi Toshkentda yashamayman."],["Даже ребёнок это понимает.","Hatto bola ham buni tushunadi."]],
[["«haddan tashqari issiq»","слишком жарко","очень жарко","почти жарко"],["«Hali bilmayman»","Я ещё не знаю","Я уже не знаю","Я тоже не знаю"],["«U endi chekmaydi»","Он уже не курит","Он ещё не курит","Он не уже курит"],["«deyarli»","почти","совсем","даже"],["«Men ham»","Я тоже","Я также","Я ещё"]]),

/* ---------- B1 ---------- */
L("Maqsad: чтобы","🎯","Я учу русский, чтобы…",`
<p><span class="ru">чтобы</span> — «…ish uchun», «…sin deb». Ikki xil ishlatiladi:</p>
<h3>1. Bir xil shaxs → infinitiv</h3>
<div class="rule"><span class="ru">Я учу русский, чтобы работать в Москве.</span><br>(Men oʻrganaman — men ishlayman)</div>
<h3>2. Har xil shaxs → oʻtgan zamon shakli</h3>
<div class="rule"><span class="ru">Я учу русский, чтобы дети понимали меня.</span><br>(Men oʻrganaman — bolalar tushunsin)</div>
<h3>Istak va talab bilan</h3>
<table><tr><td class="ru">Я хочу, чтобы ты пришёл.</td><td>Kelishingni xohlayman.</td></tr>
<tr><td class="ru">Мама просит, чтобы мы не опаздывали.</td><td>Onam kechikmasligimizni soʻraydi.</td></tr>
<tr><td class="ru">Скажи ему, чтобы он позвонил.</td><td>Unga ayt, qoʻngʻiroq qilsin.</td></tr>
<tr><td class="ru">Важно, чтобы все знали.</td><td>Hamma bilishi muhim.</td></tr></table>
<div class="warn">⚠️ <span class="ru">Я хочу, чтобы я…</span> — notoʻgʻri! Shaxs bir xil boʻlsa: <span class="ru">Я хочу пойти.</span></div>`,
[["Я встаю рано, чтобы успеть на работу.","Ishga ulgurish uchun erta turaman."],["Мы копим деньги, чтобы купить квартиру.","Kvartira sotib olish uchun pul yigʻyapmiz."],["Я хочу, чтобы ты был счастлив.","Baxtli boʻlishingni xohlayman."],["Говори громче, чтобы все слышали.","Hamma eshitishi uchun balandroq gapir."],["Учитель просит, чтобы мы сделали домашнее задание.","Oʻqituvchi uy vazifasini bajarishimizni soʻraydi."],["Чтобы хорошо говорить, нужно много практиковаться.","Yaxshi gapirish uchun koʻp mashq qilish kerak."]],
[["«Men kelishingni xohlayman»","Я хочу, чтобы ты пришёл","Я хочу, чтобы ты придёшь","Я хочу ты прийти"],["«Pul topish uchun ishlayman»","Я работаю, чтобы зарабатывать","Я работаю, чтобы зарабатывал","Я работаю, что зарабатывать"],["Bir xil shaxs boʻlsa, чтобы dan keyin…","infinitiv","oʻtgan zamon","kelasi zamon"],["«Unga ayt, qoʻngʻiroq qilsin»","Скажи ему, чтобы он позвонил","Скажи ему, что он позвонит","Скажи ему позвонил"],["«Hamma bilishi muhim»","Важно, чтобы все знали","Важно, что все знать","Важно все знают"]]),

L("Sonlarning turlanishi","🔢","с двумя друзьями, без трёх минут",`
<p>Rus tilida sonlar ham kelishik boʻyicha oʻzgaradi. Eng koʻp kerak boʻladiganlari:</p>
<table><tr><th>Kelishik</th><th class="ru">2</th><th class="ru">3</th><th class="ru">5</th></tr>
<tr><td>Им.</td><td class="ru">два / две</td><td class="ru">три</td><td class="ru">пять</td></tr>
<tr><td>Род.</td><td class="ru">двух</td><td class="ru">трёх</td><td class="ru">пяти</td></tr>
<tr><td>Дат.</td><td class="ru">двум</td><td class="ru">трём</td><td class="ru">пяти</td></tr>
<tr><td>Твор.</td><td class="ru">двумя</td><td class="ru">тремя</td><td class="ru">пятью</td></tr>
<tr><td>Пред.</td><td class="ru">о двух</td><td class="ru">о трёх</td><td class="ru">о пяти</td></tr></table>
<h3>Hayotiy holatlar</h3>
<table><tr><td class="ru">с двумя друзьями</td><td>ikki doʻst bilan</td></tr>
<tr><td class="ru">до пяти часов</td><td>soat beshgacha</td></tr>
<tr><td class="ru">без трёх минут два</td><td>ikkiga uch daqiqa bor</td></tr>
<tr><td class="ru">в двух шагах</td><td>ikki qadam narida (juda yaqin)</td></tr>
<tr><td class="ru">около ста человек</td><td>yuzga yaqin odam</td></tr></table>
<div class="tip">💡 <span class="ru">оба / обе</span> = ikkalasi: <span class="ru">оба брата, обе сестры</span>. Turlanishi: <span class="ru">обоих, обеих</span>.</div>`,
[["Я живу с двумя друзьями.","Men ikki doʻstim bilan yashayman."],["Магазин работает до восьми часов.","Doʻkon soat sakkizgacha ishlaydi."],["Сейчас без пяти три.","Hozir uchga besh daqiqa bor."],["Метро в двух шагах от дома.","Metro uydan ikki qadam narida."],["На концерте было около тысячи человек.","Konsertda mingga yaqin odam bor edi."],["Оба брата работают врачами.","Ikkala aka-uka ham shifokor boʻlib ishlaydi."]],
[["«uch doʻst bilan»","с тремя друзьями","с три друзьями","с трёх друзьями"],["«soat beshgacha»","до пяти часов","до пять часов","до пятью часами"],["«ikki opa-singilning» (Род.)","двух сестёр","два сестры","двумя сёстрами"],["«ikkalasi» (ayol)","обе","оба","обои"],["«yuzga yaqin»","около ста","около сто","около сотни"]]),

L("Hissiyotlarni ifodalash","💗","Мне грустно, я рад, как жаль!",`
<p>Rus tilida hissiyot ikki xil aytiladi: <b>shaxs + sifat</b> va <b>Дательный + ravish</b>.</p>
<h3>1. Я + qisqa sifat</h3>
<table><tr><td class="ru">Я рад / рада</td><td>xursandman</td></tr>
<tr><td class="ru">Я счастлив / счастлива</td><td>baxtliman</td></tr>
<tr><td class="ru">Я удивлён / удивлена</td><td>hayronman</td></tr>
<tr><td class="ru">Я расстроен / расстроена</td><td>xafa (koʻngli choʻkkan)</td></tr>
<tr><td class="ru">Я зол / зла</td><td>jahlim chiqqan</td></tr></table>
<h3>2. Мне + ravish (holat)</h3>
<table><tr><td class="ru">Мне грустно</td><td>men xafaman</td></tr>
<tr><td class="ru">Мне скучно</td><td>zerikdim</td></tr>
<tr><td class="ru">Мне страшно</td><td>qoʻrqyapman</td></tr>
<tr><td class="ru">Мне обидно</td><td>alam qildi</td></tr>
<tr><td class="ru">Мне стыдно</td><td>uyalyapman</td></tr>
<tr><td class="ru">Мне весело</td><td>menga qiziqarli, xursandman</td></tr></table>
<h3>Undovlar</h3>
<p><span class="ru">Как жаль!</span> (Qanday afsus!) · <span class="ru">Какая радость!</span> (Qanday quvonch!) · <span class="ru">Ура!</span> · <span class="ru">Ой!</span> · <span class="ru">Не может быть!</span> (Boʻlishi mumkin emas!)</p>
<div class="tip">💡 Feʼllar bilan: <span class="ru">радоваться чему</span> (nimadandir quvonmoq), <span class="ru">бояться чего</span>, <span class="ru">волноваться за кого</span>, <span class="ru">обижаться на кого</span>.</div>`,
[["Я очень рад тебя видеть!","Seni koʻrganimdan juda xursandman!"],["Мне скучно, давай погуляем.","Zerikdim, keling, sayr qilamiz."],["Ей стало страшно в темноте.","Qorongʻida u qoʻrqib ketdi."],["Мне стыдно за свои слова.","Soʻzlarim uchun uyalyapman."],["Не обижайся на меня, пожалуйста.","Iltimos, mendan xafa boʻlma."],["Как жаль, что ты не придёшь!","Kelmasliging qanday afsus!"]],
[["«Zerikdim»","Мне скучно","Я скучно","Мне скучный"],["Ayol: «Men xursandman»","Я рада","Я рад","Мне рада"],["«Qoʻrqyapman»","Мне страшно","Я страшно","Мне страх"],["«Mendan xafa boʻlma»","Не обижайся на меня","Не обижайся от меня","Не обижай меня"],["«Qanday afsus!»","Как жаль!","Какая жаль!","Как жалко ли!"]]),

/* ---------- B2 ---------- */
L("Sinonim feʼllar: qaysi biri?","⚖️","говорить/сказать/рассказать, учить/изучать",`
<p>Oʻzbek tilida bitta soʻz boʻlgan joyda rus tilida bir nechta feʼl bor. Ularni chalkashtirish — eng koʻp uchraydigan xato.</p>
<h3>«Aytmoq / gapirmoq»</h3>
<table><tr><td class="ru">говорить</td><td>gapirmoq (umuman)</td><td class="ru">говорить по-русски</td></tr>
<tr><td class="ru">сказать</td><td>bir marta aytmoq</td><td class="ru">Скажите, где…?</td></tr>
<tr><td class="ru">рассказать</td><td>hikoya qilib bermoq</td><td class="ru">рассказать о поездке</td></tr>
<tr><td class="ru">разговаривать</td><td>suhbatlashmoq</td><td class="ru">разговаривать с другом</td></tr></table>
<h3>«Oʻrganmoq / oʻqimoq»</h3>
<table><tr><td class="ru">учить что</td><td>yodlamoq, oʻrganmoq</td><td class="ru">учить слова</td></tr>
<tr><td class="ru">учиться где</td><td>tahsil olmoq</td><td class="ru">учиться в университете</td></tr>
<tr><td class="ru">изучать что</td><td>chuqur oʻrganmoq</td><td class="ru">изучать историю</td></tr>
<tr><td class="ru">заниматься</td><td>shugʻullanmoq</td><td class="ru">заниматься в библиотеке</td></tr></table>
<h3>«Koʻrmoq»</h3>
<table><tr><td class="ru">смотреть</td><td>qaramoq, tomosha qilmoq</td><td class="ru">смотреть фильм</td></tr>
<tr><td class="ru">видеть</td><td>koʻra olmoq</td><td class="ru">Я плохо вижу.</td></tr>
<tr><td class="ru">посмотреть</td><td>bir qarab olmoq</td><td class="ru">Посмотри сюда!</td></tr></table>
<div class="warn">⚠️ <span class="ru">Я учусь русский</span> — notoʻgʻri! Toʻgʻrisi: <span class="ru">Я учу русский</span> yoki <span class="ru">Я изучаю русский язык</span>.</div>`,
[["Он хорошо говорит по-английски.","U ingliz tilida yaxshi gapiradi."],["Скажи, пожалуйста, который час?","Ayt-chi, soat necha?"],["Расскажи мне о своей семье.","Menga oilang haqida gapirib ber."],["Моя сестра учится в медицинском институте.","Singlim tibbiyot institutida oʻqiydi."],["Учёные изучают климат Арала.","Olimlar Orol iqlimini oʻrganmoqda."],["Я вижу тебя, но не слышу.","Seni koʻryapman, lekin eshitmayapman."]],
[["«Men rus tilini oʻrganyapman»","Я учу русский язык","Я учусь русский язык","Я учусь русскому язык"],["«Sayohat haqida gapirib ber»","Расскажи о поездке","Скажи о поездке","Поговори поездку"],["«U universitetda oʻqiydi»","Он учится в университете","Он учит в университете","Он изучает в университете"],["«Kino koʻramiz»","Смотрим фильм","Видим фильм","Глядим фильм"],["«Ayting-chi, bekat qayerda?»","Скажите, где остановка?","Расскажите, где остановка?","Говорите, где остановка?"]]),

L("Murakkab predloglar","🔗","в связи с, в течение, по сравнению с…",`
<p>B2 darajasida nutq va yozuvni rasmiyroq va aniqroq qiladigan predloglar:</p>
<table><tr><th>Predlog</th><th>Maʼno</th><th>Kelishik</th></tr>
<tr><td class="ru">в связи с</td><td>…munosabati bilan</td><td>Твор.</td></tr>
<tr><td class="ru">в течение</td><td>…davomida</td><td>Род.</td></tr>
<tr><td class="ru">в результате</td><td>…natijasida</td><td>Род.</td></tr>
<tr><td class="ru">по сравнению с</td><td>…ga nisbatan</td><td>Твор.</td></tr>
<tr><td class="ru">в отличие от</td><td>…dan farqli oʻlaroq</td><td>Род.</td></tr>
<tr><td class="ru">с точки зрения</td><td>…nuqtai nazaridan</td><td>Род.</td></tr>
<tr><td class="ru">в зависимости от</td><td>…ga bogʻliq holda</td><td>Род.</td></tr>
<tr><td class="ru">несмотря на</td><td>…ga qaramay</td><td>Вин.</td></tr>
<tr><td class="ru">по поводу</td><td>…yuzasidan</td><td>Род.</td></tr>
<tr><td class="ru">в целях</td><td>…maqsadida</td><td>Род.</td></tr></table>
<div class="warn">⚠️ <span class="ru">в течение</span> (vaqt) — oxiri <b>-е</b>; <span class="ru">в течении реки</span> (daryo oqimida) — boshqa maʼno!</div>
<div class="tip">💡 Bu predloglar yangiliklar, rasmiy xatlar va IELTS/TORFL kabi imtihonlarda juda koʻp uchraydi.</div>`,
[["В связи с ремонтом магазин закрыт.","Taʼmirlash munosabati bilan doʻkon yopiq."],["В течение недели шли дожди.","Bir hafta davomida yomgʻir yogʻdi."],["По сравнению с прошлым годом цены выросли.","Oʻtgan yilga nisbatan narxlar oshdi."],["В отличие от брата, он любит спорт.","Akasidan farqli oʻlaroq, u sportni yaxshi koʻradi."],["С точки зрения закона, это нарушение.","Qonun nuqtai nazaridan bu buzilish."],["Цена зависит от сезона: в зависимости от месяца она меняется.","Narx mavsumga bogʻliq: oyga qarab oʻzgaradi."]],
[["«Bir oy davomida»","в течение месяца","в течении месяца","в течение месяцем"],["«Ukasidan farqli oʻlaroq»","в отличие от брата","в отличии с братом","в отличие брату"],["«yomgʻir munosabati bilan»","в связи с дождём","в связи дождя","в связи от дождя"],["«oʻtgan yilga nisbatan»","по сравнению с прошлым годом","по сравнению прошлого года","по сравнении с прошлым годом"],["«qiyinchiliklarga qaramay»","несмотря на трудности","несмотря трудностей","несмотря с трудностями"]]),

L("Некого, нечего, негде","🚫","Hech kim yoʻq / qiladigan ish yoʻq",`
<p><span class="ru">не-</span> urgʻuli olmoshlar «…ga imkon yoʻq» maʼnosini beradi. Ular <b>infinitiv</b> bilan ishlatiladi va mantiqiy egasi <b>Дательный</b>da boʻladi.</p>
<table><tr><td class="ru">некого</td><td>hech kimni / kim yoʻq</td><td class="ru">Мне некого спросить.</td></tr>
<tr><td class="ru">нечего</td><td>hech narsa yoʻq</td><td class="ru">Нам нечего делать.</td></tr>
<tr><td class="ru">негде</td><td>joy yoʻq</td><td class="ru">Здесь негде сесть.</td></tr>
<tr><td class="ru">некуда</td><td>boradigan joy yoʻq</td><td class="ru">Ему некуда идти.</td></tr>
<tr><td class="ru">некогда</td><td>vaqt yoʻq</td><td class="ru">Мне некогда отдыхать.</td></tr>
<tr><td class="ru">незачем</td><td>keragi yoʻq</td><td class="ru">Тебе незачем волноваться.</td></tr></table>
<h3>ни- bilan farqi</h3>
<div class="rule"><span class="ru">Я никого не видел.</span> — Hech kimni koʻrmadim (fakt).<br><span class="ru">Мне некого позвать.</span> — Chaqiradigan odamim yoʻq (imkon yoʻq).</div>
<div class="warn">⚠️ Predlog oʻrtaga kiradi: <span class="ru">не с кем, не о чем, не к кому</span> — <span class="ru">Мне не с кем поговорить.</span></div>`,
[["Мне некого попросить о помощи.","Yordam soʻraydigan odamim yoʻq."],["Нам нечего бояться.","Bizning qoʻrqadigan narsamiz yoʻq."],["В автобусе было негде стоять.","Avtobusda turishga joy yoʻq edi."],["Мне некогда, я спешу.","Vaqtim yoʻq, shoshyapman."],["Ему не с кем поговорить.","Uning gaplashadigan odami yoʻq."],["Тебе незачем извиняться.","Kechirim soʻrashingga hojat yoʻq."]],
[["«Qiladigan ishim yoʻq»","Мне нечего делать","Мне ничего делать","Я нечего делаю"],["«Oʻtiradigan joy yoʻq»","Негде сесть","Нигде сесть","Некуда сидеть"],["«Gaplashadigan odamim yoʻq»","Мне не с кем поговорить","Мне некого с поговорить","Мне ни с кем поговорить"],["«Vaqtim yoʻq»","Мне некогда","Мне никогда","Я некогда"],["«Hech kimni koʻrmadim»","Я никого не видел","Я некого не видел","Мне некого видел"]]),

L("Shaxssiz gaplar","🌫","Темнеет · Мне не спится · Его тошнит",`
<p>Rus tilida koʻp gaplarda <b>ega yoʻq</b>. Holat yoki tabiat hodisasi feʼl yoki ravish bilan ifodalanadi.</p>
<h3>Tabiat va vaqt</h3>
<table><tr><td class="ru">Темнеет.</td><td>Qorongʻi tushyapti.</td></tr>
<tr><td class="ru">Светает.</td><td>Tong otyapti.</td></tr>
<tr><td class="ru">Холодает.</td><td>Sovib boryapti.</td></tr>
<tr><td class="ru">Морозит.</td><td>Ayoz boʻlyapti.</td></tr></table>
<h3>Odam holati (Дательный / Винительный)</h3>
<table><tr><td class="ru">Мне не спится.</td><td>Uxlay olmayapman.</td></tr>
<tr><td class="ru">Мне хочется пить.</td><td>Ichgim kelyapti.</td></tr>
<tr><td class="ru">Мне не верится.</td><td>Ishongim kelmayapti.</td></tr>
<tr><td class="ru">Его тошнит.</td><td>Uning koʻngli aynayapti.</td></tr>
<tr><td class="ru">Мне повезло.</td><td>Omadim keldi.</td></tr>
<tr><td class="ru">Мне не хватает времени.</td><td>Vaqtim yetmayapti.</td></tr></table>
<h3>Majhul shaxssiz shakl (-но, -то)</h3>
<p><span class="ru">Окно открыто.</span> (Deraza ochiq.) · <span class="ru">Здесь не курят.</span> (Bu yerda chekilmaydi.) · <span class="ru">Говорят, что…</span> (Aytishlaricha…)</p>
<div class="tip">💡 <span class="ru">-ся</span> + Дательный = «…gim kelmayapti»: <span class="ru">Мне не работается сегодня.</span> — Bugun ishlagim kelmayapti.</div>`,
[["Зимой рано темнеет.","Qishda erta qorongʻi tushadi."],["Мне сегодня не спится.","Bugun uxlay olmayapman."],["Тебе повезло с погодой!","Ob-havo bilan omading keldi!"],["Нам не хватает денег на отпуск.","Taʼtil uchun pulimiz yetmayapti."],["Говорят, завтра будет снег.","Aytishlaricha, ertaga qor yogʻar ekan."],["Мне не верится, что лето кончилось.","Yoz tugaganiga ishongim kelmayapti."]],
[["«Uxlay olmayapman»","Мне не спится","Я не спится","Мне не сплю"],["«Omadim keldi»","Мне повезло","Я повезло","Мне повезлось"],["«Vaqtim yetmaydi»","Мне не хватает времени","Я не хватаю времени","Мне не хватает время"],["«Qorongʻi tushyapti»","Темнеет","Темно идёт","Темнится"],["«Aytishlaricha…»","Говорят, что…","Говорится, что я…","Сказали мне…"]]),

L("Bahs va dalil keltirish","🧠","во-первых, следовательно, допустим",`
<p>Bahsda fikringizni <b>tartibli</b> va <b>ishonarli</b> qilish uchun maxsus iboralar bor.</p>
<h3>Tezis va tartib</h3>
<table><tr><td class="ru">Я убеждён, что…</td><td>Ishonchim komilki…</td></tr>
<tr><td class="ru">Во-первых… во-вторых… в-третьих…</td><td>Birinchidan… ikkinchidan… uchinchidan…</td></tr>
<tr><td class="ru">Прежде всего</td><td>Avvalo</td></tr>
<tr><td class="ru">Кроме того</td><td>Bundan tashqari</td></tr></table>
<h3>Dalil va natija</h3>
<table><tr><td class="ru">Например / К примеру</td><td>Masalan</td></tr>
<tr><td class="ru">Это доказывает, что…</td><td>Bu …ni isbotlaydi</td></tr>
<tr><td class="ru">Следовательно</td><td>Demak</td></tr>
<tr><td class="ru">Таким образом</td><td>Shunday qilib</td></tr></table>
<h3>Qarshi fikrga javob</h3>
<table><tr><td class="ru">Допустим, вы правы, но…</td><td>Faraz qilaylik, siz haqsiz, lekin…</td></tr>
<tr><td class="ru">С этим трудно не согласиться, однако…</td><td>Bunga qoʻshilmaslik qiyin, biroq…</td></tr>
<tr><td class="ru">Это спорный вопрос.</td><td>Bu bahsli masala.</td></tr>
<tr><td class="ru">Это не совсем так.</td><td>Bu unchalik unday emas.</td></tr></table>
<div class="tip">💡 Formula: <b>tezis → 2–3 dalil → qarshi fikr → xulosa</b>. Shu tartibda gapirsangiz, nutqingiz ishonarli boʻladi.</div>`,
[["Я убеждён, что спорт полезен для всех.","Sport hamma uchun foydali ekaniga ishonchim komil."],["Во-первых, это экономит время, во-вторых, деньги.","Birinchidan, bu vaqtni, ikkinchidan, pulni tejaydi."],["Кроме того, это хорошо для здоровья.","Bundan tashqari, bu salomatlik uchun yaxshi."],["Допустим, вы правы, но есть и другая сторона.","Faraz qilaylik, siz haqsiz, lekin boshqa tomoni ham bor."],["Это не совсем так.","Bu unchalik unday emas."],["Таким образом, мы можем сделать вывод.","Shunday qilib, biz xulosa chiqarishimiz mumkin."]],
[["«Demak»","следовательно","например","однако"],["«Bundan tashqari»","кроме того","кроме этом","кроме тому"],["«Faraz qilaylik»","допустим","допускаем ли","допуская"],["«Birinchidan»","во-первых","в-первых","первыми"],["«Bu bahsli masala»","Это спорный вопрос","Это спорящий вопрос","Это спор вопрос"]]),

L("Yangiliklar va OAV tili","📰","сообщается, по данным, как стало известно",`
<p>Yangiliklarni tushunish uchun jurnalistlarning qolip iboralarini bilish kerak.</p>
<table><tr><td class="ru">Как сообщает агентство…</td><td>Agentlik xabar berishicha…</td></tr>
<tr><td class="ru">По данным министерства…</td><td>Vazirlik maʼlumotlariga koʻra…</td></tr>
<tr><td class="ru">Как стало известно…</td><td>Maʼlum boʻlishicha…</td></tr>
<tr><td class="ru">По словам эксперта…</td><td>Ekspert soʻzlariga koʻra…</td></tr>
<tr><td class="ru">Сообщается, что…</td><td>Xabar qilinishicha…</td></tr>
<tr><td class="ru">В ходе встречи…</td><td>Uchrashuv davomida…</td></tr>
<tr><td class="ru">Стороны обсудили…</td><td>Tomonlar muhokama qildi…</td></tr>
<tr><td class="ru">Был подписан договор…</td><td>Shartnoma imzolandi…</td></tr></table>
<h3>Raqamlar va oʻzgarishlar</h3>
<table><tr><td class="ru">вырос на 5 процентов</td><td>5 foizga oʻsdi</td></tr>
<tr><td class="ru">снизился до…</td><td>…gacha pasaydi</td></tr>
<tr><td class="ru">составил миллион</td><td>bir millionni tashkil etdi</td></tr></table>
<div class="tip">💡 Yangiliklarda majhul nisbat koʻp: <span class="ru">было принято решение</span> (qaror qabul qilindi), <span class="ru">открыт новый мост</span> (yangi koʻprik ochildi).</div>`,
[["Как сообщает агентство, переговоры прошли успешно.","Agentlik xabar berishicha, muzokaralar muvaffaqiyatli oʻtdi."],["По данным статистики, население выросло на два процента.","Statistika maʼlumotlariga koʻra, aholi ikki foizga oʻsdi."],["Как стало известно, мост откроют в мае.","Maʼlum boʻlishicha, koʻprik may oyida ochiladi."],["По словам эксперта, цены снизятся.","Ekspert soʻzlariga koʻra, narxlar pasayadi."],["В ходе встречи стороны обсудили торговлю.","Uchrashuv davomida tomonlar savdoni muhokama qildi."],["Было принято решение построить новую школу.","Yangi maktab qurish haqida qaror qabul qilindi."]],
[["«…maʼlumotlariga koʻra»","по данным","по даннам","на данных"],["«5 foizga oʻsdi»","вырос на пять процентов","вырос в пять процентов","вырос за пять процентов"],["«Qaror qabul qilindi»","Было принято решение","Было принимало решение","Решение принялось"],["«Ekspert soʻzlariga koʻra»","По словам эксперта","По слову эксперту","Со слов эксперт"],["«Maʼlum boʻlishicha»","Как стало известно","Как стал известным","Что известно стало"]]),

L("Tana aʼzolari bilan iboralar","🗣","держать язык за зубами, на носу…",`
<p>Rus tilida koʻp iboralar tana aʼzolari bilan tuzilgan. Ular soʻzma-soʻz tarjima qilinmaydi!</p>
<table><tr><th>Ibora</th><th>Maʼnosi</th></tr>
<tr><td class="ru">держать язык за зубами</td><td>sir saqlamoq, ogʻziga qattiq boʻlmoq</td></tr>
<tr><td class="ru">экзамен на носу</td><td>imtihon juda yaqin</td></tr>
<tr><td class="ru">золотые руки</td><td>qoʻli gul</td></tr>
<tr><td class="ru">не верить своим глазам</td><td>koʻzlariga ishonmaslik</td></tr>
<tr><td class="ru">вешать нос</td><td>tushkunlikka tushmoq</td></tr>
<tr><td class="ru">с головы до ног</td><td>boshdan-oyoq</td></tr>
<tr><td class="ru">сломя голову</td><td>boshini yerga qoʻyib, juda tez</td></tr>
<tr><td class="ru">ни рыба ни мясо</td><td>na unisi, na bunisi</td></tr>
<tr><td class="ru">рукой подать</td><td>juda yaqin, bir qadam</td></tr>
<tr><td class="ru">валять дурака</td><td>ahmoqona ish qilmoq, vaqtni bekor oʻtkazmoq</td></tr>
<tr><td class="ru">у него руки опустились</td><td>qoʻli-oyogʻi boʻshashdi</td></tr>
<tr><td class="ru">сесть на шею</td><td>boshiga chiqib olmoq</td></tr></table>
<div class="tip">💡 Oʻzbekcha oʻxshashlari ham bor: <span class="ru">золотые руки</span> = «qoʻli gul», <span class="ru">сесть на шею</span> = «boshiga chiqmoq».</div>`,
[["Не вешай нос, всё будет хорошо!","Boshingni egma, hammasi yaxshi boʻladi!"],["У моего деда золотые руки.","Bobomning qoʻli gul."],["Экзамен на носу, а он не готов.","Imtihon burnining tagida, u esa tayyor emas."],["Умей держать язык за зубами.","Sir saqlashni bil."],["До метро рукой подать.","Metrogacha bir qadam."],["Я не поверил своим глазам!","Koʻzlarimga ishonmadim!"]],
[["«qoʻli gul»","золотые руки","золотая голова","руки на месте"],["«tushkunlikka tushmoq»","вешать нос","держать нос","поднимать нос"],["«Juda yaqin»","рукой подать","на руках","руки опустились"],["«sir saqlamoq»","держать язык за зубами","держать зубы на языке","прикусить нос"],["«Imtihon juda yaqin»","Экзамен на носу","Экзамен на голове","Экзамен под ногами"]]),

L("Akademik yozuv: insho","✍️","рассмотрим, таким образом, в заключение",`
<p>Insho (эссе) aniq tuzilishga ega: <b>kirish → asosiy qism → xulosa</b>. Har bir qism uchun tayyor iboralar:</p>
<h3>Kirish</h3>
<table><tr><td class="ru">В настоящее время…</td><td>Hozirgi vaqtda…</td></tr>
<tr><td class="ru">Данная проблема актуальна, потому что…</td><td>Ushbu muammo dolzarb, chunki…</td></tr>
<tr><td class="ru">Рассмотрим этот вопрос подробнее.</td><td>Bu masalani batafsil koʻrib chiqaylik.</td></tr></table>
<h3>Asosiy qism</h3>
<table><tr><td class="ru">С одной стороны… с другой стороны…</td><td>Bir tomondan… boshqa tomondan…</td></tr>
<tr><td class="ru">Следует отметить, что…</td><td>Taʼkidlash joizki…</td></tr>
<tr><td class="ru">Особое внимание стоит уделить…</td><td>…ga alohida eʼtibor berish kerak</td></tr>
<tr><td class="ru">Это объясняется тем, что…</td><td>Bu shu bilan izohlanadiki…</td></tr></table>
<h3>Xulosa</h3>
<table><tr><td class="ru">Подводя итог, …</td><td>Yakun yasab, …</td></tr>
<tr><td class="ru">В заключение хочется сказать…</td><td>Xulosa qilib aytmoqchimanki…</td></tr>
<tr><td class="ru">Таким образом, можно сделать вывод, что…</td><td>Shunday qilib, …degan xulosaga kelish mumkin</td></tr></table>
<div class="warn">⚠️ Inshoda soʻzlashuv soʻzlaridan qoching: <span class="ru">короче, ну, типа, классно</span> ❌</div>`,
[["В настоящее время экология — одна из главных проблем.","Hozirgi vaqtda ekologiya asosiy muammolardan biri."],["Рассмотрим этот вопрос подробнее.","Bu masalani batafsil koʻrib chiqaylik."],["Следует отметить, что ситуация меняется.","Taʼkidlash joizki, vaziyat oʻzgarmoqda."],["Это объясняется тем, что люди стали больше путешествовать.","Bu odamlar koʻproq sayohat qila boshlagani bilan izohlanadi."],["Подводя итог, можно сказать, что у проблемы есть решение.","Yakun yasab aytish mumkinki, muammoning yechimi bor."],["В заключение хочется поблагодарить всех за внимание.","Xulosa oʻrnida hammaga eʼtibor uchun rahmat aytmoqchiman."]],
[["«Taʼkidlash joizki»","Следует отметить, что","Следует отмечать, чтобы","Надо отметивший"],["«Yakun yasab»","Подводя итог","Подводив итог","Подведя итога"],["Inshoda qaysi soʻz ishlatilmaydi?","короче","следовательно","таким образом"],["«Bu masalani koʻrib chiqaylik»","Рассмотрим этот вопрос","Посмотрим на этот вопрос глазами","Рассмотрим этим вопросом"],["«Hozirgi vaqtda»","В настоящее время","В настоящем времени","На настоящее время"]]),

L("Sifatdosh va ravishdosh oborotlari","🔄","Gapni qisqartirish va boyitish",`
<p>B2 darajasidagi yozma nutq ikki gapni bitta qilib birlashtiradi. Bu nutqni qisqa va chiroyli qiladi.</p>
<h3>который → sifatdosh</h3>
<table><tr><td class="ru">Студент, который читает книгу</td><td>→</td><td class="ru">Студент, читающий книгу</td></tr>
<tr><td class="ru">Книга, которую написал Толстой</td><td>→</td><td class="ru">Книга, написанная Толстым</td></tr>
<tr><td class="ru">Человек, который приехал вчера</td><td>→</td><td class="ru">Человек, приехавший вчера</td></tr></table>
<h3>Ikki feʼl → ravishdosh</h3>
<table><tr><td class="ru">Он шёл и пел.</td><td>→</td><td class="ru">Он шёл, напевая.</td></tr>
<tr><td class="ru">Когда она пришла домой, она легла спать.</td><td>→</td><td class="ru">Придя домой, она легла спать.</td></tr>
<tr><td class="ru">Он прочитал письмо и улыбнулся.</td><td>→</td><td class="ru">Прочитав письмо, он улыбнулся.</td></tr></table>
<div class="rule"><b>Qoida:</b> ravishdosh va asosiy feʼl <b>bir xil ega</b>ga tegishli boʻlishi shart.</div>
<div class="warn">⚠️ Xato: <span class="ru">Подъезжая к станции, у меня слетела шляпа.</span> (Bekatga yaqinlashib, shlyapam uchib ketdi — shlyapa yaqinlashmagan!) ❌</div>`,
[["Девушка, сидящая у окна, — моя сестра.","Deraza yonida oʻtirgan qiz — mening singlim."],["Дом, построенный в прошлом веке, отремонтировали.","Oʻtgan asrda qurilgan uy taʼmirlandi."],["Закончив работу, он пошёл домой.","Ishni tugatib, u uyga ketdi."],["Слушая музыку, я готовлю ужин.","Musiqa tinglab, kechki ovqat tayyorlayman."],["Студенты, сдавшие экзамен, получили дипломы.","Imtihon topshirgan talabalar diplom oldi."],["Вернувшись из отпуска, она сразу вышла на работу.","Taʼtildan qaytib, u darhol ishga chiqdi."]],
[["«который читает» → ?","читающий","читанный","читав"],["«Ishni tugatib» (ravishdosh)","Закончив работу","Закончивший работу","Закончена работа"],["«Tolstoy yozgan kitob»","книга, написанная Толстым","книга, написавшая Толстым","книга, пишущая Толстой"],["«Musiqa tinglab»","слушая музыку","слушав музыка","слушающий музыку"],["Ravishdosh qaysi holatda notoʻgʻri?","Ega har xil boʻlsa","Ega bir xil boʻlsa","Har doim toʻgʻri"]])
);

LESSON_LV.push("A1","A1","A2","A2","A2","B1","B1","B1","B2","B2","B2","B2","B2","B2","B2","B2","B2");
