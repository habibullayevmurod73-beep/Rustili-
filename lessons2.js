"use strict";
/* ============================================================
   📚 QOʻSHIMCHA DARSLAR: A2 → B1 → B2 (erkin muloqot uchun)
   ============================================================ */
const L2 = LESSONS.length, D2 = DIALOGS.length, T2 = TEXTS.length;

Object.assign(VOCAB_RAW, {
 "💼 Ish va jamiyat":"ответственность|masʼuliyat;опыт|tajriba;зарплата|maosh;начальник|boshliq;коллега|hamkasb;сотрудник|xodim;должность|lavozim;компания|kompaniya;договор|shartnoma;встреча|uchrashuv;совещание|majlis;задача|vazifa;решение|qaror;результат|natija;успех|muvaffaqiyat;проблема|muammo;общество|jamiyat;государство|davlat;закон|qonun;право|huquq;образование|taʼlim;будущее|kelajak;развитие|rivojlanish;возможность|imkoniyat",
 "🗣 Muloqot":"по-моему|menimcha;мне кажется|menga shunday tuyuladi;я считаю|men hisoblayman;на самом деле|aslida;кстати|aytgancha;например|masalan;во-первых|birinchidan;во-вторых|ikkinchidan;кроме того|bundan tashqari;однако|biroq;поэтому|shuning uchun;в общем|umuman olganda;к сожалению|afsuski;к счастью|baxtga;конечно|albatta;наверное|ehtimol;честно говоря|rostini aytsam;дело в том, что|gap shundaki;вы правы|siz haqsiz;не совсем согласен|unchalik rozi emasman;без проблем|muammo yoʻq;договорились|kelishdik",
 "🧠 Mavhum tushunchalar":"мнение|fikr;мысль|fikr, oʻy;причина|sabab;следствие|oqibat;цель|maqsad;смысл|maʼno;правда|haqiqat;ложь|yolgʻon;выбор|tanlov;свобода|erkinlik;мечта|orzu;память|xotira;опыт|tajriba;характер|xarakter;уважение|hurmat;доверие|ishonch;доброта|mehribonlik;терпение|sabr;сомнение|shubha;согласие|rozilik;спор|bahs;вывод|xulosa"
});

LESSONS.push(
/* ---------- A2 ---------- */
L("Inkor: никто, ничего, никогда","🚫","Ikki marta inkor — rus tilida majburiy",`
<p>Rus tilida «hech kim», «hech narsa» kabi soʻzlar bilan feʼl oldida <b>не</b> ham qoʻyiladi. Bu xato emas — shart!</p>
<table><tr><td class="ru">никто</td><td>hech kim</td><td class="ru">ничего</td><td>hech narsa</td></tr>
<tr><td class="ru">никогда</td><td>hech qachon</td><td class="ru">нигде</td><td>hech qayerda</td></tr>
<tr><td class="ru">никуда</td><td>hech qayerga</td><td class="ru">никакой</td><td>hech qanday</td></tr>
<tr><td class="ru">ни… ни…</td><td>na… na…</td><td class="ru">нисколько</td><td>sira ham</td></tr></table>
<div class="rule"><b>Formula:</b> ни-soʻz + <b>не</b> + feʼl → <span class="ru">Я ничего не знаю.</span> (Men hech narsa bilmayman.)</div>
<div class="tip">💡 Predlog oʻrtaga kiradi: <span class="ru">ни с кем</span> (hech kim bilan), <span class="ru">ни о чём</span> (hech narsa haqida), <span class="ru">ни у кого</span> (hech kimda).</div>`,
[["Я ничего не понимаю.","Men hech narsani tushunmayapman."],["Никто не пришёл.","Hech kim kelmadi."],["Я никогда не был в Москве.","Men hech qachon Moskvada boʻlmaganman."],["Он ни с кем не говорит.","U hech kim bilan gaplashmaydi."],["У меня нет ни времени, ни денег.","Menda na vaqt, na pul bor."],["Я никуда не пойду.","Men hech qayerga bormayman."]],
[["«Hech kim kelmadi»","Никто не пришёл","Никто пришёл","Кто-то не пришёл"],["«Я ___ не знаю» (hech narsa)","ничего","что-нибудь","ничто"],["«hech qachon»","никогда","иногда","когда-то"],["«Он ни ___ не говорит» (hech kim bilan)","с кем","кем","кого"],["«ни… ни…» maʼnosi","na… na…","yoki… yoki…","ham… ham…"]]),

L("Qisqa sifatlar","✋","рад, готов, должен, занят, нужен",`
<p>Baʼzi sifatlar gapda <b>qisqa shaklda</b> ishlatiladi va holatni bildiradi. Ular ham jins va songa moslashadi:</p>
<table><tr><th>Erkak</th><th>Ayol</th><th>Koʻplik</th><th></th></tr>
<tr><td class="ru">рад</td><td class="ru">рада</td><td class="ru">рады</td><td>xursand</td></tr>
<tr><td class="ru">готов</td><td class="ru">готова</td><td class="ru">готовы</td><td>tayyor</td></tr>
<tr><td class="ru">занят</td><td class="ru">занята</td><td class="ru">заняты</td><td>band</td></tr>
<tr><td class="ru">свободен</td><td class="ru">свободна</td><td class="ru">свободны</td><td>boʻsh</td></tr>
<tr><td class="ru">согласен</td><td class="ru">согласна</td><td class="ru">согласны</td><td>rozi</td></tr>
<tr><td class="ru">болен</td><td class="ru">больна</td><td class="ru">больны</td><td>kasal</td></tr></table>
<div class="rule"><b>нужен</b> — «kerak» — kerakli <b>narsaga</b> moslashadi: <span class="ru">Мне нужен телефон. Мне нужна помощь. Мне нужно время. Мне нужны деньги.</span></div>`,
[["Я рад тебя видеть!","Seni koʻrganimdan xursandman!"],["Ты готов? — Да, готов.","Tayyormisan? — Ha, tayyorman."],["Извините, я сейчас занята.","Kechirasiz, men hozir bandman. (ayol)"],["Мы с вами согласны.","Biz siz bilan rozimiz."],["Мне нужна ваша помощь.","Menga sizning yordamingiz kerak."],["Вы свободны завтра?","Ertaga boʻshmisiz?"]],
[["Qiz: «Xursandman»","Я рада","Я рад","Я радый"],["«Biz rozimiz»","Мы согласны","Мы согласен","Мы согласные"],["«Menga yordam kerak»","Мне нужна помощь","Мне нужен помощь","Мне нужно помощь"],["«занят» maʼnosi","band","boʻsh","tayyor"],["«Tayyormisan?» (yigitga)","Ты готов?","Ты готовый?","Ты готово?"]]),

L("Hikoya qilish","📜","сначала, потом, вдруг, наконец",`
<p>Voqeani ravon aytib berish uchun <b>bogʻlovchi soʻzlar</b> kerak:</p>
<table><tr><td class="ru">сначала</td><td>avval</td><td class="ru">потом / затем</td><td>keyin</td></tr>
<tr><td class="ru">после этого</td><td>shundan soʻng</td><td class="ru">вдруг</td><td>birdan</td></tr>
<tr><td class="ru">однажды</td><td>bir kuni</td><td class="ru">тогда</td><td>oʻshanda</td></tr>
<tr><td class="ru">наконец</td><td>nihoyat</td><td class="ru">в конце концов</td><td>oxir-oqibat</td></tr></table>
<div class="rule">Hikoyada asosan <b>oʻtgan zamon</b>: jarayon — НСВ (<span class="ru">мы гуляли</span>), voqea — СВ (<span class="ru">вдруг пошёл дождь</span>).</div>
<div class="tip">💡 <span class="ru">Однажды…</span> bilan boshlang — tinglovchi darhol qiziqadi!</div>`,
[["Однажды я поехал в Бухару.","Bir kuni men Buxoroga bordim."],["Сначала мы гуляли по городу.","Avval shahar boʻylab sayr qildik."],["Потом мы пошли в кафе.","Keyin kafega bordik."],["Вдруг пошёл сильный дождь.","Birdan kuchli yomgʻir yogʻa boshladi."],["Наконец мы вернулись в гостиницу.","Nihoyat mehmonxonaga qaytdik."],["В конце концов всё было хорошо.","Oxir-oqibat hammasi yaxshi boʻldi."]],
[["«birdan»","вдруг","потом","сначала"],["«nihoyat»","наконец","однажды","тогда"],["«Однажды» maʼnosi","Bir kuni","Har kuni","Hech qachon"],["Voqea (bir martalik) qaysi tur bilan?","СВ","НСВ","Farqi yoʻq"],["«avval»","сначала","затем","после"]]),

/* ---------- B1 ---------- */
L("«Свой» — oʻzining","🪞","свой, своя, своё, свои",`
<p><span class="ru">свой</span> — «oʻzining». Egasi gapning <b>egasi (подлежащее)</b> boʻlsa ishlatiladi.</p>
<div class="rule"><span class="ru">Азиз взял свою книгу.</span> — Aziz oʻz kitobini oldi.<br><span class="ru">Азиз взял его книгу.</span> — Aziz uning (boshqa yigitning) kitobini oldi.</div>
<table><tr><td>Erkak</td><td class="ru">свой</td><td>Ayol</td><td class="ru">своя</td></tr><tr><td>Oʻrta</td><td class="ru">своё</td><td>Koʻplik</td><td class="ru">свои</td></tr></table>
<p><span class="ru">свой</span> xuddi <span class="ru">мой</span> kabi kelishiklarda oʻzgaradi: <span class="ru">своего, своему, своим, о своём…</span></p>
<div class="warn">⚠️ 1- va 2-shaxsda ikkalasi ham toʻgʻri: <span class="ru">Я люблю свою / мою маму.</span> Lekin 3-shaxsda farq katta!</div>`,
[["Он любит свою работу.","U oʻz ishini yaxshi koʻradi."],["Она рассказала о своей семье.","U oʻz oilasi haqida gapirib berdi."],["Каждый отвечает за свои слова.","Har kim oʻz soʻzi uchun javob beradi."],["Они продали свою машину.","Ular oʻz mashinalarini sotishdi."],["Я позвонил своему другу.","Men doʻstimga qoʻngʻiroq qildim."]],
[["«Aziz oʻz uyini sotdi»","Азиз продал свой дом","Азиз продал его дом","Азиз продал своего дом"],["«U (qiz) oʻz onasini sevadi»","Она любит свою маму","Она любит её маму","Она любит свой маму"],["«Он говорит о ___ работе» (oʻz)","своей","своя","свою"],["«его книга» qachon ishlatiladi?","Kitob boshqa odamniki boʻlsa","Doim","Hech qachon"],["свои — qaysi shakl?","Koʻplik","Ayol","Oʻrta"]]),

L("-то va -нибудь","❔","кто-то, что-нибудь, когда-нибудь",`
<table><tr><th></th><th>-то (aniq, lekin nomaʼlum)</th><th>-нибудь (har qanday biri)</th></tr>
<tr><td>kim</td><td class="ru">кто-то</td><td class="ru">кто-нибудь</td></tr>
<tr><td>nima</td><td class="ru">что-то</td><td class="ru">что-нибудь</td></tr>
<tr><td>qayerda</td><td class="ru">где-то</td><td class="ru">где-нибудь</td></tr>
<tr><td>qachon</td><td class="ru">когда-то</td><td class="ru">когда-нибудь</td></tr>
<tr><td>qanday</td><td class="ru">какой-то</td><td class="ru">какой-нибудь</td></tr></table>
<div class="rule"><b>-то</b>: voqea boʻlgan, ammo kimligi nomaʼlum → <span class="ru">Кто-то звонил.</span> (Kimdir qoʻngʻiroq qildi.)<br><b>-нибудь</b>: savol, buyruq, kelasi zamon → <span class="ru">Позвони кому-нибудь!</span> (Birortasiga qoʻngʻiroq qil!)</div>
<div class="tip">💡 <span class="ru">Ты когда-нибудь был в Самарканде?</span> — Hech Samarqandda boʻlganmisan?</div>`,
[["Кто-то стучит в дверь.","Kimdir eshik taqillatyapti."],["Хочешь что-нибудь выпить?","Biror narsa ichishni xohlaysanmi?"],["Я где-то видел этого человека.","Bu odamni qayerdadir koʻrganman."],["Ты когда-нибудь был в Самарканде?","Hech Samarqandda boʻlganmisan?"],["Мне звонил какой-то мужчина.","Menga qandaydir erkak qoʻngʻiroq qildi."]],
[["«Kimdir qoʻngʻiroq qildi»","Кто-то звонил","Кто-нибудь звонил","Никто звонил"],["«Biror narsa ichasanmi?»","Выпьешь что-нибудь?","Выпьешь что-то?","Выпьешь ничего?"],["Savol va buyruqda qaysi biri?","-нибудь","-то","ikkalasi ham emas"],["«где-то» maʼnosi","qayerdadir","hech qayerda","qayerda?"],["«когда-нибудь» maʼnosi","qachondir (biror vaqt)","hech qachon","har doim"]]),

L("Feʼl boshqaruvi","🎛","ждать кого, бояться чего, помогать кому",`
<p>Har bir feʼl maʼlum <b>kelishik</b>ni talab qiladi. Ularni <b>feʼl bilan birga</b> yodlang!</p>
<table><tr><th>Kelishik</th><th>Feʼllar</th></tr>
<tr><td>Родительный</td><td class="ru">бояться, ждать (чего), хотеть (мира), избегать</td></tr>
<tr><td>Дательный</td><td class="ru">помогать, звонить, советовать, мешать, нравиться</td></tr>
<tr><td>Винительный</td><td class="ru">ждать (кого), любить, видеть, благодарить (кого)</td></tr>
<tr><td>Творительный</td><td class="ru">заниматься, интересоваться, гордиться, быть, стать</td></tr>
<tr><td>Предложный</td><td class="ru">думать о, мечтать о, говорить о, заботиться о</td></tr></table>
<div class="warn">⚠️ Oʻzbekcha bilan farq qiladi: «itdan qoʻrqaman» → <span class="ru">боюсь собаки</span> (Р.), «doʻstimga yordam beraman» → <span class="ru">помогаю другу</span> (Д.), «sport bilan shugʻullanaman» → <span class="ru">занимаюсь спортом</span> (Т.).</div>`,
[["Я боюсь темноты.","Men qorongʻilikdan qoʻrqaman."],["Он помогает маме.","U onasiga yordam beradi."],["Я интересуюсь историей.","Men tarix bilan qiziqaman."],["Родители гордятся сыном.","Ota-ona oʻgʻli bilan faxrlanadi."],["Я часто думаю о будущем.","Men tez-tez kelajak haqida oʻylayman."],["Спасибо, что помогли мне!","Menga yordam berganingiz uchun rahmat!"]],
[["«Men itdan qoʻrqaman»","Я боюсь собаки","Я боюсь собаку","Я боюсь собакой"],["«Doʻstimga yordam beraman»","Я помогаю другу","Я помогаю друга","Я помогаю другом"],["«Musiqa bilan qiziqaman»","Я интересуюсь музыкой","Я интересуюсь музыку","Я интересуюсь музыке"],["«думать о» qaysi kelishik?","Предложный","Дательный","Родительный"],["«Он стал ___» (врач)","врачом","врача","врач"]]),

L("Koʻchirma gap","🗨","Он сказал, что… · Она спросила, придёт ли…",`
<p>Birovning soʻzini oʻz tilimizda yetkazish:</p>
<div class="rule"><b>Darak gap</b> → <span class="ru">что</span>: «Я устал» → <span class="ru">Он сказал, что устал.</span><br>
<b>Savol soʻzi bilan</b> → oʻsha soʻz: «Где ты?» → <span class="ru">Она спросила, где я.</span><br>
<b>Savol soʻzisiz</b> → <b>ли</b>: «Ты придёшь?» → <span class="ru">Он спросил, приду ли я.</span><br>
<b>Buyruq</b> → <span class="ru">чтобы</span> + oʻtgan shakl: «Позвони!» → <span class="ru">Мама сказала, чтобы я позвонил.</span></div>
<div class="tip">💡 Ingliz tilidan farqli, <b>zamon oʻzgarmaydi</b>: «Я живу в Ташкенте» → <span class="ru">Он сказал, что живёт в Ташкенте.</span></div>`,
[["Он сказал, что очень занят.","U juda bandligini aytdi."],["Она спросила, где находится вокзал.","U vokzal qayerdaligini soʻradi."],["Я не знаю, придёт ли он.","U keladimi-yoʻqmi, bilmayman."],["Учитель сказал, чтобы мы повторили урок.","Oʻqituvchi darsni takrorlashimizni aytdi."],["Друг спросил, люблю ли я футбол.","Doʻstim futbolni yaxshi koʻrishimni soʻradi."]],
[["«Ты придёшь?» → Он спросил, ___","приду ли я","что я приду","я приду ли"],["Buyruq koʻchirmada qaysi soʻz bilan?","чтобы","что","ли"],["«Я устал» → Он сказал, ___","что устал","чтобы устал","ли устал"],["«ли» oʻzbekchada nimaga oʻxshaydi?","-mi (…mi-yoʻqmi)","-da","-ni"],["Koʻchirma gapda zamon…","Oʻzgarmaydi","Doim oʻtgan zamonga oʻtadi","Doim kelasi zamonga oʻtadi"]]),

L("Vaqt bogʻlovchilari","⏱","пока, как только, после того как",`
<table><tr><td class="ru">когда</td><td>…ganda</td></tr>
<tr><td class="ru">пока</td><td>…ayotganda / …guncha</td></tr>
<tr><td class="ru">пока не</td><td>…maguncha</td></tr>
<tr><td class="ru">как только</td><td>…ishi bilanoq</td></tr>
<tr><td class="ru">до того как / перед тем как</td><td>…ishdan oldin</td></tr>
<tr><td class="ru">после того как</td><td>…gandan keyin</td></tr>
<tr><td class="ru">с тех пор как</td><td>…gandan beri</td></tr></table>
<div class="rule"><span class="ru">Подожди, пока я не вернусь.</span> — Men qaytmagunimcha kut.<br><span class="ru">Как только приеду, позвоню.</span> — Yetib borishim bilanoq qoʻngʻiroq qilaman.</div>
<div class="tip">💡 <span class="ru">перед тем как</span> + infinitiv: <span class="ru">Перед тем как есть, мой руки.</span> — Ovqatlanishdan oldin qoʻlingni yuv.</div>`,
[["Пока я готовлю, ты накрой на стол.","Men ovqat tayyorlayotganimda, sen dasturxon tuza."],["Как только я узнаю, сразу скажу.","Bilishim bilanoq darhol aytaman."],["После того как мы поели, мы пошли гулять.","Ovqatlangandan keyin sayrga chiqdik."],["Я живу здесь с тех пор, как родился.","Tugʻilganimdan beri shu yerda yashayman."],["Не уходи, пока я не приду.","Men kelmagunimcha ketma."]],
[["«…ishi bilanoq»","как только","пока","после того как"],["«Men kelmagunimcha kut»","Подожди, пока я не приду","Подожди, когда я приду","Подожди, как только я приду"],["«…gandan beri»","с тех пор как","до того как","перед тем как"],["«перед тем как» maʼnosi","…ishdan oldin","…gandan keyin","…ayotganda"],["«После того как мы поели…»","Ovqatlangandan keyin…","Ovqatlanishdan oldin…","Ovqatlanayotganda…"]]),

L("Sabab va natija","🔗","из-за, благодаря, так как, поэтому",`
<table><tr><td class="ru">потому что</td><td>chunki</td><td class="ru">так как</td><td>chunki (gap boshida)</td></tr>
<tr><td class="ru">поэтому</td><td>shuning uchun</td><td class="ru">так что</td><td>demak</td></tr>
<tr><td class="ru">из-за + Р.</td><td>…tufayli (yomon)</td><td class="ru">благодаря + Д.</td><td>…tufayli (yaxshi)</td></tr>
<tr><td class="ru">поскольку</td><td>…gani uchun</td><td class="ru">в результате</td><td>natijada</td></tr></table>
<div class="rule"><span class="ru">Из-за дождя</span> мы остались дома. — Yomgʻir tufayli uyda qoldik. (salbiy)<br><span class="ru">Благодаря тебе</span> я сдал экзамен. — Sen tufayli imtihondan oʻtdim. (ijobiy)</div>
<div class="tip">💡 <span class="ru">Так как</span> koʻpincha gap boshida: <span class="ru">Так как было поздно, мы взяли такси.</span></div>`,
[["Из-за пробки я опоздал.","Tirbandlik tufayli kechikdim."],["Благодаря другу я нашёл работу.","Doʻstim tufayli ish topdim."],["Так как я болел, я не пришёл.","Kasal boʻlganim uchun kelmadim."],["Было холодно, поэтому мы остались дома.","Sovuq edi, shuning uchun uyda qoldik."],["Он много занимался, так что всё сдал.","U koʻp shugʻullandi, demak hammasini topshirdi."]],
[["«Yomgʻir tufayli» (salbiy)","из-за дождя","благодаря дождю","потому что дождь"],["«Sening yordaming tufayli» (ijobiy)","благодаря твоей помощи","из-за твоей помощи","поэтому помощь"],["«поэтому» maʼnosi","shuning uchun","chunki","lekin"],["«благодаря» qaysi kelishik bilan?","Дательный","Родительный","Творительный"],["«Так как» maʼnosi","…gani uchun / chunki","…ganda","…guncha"]]),

L("Fikr bildirish","💭","По-моему, Я считаю, С одной стороны…",`
<h3>Fikringizni aytish</h3>
<table><tr><td class="ru">По-моему, …</td><td>Menimcha, …</td></tr>
<tr><td class="ru">Мне кажется, что…</td><td>Menga …dek tuyuladi</td></tr>
<tr><td class="ru">Я считаю / думаю, что…</td><td>Men …deb hisoblayman</td></tr>
<tr><td class="ru">На мой взгляд, …</td><td>Mening nazarimda, …</td></tr></table>
<h3>Fikrni tartiblash</h3>
<table><tr><td class="ru">Во-первых… во-вторых…</td><td>Birinchidan… ikkinchidan…</td></tr>
<tr><td class="ru">С одной стороны… с другой стороны…</td><td>Bir tomondan… boshqa tomondan…</td></tr>
<tr><td class="ru">Кроме того, …</td><td>Bundan tashqari, …</td></tr>
<tr><td class="ru">Однако / Тем не менее</td><td>Biroq / Shunga qaramay</td></tr>
<tr><td class="ru">В итоге / Таким образом</td><td>Xulosa qilib aytganda</td></tr></table>
<div class="tip">💡 Bu iboralar suhbat, imtihon va ish suhbatida nutqingizni darhol «ilgʻor» qilib koʻrsatadi.</div>`,
[["По-моему, это отличная идея.","Menimcha, bu ajoyib gʻoya."],["Мне кажется, он прав.","Menga u haqdek tuyuladi."],["С одной стороны, это дорого, с другой стороны — удобно.","Bir tomondan bu qimmat, boshqa tomondan — qulay."],["Во-первых, это полезно. Во-вторых, интересно.","Birinchidan, bu foydali. Ikkinchidan, qiziqarli."],["Таким образом, я считаю, что учить языки нужно.","Shunday qilib, til oʻrganish kerak deb hisoblayman."]],
[["«Menimcha»","По-моему","По-твоему","Мой"],["«Bir tomondan…»","С одной стороны…","Во-первых…","В итоге…"],["«Кроме того» maʼnosi","Bundan tashqari","Biroq","Xulosa qilib"],["«Xulosa qilib aytganda»","Таким образом","Однако","Мне кажется"],["«Мне кажется» maʼnosi","Menga …dek tuyuladi","Men koʻrdim","Menga koʻrsat"]]),

L("Muloyim muloqot","🤝","Rozilik, eʼtiroz, iltimos",`
<h3>Rozilik</h3><p><span class="ru">Согласен (согласна). · Вы совершенно правы. · Точно! · Я тоже так думаю.</span></p>
<h3>Muloyim eʼtiroz</h3><p><span class="ru">Я не совсем согласен. · Я бы так не сказал. · Возможно, но… · Дело в том, что…</span></p>
<h3>Iltimos</h3><p><span class="ru">Не могли бы вы…? · Будьте добры, … · Извините за беспокойство, … · Вас не затруднит…?</span></p>
<h3>Minnatdorchilik va javob</h3><p><span class="ru">Большое спасибо за помощь! — Не за что! / Рад(а) помочь! / Обращайтесь!</span></p>
<div class="tip">💡 Rus madaniyatida begona odamga <b>Вы</b> bilan va <span class="ru">будьте добры, пожалуйста</span> bilan murojaat qilish hurmat belgisi.</div>`,
[["Вы совершенно правы.","Siz mutlaqo haqsiz."],["Я не совсем согласен с вами.","Men siz bilan unchalik rozi emasman."],["Будьте добры, передайте соль.","Iltimos, tuzni uzatib yuboring."],["Извините за беспокойство, можно вопрос?","Bezovta qilganim uchun uzr, savol bersam boʻladimi?"],["Спасибо за помощь! — Обращайтесь!","Yordamingiz uchun rahmat! — Har doim marhamat!"]],
[["Muloyim eʼtiroz","Я не совсем согласен","Вы неправы!","Нет и всё"],["«Будьте добры…» maʼnosi","Iltimos (xushmuomala)","Yaxshi boʻling","Ehtiyot boʻling"],["«Siz mutlaqo haqsiz»","Вы совершенно правы","Вы совсем правы","Вы правда"],["«Обращайтесь!» qachon aytiladi?","Rahmatga javoban","Salomlashganda","Xayrlashganda"],["«Дело в том, что…»","Gap shundaki…","Ish shunda…","Shu ishda…"]]),

L("Soʻzlashuv nutqi","😎","ну, короче, ладно, давай, кстати",`
<p>Jonli suhbatda ruslar koʻp ishlatadigan soʻzlar:</p>
<table><tr><td class="ru">ну</td><td>xoʻsh, ha endi</td><td class="ru">ладно</td><td>mayli, xoʻp</td></tr>
<tr><td class="ru">давай</td><td>qani, keling; xayr</td><td class="ru">кстати</td><td>aytgancha</td></tr>
<tr><td class="ru">короче</td><td>qisqasi</td><td class="ru">вообще-то</td><td>aslida</td></tr>
<tr><td class="ru">слушай</td><td>qara, eshit</td><td class="ru">в принципе</td><td>umuman</td></tr></table>
<h3>His-tuygʻu</h3><p><span class="ru">Ничего себе!</span> — Voy-boʻ! · <span class="ru">Да ладно!</span> — Boʻlishi mumkin emas! · <span class="ru">Класс! / Круто!</span> — Zoʻr! · <span class="ru">Без проблем! / Не вопрос!</span> — Muammo yoʻq! · <span class="ru">Ну и что?</span> — Xoʻsh, nima boʻpti?</p>
<div class="warn">⚠️ Bu soʻzlar doʻstlar orasida. Rasmiy suhbatda ishlatmang.</div>`,
[["Слушай, давай сходим в кино!","Qara, kinoga boraylikmi!"],["Ладно, договорились.","Mayli, kelishdik."],["Кстати, ты видел Азиза?","Aytgancha, Azizni koʻrdingmi?"],["Короче, всё нормально.","Qisqasi, hammasi joyida."],["Ничего себе! Ты сам это сделал?","Voy-boʻ! Buni oʻzing qildingmi?"],["Ну ладно, давай, пока!","Xoʻp mayli, xayr, koʻrishguncha!"]],
[["«Aytgancha»","кстати","короче","ладно"],["«Voy-boʻ!»","Ничего себе!","Ну и что?","Без проблем!"],["«ладно» maʼnosi","mayli, xoʻp","yomon","tez"],["Xayrlashishda «Давай!» nimani bildiradi?","Xayr, koʻrishguncha","Ber!","Qani ketdik"],["Rasmiy suhbatda «короче» ishlatish…","Yaxshi emas","Shart","Juda hurmatli"]]),

/* ---------- B2 ---------- */
L("Sifatdosh (причастие)","🧬","читающий, прочитанный, закрыт",`
<p>Sifatdosh — feʼldan yasalgan sifat (oʻzbekchadagi <i>-ayotgan, -gan</i>).</p>
<table><tr><th>Turi</th><th>Qoʻshimcha</th><th>Misol</th></tr>
<tr><td>Faol, hozirgi</td><td>-ущ/-ющ, -ащ/-ящ</td><td class="ru">читающий студент</td></tr>
<tr><td>Faol, oʻtgan</td><td>-вш, -ш</td><td class="ru">читавший студент</td></tr>
<tr><td>Majhul, oʻtgan</td><td>-нн, -енн, -т</td><td class="ru">прочитанная книга, открытое окно</td></tr></table>
<div class="rule"><b>Qisqa majhul shakl</b> — eʼlonlarda juda koʻp: <span class="ru">Магазин закрыт. Работа сделана. Дом построен в 1990 году.</span></div>
<div class="tip">💡 Sifatdosh oʻrniga <span class="ru">который</span> ham ishlatsa boʻladi: <span class="ru">студент, читающий книгу = студент, который читает книгу</span>.</div>`,
[["Я знаю девушку, работающую в банке.","Men bankda ishlayotgan qizni bilaman."],["Это человек, написавший эту книгу.","Bu kitobni yozgan odam shu."],["Прочитанные книги лежат на полке.","Oʻqilgan kitoblar javonda turibdi."],["Магазин закрыт на обед.","Doʻkon tushlikka yopiq."],["Этот дом был построен сто лет назад.","Bu uy yuz yil oldin qurilgan."]],
[["«oʻqiyotgan talaba»","читающий студент","прочитанный студент","читавший студент"],["«ochiq deraza»","открытое окно","открывающее окно","открывшее окно"],["«Doʻkon yopiq»","Магазин закрыт","Магазин закрытый","Магазин закрывающий"],["-вш- qoʻshimchasi qaysi sifatdosh?","Faol, oʻtgan","Majhul, oʻtgan","Faol, hozirgi"],["«студент, читающий книгу» = ?","студент, который читает книгу","студент, которого читают","книга читает студента"]]),

L("Ravishdosh (деепричастие)","🏃","читая, прочитав",`
<p>Ravishdosh — qoʻshimcha harakat (oʻzbekchadagi <i>-ib, -a turib</i>).</p>
<div class="rule"><b>НСВ</b> → <b>-я / -а</b>: parallel harakat. <span class="ru">читать → читая</span> (oʻqiy turib)<br>
<b>СВ</b> → <b>-в / -вши</b>: oldin tugagan harakat. <span class="ru">прочитать → прочитав</span> (oʻqib boʻlib)</div>
<table><tr><td class="ru">слушая музыку</td><td>musiqa tinglab turib</td></tr>
<tr><td class="ru">улыбаясь</td><td>jilmayib</td></tr>
<tr><td class="ru">закончив работу</td><td>ishni tugatib</td></tr>
<tr><td class="ru">вернувшись домой</td><td>uyga qaytib</td></tr></table>
<div class="warn">⚠️ Ikkala harakatni <b>bitta odam</b> bajarishi shart! ❌ <span class="ru">Подъезжая к станции, у меня слетела шляпа.</span> — notoʻgʻri.</div>`,
[["Он работает, слушая музыку.","U musiqa tinglab ishlaydi."],["Закончив работу, я пошёл домой.","Ishni tugatib, uyga ketdim."],["Она сказала это, улыбаясь.","U buni jilmayib aytdi."],["Вернувшись домой, он сразу лёг спать.","Uyga qaytib, u darhol uxlagani yotdi."],["Изучая язык, нужно много говорить.","Til oʻrganayotganda koʻp gapirish kerak."]],
[["«ishni tugatib»","закончив работу","заканчивая работу","закончивший работу"],["«musiqa tinglab turib»","слушая музыку","послушав музыку","слушающий музыку"],["СВ ravishdosh qoʻshimchasi","-в","-я","-щий"],["Ravishdosh uchun qaysi shart muhim?","Ikkala harakatni bitta odam bajaradi","Gap qisqa boʻlishi","Faqat oʻtgan zamon"],["«улыбаясь» maʼnosi","jilmayib","jilmaygan","jilmayadi"]]),

L("Toʻsiqsiz gaplar","🧱","хотя, несмотря на, зато",`
<table><tr><td class="ru">хотя</td><td>garchi… boʻlsa ham</td></tr>
<tr><td class="ru">несмотря на + В.</td><td>…ga qaramay</td></tr>
<tr><td class="ru">несмотря на то что</td><td>…ganiga qaramay</td></tr>
<tr><td class="ru">всё равно</td><td>baribir</td></tr>
<tr><td class="ru">тем не менее</td><td>shunga qaramay</td></tr>
<tr><td class="ru">зато</td><td>buning oʻrniga, lekin</td></tr></table>
<div class="rule"><span class="ru">Хотя было холодно, мы пошли гулять.</span> — Sovuq boʻlsa ham sayrga chiqdik.<br><span class="ru">Несмотря на дождь, матч состоялся.</span> — Yomgʻirga qaramay oʻyin boʻlib oʻtdi.</div>
<div class="tip">💡 <span class="ru">Дорого, зато качественно.</span> — Qimmat, lekin sifatli. (<span class="ru">зато</span> — kamchilikni yaxshi tomon bilan «qoplash».)</div>`,
[["Хотя я устал, я закончил работу.","Charchagan boʻlsam ham ishni tugatdim."],["Несмотря на погоду, мы поехали за город.","Ob-havoga qaramay shahar tashqarisiga chiqdik."],["Он болел, но всё равно пришёл.","U kasal edi, lekin baribir keldi."],["Квартира маленькая, зато в центре.","Kvartira kichik, buning oʻrniga markazda."],["Было трудно. Тем не менее, мы справились.","Qiyin edi. Shunga qaramay, uddaladik."]],
[["«garchi… boʻlsa ham»","хотя","потому что","если"],["«Yomgʻirga qaramay»","Несмотря на дождь","Из-за дождя","Благодаря дождю"],["«зато» maʼnosi","buning oʻrniga, lekin","chunki","agar"],["«всё равно» maʼnosi","baribir","hammasi teng","hamma joyda"],["«несмотря на» qaysi kelishik bilan?","Винительный","Родительный","Дательный"]]),

L("«Который» kelishiklarda","🧩","которого, которому, с которым…",`
<p><span class="ru">который</span> jinsi va soni bilan <b>oldingi otga</b>, kelishigi bilan esa <b>ergash gapdagi vazifasiga</b> moslashadi:</p>
<table><tr><th>Kelishik</th><th>Misol</th><th>Oʻzbekcha</th></tr>
<tr><td>И.</td><td class="ru">друг, который живёт…</td><td>…yashaydigan doʻst</td></tr>
<tr><td>Р.</td><td class="ru">друг, у которого есть машина</td><td>mashinasi bor doʻst</td></tr>
<tr><td>Д.</td><td class="ru">друг, которому я позвонил</td><td>men qoʻngʻiroq qilgan doʻst</td></tr>
<tr><td>В.</td><td class="ru">друг, которого я жду</td><td>men kutayotgan doʻst</td></tr>
<tr><td>Т.</td><td class="ru">друг, с которым я работаю</td><td>men bilan ishlaydigan doʻst</td></tr>
<tr><td>П.</td><td class="ru">друг, о котором я говорил</td><td>men aytgan doʻst</td></tr></table>
<div class="tip">💡 Ayol: <span class="ru">которая, которой, которую</span>. Koʻplik: <span class="ru">которые, которых, которым, которыми</span>.</div>`,
[["Это девушка, которую я люблю.","Bu men sevgan qiz."],["Вот дом, в котором я родился.","Mana men tugʻilgan uy."],["Человек, с которым я говорил, — врач.","Men gaplashgan odam — shifokor."],["Книга, о которой ты рассказывал, очень интересная.","Sen aytgan kitob juda qiziqarli."],["У меня есть друг, у которого три сына.","Uchta oʻgʻli bor doʻstim bor."]],
[["«Men kutayotgan doʻst» → друг, ___ я жду","которого","который","которому"],["«Men gaplashgan qiz» → девушка, с ___ я говорил","которой","которая","которую"],["«Men tugʻilgan uy» → дом, в ___ я родился","котором","который","которого"],["«Men sevgan qiz» → девушка, ___ я люблю","которую","которая","которой"],["Kelishik nimaga qarab tanlanadi?","Ergash gapdagi vazifasiga","Oldingi otning kelishigiga","Hech nimaga"]]),

L("Rasmiy uslub","🖋","Xat, ariza, elektron pochta",`
<h3>Rasmiy xat tuzilishi</h3>
<table><tr><td>Murojaat</td><td class="ru">Уважаемый Иван Петрович! / Уважаемая госпожа Иванова!</td></tr>
<tr><td>Maqsad</td><td class="ru">Обращаюсь к вам с просьбой… / Пишу вам в связи с…</td></tr>
<tr><td>Iltimos</td><td class="ru">Прошу вас рассмотреть… / Прошу предоставить…</td></tr>
<tr><td>Yakun</td><td class="ru">Заранее благодарю. / Буду признателен за ответ.</td></tr>
<tr><td>Imzo</td><td class="ru">С уважением, Азиз Каримов</td></tr></table>
<div class="rule"><b>Ariza namunasi:</b><br><span class="ru">Прошу предоставить мне отпуск с 1 по 14 июля по семейным обстоятельствам.</span><br>Oilaviy sabablarga koʻra menga 1–14 iyul kunlari taʼtil berishingizni soʻrayman.</div>
<div class="tip">💡 Rasmiy uslubda doim <b>Вы</b> va otasining ismi bilan murojaat: <span class="ru">Анна Сергеевна</span>.</div>`,
[["Уважаемый Иван Петрович!","Hurmatli Ivan Petrovich!"],["Пишу вам в связи с вашим объявлением.","Sizga eʼloningiz munosabati bilan yozyapman."],["Прошу рассмотреть мою кандидатуру.","Nomzodimni koʻrib chiqishingizni soʻrayman."],["Заранее благодарю за ответ.","Javobingiz uchun oldindan rahmat."],["С уважением, Азиз Каримов.","Hurmat bilan, Aziz Karimov."]],
[["Rasmiy xat qanday boshlanadi?","Уважаемый…!","Привет!","Эй!"],["«Hurmat bilan» (imzo oldidan)","С уважением","Пока","Целую"],["«Заранее благодарю» maʼnosi","Oldindan rahmat","Kech boʻlsa ham rahmat","Rahmat kerak emas"],["«Прошу предоставить отпуск»","Taʼtil berishingizni soʻrayman","Taʼtilga chiqdim","Taʼtil kerak emas"],["Rasmiy murojaatda qanday ism ishlatiladi?","Ism + otasining ismi","Faqat laqab","Faqat familiya kichik harfda"]]),

L("Iboralar va maqollar","🦉","Rus xalq donoligi",`
<h3>Maqollar</h3>
<table><tr><td class="ru">Без труда не выловишь и рыбку из пруда.</td><td>Mehnatsiz rohat yoʻq.</td></tr>
<tr><td class="ru">Тише едешь — дальше будешь.</td><td>Shoshgan qiz erga yolchimas.</td></tr>
<tr><td class="ru">Не имей сто рублей, а имей сто друзей.</td><td>Yuz soʻming boʻlmasin, yuz doʻsting boʻlsin.</td></tr>
<tr><td class="ru">Повторение — мать учения.</td><td>Takrorlash — bilim onasi.</td></tr>
<tr><td class="ru">Лучше поздно, чем никогда.</td><td>Hech qachondan koʻra kech yaxshi.</td></tr>
<tr><td class="ru">Друзья познаются в беде.</td><td>Doʻst boshga ish tushganda bilinadi.</td></tr></table>
<h3>Iboralar</h3>
<table><tr><td class="ru">вешать нос</td><td>ruhan tushmoq</td></tr>
<tr><td class="ru">рукой подать</td><td>juda yaqin</td></tr>
<tr><td class="ru">как по маслу</td><td>muammosiz, silliq</td></tr>
<tr><td class="ru">бить баклуши</td><td>bekorchilik qilmoq</td></tr>
<tr><td class="ru">Ни пуха ни пера! — К чёрту!</td><td>Omad! (imtihon oldidan)</td></tr></table>`,
[["Без труда не выловишь и рыбку из пруда.","Mehnatsiz rohat yoʻq."],["Не вешай нос, всё будет хорошо!","Boshingni egma, hammasi yaxshi boʻladi!"],["До метро рукой подать.","Metrogacha juda yaqin."],["Всё прошло как по маслу.","Hammasi silliq oʻtdi."],["Повторение — мать учения.","Takrorlash — bilim onasi."]],
[["«Повторение — мать учения»","Takrorlash — bilim onasi","Ona — eng yaxshi ustoz","Takrorlash zerikarli"],["«рукой подать»","juda yaqin","qoʻl berish","yordam bermoq"],["«Не вешай нос!»","Ruhan tushma!","Burningni osma!","Uxlama!"],["Imtihon oldidan aytiladi:","Ни пуха ни пера!","Приятного аппетита!","Спокойной ночи!"],["«как по маслу»","muammosiz, silliq","sariyogʻ bilan","sekin-asta"]])
);
LESSON_LV.push("A2","A2","A2","B1","B1","B1","B1","B1","B1","B1","B1","B1","B2","B2","B2","B2","B2","B2");
LEVEL_INFO.B2 = ["💎","B2 — Yuqori oʻrta","Ravon va boy nutq: murakkab grammatika, rasmiy uslub, iboralar"];

DIALOGS.push(
 { t:"Kvartira ijarasi", i:"🏠", lv:"B1", roles:["Siz","Uy egasi"], l:[
  [0,"Здравствуйте! Я звоню по объявлению. Квартира ещё свободна?","Assalomu alaykum! Eʼlon boʻyicha qoʻngʻiroq qilyapman. Kvartira hali boʻshmi?"],
  [1,"Да, свободна. Вы хотите её посмотреть?","Ha, boʻsh. Uni koʻrmoqchimisiz?"],
  [0,"Да. Скажите, пожалуйста, сколько стоит аренда в месяц?","Ha. Ayting-chi, ijara oyiga qancha turadi?"],
  [1,"Сорок тысяч плюс коммунальные услуги.","Qirq ming, kommunal xizmatlar alohida."],
  [0,"А залог нужен?","Garov kerakmi?"],
  [1,"Да, за один месяц. Мебель и техника есть.","Ha, bir oylik. Mebel va texnika bor."],
  [0,"Отлично. Можно посмотреть завтра вечером?","Ajoyib. Ertaga kechqurun koʻrsam boʻladimi?"],
  [1,"Конечно. Приходите в семь, я пришлю адрес.","Albatta. Soat yettida keling, manzilni yuboraman."]]},
 { t:"Bankda", i:"🏦", lv:"B1", roles:["Xodim","Siz"], l:[
  [0,"Добрый день! Чем могу помочь?","Xayrli kun! Qanday yordam bera olaman?"],
  [1,"Я хотел бы открыть счёт и получить карту.","Hisob ochib, karta olmoqchi edim."],
  [0,"Хорошо. Ваш паспорт, пожалуйста. Вы гражданин Узбекистана?","Yaxshi. Pasportingiz, iltimos. Oʻzbekiston fuqarosimisiz?"],
  [1,"Да. У меня есть разрешение на работу.","Ha. Menda ishlashga ruxsatnoma bor."],
  [0,"Отлично. Карта будет готова через три дня.","Ajoyib. Karta uch kundan keyin tayyor boʻladi."],
  [1,"Можно ли переводить деньги в Узбекистан?","Oʻzbekistonga pul oʻtkazsa boʻladimi?"],
  [0,"Да, через приложение. Комиссия — один процент.","Ha, ilova orqali. Komissiya — bir foiz."],
  [1,"Понятно. Спасибо за подробное объяснение!","Tushunarli. Batafsil tushuntirganingiz uchun rahmat!"]]},
 { t:"Doʻstlar bilan reja", i:"🍕", lv:"B1", roles:["Jasur","Siz"], l:[
  [0,"Слушай, что делаешь в субботу?","Qara, shanba kuni nima qilyapsan?"],
  [1,"Вообще-то ничего. А что?","Aslida hech narsa. Nimaydi?"],
  [0,"Давай сходим в боулинг! Ребята тоже пойдут.","Qani, boulingga boraylik! Bolalar ham boradi."],
  [1,"Класс! Во сколько?","Zoʻr! Soat nechada?"],
  [0,"Часов в шесть. Потом можно в пиццерию.","Soat oltilarda. Keyin pitsseriyaga borsa ham boʻladi."],
  [1,"Ладно, договорились. Кстати, Лолу позовём?","Mayli, kelishdik. Aytgancha, Lolani chaqiramizmi?"],
  [0,"Конечно! Я ей напишу.","Albatta! Men unga yozaman."],
  [1,"Супер. Ну давай, до субботы!","Super. Xoʻp, shanbagacha!"]]},
 { t:"Bahs: telefon va bolalar", i:"📱", lv:"B2", roles:["Anna","Siz"], l:[
  [0,"Как ты считаешь, детям нужны смартфоны?","Sen qanday hisoblaysan, bolalarga smartfon kerakmi?"],
  [1,"С одной стороны, это удобно: родители всегда на связи.","Bir tomondan, bu qulay: ota-ona doim aloqada."],
  [1,"С другой стороны, дети слишком много сидят в интернете.","Boshqa tomondan, bolalar internetda juda koʻp oʻtirishadi."],
  [0,"Согласна. Но ведь там много полезного — например, языки.","Roziman. Lekin u yerda foydali narsa ham koʻp — masalan, tillar."],
  [1,"Это правда. Дело в том, что важно контролировать время.","Bu haqiqat. Gap shundaki, vaqtni nazorat qilish muhim."],
  [0,"По-моему, два часа в день — вполне достаточно.","Menimcha, kuniga ikki soat — yetarli."],
  [1,"Я бы так не сказал. Всё зависит от возраста.","Men bunday demagan boʻlardim. Hammasi yoshga bogʻliq."],
  [0,"В итоге мы обе думаем, что главное — баланс.","Xulosa qilib, ikkalamiz ham asosiysi — muvozanat deb oʻylaymiz."]]},
 { t:"Shikoyat", i:"🧾", lv:"B2", roles:["Siz","Menejer"], l:[
  [0,"Извините, могу я поговорить с менеджером?","Kechirasiz, menejer bilan gaplashsam boʻladimi?"],
  [1,"Да, я вас слушаю. Что случилось?","Ha, eshityapman. Nima boʻldi?"],
  [0,"Я заказал костюм неделю назад, но его до сих пор не доставили.","Bir hafta oldin kostyum buyurtma qilgandim, lekin hali ham yetkazishmadi."],
  [1,"Приношу свои извинения. Назовите, пожалуйста, номер заказа.","Uzr soʻrayman. Iltimos, buyurtma raqamini ayting."],
  [0,"Номер четыреста пятнадцать. Мне он нужен к пятнице.","Raqami toʻrt yuz oʻn besh. Menga u jumagacha kerak."],
  [1,"Я проверил: произошла ошибка на складе.","Tekshirdim: omborda xatolik yuz bergan."],
  [1,"Мы доставим его завтра бесплатно и сделаем скидку десять процентов.","Uni ertaga bepul yetkazamiz va oʻn foiz chegirma qilamiz."],
  [0,"Хорошо, спасибо, что решили проблему так быстро.","Yaxshi, muammoni tez hal qilganingiz uchun rahmat."]]}
);

TEXTS.push(
 { t:"Мой первый день в Москве", i:"🚇", lv:"B1", s:[
  ["Когда я впервые приехал в Москву, я почти не говорил по-русски.","Moskvaga birinchi marta kelganimda deyarli ruscha gapira olmasdim."],
  ["В аэропорту я долго не мог понять, где находится выход.","Aeroportda uzoq vaqt chiqish qayerdaligini tushuna olmadim."],
  ["Наконец я спросил у полицейского, и он мне всё объяснил.","Nihoyat politsiyachidan soʻradim va u menga hammasini tushuntirdi."],
  ["Потом я поехал на метро, которое меня просто поразило.","Keyin metroda ketdim, u meni shunchaki hayratda qoldirdi."],
  ["Станции были похожи на музеи: мрамор, люстры, мозаика.","Bekatlar muzeyga oʻxshardi: marmar, qandillar, mozaika."],
  ["Вечером я встретился с двоюродным братом, который живёт здесь уже пять лет.","Kechqurun bu yerda besh yildan beri yashayotgan amakivachcham bilan uchrashdim."],
  ["Он сказал, что сначала всем трудно, но со временем привыкаешь.","U avval hammaga qiyin boʻlishini, lekin vaqt oʻtib koʻnikishini aytdi."],
  ["С тех пор прошёл год, и теперь я свободно говорю по-русски.","Oʻshandan beri bir yil oʻtdi va endi men ruscha erkin gaplashaman."]],
  q:[["Muallifni nima hayratda qoldirdi?","Metro","Aeroport","Restoran"],["Amakivachchasi Moskvada necha yildan beri yashaydi?","5 yil","1 yil","10 yil"],["Hozir muallif qanday gapiradi?","Erkin","Umuman gapirmaydi","Faqat inglizcha"]]},
 { t:"Узбекский плов", i:"🍚", lv:"B1", s:[
  ["Плов — главное блюдо узбекской кухни.","Palov — oʻzbek oshxonasining asosiy taomi."],
  ["Его готовят на свадьбах, праздниках и просто по выходным.","Uni toʻylarda, bayramlarda va oddiy dam olish kunlarida tayyorlashadi."],
  ["Для плова нужны рис, морковь, мясо, лук и масло.","Palov uchun guruch, sabzi, goʻsht, piyoz va yogʻ kerak."],
  ["Сначала в казане жарят мясо с луком.","Avval qozonda goʻsht piyoz bilan qovuriladi."],
  ["Затем добавляют морковь, которую нарезают длинной соломкой.","Keyin uzun somoncha qilib toʻgʻralgan sabzi qoʻshiladi."],
  ["Когда зирвак готов, сверху кладут рис и наливают воду.","Zirvak tayyor boʻlgach, ustidan guruch solinib, suv quyiladi."],
  ["Говорят, что настоящий плов умеет готовить только мужчина.","Aytishlaricha, haqiqiy palovni faqat erkak pishira oladi."],
  ["Хотя это спорно, ясно одно: плов объединяет людей.","Bu bahsli boʻlsa ham, bir narsa aniq: palov odamlarni birlashtiradi."]],
  q:[["Avval nima qovuriladi?","Goʻsht va piyoz","Guruch","Sabzi"],["Sabzi qanday toʻgʻraladi?","Uzun somoncha","Kubik","Halqa"],["Matnga koʻra palov nima qiladi?","Odamlarni birlashtiradi","Faqat bayramda boʻladi","Juda qimmat"]]},
 { t:"Зачем учить языки?", i:"🌍", lv:"B2", s:[
  ["В современном мире знание иностранных языков становится необходимостью.","Zamonaviy dunyoda chet tillarini bilish zaruratga aylanmoqda."],
  ["Во-первых, это открывает новые возможности для карьеры.","Birinchidan, bu martaba uchun yangi imkoniyatlar ochadi."],
  ["Во-вторых, изучая язык, мы лучше понимаем культуру другого народа.","Ikkinchidan, til oʻrganib, biz boshqa xalq madaniyatini yaxshiroq tushunamiz."],
  ["Кроме того, учёные доказали, что изучение языков тренирует память.","Bundan tashqari, olimlar til oʻrganish xotirani mashq qildirishini isbotlashgan."],
  ["Несмотря на это, многие считают, что у них нет способностей к языкам.","Shunga qaramay, koʻpchilik oʻzida tilga qobiliyat yoʻq deb hisoblaydi."],
  ["На самом деле главное — не талант, а регулярность.","Aslida asosiysi — isteʼdod emas, balki muntazamlik."],
  ["Занимаясь по пятнадцать минут каждый день, можно добиться больших результатов.","Har kuni oʻn besh daqiqadan shugʻullanib, katta natijalarga erishish mumkin."],
  ["Таким образом, выучить язык может каждый, кто этого действительно хочет.","Shunday qilib, buni chindan xohlagan har bir kishi til oʻrgana oladi."]],
  q:[["Matnga koʻra asosiysi nima?","Muntazamlik","Isteʼdod","Pul"],["Til oʻrganish nimani mashq qildiradi?","Xotirani","Koʻzni","Ovozni"],["Kuniga necha daqiqa shugʻullanish tavsiya qilinadi?","15","60","5"]]}
);

ACH.push(["b2","💎","B2 darajasi","B2 darslarining hammasi", s => LESSON_LV.every((l, i) => l !== "B2" || s.lessons[i])]);
