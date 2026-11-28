"use strict";
/* Rus tili — maʼlumotlar */
// Alifbo: harf, oʻqilishi, misol, tarjima, turi (same=lotin/oʻzbekcha bilan bir xil, false=aldamchi, new=yangi)
const ABC = [
 ["А а","a","арбуз","tarvuz","same"],["Б б","b","банан","banan","new"],["В в","v","вода","suv","false"],
 ["Г г","g","город","shahar","new"],["Д д","d","дом","uy","new"],["Е е","ye / e","есть","yemoq / bor","same"],
 ["Ё ё","yo","ёж","tipratikan","new"],["Ж ж","j (jurnal)","жук","qoʻngʻiz","new"],["З з","z","зонт","soyabon","new"],
 ["И и","i","игра","oʻyin","new"],["Й й","y (qisqa)","йогурт","yogurt","new"],["К к","k","кошка","mushuk","same"],
 ["Л л","l","лампа","chiroq","new"],["М м","m","мама","ona","same"],["Н н","n","нос","burun","false"],
 ["О о","o","окно","deraza","same"],["П п","p","папа","ota","new"],["Р р","r","рыба","baliq","false"],
 ["С с","s","сок","sharbat","false"],["Т т","t","торт","tort","same"],["У у","u","утро","tong","false"],
 ["Ф ф","f","флаг","bayroq","new"],["Х х","x","хлеб","non","false"],["Ц ц","ts","цветок","gul","new"],
 ["Ч ч","ch","чай","choy","new"],["Ш ш","sh","школа","maktab","new"],["Щ щ","shsh (yumshoq)","щётка","choʻtka","new"],
 ["Ъ ъ","qattiqlik belgisi","подъезд","podyezd","new"],["Ы ы","ы (qattiq i)","сыр","pishloq","new"],
 ["Ь ь","yumshatish belgisi","соль","tuz","new"],["Э э","e","это","bu","new"],["Ю ю","yu","юбка","yubka","new"],
 ["Я я","ya","яблоко","olma","new"]
];

// Lugʻat: "rus|oʻzbek" — kategoriya boʻyicha
const VOCAB_RAW = {
 "👋 Salomlashish":"Привет|Salom;Здравствуйте|Assalomu alaykum (hurmat bilan);Доброе утро|Xayrli tong;Добрый день|Xayrli kun;Добрый вечер|Xayrli kech;Спокойной ночи|Xayrli tun;До свидания|Xayr, salomat boʻling;Пока|Xayr (doʻstona);Спасибо|Rahmat;Пожалуйста|Iltimos / Marhamat;Извините|Kechirasiz;Да|Ha;Нет|Yoʻq;Как дела?|Ishlar qalay?;Хорошо|Yaxshi;Плохо|Yomon;Очень приятно|Tanishganimdan xursandman;Как вас зовут?|Ismingiz nima?;Меня зовут…|Mening ismim…;Добро пожаловать|Xush kelibsiz",
 "👨‍👩‍👧 Oila":"мама|ona;папа|ota;брат|aka / uka;сестра|opa / singil;сын|oʻgʻil;дочь|qiz (farzand);бабушка|buvi;дедушка|bobo;семья|oila;муж|er;жена|xotin;ребёнок|bola;дети|bolalar;друг|doʻst;подруга|dugona;родители|ota-ona;человек|odam, inson;люди|odamlar",
 "🔢 Sonlar":"ноль|nol;один|bir;два|ikki;три|uch;четыре|toʻrt;пять|besh;шесть|olti;семь|yetti;восемь|sakkiz;девять|toʻqqiz;десять|oʻn;одиннадцать|oʻn bir;двадцать|yigirma;тридцать|oʻttiz;сорок|qirq;пятьдесят|ellik;сто|yuz;двести|ikki yuz;тысяча|ming;миллион|million",
 "🎨 Ranglar":"красный|qizil;синий|koʻk (toʻq);голубой|havorang;зелёный|yashil;жёлтый|sariq;белый|oq;чёрный|qora;серый|kulrang;коричневый|jigarrang;оранжевый|toʻq sariq;розовый|pushti;фиолетовый|binafsha",
 "🍞 Ovqat":"хлеб|non;вода|suv;чай|choy;кофе|qahva;молоко|sut;мясо|goʻsht;рыба|baliq;курица|tovuq;яблоко|olma;сахар|shakar;соль|tuz;рис|guruch;суп|shoʻrva;яйцо|tuxum;сыр|pishloq;фрукты|mevalar;овощи|sabzavotlar;картошка|kartoshka;сок|sharbat;масло|yogʻ, sariyogʻ;завтрак|nonushta;обед|tushlik;ужин|kechki ovqat;вкусно|mazali",
 "🏠 Uy":"дом|uy;квартира|kvartira;комната|xona;кухня|oshxona;окно|deraza;дверь|eshik;стол|stol;стул|stul;кровать|karavot;телефон|telefon;книга|kitob;ручка|ruchka;ключ|kalit;сумка|sumka;одежда|kiyim;деньги|pul;вещь|narsa;подарок|sovgʻa",
 "⏰ Vaqt":"день|kun;ночь|tun;утро|tong, ertalab;вечер|kech, kechqurun;неделя|hafta;месяц|oy;год|yil;сегодня|bugun;вчера|kecha;завтра|ertaga;сейчас|hozir;всегда|doim;никогда|hech qachon;час|soat;минута|daqiqa;понедельник|dushanba;вторник|seshanba;среда|chorshanba;четверг|payshanba;пятница|juma;суббота|shanba;воскресенье|yakshanba;зима|qish;весна|bahor;лето|yoz;осень|kuz",
 "🏃 Feʼllar":"быть|boʻlmoq;делать|qilmoq;говорить|gapirmoq;читать|oʻqimoq;писать|yozmoq;знать|bilmoq;хотеть|xohlamoq;любить|sevmoq, yaxshi koʻrmoq;идти|bormoq (piyoda);ехать|bormoq (transportda);есть|yemoq;пить|ichmoq;спать|uxlamoq;работать|ishlamoq;жить|yashamoq;видеть|koʻrmoq;слушать|tinglamoq;понимать|tushunmoq;учить|oʻrganmoq, yodlamoq;покупать|sotib olmoq;давать|bermoq;брать|olmoq;думать|oʻylamoq;ждать|kutmoq;помогать|yordam bermoq;смотреть|qaramoq, tomosha qilmoq;играть|oʻynamoq;открывать|ochmoq;закрывать|yopmoq;мочь|qila olmoq",
 "✨ Sifatlar":"большой|katta;маленький|kichik;хороший|yaxshi;плохой|yomon;новый|yangi;старый|eski, qari;красивый|chiroyli;быстрый|tez;медленный|sekin;горячий|issiq (narsa);холодный|sovuq;дорогой|qimmat / aziz;дешёвый|arzon;лёгкий|oson, yengil;трудный|qiyin;весёлый|quvnoq;грустный|gʻamgin;молодой|yosh;умный|aqlli;длинный|uzun;короткий|qisqa;вкусный|mazali;чистый|toza;интересный|qiziqarli",
 "🏙 Shahar":"город|shahar;улица|koʻcha;магазин|doʻkon;рынок|bozor;больница|kasalxona;аптека|dorixona;школа|maktab;университет|universitet;банк|bank;вокзал|vokzal;аэропорт|aeroport;автобус|avtobus;метро|metro;такси|taksi;машина|mashina;остановка|bekat;гостиница|mehmonxona;ресторан|restoran;парк|park, bogʻ;работа|ish;налево|chapga;направо|oʻngga;прямо|toʻgʻriga;далеко|uzoq;близко|yaqin",
 "🧍 Tana":"голова|bosh;глаз|koʻz;рука|qoʻl;нога|oyoq;сердце|yurak;рот|ogʻiz;нос|burun;ухо|quloq;волосы|soch;зуб|tish;лицо|yuz;спина|orqa;живот|qorin",
 "💼 Kasblar":"врач|shifokor;учитель|oʻqituvchi;студент|talaba;инженер|muhandis;водитель|haydovchi;повар|oshpaz;продавец|sotuvchi;рабочий|ishchi;строитель|quruvchi;программист|dasturchi;полицейский|politsiyachi;юрист|yurist",
 "💬 Iboralar":"Я не понимаю|Men tushunmayapman;Повторите, пожалуйста|Iltimos, takrorlang;Говорите медленнее|Sekinroq gapiring;Сколько стоит?|Qancha turadi?;Где туалет?|Hojatxona qayerda?;Я из Узбекистана|Men Oʻzbekistondanman;Я немного говорю по-русски|Men ozgina ruscha gapiraman;Помогите!|Yordam bering!;Который час?|Soat necha?;Я тебя люблю|Men seni sevaman;Всё хорошо|Hammasi yaxshi;Не за что|Arzimaydi;Можно?|Mumkinmi?;Я хочу пить|Chanqadim;Я голоден|Qornim och;Я устал|Charchadim;Конечно|Albatta;Может быть|Balki;Я согласен|Men roziman;Ничего страшного|Hechqisi yoʻq;Удачи!|Omad!;С днём рождения!|Tugʻilgan kuning bilan!"
};

// Darslar
const L = (t, i, s, body, ex, q) => ({ t, i, s, body, ex, q });
const LESSONS = [
L("Oʻqish qoidalari","🔤","Urgʻu, akanye, jarangsizlanish",`
<p>Rus alifbosida <b>33 ta harf</b> bor. Koʻp soʻzlar yozilganidek oʻqiladi, ammo bir nechta muhim qoidani bilsangiz, talaffuzingiz darhol tabiiy boʻladi.</p>
<h3>1. Urgʻu (ударение)</h3>
<p>Har bir soʻzda bitta boʻgʻin kuchliroq va choʻziqroq aytiladi. Urgʻu yozuvda belgilanmaydi — uni soʻz bilan birga yodlash kerak. Lugʻatlarda urgʻu belgisi bilan beriladi: <span class="ru">молоко́</span>.</p>
<div class="rule"><b>Akanye qoidasi:</b> urgʻusiz <b>О</b> harfi <b>«a»</b> deb oʻqiladi.<br><span class="ru">молоко</span> → [malakó], <span class="ru">хорошо</span> → [xarashó]</div>
<h3>2. Urgʻusiz Е va Я</h3>
<p>Urgʻu tushmagan <b>е</b> va <b>я</b> qisqa <b>«i»</b>ga yaqin aytiladi: <span class="ru">язык</span> → [yizík], <span class="ru">сестра</span> → [sistrá].</p>
<h3>3. Soʻz oxirida jarangsizlanish</h3>
<div class="rule">Soʻz oxiridagi <b>б, в, г, д, ж, з</b> → <b>п, ф, к, т, ш, с</b> boʻlib eshitiladi.<br><span class="ru">хлеб</span> → [xlep], <span class="ru">город</span> → [górat], <span class="ru">друг</span> → [druk]</div>
<h3>4. Ь va Ъ belgilari</h3>
<p><b>Ь</b> (yumshatish belgisi) oʻzi tovush bermaydi, oldingi undoshni yumshoq qiladi: <span class="ru">мать</span>, <span class="ru">соль</span>. <b>Ъ</b> esa undosh va unli orasida kichik toʻxtalish beradi: <span class="ru">подъезд</span>.</p>
<div class="tip">💡 <b>Istisnolar:</b> <span class="ru">что</span> → [shto], <span class="ru">его</span> → [yivó] (bu yerda «г» → «v»).</div>`,
[["молоко","sut","malakó"],["хорошо","yaxshi","xarashó"],["спасибо","rahmat","spasíba"],["хлеб","non","xlep"],["город","shahar","górat"],["что","nima","shto"],["сегодня","bugun","sivódnya"]],
[["«молоко» qanday oʻqiladi?","malakó","moloko","molóko","malako"],["«хлеб» soʻzining oxiri qanday eshitiladi?","xlep","xleb","xlev"],["«что» qanday oʻqiladi?","shto","chto","cho"],["«Ь» belgisining vazifasi?","Oldingi undoshni yumshatadi","«i» tovushini beradi","Koʻplikni bildiradi"],["Rus alifbosida nechta harf bor?","33","32","29","26"]]),

L("Salomlashish va tanishish","👋","Ты va Вы, tanishuv iboralari",`
<p>Rus tilida ikki xil murojaat bor:</p>
<div class="rule"><b>Вы</b> — hurmat bilan (notanishlar, kattalar, oʻqituvchi, rahbar).<br><b>Ты</b> — samimiy (doʻstlar, oila, bolalar, tengdoshlar).</div>
<table><tr><th>Rasmiy</th><th>Samimiy</th><th>Maʼnosi</th></tr>
<tr><td class="ru">Здравствуйте</td><td class="ru">Привет</td><td>Salom</td></tr>
<tr><td class="ru">До свидания</td><td class="ru">Пока</td><td>Xayr</td></tr>
<tr><td class="ru">Как у вас дела?</td><td class="ru">Как дела?</td><td>Ishlar qalay?</td></tr>
<tr><td class="ru">Как вас зовут?</td><td class="ru">Как тебя зовут?</td><td>Ismingiz nima?</td></tr></table>
<div class="tip">💡 «Меня зовут Азиз» soʻzma-soʻz — «Meni Aziz deb chaqirishadi». Ism aytishning eng tabiiy usuli shu.</div>`,
[["Здравствуйте! Меня зовут Азиз.","Assalomu alaykum! Mening ismim Aziz."],["Как вас зовут?","Ismingiz nima?"],["Очень приятно!","Tanishganimdan xursandman!"],["Как дела? — Хорошо, спасибо. А у тебя?","Ishlar qalay? — Yaxshi, rahmat. Oʻzingdachi?"],["Откуда вы? — Я из Узбекистана.","Qayerdansiz? — Men Oʻzbekistondanman."],["Сколько вам лет? — Мне двадцать лет.","Yoshingiz nechada? — Men yigirma yoshdaman."],["До встречи!","Koʻrishguncha!"]],
[["Oʻqituvchi bilan qanday salomlashasiz?","Здравствуйте","Привет","Пока"],["«Пока» maʼnosi?","Xayr (doʻstona)","Salom","Rahmat"],["«Меня зовут…» maʼnosi?","Mening ismim…","Men bilaman…","Men chaqiraman…"],["«Qayerdansiz?» ruschasi?","Откуда вы?","Где вы?","Кто вы?"],["«Очень приятно» qachon aytiladi?","Tanishganda","Xayrlashganda","Kechirim soʻraganda"]]),

L("Olmoshlar va «boʻlmoq»","🙋","я, ты, он… va bogʻlamasiz gaplar",`
<table><tr><th>Rus</th><th>Oʻzbek</th><th>Rus</th><th>Oʻzbek</th></tr>
<tr><td class="ru">я</td><td>men</td><td class="ru">мы</td><td>biz</td></tr>
<tr><td class="ru">ты</td><td>sen</td><td class="ru">вы</td><td>siz / sizlar</td></tr>
<tr><td class="ru">он</td><td>u (erkak)</td><td class="ru">они</td><td>ular</td></tr>
<tr><td class="ru">она</td><td>u (ayol)</td><td></td><td></td></tr>
<tr><td class="ru">оно</td><td>u (oʻrta jins)</td><td></td><td></td></tr></table>
<div class="rule"><b>Eng oson qoida:</b> hozirgi zamonda «быть» (boʻlmoq) feʼli tushib qoladi!<br><span class="ru">Я студент.</span> = Men talabaman. (soʻzma-soʻz: «Men talaba».)</div>
<h3>Savol qanday tuziladi?</h3>
<p>Oʻzbekchadagi <b>-mi</b> qoʻshimchasi oʻrniga <b>ovoz ohangi</b> koʻtariladi: <span class="ru">Ты студент?</span> — «Sen talabamisan?»</p>
<div class="tip">💡 <span class="ru">Это</span> — «bu». <span class="ru">Это мой дом.</span> — Bu mening uyim. <span class="ru">Кто это?</span> — Bu kim? <span class="ru">Что это?</span> — Bu nima?</div>`,
[["Я студент.","Men talabaman."],["Ты врач?","Sen shifokormisan?"],["Он учитель.","U oʻqituvchi."],["Она дома.","U uyda."],["Мы друзья.","Biz doʻstmiz."],["Кто это? — Это мой брат.","Bu kim? — Bu mening akam."],["Что это? — Это книга.","Bu nima? — Bu kitob."]],
[["«Biz» ruschasi?","мы","вы","они","я"],["«Я студент» tarjimasi?","Men talabaman","Men talaba edim","Men talaba boʻlaman"],["Hurmat bilan «Siz»?","вы","ты","они"],["«она» kimni bildiradi?","Ayolni","Erkakni","Narsani"],["Rus tilida «-mi» savol qoʻshimchasi oʻrniga nima ishlatiladi?","Ovoz ohangi","Har doim «ли»","Soʻz tartibi teskari"]]),

L("Otlarning jinsi","⚥","Erkak, ayol va oʻrta jins",`
<p>Oʻzbek tilida jins yoʻq, rus tilida esa <b>har bir ot</b> uch jinsdan biriga kiradi. Jinsni soʻz <b>oxiridan</b> aniqlash mumkin:</p>
<table><tr><th>Jins</th><th>Oxiri</th><th>Misollar</th></tr>
<tr><td>Erkak (он)</td><td>undosh, -й</td><td class="ru">дом, стол, музей</td></tr>
<tr><td>Ayol (она)</td><td>-а, -я</td><td class="ru">мама, книга, неделя</td></tr>
<tr><td>Oʻrta (оно)</td><td>-о, -е</td><td class="ru">окно, море, молоко</td></tr></table>
<div class="warn">⚠️ <b>-ь</b> bilan tugagan soʻzlar ham erkak (<span class="ru">день</span>), ham ayol (<span class="ru">дверь, соль</span>) boʻlishi mumkin — ularni yodlang.</div>
<div class="tip">💡 Maʼnosi boʻyicha erkak: <span class="ru">папа, дедушка, мужчина</span> (-а bilan tugasa ham — он!). <span class="ru">кофе</span> ham erkak jinsda.</div>
<p>Otni olmosh bilan almashtirish: <span class="ru">Где стол? — Вот он.</span> <span class="ru">Где книга? — Вот она.</span> <span class="ru">Где окно? — Вот оно.</span></p>`,
[["Где стол? — Вот он.","Stol qayerda? — Mana u."],["Где книга? — Вот она.","Kitob qayerda? — Mana u."],["Где окно? — Вот оно.","Deraza qayerda? — Mana u."],["Это мой папа. Он врач.","Bu mening dadam. U shifokor."],["Это море. Оно большое.","Bu dengiz. U katta."]],
[["«книга» qaysi jinsda?","Ayol","Erkak","Oʻrta"],["«окно» qaysi jinsda?","Oʻrta","Ayol","Erkak"],["«стол» qaysi jinsda?","Erkak","Ayol","Oʻrta"],["«папа» qaysi jinsda?","Erkak","Ayol","Oʻrta"],["«море» qaysi jinsda?","Oʻrta","Erkak","Ayol"],["«Где машина? — Вот ___.»","она","он","оно"]]),

L("Koʻplik","👥","-ы, -и, -а, -я va istisnolar",`
<table><tr><th>Qoida</th><th>Birlik → Koʻplik</th></tr>
<tr><td>Undosh → <b>+ы</b></td><td class="ru">стол → столы</td></tr>
<tr><td>-а → <b>-ы</b></td><td class="ru">мама → мамы</td></tr>
<tr><td>-й, -я, -ь → <b>-и</b></td><td class="ru">музей → музеи, неделя → недели</td></tr>
<tr><td>-о → <b>-а</b></td><td class="ru">окно → окна</td></tr>
<tr><td>-е → <b>-я</b></td><td class="ru">море → моря</td></tr></table>
<div class="rule"><b>Imlo qoidasi:</b> <b>г, к, х, ж, ш, ч, щ</b> dan keyin hech qachon «ы» yozilmaydi — «и» yoziladi: <span class="ru">книга → книги</span>, <span class="ru">нож → ножи</span>.</div>
<h3>Notekis koʻpliklar (yodlang!)</h3>
<table><tr><td class="ru">человек → люди</td><td>odam → odamlar</td></tr>
<tr><td class="ru">ребёнок → дети</td><td>bola → bolalar</td></tr>
<tr><td class="ru">друг → друзья</td><td>doʻst → doʻstlar</td></tr>
<tr><td class="ru">брат → братья</td><td>aka → akalar</td></tr>
<tr><td class="ru">дом → дома</td><td>uy → uylar</td></tr>
<tr><td class="ru">город → города</td><td>shahar → shaharlar</td></tr></table>`,
[["один стол — два стола — много столов","bitta stol — ikkita stol — koʻp stol"],["Это мои книги.","Bular mening kitoblarim."],["Мои друзья живут в Ташкенте.","Doʻstlarim Toshkentda yashaydi."],["Дети играют.","Bolalar oʻynayapti."]],
[["«книга» koʻpligi?","книги","книгы","книга"],["«окно» koʻpligi?","окна","окны","окни"],["«человек» koʻpligi?","люди","человеки","человеков"],["«ребёнок» koʻpligi?","дети","ребёнки","ребята"],["«стол» koʻpligi?","столы","столи","стола"]]),

L("Sonlar va yosh","🔢","0 dan 1000 gacha, «Мне 20 лет»",`
<table><tr><td class="ru">1 один</td><td class="ru">6 шесть</td><td class="ru">11 одиннадцать</td></tr>
<tr><td class="ru">2 два</td><td class="ru">7 семь</td><td class="ru">12 двенадцать</td></tr>
<tr><td class="ru">3 три</td><td class="ru">8 восемь</td><td class="ru">15 пятнадцать</td></tr>
<tr><td class="ru">4 четыре</td><td class="ru">9 девять</td><td class="ru">20 двадцать</td></tr>
<tr><td class="ru">5 пять</td><td class="ru">10 десять</td><td class="ru">30 тридцать</td></tr>
<tr><td class="ru">40 сорок</td><td class="ru">50 пятьдесят</td><td class="ru">90 девяносто</td></tr>
<tr><td class="ru">100 сто</td><td class="ru">200 двести</td><td class="ru">1000 тысяча</td></tr></table>
<p>Murakkab sonlar oʻzbekchadagidek tuziladi: <span class="ru">двадцать пять</span> = yigirma besh, <span class="ru">сто тридцать два</span> = bir yuz oʻttiz ikki.</p>
<div class="rule"><b>Son + ot qoidasi:</b><br>1 → <span class="ru">год, рубль</span><br>2, 3, 4 → <span class="ru">года, рубля</span><br>5–20 → <span class="ru">лет, рублей</span><br>(21 yana birlikdek: <span class="ru">двадцать один год</span>)</div>
<div class="tip">💡 Yosh soʻrash: <span class="ru">Сколько тебе лет?</span> — <span class="ru">Мне восемнадцать лет.</span> (soʻzma-soʻz: «Menga 18 yil»)</div>`,
[["Сколько тебе лет?","Necha yoshdasan?"],["Мне двадцать пять лет.","Men 25 yoshdaman."],["Это стоит сто рублей.","Bu yuz rubl turadi."],["У меня два брата.","Mening ikkita akam bor."],["Мой номер телефона…","Mening telefon raqamim…"]],
[["«40» ruschasi?","сорок","четыресят","четырдцать"],["«7» ruschasi?","семь","шесть","восемь"],["«Men 5 yoshdaman»","Мне пять лет","Мне пять года","Я пять год"],["«2 yil»","два года","два лет","два год"],["«сто» nechaga teng?","100","1000","10"]]),

L("Hozirgi zamon feʼllari","🏃","I va II tuslanish",`
<p>Rus feʼllari shaxsga qarab oʻzgaradi — xuddi oʻzbekchadagi <i>-man, -san, -di</i> kabi. Ikki asosiy tur bor:</p>
<h3>I tuslanish (-ать, -ять): читать — oʻqimoq</h3>
<table><tr><td class="ru">я читаю</td><td>men oʻqiyman</td></tr><tr><td class="ru">ты читаешь</td><td>sen oʻqiysan</td></tr><tr><td class="ru">он/она читает</td><td>u oʻqiydi</td></tr><tr><td class="ru">мы читаем</td><td>biz oʻqiymiz</td></tr><tr><td class="ru">вы читаете</td><td>siz oʻqiysiz</td></tr><tr><td class="ru">они читают</td><td>ular oʻqiydi</td></tr></table>
<h3>II tuslanish (-ить): говорить — gapirmoq</h3>
<table><tr><td class="ru">я говорю</td><td class="ru">мы говорим</td></tr><tr><td class="ru">ты говоришь</td><td class="ru">вы говорите</td></tr><tr><td class="ru">он говорит</td><td class="ru">они говорят</td></tr></table>
<div class="rule"><b>Yodlash siri:</b> I: <b>-ю, -ешь, -ет, -ем, -ете, -ют</b> · II: <b>-ю, -ишь, -ит, -им, -ите, -ят</b></div>
<h3>Muhim notekis feʼllar</h3>
<table><tr><td class="ru">хотеть</td><td>хочу, хочешь, хочет, хотим, хотите, хотят</td></tr>
<tr><td class="ru">есть</td><td>ем, ешь, ест, едим, едите, едят</td></tr>
<tr><td class="ru">идти</td><td>иду, идёшь, идёт, идём, идёте, идут</td></tr>
<tr><td class="ru">жить</td><td>живу, живёшь, живёт, живём, живёте, живут</td></tr>
<tr><td class="ru">мочь</td><td>могу, можешь, может, можем, можете, могут</td></tr></table>
<div class="tip">💡 Rus tilida «oʻqiyman» va «oʻqiyapman» bitta shakl: <span class="ru">я читаю</span>.</div>`,
[["Я читаю книгу.","Men kitob oʻqiyapman."],["Ты говоришь по-русски?","Sen ruscha gapirasanmi?"],["Мы живём в Самарканде.","Biz Samarqandda yashaymiz."],["Я хочу чай.","Men choy xohlayman."],["Они работают в банке.","Ular bankda ishlaydi."],["Я не понимаю.","Men tushunmayapman."]],
[["«Men oʻqiyapman»","я читаю","я читает","я читать"],["«ular gapiradi»","они говорят","они говорит","они говорим"],["ты ___ (хотеть)","хочешь","хотишь","хочет"],["Мы ___ по-русски.","говорим","говорят","говоришь"],["я ___ (жить)","живу","жию","живёт"],["«Siz ishlaysiz»","вы работаете","вы работаем","вы работают"]]),

L("Egalik olmoshlari","🔑","мой, моя, моё, мои",`
<p>«Mening» soʻzi otning jinsiga moslashadi:</p>
<table><tr><th></th><th>Erkak</th><th>Ayol</th><th>Oʻrta</th><th>Koʻplik</th></tr>
<tr><td>mening</td><td class="ru">мой</td><td class="ru">моя</td><td class="ru">моё</td><td class="ru">мои</td></tr>
<tr><td>sening</td><td class="ru">твой</td><td class="ru">твоя</td><td class="ru">твоё</td><td class="ru">твои</td></tr>
<tr><td>bizning</td><td class="ru">наш</td><td class="ru">наша</td><td class="ru">наше</td><td class="ru">наши</td></tr>
<tr><td>sizning</td><td class="ru">ваш</td><td class="ru">ваша</td><td class="ru">ваше</td><td class="ru">ваши</td></tr></table>
<div class="rule"><b>Oʻzgarmaydiganlar:</b> <span class="ru">его</span> (uning — erkak), <span class="ru">её</span> (uning — ayol), <span class="ru">их</span> (ularning). Ular hech qachon oʻzgarmaydi!</div>
<div class="tip">💡 «Kimning?» — <span class="ru">Чей? Чья? Чьё? Чьи?</span> — <span class="ru">Чья это сумка? — Это моя сумка.</span></div>`,
[["мой брат, моя мама, моё окно, мои друзья","akam, onam, derazam, doʻstlarim"],["Это наш дом.","Bu bizning uyimiz."],["Его машина новая.","Uning (yigitning) mashinasi yangi."],["Её зовут Мадина.","Uning (qizning) ismi Madina."],["Чей это телефон? — Мой.","Bu kimning telefoni? — Meniki."]],
[["___ мама (mening)","моя","мой","моё"],["___ друзья (mening)","мои","мой","моя"],["___ окно (bizning)","наше","наш","наша"],["«uning (ayol)» ruscha?","её","его","их"],["___ дом (sizning)","ваш","ваша","ваше"]]),

L("Savol soʻzlari","❓","кто, что, где, когда…",`
<table><tr><td class="ru">кто?</td><td>kim?</td><td class="ru">что?</td><td>nima?</td></tr>
<tr><td class="ru">где?</td><td>qayerda?</td><td class="ru">куда?</td><td>qayerga?</td></tr>
<tr><td class="ru">откуда?</td><td>qayerdan?</td><td class="ru">когда?</td><td>qachon?</td></tr>
<tr><td class="ru">почему?</td><td>nega?</td><td class="ru">зачем?</td><td>nima uchun?</td></tr>
<tr><td class="ru">как?</td><td>qanday?</td><td class="ru">сколько?</td><td>qancha?</td></tr>
<tr><td class="ru">какой?</td><td>qanaqa?</td><td class="ru">чей?</td><td>kimning?</td></tr></table>
<div class="rule"><b>Где ↔ Куда:</b> <span class="ru">Где ты?</span> — Qayerdasan? (joy) · <span class="ru">Куда ты идёшь?</span> — Qayerga ketyapsan? (yoʻnalish)</div>
<div class="tip">💡 Javob «chunki» — <span class="ru">потому что</span>: <span class="ru">Почему ты дома? — Потому что я болею.</span></div>`,
[["Кто это?","Bu kim?"],["Где ты живёшь?","Qayerda yashaysan?"],["Куда ты идёшь?","Qayerga ketyapsan?"],["Когда ты придёшь?","Qachon kelasan?"],["Почему ты не спишь?","Nega uxlamayapsan?"],["Как тебя зовут?","Isming nima?"],["Сколько это стоит?","Bu qancha turadi?"]],
[["«qayerga?»","куда?","где?","откуда?"],["«nega?»","почему?","когда?","как?"],["«qancha?»","сколько?","какой?","кто?"],["___ ты живёшь? (qayerda)","Где","Куда","Когда"],["«потому что» maʼnosi?","chunki","nega","qachon"]]),

L("Kelishiklar (падежи)","🧩","6 kelishik — oʻzbek tiliga oʻxshash",`
<p>Rus tilida <b>6 ta kelishik</b> bor. Xushxabar: oʻzbek tilida ham kelishiklar bor, shuning uchun mantiq tanish!</p>
<table><tr><th>Kelishik</th><th>Savol</th><th>Oʻzbekcha</th><th>Misol</th></tr>
<tr><td>1. Именительный</td><td>кто? что?</td><td>bosh</td><td class="ru">книга, стол</td></tr>
<tr><td>2. Родительный</td><td>кого? чего?</td><td>-ning / yoʻq</td><td class="ru">книги, стола</td></tr>
<tr><td>3. Дательный</td><td>кому? чему?</td><td>-ga</td><td class="ru">книге, столу</td></tr>
<tr><td>4. Винительный</td><td>кого? что?</td><td>-ni</td><td class="ru">книгу, стол</td></tr>
<tr><td>5. Творительный</td><td>кем? чем?</td><td>bilan</td><td class="ru">книгой, столом</td></tr>
<tr><td>6. Предложный</td><td>о ком? где?</td><td>-da / haqida</td><td class="ru">о книге, на столе</td></tr></table>
<div class="rule"><b>Eng koʻp ishlatiladigan 3 ta qoida:</b><br>
• Joy (-da): <b>в/на + -е</b> → <span class="ru">в Москве, в школе, на работе</span><br>
• Tushum (-ni) ayol jinsda: <b>-а → -у</b> → <span class="ru">Я люблю маму.</span><br>
• «Yoʻq»: <b>нет + Родительный</b> → <span class="ru">У меня нет времени.</span></div>
<div class="tip">💡 Kelishiklarni birdaniga yodlamang. Tayyor iboralarni oʻrganing: <span class="ru">в школе, на работе, с другом, у меня есть</span> — grammatika oʻzi oʻrnashadi.</div>`,
[["Я живу в Ташкенте.","Men Toshkentda yashayman."],["Я читаю книгу.","Men kitobni oʻqiyapman."],["Я звоню маме.","Men onamga qoʻngʻiroq qilyapman."],["Я пишу ручкой.","Men ruchka bilan yozyapman."],["У меня есть брат.","Mening akam bor."],["У меня нет машины.","Mening mashinam yoʻq."],["Мы говорим о работе.","Biz ish haqida gaplashyapmiz."]],
[["«Toshkentda» ruscha?","в Ташкенте","в Ташкент","Ташкентом"],["«Я люблю ___» (мама)","маму","мама","маме"],["«-ga» qaysi kelishik?","Дательный","Родительный","Творительный"],["«У меня нет ___» (время)","времени","время","временем"],["«ruchka bilan»","ручкой","ручку","ручке"]]),

L("Oʻtgan zamon","⏪","-л, -ла, -ло, -ли",`
<p>Oʻtgan zamon — rus tilidagi eng oson zamon! Shaxsga emas, <b>jins va songa</b> qarab oʻzgaradi.</p>
<div class="rule">Infinitivdan <b>-ть</b> ni olib tashlang va qoʻshing:<br><b>-л</b> (erkak) · <b>-ла</b> (ayol) · <b>-ло</b> (oʻrta) · <b>-ли</b> (koʻplik)</div>
<table><tr><td class="ru">читать</td><td class="ru">читал / читала / читали</td></tr>
<tr><td class="ru">говорить</td><td class="ru">говорил / говорила / говорили</td></tr>
<tr><td class="ru">быть</td><td class="ru">был / была / было / были</td></tr></table>
<div class="warn">⚠️ <b>Diqqat:</b> <span class="ru">я</span> va <span class="ru">ты</span> bilan gapiruvchining jinsi muhim! Yigit: <span class="ru">Я читал.</span> Qiz: <span class="ru">Я читала.</span></div>
<h3>Feʼl turi (вид) — qisqacha</h3>
<p><b>Несовершенный</b> — jarayon, takror: <span class="ru">Я читал книгу</span> (oʻqirdim, oʻqiyotgan edim).<br><b>Совершенный</b> — natija, tugallangan: <span class="ru">Я прочитал книгу</span> (oʻqib boʻldim).</p>
<div class="tip">💡 Notekislar: <span class="ru">идти → шёл, шла, шли</span>; <span class="ru">есть → ел, ела</span>; <span class="ru">мочь → мог, могла</span>.</div>`,
[["Вчера я был дома.","Kecha men uyda edim. (yigit)"],["Вчера я была дома.","Kecha men uyda edim. (qiz)"],["Мы смотрели фильм.","Biz film koʻrdik."],["Она купила хлеб.","U non sotib oldi."],["Где ты был?","Qayerda eding?"],["Я уже прочитал эту книгу.","Men bu kitobni allaqachon oʻqib boʻldim."]],
[["Qiz: «Men oʻqidim»","Я читала","Я читал","Я читали"],["«Biz uyda edik»","Мы были дома","Мы был дома","Мы была дома"],["«говорить» — u (erkak) gapirdi","говорил","говорила","говорит"],["«прочитал» nimani bildiradi?","Tugallangan harakat","Davomli jarayon","Kelasi zamon"],["«Они ___ в кино» (быть)","были","был","было"]]),

L("Kelasi zamon","⏩","буду + feʼl",`
<div class="rule"><b>Formula:</b> <span class="ru">быть</span> (kelasi shakl) + infinitiv<br>
<span class="ru">я буду · ты будешь · он будет · мы будем · вы будете · они будут</span></div>
<p><span class="ru">Завтра я буду работать.</span> — Ertaga men ishlayman.<br><span class="ru">Что ты будешь делать?</span> — Nima qilasan?</p>
<h3>Ikkinchi usul — совершенный feʼl</h3>
<p>Tugallangan feʼlni hozirgi zamon shaklida tuslasangiz, u <b>kelasi</b> zamonni bildiradi:</p>
<p><span class="ru">Я прочитаю книгу.</span> — Kitobni oʻqib chiqaman.<br><span class="ru">Я позвоню тебе.</span> — Senga qoʻngʻiroq qilaman.</p>
<div class="tip">💡 Restoranda: <span class="ru">Я буду чай.</span> — «Men choy olaman» (buyurtma berishda juda koʻp ishlatiladi).</div>`,
[["Завтра я буду работать.","Ertaga men ishlayman."],["Что ты будешь делать вечером?","Kechqurun nima qilasan?"],["Мы будем отдыхать.","Biz dam olamiz."],["Я позвоню тебе завтра.","Ertaga senga qoʻngʻiroq qilaman."],["Летом я поеду в Москву.","Yozda Moskvaga boraman."]],
[["«Men ishlayman» (kelasi)","Я буду работать","Я буду работаю","Я был работать"],["они ___ читать","будут","будет","будем"],["«Я позвоню» qaysi zamon?","Kelasi","Hozirgi","Oʻtgan"],["Restoranda «Men choy olaman»","Я буду чай","Я был чай","Я есть чай"],["мы ___ отдыхать","будем","будете","будут"]]),

L("Sifatlar","🎨","новый дом, новая машина",`
<p>Sifat otning jinsi va soniga moslashadi:</p>
<table><tr><th>Jins</th><th>Oxiri</th><th>Misol</th></tr>
<tr><td>Erkak</td><td>-ый / -ий / -ой</td><td class="ru">новый дом</td></tr>
<tr><td>Ayol</td><td>-ая / -яя</td><td class="ru">новая машина</td></tr>
<tr><td>Oʻrta</td><td>-ое / -ее</td><td class="ru">новое окно</td></tr>
<tr><td>Koʻplik</td><td>-ые / -ие</td><td class="ru">новые книги</td></tr></table>
<div class="rule">Savol ham moslashadi: <span class="ru">Какой? Какая? Какое? Какие?</span><br><span class="ru">Какая погода? — Хорошая.</span></div>
<div class="tip">💡 Qiyosiy daraja: <span class="ru">большой → больше</span> (kattaroq), <span class="ru">хороший → лучше</span> (yaxshiroq), <span class="ru">плохой → хуже</span> (yomonroq). Eng: <span class="ru">самый красивый</span> — eng chiroyli.</div>`,
[["Это новый телефон.","Bu yangi telefon."],["Какая красивая девушка!","Qanday chiroyli qiz!"],["Сегодня хорошая погода.","Bugun havo yaxshi."],["Это интересные книги.","Bular qiziqarli kitoblar."],["Ташкент — самый большой город в Узбекистане.","Toshkent — Oʻzbekistondagi eng katta shahar."]],
[["___ машина (yangi)","новая","новый","новое"],["___ окно (katta)","большое","большой","большая"],["___ книги (qiziqarli)","интересные","интересная","интересный"],["«yaxshiroq»","лучше","хорошее","хуже"],["Какая ___? (havo)","погода","дом","окно"]]),

L("Doʻkon va restoranda","🛒","Xarid qilish va buyurtma",`
<h3>Doʻkonda</h3>
<table><tr><td class="ru">Сколько это стоит?</td><td>Bu qancha turadi?</td></tr>
<tr><td class="ru">Дайте, пожалуйста…</td><td>Iltimos, … bering</td></tr>
<tr><td class="ru">У вас есть…?</td><td>Sizda … bormi?</td></tr>
<tr><td class="ru">Это слишком дорого.</td><td>Bu juda qimmat.</td></tr>
<tr><td class="ru">Можно картой?</td><td>Karta bilan mumkinmi?</td></tr>
<tr><td class="ru">Наличными.</td><td>Naqd pulda.</td></tr></table>
<h3>Restoranda</h3>
<table><tr><td class="ru">Можно меню?</td><td>Menyu bera olasizmi?</td></tr>
<tr><td class="ru">Я буду…</td><td>Men … olaman</td></tr>
<tr><td class="ru">Счёт, пожалуйста.</td><td>Hisobni keltiring.</td></tr>
<tr><td class="ru">Очень вкусно!</td><td>Juda mazali!</td></tr></table>
<div class="tip">💡 <span class="ru">Пожалуйста</span> soʻzini koʻp ishlating — u «iltimos» ham, «marhamat» ham, «arzimaydi» ham boʻladi.</div>`,
[["Сколько стоит этот хлеб?","Bu non qancha turadi?"],["Дайте, пожалуйста, два яблока.","Iltimos, ikkita olma bering."],["У вас есть вода?","Sizda suv bormi?"],["Можно меню, пожалуйста?","Menyu bersangiz?"],["Я буду плов и чай.","Men palov va choy olaman."],["Счёт, пожалуйста.","Hisobni keltiring, iltimos."]],
[["«Qancha turadi?»","Сколько стоит?","Где это?","Что это?"],["«Hisobni keltiring»","Счёт, пожалуйста","Меню, пожалуйста","Сдача, пожалуйста"],["«Sizda … bormi?»","У вас есть…?","Вы есть…?","Где у вас…?"],["«дорого» maʼnosi?","qimmat","arzon","mazali"],["«Наличными» maʼnosi?","Naqd pulda","Karta bilan","Qarzga"]]),

L("Shaharda va yoʻlda","🚇","Yoʻl soʻrash, transport",`
<table><tr><td class="ru">Как пройти к метро?</td><td>Metroga qanday borsam boʻladi?</td></tr>
<tr><td class="ru">Где находится…?</td><td>… qayerda joylashgan?</td></tr>
<tr><td class="ru">направо / налево / прямо</td><td>oʻngga / chapga / toʻgʻriga</td></tr>
<tr><td class="ru">Это далеко? — Нет, близко.</td><td>Uzoqmi? — Yoʻq, yaqin.</td></tr>
<tr><td class="ru">Мне нужно в аэропорт.</td><td>Menga aeroportga borish kerak.</td></tr>
<tr><td class="ru">Остановите здесь, пожалуйста.</td><td>Shu yerda toʻxtating.</td></tr></table>
<div class="rule"><b>идти ↔ ехать</b><br><span class="ru">идти</span> — piyoda bormoq · <span class="ru">ехать</span> — transportda bormoq<br><span class="ru">Я иду в магазин.</span> / <span class="ru">Я еду на автобусе.</span></div>
<div class="rule"><b>Куда? (qayerga) ↔ Где? (qayerda)</b><br><span class="ru">Я иду в школу.</span> (-u: tushum) ↔ <span class="ru">Я в школе.</span> (-e: oʻrin)</div>`,
[["Извините, как пройти к метро?","Kechirasiz, metroga qanday borsam boʻladi?"],["Идите прямо, потом направо.","Toʻgʻriga yuring, keyin oʻngga."],["Это далеко? — Нет, пять минут.","Uzoqmi? — Yoʻq, besh daqiqa."],["Я еду на работу на метро.","Men ishga metroda boryapman."],["Где ближайшая остановка?","Eng yaqin bekat qayerda?"]],
[["«chapga»","налево","направо","прямо"],["Transportda bormoq","ехать","идти","ходить"],["«Я иду в ___» (школа)","школу","школе","школа"],["«Uzoqmi?»","Это далеко?","Это близко?","Это где?"],["«остановка» maʼnosi?","bekat","toʻxtash","yoʻl"]]),

L("Vaqt va kun tartibi","⏰","Soat, hafta kunlari",`
<table><tr><td class="ru">Который час?</td><td>Soat necha?</td></tr>
<tr><td class="ru">Сейчас три часа.</td><td>Hozir soat uch.</td></tr>
<tr><td class="ru">В котором часу?</td><td>Soat nechada?</td></tr>
<tr><td class="ru">в семь утра / в восемь вечера</td><td>ertalab soat 7 da / kechki 8 da</td></tr>
<tr><td class="ru">в понедельник</td><td>dushanba kuni</td></tr></table>
<div class="rule"><b>час</b> sonlar bilan: 1 <span class="ru">час</span> · 2–4 <span class="ru">часа</span> · 5–20 <span class="ru">часов</span></div>
<h3>Mening kunim</h3>
<p><span class="ru">Я встаю в семь часов. Я завтракаю и иду на работу. Я работаю до шести. Вечером я отдыхаю, читаю и смотрю фильмы. Я ложусь спать в одиннадцать.</span></p>
<p class="muted">Men soat yettida turaman. Nonushta qilaman va ishga boraman. Oltigacha ishlayman. Kechqurun dam olaman, kitob oʻqiyman va film koʻraman. Soat oʻn birda uxlashga yotaman.</p>`,
[["Который час?","Soat necha?"],["Сейчас пять часов.","Hozir soat besh."],["Я встаю в семь часов.","Men soat yettida turaman."],["В субботу я отдыхаю.","Shanba kuni dam olaman."],["Встретимся в два часа.","Soat ikkida uchrashamiz."]],
[["«Soat necha?»","Который час?","Сколько час?","Где час?"],["«5 soat»","пять часов","пять часа","пять час"],["«dushanba kuni»","в понедельник","в пятницу","в воскресенье"],["«суббота» maʼnosi?","shanba","yakshanba","juma"],["«Я встаю» maʼnosi?","Men turaman","Men yotaman","Men yuraman"]])
];


/* ---------- Qoʻshimcha lugʻat ---------- */
Object.assign(VOCAB_RAW, {
 "🏃 Feʼllar 2":"начинать|boshlamoq;заканчивать|tugatmoq;отвечать|javob bermoq;спрашивать|soʻramoq;звонить|qoʻngʻiroq qilmoq;готовить|ovqat pishirmoq, tayyorlamoq;мыть|yuvmoq;убирать|yigʻishtirmoq;продавать|sotmoq;платить|toʻlamoq;стоить|turmoq (narx);искать|qidirmoq;находить|topmoq;терять|yoʻqotmoq;забывать|unutmoq;помнить|eslamoq, yodda tutmoq;вставать|turmoq (oʻrindan);сидеть|oʻtirmoq;стоять|turmoq (tik);лежать|yotmoq;приходить|kelmoq;уходить|ketmoq;возвращаться|qaytmoq;показывать|koʻrsatmoq;рассказывать|hikoya qilmoq;встречать|kutib olmoq;носить|kiymoq, koʻtarib yurmoq;надеяться|umid qilmoq;верить|ishonmoq;решать|hal qilmoq",
 "👕 Kiyim":"рубашка|koʻylak (erkaklar);платье|koʻylak (ayollar);брюки|shim;джинсы|jinsi shim;юбка|yubka;куртка|kurtka;пальто|palto;шапка|shapka, qalpoq;обувь|oyoq kiyim;ботинки|botinka;кроссовки|krossovka;носки|paypoq;перчатки|qoʻlqop;шарф|sharf;платок|roʻmol;костюм|kostyum;ремень|kamar;очки|koʻzoynak;часы|qoʻl soati;размер|oʻlcham",
 "🐾 Hayvonlar":"собака|it;кошка|mushuk;лошадь|ot (hayvon);корова|sigir;овца|qoʻy;коза|echki;птица|qush;медведь|ayiq;волк|boʻri;лиса|tulki;заяц|quyon;мышь|sichqon;верблюд|tuya;лев|sher;тигр|yoʻlbars;слон|fil;обезьяна|maymun;змея|ilon;петух|xoʻroz;осёл|eshak",
 "🌦 Tabiat":"погода|ob-havo;солнце|quyosh;дождь|yomgʻir;снег|qor;ветер|shamol;облако|bulut;небо|osmon;звезда|yulduz;луна|oy (osmonda);гора|togʻ;река|daryo;озеро|koʻl;море|dengiz;лес|oʻrmon;дерево|daraxt;цветок|gul;трава|oʻt, maysa;земля|yer;тепло|iliq;жарко|issiq (havo);холодно|sovuq (havo);градус|daraja (harorat)",
 "😊 Hissiyotlar":"счастливый|baxtli;рад|xursand;злой|jahldor;грустно|xafa, gʻamgin;скучно|zerikarli;страшно|qoʻrqinchli;любовь|sevgi;радость|quvonch;страх|qoʻrquv;надежда|umid;удивлён|hayron;спокойный|xotirjam;нервничать|asabiylashmoq;волноваться|xavotirlanmoq;смеяться|kulmoq;плакать|yigʻlamoq;улыбаться|jilmaymoq;скучать|sogʻinmoq, zerikmoq",
 "✈️ Sayohat":"путешествие|sayohat;билет|chipta;паспорт|pasport;виза|viza;самолёт|samolyot;поезд|poyezd;чемодан|chamadon;багаж|bagaj;рейс|reys;граница|chegara;турист|sayyoh;карта|xarita / karta;номер|xona (mehmonxonada) / raqam;отпуск|taʼtil;страна|mamlakat;пляж|plyaj;экскурсия|ekskursiya;сувенир|esdalik sovgʻa;отправление|joʻnash;прибытие|yetib kelish",
 "🏥 Salomatlik":"больной|kasal;здоровый|sogʻlom;болеть|kasal boʻlmoq, ogʻrimoq;лекарство|dori;таблетка|tabletka;температура|harorat, isitma;кашель|yoʻtal;насморк|tumov;простуда|shamollash;горло|tomoq;боль|ogʻriq;скорая помощь|tez yordam;рецепт|retsept;здоровье|salomatlik;кровь|qon;укол|ukol",
 "💻 Texnologiya":"компьютер|kompyuter;ноутбук|noutbuk;интернет|internet;сообщение|xabar;письмо|xat;звонок|qoʻngʻiroq;пароль|parol;сайт|sayt;приложение|ilova;зарядка|zaryadlovchi / badantarbiya;экран|ekran;фото|surat;видео|video;скачать|yuklab olmoq;отправить|joʻnatmoq;включить|yoqmoq;выключить|oʻchirmoq",
 "🏫 Taʼlim":"урок|dars;учебник|darslik;тетрадь|daftar;вопрос|savol;ответ|javob;экзамен|imtihon;оценка|baho;слово|soʻz;язык|til;предложение|gap / taklif;ошибка|xato;домашнее задание|uy vazifasi;класс|sinf;доска|doska;знание|bilim;учиться|oʻqimoq (taʼlim olmoq);повторять|takrorlamoq;переводить|tarjima qilmoq;объяснять|tushuntirmoq",
 "⚽ Hordiq":"спорт|sport;футбол|futbol;игра|oʻyin;команда|jamoa;мяч|toʻp;бегать|yugurmoq;плавать|suzmoq;танцевать|raqsga tushmoq;петь|qoʻshiq aytmoq;музыка|musiqa;фильм|film;кино|kino;театр|teatr;хобби|xobbi;отдыхать|dam olmoq;гулять|sayr qilmoq;рисовать|rasm chizmoq;фотографировать|suratga olmoq;победа|gʻalaba",
 "🔗 Kichik soʻzlar":"и|va;а|esa, -chi;но|lekin;или|yoki;потому что|chunki;поэтому|shuning uchun;если|agar;когда|qachon / …ganda;очень|juda;тоже|ham;ещё|yana / hali;уже|allaqachon;только|faqat;всё|hammasi;здесь|bu yerda;там|u yerda;много|koʻp;мало|oz;быстро|tez;медленно|sekin;вместе|birga;потом|keyin;сначала|avval;часто|tez-tez;иногда|baʼzan;обычно|odatda;почти|deyarli"
});

/* ---------- Yangi darslar ---------- */
LESSONS.push(
L("У меня есть — bor / yoʻq","🎒","Egalik: menda bor, menda yoʻq",`
<p>Oʻzbekchadagi «mening … bor» rus tilida <b>у + kim + есть</b> bilan aytiladi (soʻzma-soʻz: «menda bor»).</p>
<table><tr><td class="ru">у меня есть</td><td>menda bor</td><td class="ru">у нас есть</td><td>bizda bor</td></tr>
<tr><td class="ru">у тебя есть</td><td>senda bor</td><td class="ru">у вас есть</td><td>sizda bor</td></tr>
<tr><td class="ru">у него есть</td><td>unda (e) bor</td><td class="ru">у них есть</td><td>ularda bor</td></tr>
<tr><td class="ru">у неё есть</td><td>unda (a) bor</td><td></td><td></td></tr></table>
<div class="rule"><b>«Yoʻq»</b> = <span class="ru">у меня нет</span> + <b>Родительный</b> kelishik:<br><span class="ru">У меня нет машины.</span> · <span class="ru">У меня нет времени.</span> · <span class="ru">У него нет брата.</span></div>
<div class="tip">💡 Qisqa javob: <span class="ru">У вас есть вода? — Да, есть. / Нет, нет.</span> Agar asosiy fikr narsaning sifati boʻlsa, «есть» tushib qoladi: <span class="ru">У меня большая семья.</span></div>`,
[["У меня есть брат и сестра.","Mening akam va opam bor."],["У тебя есть время?","Vaqting bormi?"],["У неё есть собака.","Uning iti bor."],["У нас нет машины.","Bizning mashinamiz yoʻq."],["У вас есть сдача?","Sizda qaytim bormi?"]],
[["«Mening kitobim bor»","У меня есть книга","Я есть книга","Мне есть книга"],["«Vaqting bormi?»","У тебя есть время?","Ты есть время?","Тебе есть время?"],["«У меня нет ___» (машина)","машины","машина","машину"],["«у неё» maʼnosi?","unda (ayolda)","unda (erkakda)","ularda"],["«Bizda yoʻq»","У нас нет","У нас не","Мы нет"]]),

L("Мне нравится — yoqtirish","❤️","Нравится, люблю, мне/тебе",`
<p>«Yoqmoq» feʼli <span class="ru">нравиться</span> xuddi oʻzbekchadagidek ishlaydi: <b>«Menga yoqadi»</b> = <span class="ru">Мне нравится</span>.</p>
<table><tr><td class="ru">мне</td><td>menga</td><td class="ru">нам</td><td>bizga</td></tr>
<tr><td class="ru">тебе</td><td>senga</td><td class="ru">вам</td><td>sizga</td></tr>
<tr><td class="ru">ему / ей</td><td>unga (e / a)</td><td class="ru">им</td><td>ularga</td></tr></table>
<div class="rule">Birlik: <span class="ru">Мне нравится этот город.</span><br>Koʻplik: <span class="ru">Мне нравятся цветы.</span><br>Feʼl bilan: <span class="ru">Мне нравится читать.</span></div>
<div class="tip">💡 <span class="ru">люблю</span> — kuchliroq, doimiy: <span class="ru">Я люблю плов.</span> (Palovni yaxshi koʻraman). Yoqmasa: <span class="ru">Мне не нравится.</span></div>`,
[["Мне нравится Ташкент.","Menga Toshkent yoqadi."],["Тебе нравится эта музыка?","Senga bu musiqa yoqadimi?"],["Ей нравятся цветы.","Unga gullar yoqadi."],["Я люблю читать.","Men kitob oʻqishni yaxshi koʻraman."],["Нам не нравится холод.","Bizga sovuq yoqmaydi."]],
[["«Menga yoqadi»","Мне нравится","Я нравится","Меня нравится"],["«Unga (ayolga) yoqadi»","Ей нравится","Ему нравится","Она нравится"],["«Мне ___ цветы»","нравятся","нравится","нравиться"],["«ularga»","им","их","они"],["«Я люблю читать»","Kitob oʻqishni yaxshi koʻraman","Menga oʻqish yoqmaydi","Men hozir oʻqiyapman"]]),

L("Ob-havo va fasllar","🌦","Погода, жарко, идёт дождь",`
<p><span class="ru">Какая сегодня погода?</span> — Bugun havo qanday?</p>
<table><tr><td class="ru">тепло</td><td>iliq</td><td class="ru">жарко</td><td>issiq</td></tr>
<tr><td class="ru">холодно</td><td>sovuq</td><td class="ru">прохладно</td><td>salqin</td></tr>
<tr><td class="ru">идёт дождь</td><td>yomgʻir yogʻyapti</td><td class="ru">идёт снег</td><td>qor yogʻyapti</td></tr>
<tr><td class="ru">светит солнце</td><td>quyosh charaqlayapti</td><td class="ru">дует ветер</td><td>shamol esyapti</td></tr></table>
<div class="rule"><b>Holat:</b> <span class="ru">Сегодня холодно.</span> Shaxs bilan — <b>Дательный</b>: <span class="ru">Мне холодно</span> (sovqotyapman), <span class="ru">Мне жарко</span> (isib ketdim).</div>
<p>Fasllar: <span class="ru">зимой</span> qishda · <span class="ru">весной</span> bahorda · <span class="ru">летом</span> yozda · <span class="ru">осенью</span> kuzda</p>
<div class="tip">💡 Harorat: <span class="ru">Сегодня плюс двадцать градусов.</span> · <span class="ru">Минус пять.</span></div>`,
[["Какая сегодня погода?","Bugun havo qanday?"],["Сегодня тепло и солнечно.","Bugun iliq va quyoshli."],["Идёт дождь, возьми зонт.","Yomgʻir yogʻyapti, soyabon ol."],["Летом в Ташкенте очень жарко.","Yozda Toshkentda juda issiq."],["Мне холодно.","Men sovqotyapman."]],
[["«Qor yogʻyapti»","Идёт снег","Идёт дождь","Дует ветер"],["«yozda»","летом","зимой","осенью"],["«Men sovqotyapman»","Мне холодно","Я холодно","Я холодный"],["«жарко» maʼnosi?","issiq","sovuq","iliq"],["«осенью» maʼnosi?","kuzda","bahorda","qishda"]]),

L("Sana va oylar","📅","Какое сегодня число?",`
<table><tr><td class="ru">январь</td><td>yanvar</td><td class="ru">июль</td><td>iyul</td></tr>
<tr><td class="ru">февраль</td><td>fevral</td><td class="ru">август</td><td>avgust</td></tr>
<tr><td class="ru">март</td><td>mart</td><td class="ru">сентябрь</td><td>sentabr</td></tr>
<tr><td class="ru">апрель</td><td>aprel</td><td class="ru">октябрь</td><td>oktabr</td></tr>
<tr><td class="ru">май</td><td>may</td><td class="ru">ноябрь</td><td>noyabr</td></tr>
<tr><td class="ru">июнь</td><td>iyun</td><td class="ru">декабрь</td><td>dekabr</td></tr></table>
<p>Tartib sonlar: <span class="ru">первый, второй, третий, четвёртый, пятый, десятый, двадцатый</span></p>
<div class="rule"><b>Sana:</b> tartib son (oʻrta jins) + oy (<b>Родительный</b>):<br><span class="ru">Сегодня пятое мая.</span> — Bugun 5-may.<br><b>Oyda:</b> <span class="ru">в январе, в мае</span> (Предложный)</div>
<div class="tip">💡 <span class="ru">Я родился</span> (yigit) / <span class="ru">Я родилась</span> (qiz) <span class="ru">десятого марта.</span> — Men 10-martda tugʻilganman.</div>`,
[["Какое сегодня число?","Bugun nechanchi sana?"],["Сегодня первое сентября.","Bugun 1-sentabr."],["Я родился в марте.","Men martda tugʻilganman. (yigit)"],["Мой день рождения — десятого июня.","Tugʻilgan kunim — 10-iyun."],["Новый год — первого января.","Yangi yil — 1-yanvarda."]],
[["«yanvarda»","в январе","в январь","январём"],["«birinchi»","первый","один","однин"],["«Bugun 5-may»","Сегодня пятое мая","Сегодня пять май","Сегодня пятый мая"],["Qiz: «Men tugʻilganman»","Я родилась","Я родился","Я родились"],["«июль»","iyul","iyun","avgust"]]),

L("Predloglar","📍","в, на, под, с, из, для, без…",`
<table><tr><td class="ru">в</td><td>ichida, -da / -ga</td><td class="ru">на</td><td>ustida, -da / -ga</td></tr>
<tr><td class="ru">под</td><td>ostida</td><td class="ru">над</td><td>tepasida</td></tr>
<tr><td class="ru">за</td><td>orqasida</td><td class="ru">перед</td><td>oldida</td></tr>
<tr><td class="ru">рядом с</td><td>yonida</td><td class="ru">между</td><td>orasida</td></tr>
<tr><td class="ru">из / с</td><td>-dan</td><td class="ru">к</td><td>(kishi)ga, tomon</td></tr>
<tr><td class="ru">от</td><td>(kishi)dan</td><td class="ru">с</td><td>bilan</td></tr>
<tr><td class="ru">без</td><td>-siz</td><td class="ru">для</td><td>uchun</td></tr>
<tr><td class="ru">у</td><td>yonida, -nikida</td><td class="ru">о</td><td>haqida</td></tr></table>
<div class="rule"><b>в ↔ на:</b> <b>в</b> — yopiq joy (<span class="ru">в школе, в магазине, в городе</span>); <b>на</b> — ochiq joy yoki tadbir (<span class="ru">на улице, на работе, на рынке, на концерте</span>).<br><b>Qayerdan:</b> в → <b>из</b>, на → <b>с</b>: <span class="ru">из школы, с работы</span>.</div>
<div class="tip">💡 Odamga borish — <span class="ru">к</span>: <span class="ru">Я иду к врачу.</span> Odamdan — <span class="ru">от</span>: <span class="ru">Письмо от мамы.</span></div>`,
[["Книга на столе.","Kitob stol ustida."],["Кошка под кроватью.","Mushuk karavot ostida."],["Я пью чай без сахара.","Men choyni shakarsiz ichaman."],["Это подарок для тебя.","Bu sen uchun sovgʻa."],["Я иду к врачу.","Men shifokorga ketyapman."],["Он приехал из Самарканда.","U Samarqanddan keldi."]],
[["«stol ustida»","на столе","в столе","под столом"],["«shakarsiz»","без сахара","для сахара","с сахаром"],["«Ishdan keldim»","Я пришёл с работы","Я пришёл из работы","Я пришёл на работу"],["«sen uchun»","для тебя","к тебе","от тебя"],["«на рынке» maʼnosi?","bozorda","bozorga","bozordan"]]),

L("Mumkin, kerak, majbur","✅","можно, нельзя, нужно, должен",`
<table><tr><td class="ru">можно</td><td>mumkin</td><td class="ru">нельзя</td><td>mumkin emas</td></tr>
<tr><td class="ru">нужно / надо</td><td>kerak</td><td class="ru">должен</td><td>shart, majbur</td></tr>
<tr><td class="ru">могу</td><td>qila olaman</td><td class="ru">умею</td><td>bilaman (koʻnikma)</td></tr></table>
<div class="rule"><b>можно / нельзя / нужно / надо</b> — shaxs <b>Дательный</b>da: <span class="ru">Мне нужно работать. Тебе нельзя курить.</span><br><b>должен</b> — bosh kelishik va jinsga moslashadi: <span class="ru">Я должен (должна) идти. Мы должны…</span></div>
<div class="rule"><b>мочь ↔ уметь:</b> <span class="ru">Я могу плавать</span> — suzishga imkonim bor. <span class="ru">Я умею плавать</span> — suzishni bilaman.</div>
<div class="tip">💡 Xushmuomala soʻrash: <span class="ru">Можно войти?</span> — Kirsam boʻladimi? <span class="ru">Можно вопрос?</span> — Savol bersam maylimi?</div>`,
[["Здесь можно курить?","Bu yerda chekish mumkinmi?"],["Здесь нельзя фотографировать.","Bu yerda suratga olish mumkin emas."],["Мне нужно купить хлеб.","Men non sotib olishim kerak."],["Я должна идти.","Men ketishim kerak. (qiz)"],["Ты умеешь плавать?","Suzishni bilasanmi?"],["Можно войти?","Kirsam boʻladimi?"]],
[["«mumkin emas»","нельзя","нужно","можно"],["«Menga kerak»","Мне нужно","Я нужно","Меня нужно"],["Yigit: «Ketishim kerak»","Я должен идти","Я должна идти","Мне должен идти"],["«Suzishni bilaman»","Я умею плавать","Я знаю плавать","Я могу плаваю"],["«Можно войти?»","Kirsam boʻladimi?","Kirish kerakmi?","Kirmang!"]]),

L("Buyruq mayli","📣","Читайте! Говори! Давайте!",`
<p>Buyruq «ular» shaklidagi asosdan yasaladi:</p>
<div class="rule">Asos unli bilan tugasa → <b>-й(те)</b>: <span class="ru">чита-ют → читай(те)</span><br>Undosh bilan tugasa → <b>-и(те)</b>: <span class="ru">говор-ят → говори(те)</span>, <span class="ru">пиш-ут → пиши(те)</span><br><b>-те</b> — hurmat yoki koʻplik.</div>
<table><tr><td class="ru">слушать</td><td class="ru">слушай / слушайте</td></tr>
<tr><td class="ru">смотреть</td><td class="ru">смотри / смотрите</td></tr>
<tr><td class="ru">идти</td><td class="ru">иди / идите</td></tr>
<tr><td class="ru">есть</td><td class="ru">ешь / ешьте</td></tr>
<tr><td class="ru">помочь</td><td class="ru">помоги / помогите</td></tr>
<tr><td class="ru">сесть</td><td class="ru">садись / садитесь</td></tr></table>
<div class="tip">💡 <span class="ru">Давай(те)</span> + feʼl = «keling…»: <span class="ru">Давайте начнём!</span> Inkor: <span class="ru">Не говори! Не опаздывайте!</span></div>`,
[["Повторите, пожалуйста.","Iltimos, takrorlang."],["Слушайте внимательно!","Diqqat bilan tinglang!"],["Помогите мне, пожалуйста.","Iltimos, menga yordam bering."],["Давай пойдём в кино!","Qani, kinoga boraylik!"],["Не опаздывай!","Kechikma!"],["Садитесь, пожалуйста.","Marhamat, oʻtiring."]],
[["«Oʻqing!» (hurmat)","Читайте!","Читаете!","Читать!"],["«Gapir!» (sen)","Говори!","Говорит!","Говорю!"],["«Keling, boshlaymiz!»","Давайте начнём!","Дайте начнём!","Давать начать!"],["«Kechikma!»","Не опаздывай!","Не опаздываешь!","Нет опаздывай!"],["«Помогите!» maʼnosi?","Yordam bering!","Yordam beraman","Yordam berdi"]]),

L("Qaytma feʼllar (-ся)","🔄","учиться, заниматься, нравиться",`
<p><b>-ся / -сь</b> qoʻshimchali feʼllar harakat oʻziga qaytganini yoki oʻzaro harakatni bildiradi (oʻzbekchadagi <i>-n, -sh, -l</i> ga oʻxshaydi): <span class="ru">мыть</span> yuvmoq → <span class="ru">мыться</span> yuvinmoq.</p>
<div class="rule">Undoshdan keyin <b>-ся</b>, unlidan keyin <b>-сь</b>:<br><span class="ru">я учусь · ты учишься · он учится · мы учимся · вы учитесь · они учатся</span></div>
<table><tr><td class="ru">заниматься</td><td>shugʻullanmoq</td><td class="ru">начинаться</td><td>boshlanmoq</td></tr>
<tr><td class="ru">встречаться</td><td>uchrashmoq</td><td class="ru">заканчиваться</td><td>tugamoq</td></tr>
<tr><td class="ru">одеваться</td><td>kiyinmoq</td><td class="ru">просыпаться</td><td>uygʻonmoq</td></tr>
<tr><td class="ru">улыбаться</td><td>jilmaymoq</td><td class="ru">бояться</td><td>qoʻrqmoq</td></tr></table>
<div class="tip">💡 <span class="ru">Я учу русский язык</span> — rus tilini oʻrganyapman (narsani). <span class="ru">Я учусь в университете</span> — universitetda oʻqiyman.</div>`,
[["Я учусь в университете.","Men universitetda oʻqiyman."],["Урок начинается в девять.","Dars soat toʻqqizda boshlanadi."],["Он занимается спортом.","U sport bilan shugʻullanadi."],["Мы встретимся завтра.","Ertaga uchrashamiz."],["Я просыпаюсь в семь.","Men soat yettida uygʻonaman."]],
[["«Я ___ в школе» (oʻqiyman)","учусь","учу","учится"],["«Урок ___ в 9»","начинается","начинает","начинаюсь"],["«вы ___» (заниматься)","занимаетесь","занимаетеся","занимаетес"],["«Я учу русский язык»","Rus tilini oʻrganyapman","Rus tilida oʻqiyman","Ruschani oʻrgataman"],["«бояться» maʼnosi?","qoʻrqmoq","jilmaymoq","uygʻonmoq"]]),

L("Shifokorda","🏥","У меня болит…",`
<table><tr><td class="ru">Что у вас болит?</td><td>Qayeringiz ogʻriyapti?</td></tr>
<tr><td class="ru">У меня болит голова.</td><td>Boshim ogʻriyapti.</td></tr>
<tr><td class="ru">У меня болит живот / зуб / горло.</td><td>Qornim / tishim / tomogʻim ogʻriyapti.</td></tr>
<tr><td class="ru">У меня температура.</td><td>Isitmam bor.</td></tr>
<tr><td class="ru">Я простудился (простудилась).</td><td>Shamollab qoldim.</td></tr>
<tr><td class="ru">Мне плохо.</td><td>Ahvolim yomon.</td></tr>
<tr><td class="ru">Вызовите скорую!</td><td>Tez yordam chaqiring!</td></tr></table>
<div class="rule"><b>«Mening … ogʻriyapti»</b> = <span class="ru">У меня болит</span> + bosh kelishik. Koʻplikda — <span class="ru">болят</span>: <span class="ru">У меня болят ноги.</span></div>
<div class="tip">💡 Dorixonada: <span class="ru">Дайте что-нибудь от головной боли.</span> — Bosh ogʻrigʻiga biror dori bering. <span class="ru">Принимайте три раза в день.</span> — Kuniga uch mahal iching.</div>`,
[["Что у вас болит?","Qayeringiz ogʻriyapti?"],["У меня болит голова.","Boshim ogʻriyapti."],["У меня высокая температура.","Isitmam baland."],["Мне нужен врач.","Menga shifokor kerak."],["Где ближайшая аптека?","Eng yaqin dorixona qayerda?"]],
[["«Boshim ogʻriyapti»","У меня болит голова","Я болит голова","Мне болит голова"],["«Oyoqlarim ogʻriyapti»","У меня болят ноги","У меня болит ноги","У меня болеют ноги"],["«Tez yordam chaqiring!»","Вызовите скорую!","Позвоните врач!","Дайте скорую!"],["«аптека»","dorixona","kasalxona","poliklinika"],["«три раза в день»","kuniga uch mahal","uch kunda bir","uch kun davomida"]]),

L("Sayohat va mehmonxona","🧳","Bron, chipta, poyezd",`
<table><tr><td class="ru">Я забронировал номер.</td><td>Men xona bron qilganman.</td></tr>
<tr><td class="ru">Ваш паспорт, пожалуйста.</td><td>Pasportingiz, iltimos.</td></tr>
<tr><td class="ru">Номер на двоих.</td><td>Ikki kishilik xona.</td></tr>
<tr><td class="ru">Во сколько завтрак?</td><td>Nonushta soat nechada?</td></tr>
<tr><td class="ru">Билет до Москвы, пожалуйста.</td><td>Moskvagacha bitta chipta.</td></tr>
<tr><td class="ru">Поезд отправляется в восемь.</td><td>Poyezd sakkizda joʻnaydi.</td></tr>
<tr><td class="ru">Мой рейс задерживается.</td><td>Reysim kechikyapti.</td></tr></table>
<div class="rule"><b>до</b> + Родительный = «…gacha»: <span class="ru">до Москвы, до вокзала</span><br><b>Transport:</b> <span class="ru">на</span> + Предложный: <span class="ru">на поезде, на самолёте, на машине</span></div>
<div class="tip">💡 <span class="ru">туда и обратно</span> — borish-qaytish · <span class="ru">в одну сторону</span> — bir tomonga</div>`,
[["Я забронировал номер на три ночи.","Men uch kechaga xona bron qilganman."],["Сколько стоит билет до Казани?","Qozongacha chipta qancha turadi?"],["Мы летим на самолёте.","Biz samolyotda uchyapmiz."],["Где выход номер пять?","Beshinchi chiqish qayerda?"],["Билет туда и обратно.","Borish-qaytish chiptasi."]],
[["«Moskvagacha»","до Москвы","в Москве","к Москва"],["«poyezdda»","на поезде","в поезд","поездом на"],["«Reysim kechikyapti»","Мой рейс задерживается","Мой рейс опаздываю","Мой рейс улетает"],["«туда и обратно»","borish-qaytish","faqat borish","u yerda va bu yerda"],["«номер на двоих»","ikki kishilik xona","ikkinchi xona","ikki xona"]]),

L("Harakat feʼllari","🚶","идти/ходить, ехать/ездить, при-, у-…",`
<p>Rus tilida «bormoq» bir necha xil. Har biri <b>juftlik</b>:</p>
<table><tr><th>Bir yoʻnalish</th><th>Takroriy</th><th></th></tr>
<tr><td class="ru">идти</td><td class="ru">ходить</td><td>piyoda</td></tr>
<tr><td class="ru">ехать</td><td class="ru">ездить</td><td>transportda</td></tr>
<tr><td class="ru">лететь</td><td class="ru">летать</td><td>uchib</td></tr>
<tr><td class="ru">бежать</td><td class="ru">бегать</td><td>yugurib</td></tr>
<tr><td class="ru">нести</td><td class="ru">носить</td><td>koʻtarib</td></tr></table>
<div class="rule"><b>идти</b> — hozir, bir yoʻnalishda: <span class="ru">Я иду в школу.</span> (hozir ketyapman)<br><b>ходить</b> — har doim, borib-kelish: <span class="ru">Я хожу в школу каждый день.</span> · <span class="ru">Вчера я ходил в кино.</span> (borib keldim)</div>
<h3>Old qoʻshimchalar</h3>
<table><tr><td class="ru">при-</td><td>kelmoq</td><td class="ru">прийти, приехать</td></tr>
<tr><td class="ru">у-</td><td>ketmoq</td><td class="ru">уйти, уехать</td></tr>
<tr><td class="ru">в-</td><td>kirmoq</td><td class="ru">войти, въехать</td></tr>
<tr><td class="ru">вы-</td><td>chiqmoq</td><td class="ru">выйти, выехать</td></tr>
<tr><td class="ru">пере-</td><td>kesib oʻtmoq</td><td class="ru">перейти</td></tr>
<tr><td class="ru">по-</td><td>yoʻlga chiqmoq</td><td class="ru">пойти, поехать</td></tr></table>`,
[["Куда ты идёшь? — В магазин.","Qayerga ketyapsan? — Doʻkonga."],["Я каждый день хожу на работу пешком.","Har kuni ishga piyoda boraman."],["Летом мы ездили в Бухару.","Yozda Buxoroga borib keldik."],["Он уже ушёл.","U allaqachon ketdi."],["Выйдите из машины, пожалуйста.","Iltimos, mashinadan tushing."],["Приходи ко мне в гости!","Menikiga mehmonga kel!"]],
[["«Hozir avtobusda ketyapman»","Я еду на автобусе","Я езжу на автобусе","Я иду на автобусе"],["«Har kuni maktabga boraman»","Я хожу в школу каждый день","Я иду в школу каждый день","Я ехал в школу"],["Piyoda «kelmoq»","прийти","уйти","выйти"],["«U ketdi»","Он ушёл","Он пришёл","Он вошёл"],["«перейти улицу»","koʻchani kesib oʻtmoq","koʻchaga chiqmoq","koʻchaga kirmoq"]]),

L("Feʼl turlari (вид)","⚖️","Несовершенный ↔ совершенный",`
<p>Deyarli har bir rus feʼlining <b>ikki turi</b> bor:</p>
<div class="rule"><b>Несовершенный (НСВ)</b> — jarayon, takror, davomiylik.<br><b>Совершенный (СВ)</b> — natija, bir martalik, tugallangan harakat.</div>
<table><tr><th>НСВ</th><th>СВ</th><th></th></tr>
<tr><td class="ru">делать</td><td class="ru">сделать</td><td>qilmoq</td></tr>
<tr><td class="ru">читать</td><td class="ru">прочитать</td><td>oʻqimoq</td></tr>
<tr><td class="ru">писать</td><td class="ru">написать</td><td>yozmoq</td></tr>
<tr><td class="ru">покупать</td><td class="ru">купить</td><td>sotib olmoq</td></tr>
<tr><td class="ru">говорить</td><td class="ru">сказать</td><td>aytmoq</td></tr>
<tr><td class="ru">брать</td><td class="ru">взять</td><td>olmoq</td></tr>
<tr><td class="ru">давать</td><td class="ru">дать</td><td>bermoq</td></tr>
<tr><td class="ru">звонить</td><td class="ru">позвонить</td><td>qoʻngʻiroq qilmoq</td></tr></table>
<div class="rule"><b>Zamonlar:</b> НСВ — <span class="ru">читаю / читал / буду читать</span>. СВ — hozirgi zamon <b>yoʻq</b>: <span class="ru">прочитал / прочитаю</span> (kelasi).</div>
<div class="tip">💡 Signal soʻzlar: <span class="ru">каждый день, часто, обычно, всегда, долго</span> → НСВ · <span class="ru">уже, наконец, вдруг, сразу</span> → СВ</div>`,
[["Я долго читал эту книгу.","Bu kitobni uzoq oʻqidim."],["Я прочитал её за неделю.","Uni bir haftada oʻqib tugatdim."],["Каждый день я покупаю хлеб.","Har kuni non sotib olaman."],["Сегодня я купил торт.","Bugun tort sotib oldim."],["Я позвоню тебе вечером.","Kechqurun senga qoʻngʻiroq qilaman."]],
[["«говорить» ning СВ juftligi","сказать","говорю","разговаривать"],["«Har kuni non sotib olaman»","Каждый день я покупаю хлеб","Каждый день я куплю хлеб","Каждый день я купил хлеб"],["СВ feʼlning hozirgi shakli nimani bildiradi?","Kelasi zamonni","Hozirgi zamonni","Oʻtgan zamonni"],["«взять» juftligi (НСВ)","брать","взимать","возить"],["«уже, наконец» qaysi tur bilan?","СВ","НСВ","Ikkalasi ham emas"]]),

L("Qiyoslash","📊","больше, лучше, самый…",`
<div class="rule">Qiyosiy daraja: <b>-ее</b>: <span class="ru">быстрый → быстрее, интересный → интереснее, тёплый → теплее</span></div>
<table><tr><td class="ru">хороший → лучше</td><td>yaxshiroq</td><td class="ru">плохой → хуже</td><td>yomonroq</td></tr>
<tr><td class="ru">большой → больше</td><td>kattaroq</td><td class="ru">маленький → меньше</td><td>kichikroq</td></tr>
<tr><td class="ru">дорогой → дороже</td><td>qimmatroq</td><td class="ru">дешёвый → дешевле</td><td>arzonroq</td></tr>
<tr><td class="ru">молодой → моложе</td><td>yoshroq</td><td class="ru">старый → старше</td><td>kattaroq (yosh)</td></tr>
<tr><td class="ru">высокий → выше</td><td>balandroq</td><td class="ru">простой → проще</td><td>osonroq</td></tr></table>
<div class="rule"><b>«…dan»</b> = <span class="ru">чем</span> yoki Родительный: <span class="ru">Москва больше, чем Ташкент.</span> = <span class="ru">Москва больше Ташкента.</span></div>
<div class="tip">💡 Eng: <span class="ru">самый высокий, самая красивая</span>. <span class="ru">Как можно быстрее</span> — imkon qadar tezroq. <span class="ru">Чем больше, тем лучше</span> — qancha koʻp boʻlsa, shuncha yaxshi.</div>`,
[["Мой брат старше меня.","Akam mendan katta."],["Сегодня теплее, чем вчера.","Bugun kechagidan iliqroq."],["Это самый вкусный плов!","Bu eng mazali palov!"],["Говорите громче, пожалуйста.","Iltimos, balandroq gapiring."],["Чем больше, тем лучше.","Qancha koʻp boʻlsa, shuncha yaxshi."]],
[["«yaxshiroq»","лучше","хорошее","хуже"],["«arzonroq»","дешевле","дешёвее","дороже"],["«Akam mendan katta»","Мой брат старше меня","Мой брат старый меня","Мой брат больше я"],["«eng chiroyli» (qiz)","самая красивая","самый красивый","очень красивая"],["«чем» qiyoslashda","…dan","bilan","qachon"]]),

L("Bogʻlovchilar","🔗","и, а, но, потому что, который…",`
<table><tr><td class="ru">и</td><td>va</td><td class="ru">а</td><td>esa (qarama)</td></tr>
<tr><td class="ru">но</td><td>lekin</td><td class="ru">или</td><td>yoki</td></tr>
<tr><td class="ru">потому что</td><td>chunki</td><td class="ru">поэтому</td><td>shuning uchun</td></tr>
<tr><td class="ru">что</td><td>…ki, …ligini</td><td class="ru">чтобы</td><td>…ish uchun</td></tr>
<tr><td class="ru">если</td><td>agar</td><td class="ru">когда</td><td>…ganda</td></tr></table>
<div class="rule"><b>который</b> («…gan») jinsga moslashadi:<br><span class="ru">Это друг, который живёт в Москве.</span><br><span class="ru">Это девушка, которая поёт.</span><br><span class="ru">Это книга, которую я читаю.</span></div>
<div class="tip">💡 <span class="ru">чтобы</span> + infinitiv: <span class="ru">Я учу русский, чтобы работать в Москве.</span> Boshqa shaxs: <span class="ru">Я хочу, чтобы ты пришёл.</span></div>`,
[["Я дома, а брат на работе.","Men uydaman, akam esa ishda."],["Я устал, поэтому иду спать.","Charchadim, shuning uchun uxlagani ketyapman."],["Я знаю, что ты прав.","Bilaman, sen haqsan."],["Если будет время, я позвоню.","Vaqtim boʻlsa, qoʻngʻiroq qilaman."],["Когда я был маленьким, я жил в Фергане.","Kichikligimda Fargʻonada yashaganman."],["Это человек, который мне помог.","Bu menga yordam bergan odam."]],
[["«shuning uchun»","поэтому","потому что","почему"],["«agar»","если","когда","чтобы"],["«Это книга, ___ я читаю»","которую","который","которая"],["«…ish uchun»","чтобы","что","потому что"],["«а» qachon ishlatiladi?","Qarama-qarshi qiyoslashda","Faqat sanashda","Faqat savolda"]]),

L("Shart mayli (бы)","💭","Если бы…, я бы…",`
<div class="rule"><b>бы</b> + oʻtgan zamon shakli = «…gan boʻlardim / …ardim»<br><span class="ru">Если бы у меня были деньги, я бы купил машину.</span><br>Pulim boʻlganida, mashina sotib olardim.</div>
<h3>Xushmuomala soʻrovlar</h3>
<p><span class="ru">Я бы хотел(а)…</span> — Men … xohlardim.<br><span class="ru">Вы не могли бы…?</span> — … qila olmaysizmi?<br><span class="ru">Я бы посоветовал…</span> — … maslahat bergan boʻlardim.</p>
<div class="tip">💡 Bu shakl restoranda va rasmiy suhbatda juda chiroyli eshitiladi: <span class="ru">Я бы хотел заказать столик.</span></div>`,
[["Я бы хотел кофе.","Men qahva xohlardim."],["Если бы я знал, я бы сказал.","Bilganimda, aytgan boʻlardim."],["Вы не могли бы мне помочь?","Menga yordam bera olmaysizmi?"],["На твоём месте я бы отдохнул.","Sening oʻrningda dam olardim."],["Если бы была хорошая погода, мы бы пошли в парк.","Havo yaxshi boʻlganida, parkka borardik."]],
[["Qiz: «Choy xohlardim»","Я бы хотела чай","Я буду хотела чай","Я хочу бы чай"],["«Если бы у меня ___ время…»","было","есть","будет"],["«Вы не могли бы…?»","… qila olmaysizmi?","Siz qila olmadingiz","Siz qila olmaysiz"],["«бы» qaysi shakl bilan?","Oʻtgan zamon shakli","Hozirgi zamon","Infinitiv"],["«На твоём месте»","Sening oʻrningda","Sening joyingda emas","Sen bilan birga"]]),

L("Ish va telefonda","📞","Алло, собеседование, работать кем",`
<table><tr><td class="ru">Алло!</td><td>Allo!</td></tr>
<tr><td class="ru">Можно Азиза?</td><td>Azizni chaqirib bera olasizmi?</td></tr>
<tr><td class="ru">Кто говорит?</td><td>Kim gapiryapti?</td></tr>
<tr><td class="ru">Перезвоните позже.</td><td>Keyinroq qoʻngʻiroq qiling.</td></tr>
<tr><td class="ru">Вы ошиблись номером.</td><td>Notoʻgʻri raqam terdingiz.</td></tr>
<tr><td class="ru">У меня собеседование.</td><td>Menda ish suhbati bor.</td></tr>
<tr><td class="ru">У меня есть опыт работы.</td><td>Ish tajribam bor.</td></tr>
<tr><td class="ru">Какая зарплата?</td><td>Maosh qancha?</td></tr></table>
<div class="rule"><b>«… boʻlib ishlayman»</b> = <span class="ru">работать</span> + <b>Творительный</b>:<br><span class="ru">работать врачом, учителем, водителем, менеджером</span></div>
<div class="tip">💡 <span class="ru">Расскажите о себе.</span> — Oʻzingiz haqingizda gapirib bering. (Har bir ish suhbatidagi birinchi savol!)</div>`,
[["Алло! Здравствуйте, можно Анвара?","Allo! Salom, Anvarni chaqirib bera olasizmi?"],["Я работаю водителем.","Men haydovchi boʻlib ishlayman."],["Расскажите о себе.","Oʻzingiz haqingizda gapirib bering."],["У меня три года опыта.","Mening uch yillik tajribam bor."],["Я перезвоню вам позже.","Sizga keyinroq qoʻngʻiroq qilaman."]],
[["«Haydovchi boʻlib ishlayman»","Я работаю водителем","Я работаю водитель","Я работаю водителя"],["«Keyinroq qoʻngʻiroq qiling»","Перезвоните позже","Позвоните раньше","Звоните сейчас"],["«Вы ошиблись номером»","Notoʻgʻri raqam terdingiz","Raqamingiz yoʻq","Raqam band"],["«собеседование»","ish suhbati","yigʻilish","imtihon"],["«Расскажите о себе»","Oʻzingiz haqingizda gapiring","Bizga yozing","Oʻtiring"]])
);

// Daraja: har bir dars indeksi uchun
const LESSON_LV = ["A1","A1","A1","A1","A1","A1","A1","A1","A1","A2","A2","A2","A2","A2","A2","A2", "A1","A1","A1","A2","A2","A2","A2","A2","A2","A2","B1","B1","B1","B1","B1","B1"];
const LEVEL_INFO = { A1:["🌱","A1 — Boshlangʻich","Alifbo, tanishuv, asosiy grammatika"], A2:["🌿","A2 — Elementar","Kelishiklar, zamonlar, kundalik vaziyatlar"], B1:["🌳","B1 — Oʻrta","Erkin nutq uchun murakkab grammatika"] };

/* ---------- Suhbatlar: [kim (0/1), ruscha, oʻzbekcha] ---------- */
const DIALOGS = [
 { t:"Tanishuv", i:"🤝", lv:"A1", roles:["Masha","Aziz"], l:[
  [0,"Привет! Ты новенький?","Salom! Sen yangimisan?"],[1,"Да, меня зовут Азиз. А тебя?","Ha, ismim Aziz. Seningchi?"],[0,"Я Маша. Очень приятно! Откуда ты?","Men Masha. Juda xursandman! Qayerliksan?"],[1,"Я из Узбекистана, из Ташкента.","Oʻzbekistondan, Toshkentdan."],[0,"Здорово! Ты давно в Москве?","Zoʻr! Moskvadaligingga koʻp boʻldimi?"],[1,"Нет, только две недели.","Yoʻq, atigi ikki hafta."],[0,"Ты хорошо говоришь по-русски!","Ruschani yaxshi gapirar ekansan!"],[1,"Спасибо, я стараюсь!","Rahmat, harakat qilyapman!"]]},
 { t:"Kafeda","i":"☕", lv:"A1", roles:["Ofitsiant","Siz"], l:[
  [0,"Добрый день! Что будете заказывать?","Xayrli kun! Nima buyurtma qilasiz?"],[1,"Можно меню, пожалуйста?","Menyuni bersangiz?"],[0,"Конечно, вот, пожалуйста.","Albatta, marhamat."],[1,"Я буду суп и салат.","Men shoʻrva va salat olaman."],[0,"Что будете пить?","Nima ichasiz?"],[1,"Чёрный чай без сахара.","Shakarsiz qora choy."],[0,"Хорошо. Что-нибудь ещё?","Yaxshi. Yana biror narsa?"],[1,"Нет, спасибо. И счёт, пожалуйста.","Yoʻq, rahmat. Hisobni ham keltiring."]]},
 { t:"Doʻkonda", i:"🛍", lv:"A1", roles:["Sotuvchi","Siz"], l:[
  [0,"Здравствуйте! Вам помочь?","Assalomu alaykum! Yordam kerakmi?"],[1,"Да, я ищу куртку.","Ha, kurtka qidiryapman."],[0,"Какой у вас размер?","Oʻlchamingiz qanday?"],[1,"Сорок восьмой. Можно примерить?","48. Kiyib koʻrsam boʻladimi?"],[0,"Да, примерочная там.","Ha, kiyib koʻrish xonasi ana u yerda."],[1,"Сколько она стоит?","U qancha turadi?"],[0,"Пять тысяч рублей.","Besh ming rubl."],[1,"Хорошо, я возьму. Можно картой?","Yaxshi, olaman. Karta bilan mumkinmi?"]]},
 { t:"Yoʻl soʻrash", i:"🗺", lv:"A1", roles:["Siz","Yoʻlovchi"], l:[
  [0,"Извините, вы не подскажете, где метро?","Kechirasiz, metro qayerdaligini aytib yubormaysizmi?"],[1,"Идите прямо до светофора, потом направо.","Svetoforgacha toʻgʻriga yuring, keyin oʻngga."],[0,"Это далеко?","Uzoqmi?"],[1,"Нет, минут пять пешком.","Yoʻq, piyoda besh daqiqacha."],[0,"А какая станция?","Qaysi bekat?"],[1,"Пушкинская.","Pushkinskaya."],[0,"Большое спасибо!","Katta rahmat!"],[1,"Не за что!","Arzimaydi!"]]},
 { t:"Taksida", i:"🚕", lv:"A2", roles:["Siz","Haydovchi"], l:[
  [0,"Здравствуйте! Мне нужно в аэропорт.","Salom! Menga aeroportga borish kerak."],[1,"Садитесь. Какой терминал?","Oʻtiring. Qaysi terminal?"],[0,"Терминал B. Сколько ехать?","B terminal. Qancha yuriladi?"],[1,"Минут сорок, если нет пробок.","Tirbandlik boʻlmasa, qirq daqiqacha."],[0,"А сколько это будет стоить?","Bu qancha turadi?"],[1,"Полторы тысячи.","Bir yarim ming."],[0,"Хорошо. Можно побыстрее? Я опаздываю.","Yaxshi. Tezroq yursak boʻladimi? Kechikyapman."],[1,"Постараюсь!","Harakat qilaman!"]]},
 { t:"Shifokorda", i:"🩺", lv:"A2", roles:["Shifokor","Siz"], l:[
  [0,"Здравствуйте, проходите. На что жалуетесь?","Assalomu alaykum, kiring. Nimadan shikoyat qilyapsiz?"],[1,"У меня болит горло и голова.","Tomogʻim va boshim ogʻriyapti."],[0,"Температура есть?","Isitmangiz bormi?"],[1,"Да, тридцать восемь.","Ha, oʻttiz sakkiz."],[0,"Откройте рот, пожалуйста. Это простуда.","Ogʻzingizni oching. Bu shamollash."],[1,"Что мне делать?","Nima qilishim kerak?"],[0,"Пейте много тёплой воды и принимайте эти таблетки.","Koʻp iliq suv iching va bu tabletkalarni qabul qiling."],[1,"Спасибо, доктор!","Rahmat, doktor!"]]},
 { t:"Mehmonxonada", i:"🏨", lv:"A2", roles:["Siz","Administrator"], l:[
  [0,"Добрый вечер! Я забронировал номер.","Xayrli kech! Men xona bron qilganman."],[1,"Ваша фамилия?","Familiyangiz?"],[0,"Каримов.","Karimov."],[1,"Да, вижу. Ваш паспорт, пожалуйста.","Ha, koʻryapman. Pasportingiz, iltimos."],[0,"Вот, пожалуйста. Во сколько завтрак?","Marhamat. Nonushta soat nechada?"],[1,"С семи до десяти. Ваш номер — триста пять.","Yettidan oʻngacha. Xonangiz — 305."],[0,"Спасибо! А где лифт?","Rahmat! Lift qayerda?"],[1,"Прямо и налево. Хорошего отдыха!","Toʻgʻriga va chapga. Yaxshi dam oling!"]]},
 { t:"Telefonda", i:"📱", lv:"B1", roles:["Siz","Javob beruvchi"], l:[
  [0,"Алло! Здравствуйте, можно Анвара?","Allo! Salom, Anvarni chaqirib bera olasizmi?"],[1,"Его сейчас нет. А кто его спрашивает?","U hozir yoʻq. Kim soʻrayapti?"],[0,"Это его друг, Бахтиёр.","Bu uning doʻsti, Baxtiyor."],[1,"Что ему передать?","Unga nima deb qoʻyay?"],[0,"Передайте, пожалуйста, чтобы он мне перезвонил.","Iltimos, menga qayta qoʻngʻiroq qilsin, deb ayting."],[1,"Хорошо, обязательно передам.","Yaxshi, albatta aytaman."],[0,"Спасибо! До свидания!","Rahmat! Xayr!"],[1,"До свидания!","Xayr!"]]},
 { t:"Ish suhbati", i:"💼", lv:"B1", roles:["Rahbar","Siz"], l:[
  [0,"Добрый день! Расскажите, пожалуйста, о себе.","Xayrli kun! Iltimos, oʻzingiz haqingizda gapirib bering."],[1,"Меня зовут Дилшод, мне двадцать шесть лет.","Ismim Dilshod, yigirma olti yoshdaman."],[1,"Я окончил университет в Ташкенте.","Toshkentda universitetni bitirganman."],[0,"Где вы работали раньше?","Avval qayerda ishlagansiz?"],[1,"Три года я работал программистом в банке.","Uch yil bankda dasturchi boʻlib ishlaganman."],[0,"Почему вы хотите работать у нас?","Nega bizda ishlamoqchisiz?"],[1,"Потому что ваша компания быстро развивается.","Chunki kompaniyangiz tez rivojlanmoqda."],[0,"Хорошо. Мы вам позвоним.","Yaxshi. Sizga qoʻngʻiroq qilamiz."]]}
];

/* ---------- Oʻqish matnlari ---------- */
const TEXTS = [
 { t:"Моя семья", i:"👨‍👩‍👧", lv:"A1", s:[
  ["Меня зовут Лола.","Mening ismim Lola."],["Мне двадцать лет.","Men yigirma yoshdaman."],["Я живу в Ташкенте.","Men Toshkentda yashayman."],["У меня большая семья.","Mening oilam katta."],["Мой папа — врач, а мама — учительница.","Dadam shifokor, oyim esa oʻqituvchi."],["У меня есть брат и сестра.","Mening akam va singlim bor."],["Брат учится в университете.","Akam universitetda oʻqiydi."],["Сестра ещё маленькая, она ходит в школу.","Singlim hali kichkina, u maktabga boradi."],["Вечером мы вместе ужинаем и разговариваем.","Kechqurun birga kechki ovqat qilamiz va suhbatlashamiz."],["Я очень люблю свою семью.","Men oilamni juda yaxshi koʻraman."]],
  q:[["Lola necha yoshda?","20","18","25"],["Lolaning onasi kim?","Oʻqituvchi","Shifokor","Talaba"],["Singlisi qayerga boradi?","Maktabga","Universitetga","Ishga"]]},
 { t:"Мой день", i:"☀️", lv:"A1", s:[
  ["Я встаю в семь часов утра.","Men ertalab soat yettida turaman."],["Сначала я умываюсь и делаю зарядку.","Avval yuvinaman va badantarbiya qilaman."],["Потом я завтракаю: пью чай и ем хлеб с сыром.","Keyin nonushta qilaman: choy ichaman, pishloqli non yeyman."],["В восемь часов я еду на работу на метро.","Soat sakkizda metroda ishga boraman."],["Я работаю в банке.","Men bankda ishlayman."],["Обед у меня в час.","Tushligim soat birda."],["Я заканчиваю работу в шесть.","Ishni oltida tugataman."],["Вечером я гуляю в парке или читаю.","Kechqurun parkda sayr qilaman yoki kitob oʻqiyman."],["В одиннадцать я ложусь спать.","Oʻn birda uxlashga yotaman."]],
  q:[["Soat nechada turadi?","7 da","8 da","6 da"],["Ishga nimada boradi?","Metroda","Avtobusda","Piyoda"],["Qayerda ishlaydi?","Bankda","Maktabda","Kasalxonada"]]},
 { t:"На базаре", i:"🍅", lv:"A1", s:[
  ["Сегодня воскресенье, и я иду на базар.","Bugun yakshanba, men bozorga ketyapman."],["Мне нужно купить овощи и фрукты.","Menga sabzavot va meva sotib olish kerak."],["— Сколько стоят помидоры? — спрашиваю я.","— Pomidor qancha turadi? — deb soʻrayman."],["— Двадцать тысяч за килограмм, — отвечает продавец.","— Kilosi yigirma ming, — deydi sotuvchi."],["— Дорого! А можно дешевле?","— Qimmat! Arzonroq boʻlmaydimi?"],["— Ну хорошо, для вас — восемнадцать.","— Mayli, siz uchun — oʻn sakkiz."],["Я покупаю два килограмма помидоров и килограмм яблок.","Ikki kilo pomidor va bir kilo olma olaman."],["Ещё я беру свежий хлеб и зелень.","Yana yangi non va koʻkat olaman."],["Домой я иду довольный: всё купил и сэкономил!","Uyga mamnun qaytaman: hammasini oldim va tejadim!"]],
  q:[["Qaysi kun edi?","Yakshanba","Shanba","Dushanba"],["Pomidor oxiri necha pulga tushdi?","18 ming","20 ming","15 ming"],["Necha kilo pomidor oldi?","2","1","3"]]},
 { t:"Ташкент", i:"🕌", lv:"A2", s:[
  ["Ташкент — столица Узбекистана.","Toshkent — Oʻzbekiston poytaxti."],["Это самый большой город в Средней Азии.","Bu Oʻrta Osiyodagi eng katta shahar."],["В Ташкенте живёт почти три миллиона человек.","Toshkentda qariyb uch million kishi yashaydi."],["Город очень старый: ему больше двух тысяч лет.","Shahar juda qadimiy: unga ikki ming yildan ortiq."],["Здесь много парков, фонтанов и красивых зданий.","Bu yerda koʻplab parklar, favvoralar va chiroyli binolar bor."],["Ташкентское метро — одно из самых красивых в мире.","Toshkent metrosi — dunyodagi eng chiroyli metrolardan biri."],["Туристы любят ходить на базар «Чорсу».","Sayyohlar «Chorsu» bozoriga borishni yaxshi koʻradi."],["Там можно купить фрукты, специи и горячие лепёшки.","U yerda meva, ziravor va issiq non sotib olish mumkin."],["Летом в Ташкенте очень жарко, а зимой бывает снег.","Yozda Toshkentda juda issiq, qishda esa qor yogʻadi."]],
  q:[["Toshkentda qancha odam yashaydi?","Qariyb 3 million","Qariyb 1 million","Qariyb 10 million"],["Shaharning yoshi qancha?","2000 yildan ortiq","500 yil","100 yil"],["Sayyohlar qaysi bozorga boradi?","Chorsu","Siyob","Oloy"]]},
 { t:"Выходные", i:"🏕", lv:"A2", s:[
  ["В субботу мы с друзьями ездили за город.","Shanba kuni doʻstlarim bilan shahar tashqarisiga bordik."],["Погода была прекрасная: светило солнце, было тепло.","Havo ajoyib edi: quyosh charaqlardi, iliq edi."],["Мы взяли с собой мясо, овощи и много воды.","Oʻzimiz bilan goʻsht, sabzavot va koʻp suv oldik."],["Ребята приготовили шашлык, а девушки сделали салат.","Yigitlar shashlik tayyorladi, qizlar esa salat qildi."],["Потом мы играли в футбол и купались в реке.","Keyin futbol oʻynadik va daryoda choʻmildik."],["Вечером мы сидели у костра и пели песни.","Kechqurun gulxan yonida oʻtirib, qoʻshiq aytdik."],["Домой мы вернулись поздно, уставшие, но счастливые.","Uyga kech qaytdik — charchagan, ammo baxtiyor."],["В следующие выходные мы хотим поехать в горы.","Keyingi dam olish kunlari togʻlarga bormoqchimiz."]],
  q:[["Qaysi kuni bordilar?","Shanba","Yakshanba","Juma"],["Salatni kim tayyorladi?","Qizlar","Yigitlar","Hech kim"],["Keyingi safar qayerga bormoqchi?","Togʻlarga","Dengizga","Shaharga"]]},
 { t:"Как я учу русский", i:"🎓", lv:"B1", s:[
  ["Я начал учить русский язык год назад.","Rus tilini bir yil oldin oʻrgana boshladim."],["Сначала мне было очень трудно: падежи, виды глаголов, ударение…","Boshida juda qiyin edi: kelishiklar, feʼl turlari, urgʻu…"],["Но я не сдавался и занимался каждый день по двадцать минут.","Lekin taslim boʻlmadim va har kuni yigirma daqiqadan shugʻullandim."],["Я учил новые слова с помощью карточек и слушал русскую музыку.","Yangi soʻzlarni kartochkalar bilan yodladim va rus musiqasini tingladim."],["Потом я начал смотреть фильмы с субтитрами.","Keyin subtitrli filmlar koʻra boshladim."],["Самое важное — не бояться ошибок и больше говорить.","Eng muhimi — xatolardan qoʻrqmaslik va koʻproq gapirish."],["Теперь я могу свободно разговаривать с друзьями из России.","Endi Rossiyadagi doʻstlarim bilan erkin gaplasha olaman."],["Если бы я не начал тогда, я бы не знал язык сейчас.","Oʻshanda boshlamaganimda, hozir tilni bilmagan boʻlardim."]],
  q:[["Qachon oʻrgana boshlagan?","Bir yil oldin","Ikki yil oldin","Bir oy oldin"],["Har kuni necha daqiqa shugʻullangan?","20","60","5"],["Muallif fikricha eng muhimi nima?","Xatodan qoʻrqmay koʻp gapirish","Faqat grammatika","Faqat film koʻrish"]]}
];

/* ---------- Feʼl tuslash trenajyori ---------- */
// [infinitiv, oʻzbekcha, "я|ты|он|мы|вы|они", oʻtgan zamon "m|f|pl" (boʻsh boʻlsa — avtomatik)]
const VERBS = [
 ["читать","oʻqimoq","читаю|читаешь|читает|читаем|читаете|читают"],["работать","ishlamoq","работаю|работаешь|работает|работаем|работаете|работают"],
 ["знать","bilmoq","знаю|знаешь|знает|знаем|знаете|знают"],["делать","qilmoq","делаю|делаешь|делает|делаем|делаете|делают"],
 ["понимать","tushunmoq","понимаю|понимаешь|понимает|понимаем|понимаете|понимают"],["слушать","tinglamoq","слушаю|слушаешь|слушает|слушаем|слушаете|слушают"],
 ["гулять","sayr qilmoq","гуляю|гуляешь|гуляет|гуляем|гуляете|гуляют"],["думать","oʻylamoq","думаю|думаешь|думает|думаем|думаете|думают"],
 ["говорить","gapirmoq","говорю|говоришь|говорит|говорим|говорите|говорят"],["смотреть","koʻrmoq","смотрю|смотришь|смотрит|смотрим|смотрите|смотрят"],
 ["звонить","qoʻngʻiroq qilmoq","звоню|звонишь|звонит|звоним|звоните|звонят"],["любить","sevmoq","люблю|любишь|любит|любим|любите|любят"],
 ["учить","oʻrganmoq","учу|учишь|учит|учим|учите|учат"],["хотеть","xohlamoq","хочу|хочешь|хочет|хотим|хотите|хотят"],
 ["жить","yashamoq","живу|живёшь|живёт|живём|живёте|живут","жил|жила|жили"],["идти","bormoq (piyoda)","иду|идёшь|идёт|идём|идёте|идут","шёл|шла|шли"],
 ["ехать","bormoq (transportda)","еду|едешь|едет|едем|едете|едут"],["писать","yozmoq","пишу|пишешь|пишет|пишем|пишете|пишут"],
 ["пить","ichmoq","пью|пьёшь|пьёт|пьём|пьёте|пьют","пил|пила|пили"],["есть","yemoq","ем|ешь|ест|едим|едите|едят","ел|ела|ели"],
 ["мочь","qila olmoq","могу|можешь|может|можем|можете|могут","мог|могла|могли"],["спать","uxlamoq","сплю|спишь|спит|спим|спите|спят"],
 ["брать","olmoq","беру|берёшь|берёт|берём|берёте|берут"],["давать","bermoq","даю|даёшь|даёт|даём|даёте|дают"],
 ["видеть","koʻrmoq","вижу|видишь|видит|видим|видите|видят"],["ждать","kutmoq","жду|ждёшь|ждёт|ждём|ждёте|ждут","ждал|ждала|ждали"],
 ["покупать","sotib olmoq","покупаю|покупаешь|покупает|покупаем|покупаете|покупают"],["помогать","yordam bermoq","помогаю|помогаешь|помогает|помогаем|помогаете|помогают"]
];

/* ---------- Kelishik trenajyori: [gap, javob, xato1, xato2, tarjima, kelishik] ---------- */
const CASES = [
 ["Я живу в ___ (Москва).","Москве","Москва","Москву","Men Moskvada yashayman.","Предложный"],
 ["Я люблю ___ (мама).","маму","мама","маме","Men onamni yaxshi koʻraman.","Винительный"],
 ["У меня нет ___ (машина).","машины","машина","машину","Mening mashinam yoʻq.","Родительный"],
 ["Я пишу ___ (ручка).","ручкой","ручку","ручке","Men ruchka bilan yozyapman.","Творительный"],
 ["Я звоню ___ (брат).","брату","брата","братом","Men akamga qoʻngʻiroq qilyapman.","Дательный"],
 ["Мы говорим о ___ (работа).","работе","работу","работа","Biz ish haqida gaplashyapmiz.","Предложный"],
 ["Я пью чай с ___ (молоко).","молоком","молоко","молока","Men choyni sut bilan ichaman.","Творительный"],
 ["Это машина ___ (папа).","папы","папа","папе","Bu dadamning mashinasi.","Родительный"],
 ["Я иду в ___ (школа).","школу","школе","школа","Men maktabga ketyapman.","Винительный"],
 ["Вчера я был в ___ (театр).","театре","театр","театра","Kecha men teatrda edim.","Предложный"],
 ["Я вижу ___ (друг).","друга","друг","другу","Men doʻstimni koʻryapman.","Винительный"],
 ["Дай книгу ___ (сестра).","сестре","сестру","сестрой","Kitobni singlingga ber.","Дательный"],
 ["Он работает ___ (врач).","врачом","врача","врачу","U shifokor boʻlib ishlaydi.","Творительный"],
 ["Я из ___ (Ташкент).","Ташкента","Ташкенте","Ташкент","Men Toshkentdanman.","Родительный"],
 ["Мы живём на ___ (улица) Навои.","улице","улицу","улица","Biz Navoiy koʻchasida yashaymiz.","Предложный"],
 ["Это подарок для ___ (мама).","мамы","маме","маму","Bu onam uchun sovgʻa.","Родительный"],
 ["Я еду к ___ (бабушка).","бабушке","бабушку","бабушки","Men buvimnikiga ketyapman.","Дательный"],
 ["У ___ (я) есть кошка.","меня","мне","мной","Mening mushugim bor.","Родительный"],
 ["___ (я) нравится музыка.","Мне","Меня","Я","Menga musiqa yoqadi.","Дательный"],
 ["Я думаю о ___ (ты).","тебе","тебя","тобой","Men sen haqingda oʻylayapman.","Предложный"],
 ["Пойдём со ___ (я)!","мной","меня","мне","Men bilan yur!","Творительный"],
 ["Кофе без ___ (сахар).","сахара","сахар","сахаром","Shakarsiz qahva.","Родительный"],
 ["Я читаю ___ (газета).","газету","газета","газете","Men gazeta oʻqiyapman.","Винительный"],
 ["Мы гуляем в ___ (парк).","парке","парк","парка","Biz parkda sayr qilyapmiz.","Предложный"],
 ["Он интересуется ___ (музыка).","музыкой","музыку","музыке","U musiqa bilan qiziqadi.","Творительный"],
 ["Я помогаю ___ (друг).","другу","друга","другом","Men doʻstimga yordam beryapman.","Дательный"],
 ["У меня пять ___ (книга).","книг","книги","книга","Mening beshta kitobim bor.","Родительный (koʻplik)"],
 ["У меня два ___ (брат).","брата","братья","братьев","Mening ikkita akam bor.","Родительный (birlik)"],
 ["Я позвоню ___ (он) завтра.","ему","его","им","Ertaga unga qoʻngʻiroq qilaman.","Дательный"],
 ["Я ходил к ___ (врач).","врачу","врача","врачом","Men shifokorga bordim.","Дательный"]
];

/* ---------- Maʼlumotnoma (grammatika jadvallari) ---------- */
const REF = [
 { t:"Otlar: kelishik qoʻshimchalari", i:"🧩", h:`
<p>Birlik:</p>
<table><tr><th>Kelishik</th><th>Erkak</th><th>Ayol</th><th>Oʻrta</th></tr>
<tr><td>И (kim? nima?)</td><td class="ru">стол</td><td class="ru">мама</td><td class="ru">окно</td></tr>
<tr><td>Р (-ning, yoʻq)</td><td class="ru">стола</td><td class="ru">мамы</td><td class="ru">окна</td></tr>
<tr><td>Д (-ga)</td><td class="ru">столу</td><td class="ru">маме</td><td class="ru">окну</td></tr>
<tr><td>В (-ni)</td><td class="ru">стол / брата*</td><td class="ru">маму</td><td class="ru">окно</td></tr>
<tr><td>Т (bilan)</td><td class="ru">столом</td><td class="ru">мамой</td><td class="ru">окном</td></tr>
<tr><td>П (-da, haqida)</td><td class="ru">о столе</td><td class="ru">о маме</td><td class="ru">об окне</td></tr></table>
<p class="muted">* Jonli erkak otlar Винительныйда Родительный kabi: <span class="ru">Я вижу брата.</span></p>
<p>Koʻplik:</p>
<table><tr><th></th><th>Erkak</th><th>Ayol</th><th>Oʻrta</th></tr>
<tr><td>И</td><td class="ru">столы</td><td class="ru">мамы</td><td class="ru">окна</td></tr>
<tr><td>Р</td><td class="ru">столов</td><td class="ru">мам</td><td class="ru">окон</td></tr>
<tr><td>Д</td><td class="ru">столам</td><td class="ru">мамам</td><td class="ru">окнам</td></tr>
<tr><td>В</td><td class="ru">столы</td><td class="ru">мам</td><td class="ru">окна</td></tr>
<tr><td>Т</td><td class="ru">столами</td><td class="ru">мамами</td><td class="ru">окнами</td></tr>
<tr><td>П</td><td class="ru">о столах</td><td class="ru">о мамах</td><td class="ru">об окнах</td></tr></table>`},
 { t:"Olmoshlar kelishiklarda", i:"🙋", h:`
<table><tr><th>И</th><th>Р/В</th><th>Д</th><th>Т</th><th>П</th></tr>
<tr><td class="ru">я</td><td class="ru">меня</td><td class="ru">мне</td><td class="ru">мной</td><td class="ru">обо мне</td></tr>
<tr><td class="ru">ты</td><td class="ru">тебя</td><td class="ru">тебе</td><td class="ru">тобой</td><td class="ru">о тебе</td></tr>
<tr><td class="ru">он</td><td class="ru">его</td><td class="ru">ему</td><td class="ru">им</td><td class="ru">о нём</td></tr>
<tr><td class="ru">она</td><td class="ru">её</td><td class="ru">ей</td><td class="ru">ей</td><td class="ru">о ней</td></tr>
<tr><td class="ru">мы</td><td class="ru">нас</td><td class="ru">нам</td><td class="ru">нами</td><td class="ru">о нас</td></tr>
<tr><td class="ru">вы</td><td class="ru">вас</td><td class="ru">вам</td><td class="ru">вами</td><td class="ru">о вас</td></tr>
<tr><td class="ru">они</td><td class="ru">их</td><td class="ru">им</td><td class="ru">ими</td><td class="ru">о них</td></tr></table>
<div class="rule">Predlogdan keyin он/она/они shakllariga <b>н-</b> qoʻshiladi: <span class="ru">у него, с ней, к ним, для них</span>.</div>`},
 { t:"Sifat qoʻshimchalari", i:"🎨", h:`
<table><tr><th></th><th>Erkak</th><th>Ayol</th><th>Oʻrta</th><th>Koʻplik</th></tr>
<tr><td>И</td><td class="ru">новый</td><td class="ru">новая</td><td class="ru">новое</td><td class="ru">новые</td></tr>
<tr><td>Р</td><td class="ru">нового</td><td class="ru">новой</td><td class="ru">нового</td><td class="ru">новых</td></tr>
<tr><td>Д</td><td class="ru">новому</td><td class="ru">новой</td><td class="ru">новому</td><td class="ru">новым</td></tr>
<tr><td>В</td><td class="ru">новый*</td><td class="ru">новую</td><td class="ru">новое</td><td class="ru">новые*</td></tr>
<tr><td>Т</td><td class="ru">новым</td><td class="ru">новой</td><td class="ru">новым</td><td class="ru">новыми</td></tr>
<tr><td>П</td><td class="ru">новом</td><td class="ru">новой</td><td class="ru">новом</td><td class="ru">новых</td></tr></table>
<p class="muted">* jonli otlar bilan: нового / новых. «-ого» [ova] deb oʻqiladi.</p>`},
 { t:"Feʼl qoʻshimchalari", i:"🏃", h:`
<table><tr><th></th><th>I (читать)</th><th>II (говорить)</th></tr>
<tr><td class="ru">я</td><td>-ю / -у</td><td>-ю / -у</td></tr>
<tr><td class="ru">ты</td><td>-ешь</td><td>-ишь</td></tr>
<tr><td class="ru">он/она</td><td>-ет</td><td>-ит</td></tr>
<tr><td class="ru">мы</td><td>-ем</td><td>-им</td></tr>
<tr><td class="ru">вы</td><td>-ете</td><td>-ите</td></tr>
<tr><td class="ru">они</td><td>-ют / -ут</td><td>-ят / -ат</td></tr></table>
<div class="rule"><b>Oʻtgan:</b> -л, -ла, -ло, -ли · <b>Kelasi:</b> буду + infinitiv · <b>Buyruq:</b> -й(те) / -и(те) · <b>Shart:</b> -л + бы</div>`},
 { t:"Predloglar va kelishiklar", i:"📍", h:`
<table><tr><th>Kelishik</th><th>Predloglar</th></tr>
<tr><td>Родительный</td><td class="ru">у, из, от, до, без, для, после, около, с (-dan)</td></tr>
<tr><td>Дательный</td><td class="ru">к, по</td></tr>
<tr><td>Винительный</td><td class="ru">в, на (qayerga), про, через, за (uchun)</td></tr>
<tr><td>Творительный</td><td class="ru">с (bilan), за, под, над, перед, между</td></tr>
<tr><td>Предложный</td><td class="ru">в, на (qayerda), о, при</td></tr></table>`},
 { t:"Son va ot", i:"🔢", h:`
<table><tr><th>Son</th><th>Ot shakli</th><th>Misol</th></tr>
<tr><td>1, 21, 31…</td><td>bosh kelishik birlik</td><td class="ru">один год, двадцать один рубль</td></tr>
<tr><td>2, 3, 4 (22…)</td><td>Родительный birlik</td><td class="ru">два года, три рубля</td></tr>
<tr><td>5–20, 25…</td><td>Родительный koʻplik</td><td class="ru">пять лет, десять рублей</td></tr></table>
<div class="rule"><span class="ru">один / одна / одно</span> va <span class="ru">два / две</span> jinsga moslashadi: <span class="ru">одна книга, две книги</span>.</div>`},
 { t:"Imlo qoidalari", i:"✍️", h:`
<div class="rule">1. <b>г, к, х, ж, ш, ч, щ</b> dan keyin <b>ы</b> emas, <b>и</b> yoziladi: <span class="ru">книги, ножи</span>.</div>
<div class="rule">2. <b>ж, ш, ч, щ, ц</b> dan keyin <b>я, ю</b> emas — <b>а, у</b>: <span class="ru">учу, лежат</span>.</div>
<div class="rule">3. <b>ж, ш, ч, щ, ц</b> dan keyin urgʻusiz <b>о</b> emas — <b>е</b>: <span class="ru">с мужем, с отцом</span> (urgʻuli: <span class="ru">с ножом</span>).</div>
<div class="tip">💡 <b>жи, ши</b> doimo «и» bilan; <b>ча, ща</b> «а» bilan; <b>чу, щу</b> «у» bilan.</div>`}
];

/* ---------- Yutuqlar ---------- */
const ACH = [
 ["first","🎓","Birinchi qadam","Birinchi darsni tugatish", s => Object.keys(s.lessons).length >= 1],
 ["l5","📘","Bilimga chanqoq","5 ta dars", s => Object.keys(s.lessons).length >= 5],
 ["a1","🥉","A1 darajasi","A1 darslarining hammasi", s => LESSON_LV.every((l,i) => l !== "A1" || s.lessons[i])],
 ["a2","🥈","A2 darajasi","A2 darslarining hammasi", s => LESSON_LV.every((l,i) => l !== "A2" || s.lessons[i])],
 ["b1","🥇","B1 darajasi","B1 darslarining hammasi", s => LESSON_LV.every((l,i) => l !== "B1" || s.lessons[i])],
 ["s3","🔥","Olov","3 kun ketma-ket", s => s.streak >= 3],
 ["s7","🔥","Bir hafta","7 kun ketma-ket", s => s.streak >= 7],
 ["s30","🌋","Temir iroda","30 kun ketma-ket", s => s.streak >= 30],
 ["x100","⭐","Yulduzcha","100 XP", s => s.xp >= 100],
 ["x1000","🌟","Yulduz","1000 XP", s => s.xp >= 1000],
 ["x5000","💫","Superyulduz","5000 XP", s => s.xp >= 5000],
 ["w50","🧠","Soʻz ovchisi","50 ta soʻz yodlash", s => Object.values(s.srs).filter(c => c.b >= 3).length >= 50],
 ["w200","🧠","Lugʻat boyligi","200 ta soʻz yodlash", s => Object.values(s.srs).filter(c => c.b >= 3).length >= 200],
 ["w500","📚","Tirik lugʻat","500 ta soʻz yodlash", s => Object.values(s.srs).filter(c => c.b >= 3).length >= 500],
 ["perfect","💯","Mukammal","Testni xatosiz yechish", s => s.st.perfect >= 1],
 ["speak","🎤","Notiq","10 marta toʻgʻri talaffuz", s => s.st.speak >= 10],
 ["dlg","🎭","Aktyor","3 ta suhbatni oʻtish", s => Object.keys(s.st.dlg).length >= 3],
 ["txt","📖","Kitobxon","3 ta matnni oʻqish", s => Object.keys(s.st.txt).length >= 3],
 ["match","⚡","Chaqmoq","Juftlashni 30 soniyada", s => s.st.matchBest && s.st.matchBest <= 30],
 ["goal","🎯","Maqsadli","Kunlik maqsadni bajarish", s => s.st.goals >= 1]
];
