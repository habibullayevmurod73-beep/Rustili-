"use strict";
/* ============================================================
   🎧 TINGLAB TUSHUNISH — jonli nutq: radio, intervyu, maʼruza,
   podkast, eʼlonlar. Matn yashirin, tabiiy tezlik, turli ovozlar.
   sp: [nom, emoji, pitch, tezlik koeff.]
   ============================================================ */
const LISTEN = [
{ t:"Утренние новости", i:"📻", lv:"B2", kind:"Radio yangiliklar", sp:[["Ведущая","👩‍💼",1.15,1.05],["Корреспондент","🎤",0.9,1.08]], l:[
 [0,"Доброе утро! В эфире новости. Главное к этому часу.","Xayrli tong! Efirda yangiliklar. Shu soatgacha eng muhimi."],
 [0,"В Ташкенте завершился международный инвестиционный форум. Подписано соглашений на сумму более пяти миллиардов долларов.","Toshkentda xalqaro investitsiya forumi yakunlandi. Besh milliard dollardan ortiq bitimlar imzolandi."],
 [0,"Подробности у нашего корреспондента. Алишер, вы на связи?","Tafsilotlar muxbirimizda. Alisher, aloqadamisiz?"],
 [1,"Да, добрый день. Форум в этом году побил все рекорды: более трёх тысяч участников из сорока стран.","Ha, xayrli kun. Forum bu yil barcha rekordlarni yangiladi: qirq mamlakatdan uch mingdan ortiq ishtirokchi."],
 [1,"Больше всего соглашений заключено в сфере энергетики и, что интересно, туризма.","Eng koʻp bitimlar energetika va, qizigʻi, turizm sohasida tuzildi."],
 [0,"Спасибо, Алишер. Теперь о погоде. Синоптики обещают резкое похолодание.","Rahmat, Alisher. Endi ob-havo haqida. Sinoptiklar keskin sovushni vaʼda qilmoqda."],
 [0,"Уже в четверг температура опустится до минус пяти, в горах возможен сильный снег.","Payshanba kuniyoq harorat minus beshgacha tushadi, togʻlarda kuchli qor yogʻishi mumkin."],
 [0,"Водителей просят заранее сменить шины на зимние.","Haydovchilardan shinalarni oldindan qishkisiga almashtirish soʻraladi."],
 [0,"И о спорте: наша сборная по футболу вышла в финал Кубка Азии. Матч состоится в субботу.","Va sport haqida: futbol terma jamoamiz Osiyo kubogi finaliga chiqdi. Oʻyin shanba kuni boʻlib oʻtadi."],
 [0,"Это были новости. Оставайтесь с нами!","Bu yangiliklar edi. Biz bilan qoling!"]],
 q:[["Forumda qancha summaga bitim imzolandi?","5 milliard dollardan ortiq","5 million dollar","50 milliard dollar"],["Ishtirokchilar nechta mamlakatdan?","40 ta","4 ta","400 ta"],["Qaysi sohada koʻp bitim tuzilgan?","Energetika va turizm","Taʼlim","Qishloq xoʻjaligi"],["Payshanba kuni harorat qancha boʻladi?","Minus 5","Plus 5","Minus 15"],["Haydovchilardan nima soʻraladi?","Qishki shinalarga almashtirish","Uyda qolish","Tezlikni oshirish"],["Final qachon?","Shanba kuni","Payshanba kuni","Yakshanba kuni"]]},
{ t:"Разговор в кафе", i:"☕", lv:"B2", kind:"Jonli suhbat", sp:[["Лена","👩",1.2,1.12],["Тимур","🧑",0.9,1.1]], l:[
 [0,"Ой, привет! Сто лет тебя не видела! Ну, рассказывай, как ты?","Voy, salom! Seni yuz yildan beri koʻrmadim! Xoʻsh, gapir-chi, qalaysan?"],
 [1,"Да ничего, потихоньку. Слушай, у меня тут новости — я работу поменял.","Yomon emas, asta-sekin. Qara, menda yangilik bor — ishimni almashtirdim."],
 [0,"Да ладно! Ты же вроде был доволен?","Rostdanmi! Sen axir mamnun edingku shekilli?"],
 [1,"Ну как сказать… Зарплата нормальная, но расти было некуда. Короче, надоело.","Qanday desam… Maosh yaxshi edi, lekin oʻsishga joy yoʻq edi. Qisqasi, joniga tegdi."],
 [0,"А сейчас где?","Hozir qayerdasan?"],
 [1,"В IT-компании, тестировщиком. Сначала было страшновато, честно говоря, но мне нравится.","IT kompaniyada, testerman. Rostini aytsam, avval qoʻrqinchliroq edi, lekin menga yoqyapti."],
 [0,"Слушай, ну это круто! А как ты вообще туда попал, без опыта?","Qara, bu zoʻr-ku! Umuman u yerga tajribasiz qanday kirding?"],
 [1,"Полгода учился на онлайн-курсах по вечерам. Было тяжело, но оно того стоило.","Yarim yil kechqurunlari onlayn kurslarda oʻqidim. Qiyin edi, lekin bunga arzidi."],
 [0,"Молодец! Я вот тоже всё собираюсь что-то поменять, но никак не решусь.","Barakalla! Men ham nimanidir oʻzgartirmoqchiman, lekin hech jurʼat qilolmayapman."],
 [1,"Да брось, главное — начать. Хочешь, скину тебе ссылку на курсы?","Qoʻysang-chi, asosiysi — boshlash. Xohlasang, kurslar havolasini tashlab beraymi?"],
 [0,"Давай! Спасибо тебе!","Qani! Senga rahmat!"]],
 q:[["Timur nima qildi?","Ishini almashtirdi","Uylandi","Koʻchib ketdi"],["Nega eski ishdan ketdi?","Oʻsishga joy yoʻq edi","Maosh past edi","Ishdan haydalgan"],["Hozir kim boʻlib ishlaydi?","Tester","Dizayner","Oʻqituvchi"],["Qanday oʻrgangan?","Yarim yil onlayn kurslarda","Universitetda","Kitobdan"],["«Оно того стоило» maʼnosi","Bunga arzidi","Bu qimmat edi","Bu befoyda edi"],["Timur Lenaga nima taklif qiladi?","Kurslar havolasini","Ish oʻrnini","Pul"]]},
{ t:"Интервью с врачом о сне", i:"😴", lv:"C1", kind:"Intervyu", sp:[["Журналист","🎙",1.0,1.05],["Врач-сомнолог","👨‍⚕️",0.85,1.0]], l:[
 [0,"Сегодня у нас в студии врач-сомнолог. Скажите, сколько на самом деле нужно спать?","Bugun studiyamizda somnolog shifokor. Ayting-chi, aslida qancha uxlash kerak?"],
 [1,"Взрослому человеку, как правило, требуется от семи до девяти часов. Но дело не только в количестве.","Katta yoshli odamga, odatda, yettidan toʻqqiz soatgacha kerak. Lekin gap faqat miqdorda emas."],
 [0,"А в чём ещё?","Yana nimada?"],
 [1,"В регулярности. Если вы ложитесь то в десять, то в два ночи, организм не успевает перестроиться.","Muntazamlikda. Agar goh oʻnda, goh tungi ikkida yotsangiz, organizm moslashishga ulgurmaydi."],
 [0,"Многие говорят, что отсыпаются на выходных. Это работает?","Koʻpchilik dam olish kunlari uyqusini qondirishini aytadi. Bu ishlaydimi?"],
 [1,"К сожалению, лишь отчасти. Хронический недосып так просто не компенсируешь.","Afsuski, faqat qisman. Surunkali uyqusizlikni bunday osonlikcha qoplab boʻlmaydi."],
 [0,"Что бы вы посоветовали тем, кто не может заснуть?","Uxlay olmaydiganlarga nima maslahat berasiz?"],
 [1,"Во-первых, за час до сна отложить телефон. Синий свет экрана подавляет выработку мелатонина.","Birinchidan, uyqudan bir soat oldin telefonni chetga qoʻyish. Ekranning koʻk nuri melatonin ishlab chiqarilishini bostiradi."],
 [1,"Во-вторых, в спальне должно быть прохладно и темно. И, разумеется, никакого кофе после обеда.","Ikkinchidan, yotoqxona salqin va qorongʻi boʻlishi kerak. Va, albatta, tushdan keyin hech qanday qahva."],
 [0,"А дневной сон полезен?","Kunduzgi uyqu foydalimi?"],
 [1,"Короткий, минут двадцать, — да. А вот если спать днём два часа, ночью уснуть будет сложнее.","Qisqa, yigirma daqiqacha — ha. Agar kunduzi ikki soat uxlasangiz, kechasi uxlash qiyinroq boʻladi."],
 [0,"Спасибо за полезные советы!","Foydali maslahatlar uchun rahmat!"]],
 q:[["Katta odamga qancha uyqu kerak?","7–9 soat","5–6 soat","10–12 soat"],["Miqdordan tashqari nima muhim?","Muntazamlik","Yostiq","Ovqat"],["Dam olish kunlari uxlab olish…","faqat qisman yordam beradi","toʻliq yordam beradi","zararli"],["Ekranning koʻk nuri nimani bostiradi?","Melatoninni","Adrenalinni","Insulinni"],["Yotoqxona qanday boʻlishi kerak?","Salqin va qorongʻi","Issiq va yorugʻ","Shovqinli"],["Kunduzgi uyqu qancha foydali?","~20 daqiqa","2 soat","Umuman foydasiz"]]},
{ t:"Объявления на вокзале", i:"🚉", lv:"B1", kind:"Eʼlonlar", sp:[["Диктор","📢",1.05,1.0]], l:[
 [0,"Уважаемые пассажиры! Скоростной поезд «Афросиаб» сообщением Ташкент — Самарканд отправляется с третьего пути.","Hurmatli yoʻlovchilar! Toshkent — Samarqand yoʻnalishidagi «Afrosiyob» tezyurar poyezdi uchinchi yoʻldan joʻnaydi."],
 [0,"Просим пассажиров занять свои места. Провожающих просим выйти из вагонов.","Yoʻlovchilardan oʻz joylarini egallashlarini soʻraymiz. Kuzatuvchilardan vagonlardan chiqishlarini soʻraymiz."],
 [0,"Внимание! Поезд номер семнадцать до Бухары задерживается на сорок минут по техническим причинам.","Diqqat! Buxoroga boruvchi oʻn yettinchi poyezd texnik sabablarga koʻra qirq daqiqaga kechikmoqda."],
 [0,"Приносим извинения за доставленные неудобства.","Keltirilgan noqulayliklar uchun uzr soʻraymiz."],
 [0,"Пассажир Каримов, вас ожидают у справочного бюро на первом этаже.","Yoʻlovchi Karimov, sizni birinchi qavatdagi maʼlumot byurosi yonida kutishmoqda."],
 [0,"Напоминаем: курение на территории вокзала запрещено.","Eslatamiz: vokzal hududida chekish taqiqlanadi."],
 [0,"Не оставляйте свои вещи без присмотра.","Narsalaringizni qarovsiz qoldirmang."]],
 q:[["«Afrosiyob» qaysi yoʻldan joʻnaydi?","Uchinchi","Birinchi","Oʻn yettinchi"],["Qaysi poyezd kechikmoqda?","Buxoroga boruvchi 17-poyezd","Samarqandga boruvchi","Moskvaga boruvchi"],["Qancha kechikmoqda?","40 daqiqa","4 soat","14 daqiqa"],["Karimovni qayerda kutishmoqda?","Maʼlumot byurosi yonida","Kassada","Platformada"],["Vokzalda nima taqiqlanadi?","Chekish","Ovqatlanish","Telefonda gaplashish"]]},
{ t:"Лекция: как работает память", i:"🎓", lv:"C1", kind:"Maʼruza", sp:[["Профессор","👨‍🏫",0.85,1.0]], l:[
 [0,"Итак, коллеги, сегодня мы поговорим о том, как работает человеческая память.","Xoʻsh, hamkasblar, bugun inson xotirasi qanday ishlashi haqida gaplashamiz."],
 [0,"Принято выделять три основных этапа: кодирование, хранение и воспроизведение.","Uchta asosiy bosqichni ajratish odat tusiga kirgan: kodlash, saqlash va qayta tiklash."],
 [0,"На этапе кодирования информация поступает в кратковременную память. Её объём, кстати, весьма ограничен — примерно семь элементов.","Kodlash bosqichida axborot qisqa muddatli xotiraga tushadi. Uning hajmi, aytgancha, ancha cheklangan — taxminan yetti element."],
 [0,"Чтобы информация перешла в долговременную память, её нужно повторять, а ещё лучше — связать с уже известным.","Axborot uzoq muddatli xotiraga oʻtishi uchun uni takrorlash, yaxshisi esa allaqachon maʼlum narsa bilan bogʻlash kerak."],
 [0,"Здесь важную роль играет сон. Именно во сне мозг сортирует и закрепляет то, что мы узнали за день.","Bu yerda uyqu muhim rol oʻynaydi. Aynan uyquda miya kun davomida bilganlarimizni saralaydi va mustahkamlaydi."],
 [0,"Ещё в девятнадцатом веке немецкий психолог Эббингауз описал так называемую кривую забывания.","Oʻn toʻqqizinchi asrdayoq nemis psixologi Ebbingauz «unutish egri chizigʻi» deb ataladigan narsani tasvirlagan."],
 [0,"Согласно его данным, уже через сутки мы забываем больше половины новой информации.","Uning maʼlumotlariga koʻra, bir sutkadan keyinoq yangi axborotning yarmidan koʻpini unutamiz."],
 [0,"Отсюда практический вывод: повторять материал нужно с увеличивающимися интервалами.","Bundan amaliy xulosa: materialni ortib boruvchi oraliqlar bilan takrorlash kerak."],
 [0,"Например, через день, через три дня, через неделю, через месяц.","Masalan, bir kundan keyin, uch kundan keyin, bir haftadan keyin, bir oydan keyin."],
 [0,"Кстати, именно на этом принципе построены карточки в вашем приложении для изучения языка.","Aytgancha, til oʻrganish ilovangizdagi kartochkalar aynan shu tamoyilga qurilgan."],
 [0,"На следующей лекции мы обсудим эмоциональную память. Спасибо за внимание!","Keyingi maʼruzada emotsional xotirani muhokama qilamiz. Eʼtiboringiz uchun rahmat!"]],
 q:[["Xotiraning nechta bosqichi ajratiladi?","Uchta","Ikkita","Beshta"],["Qisqa muddatli xotira hajmi","Taxminan 7 element","100 element","1 element"],["Uyquda miya nima qiladi?","Bilganlarni saralaydi va mustahkamlaydi","Hammasini oʻchiradi","Dam oladi, xolos"],["Unutish egri chizigʻini kim tasvirlagan?","Ebbingauz","Freyd","Pavlov"],["Bir sutkadan keyin qancha unutiladi?","Yarmidan koʻpi","Hech narsa","10 foizi"],["Amaliy xulosa","Ortib boruvchi oraliqlar bilan takrorlash","Bir marta yodlash yetarli","Kechasi oʻqish"]]},
{ t:"Звонок в службу поддержки", i:"☎️", lv:"B2", kind:"Telefon suhbati", sp:[["Оператор","🎧",1.15,1.1],["Клиент","🙋‍♂️",0.9,1.05]], l:[
 [0,"Здравствуйте, служба поддержки, меня зовут Ольга. Чем могу помочь?","Assalomu alaykum, qoʻllab-quvvatlash xizmati, ismim Olga. Qanday yordam bera olaman?"],
 [1,"Здравствуйте. У меня третий день не работает интернет, а я, между прочим, работаю из дома.","Assalomu alaykum. Uch kundan beri internetim ishlamayapti, men esa, aytgancha, uydan ishlayman."],
 [0,"Понимаю, приношу извинения. Назовите, пожалуйста, номер договора.","Tushunaman, uzr soʻrayman. Iltimos, shartnoma raqamini ayting."],
 [1,"Сейчас… Два, восемь, четыре, пять, ноль, один.","Hozir… Ikki, sakkiz, toʻrt, besh, nol, bir."],
 [0,"Спасибо. Вижу, в вашем районе проводятся плановые работы. Вас должны были предупредить по СМС.","Rahmat. Koʻryapman, tumaningizda rejali ishlar olib borilmoqda. Sizni SMS orqali ogohlantirishlari kerak edi."],
 [1,"Никакого СМС я не получал! И когда всё это закончится?","Hech qanday SMS olmadim! Bularning hammasi qachon tugaydi?"],
 [0,"Работы завершатся сегодня до восемнадцати часов. В качестве компенсации мы начислим вам бесплатную неделю.","Ishlar bugun soat oʻn sakkizgacha tugaydi. Kompensatsiya sifatida sizga bepul bir hafta qoʻshamiz."],
 [1,"Ну, хоть что-то. А если вечером не заработает?","Hech boʻlmasa shu. Agar kechqurun ishlamasa-chi?"],
 [0,"Тогда перезвоните нам, и мы отправим мастера на дом в течение суток.","Unda bizga qayta qoʻngʻiroq qiling, biz bir sutka ichida uyingizga usta yuboramiz."],
 [1,"Хорошо, спасибо.","Yaxshi, rahmat."]],
 q:[["Mijozning muammosi","Internet ishlamayapti","Telefon buzilgan","Hisob notoʻgʻri"],["Qancha vaqtdan beri?","Uch kun","Bir hafta","Bir soat"],["Sabab nima?","Rejali ishlar","Toʻlov qilinmagan","Kabel uzilgan"],["Ishlar qachon tugaydi?","Bugun soat 18 gacha","Ertaga","Bir haftadan keyin"],["Kompensatsiya","Bepul bir hafta","Pul qaytarish","Yangi router"],["Kechqurun ishlamasa nima boʻladi?","Bir sutkada usta keladi","Shartnoma bekor qilinadi","Hech narsa"]]},
{ t:"Подкаст: зачем учить языки", i:"🎧", lv:"C1", kind:"Podkast", sp:[["Ведущий","🧔",0.9,1.1],["Гостья","👩‍🔬",1.15,1.08]], l:[
 [0,"Всем привет, с вами подкаст «Мысли вслух». Сегодня у нас в гостях лингвист, которая говорит на семи языках.","Hammaga salom, siz bilan «Ovoz chiqarib oʻylash» podkasti. Bugun mehmonimiz — yetti tilda gapiradigan tilshunos."],
 [1,"Привет! Ну, на семи — это громко сказано. Свободно — на четырёх, на остальных скорее объясняюсь.","Salom! Yettida — bu baland gap. Erkin — toʻrttasida, qolganlarida koʻproq tushuntira olaman, xolos."],
 [0,"Скромничаете! Скажите, а зачем вообще учить языки, если есть переводчики в телефоне?","Kamtarlik qilyapsiz! Ayting-chi, telefonda tarjimonlar boʻlsa, umuman tillarni nima uchun oʻrganish kerak?"],
 [1,"Знаете, это всё равно что спросить: зачем учиться готовить, если есть доставка.","Bilasizmi, bu «yetkazib berish xizmati boʻlsa, nima uchun ovqat pishirishni oʻrganish kerak» deb soʻrash bilan barobar."],
 [1,"Переводчик передаст смысл, но не передаст шутку, интонацию, культурный контекст.","Tarjimon maʼnoni yetkazadi, lekin hazilni, ohangni, madaniy kontekstni yetkaza olmaydi."],
 [0,"То есть язык — это не только средство общения?","Yaʼni til — faqat muloqot vositasi emasmi?"],
 [1,"Конечно нет. Это способ думать. Когда я говорю по-русски, я, честно говоря, даже шучу иначе.","Albatta yoʻq. Bu fikrlash usuli. Rus tilida gapirganimda, rostini aytsam, hatto boshqacha hazillashaman."],
 [0,"А какой самый главный совет вы дали бы нашим слушателям?","Tinglovchilarimizga eng asosiy qanday maslahat bergan boʻlardingiz?"],
 [1,"Не ждите, пока будете готовы. Говорите с первого дня, с ошибками. Ошибки — это не провал, а топливо.","Tayyor boʻlishingizni kutmang. Birinchi kundan, xatolar bilan gapiring. Xatolar — muvaffaqiyatsizlik emas, yoqilgʻi."],
 [0,"Отличная мысль, чтобы закончить. Спасибо, что пришли!","Yakunlash uchun ajoyib fikr. Kelganingiz uchun rahmat!"]],
 q:[["Mehmon nechta tilda erkin gapiradi?","Toʻrtta","Yettita","Ikkita"],["Tarjimon nimani yetkaza olmaydi?","Hazil, ohang, madaniy kontekstni","Maʼnoni","Soʻzlarni"],["Mehmon savolni nimaga oʻxshatadi?","Ovqat yetkazib berish va pishirishni oʻrganishga","Sportga","Sayohatga"],["Mehmon uchun til nima?","Fikrlash usuli","Faqat ish quroli","Oʻyin"],["Asosiy maslahat","Birinchi kundan xatolar bilan gapirish","Avval grammatikani tugatish","Faqat tinglash"],["«Это громко сказано» maʼnosi","Bu oshirib aytilgan","Bu baland ovozda aytilgan","Bu toʻgʻri"]]},
{ t:"Экскурсия по Бухаре", i:"🕌", lv:"B2", kind:"Ekskursiya", sp:[["Гид","🧕",1.1,1.02],["Турист","🧑‍🦰",0.9,1.05]], l:[
 [0,"Дорогие гости, мы с вами стоим у минарета Калян. Его высота — почти сорок семь метров.","Aziz mehmonlar, biz Kalon minorasi yonida turibmiz. Uning balandligi — qariyb qirq yetti metr."],
 [0,"Минарет был построен в 1127 году и пережил почти девять веков, включая землетрясения и войны.","Minora 1127-yilda qurilgan va qariyb toʻqqiz asrni, jumladan zilzila va urushlarni boshidan kechirgan."],
 [1,"Простите, а правда, что его не тронул даже Чингисхан?","Kechirasiz, uni hatto Chingizxon ham buzmagani rostmi?"],
 [0,"Да, есть такая легенда. Чингисхан поднял голову, чтобы рассмотреть вершину, и у него упала шапка.","Ha, shunday afsona bor. Chingizxon choʻqqini koʻrish uchun boshini koʻtarganda, telpagi tushib ketgan."],
 [0,"Чтобы поднять её, ему пришлось поклониться. И он сказал: этот минарет достоин того, чтобы его сохранить.","Uni olish uchun taʼzim qilishiga toʻgʻri kelgan. Va u: bu minora saqlab qolishga loyiq, degan."],
 [1,"Красивая история! А для чего его строили — только для призыва на молитву?","Chiroyli hikoya! Uni nima uchun qurishgan — faqat azon uchunmi?"],
 [0,"Не только. Он служил и маяком для караванов в пустыне, и наблюдательной башней.","Faqat emas. U choʻldagi karvonlar uchun mayoq ham, kuzatuv minorasi ham boʻlgan."],
 [0,"А теперь пройдёмте к медресе Мири Араб — оно до сих пор действует.","Endi Mir Arab madrasasiga oʻtaylik — u hozirgacha faoliyat koʻrsatadi."]],
 q:[["Kalon minorasining balandligi","Qariyb 47 metr","17 metr","100 metr"],["Minora qachon qurilgan?","1127-yilda","1927-yilda","1527-yilda"],["Afsonada Chingizxonning nimasi tushib ketgan?","Telpagi","Qilichi","Uzugi"],["Minora yana nima vazifasini bajargan?","Karvonlar uchun mayoq","Saroy","Bozor"],["Keyin qayerga borishadi?","Mir Arab madrasasiga","Registonga","Bozorga"]]},
{ t:"Совещание в офисе", i:"🗂", lv:"C1", kind:"Ish yigʻilishi", sp:[["Руководитель","👩‍💼",1.05,1.05],["Маркетолог","👨‍💻",0.95,1.12],["Финансист","🧑‍💼",0.8,1.0]], l:[
 [0,"Коллеги, давайте начнём. Повестка одна: запуск нового продукта. Сергей, вам слово.","Hamkasblar, boshlaylik. Kun tartibi bitta: yangi mahsulotni ishga tushirish. Sergey, soʻz sizga."],
 [1,"Спасибо. Если коротко: по нашим опросам, спрос есть, особенно среди молодёжи до тридцати.","Rahmat. Qisqacha: soʻrovlarimizga koʻra, talab bor, ayniqsa oʻttiz yoshgacha yoshlar orasida."],
 [1,"Предлагаю стартовать в марте и сделать упор на соцсети.","Martda boshlashni va ijtimoiy tarmoqlarga urgʻu berishni taklif qilaman."],
 [2,"Позвольте вмешаться. Бюджет на рекламу, который вы заложили, превышает план на сорок процентов.","Aralashishimga ruxsat bering. Siz koʻzda tutgan reklama byudjeti rejadan qirq foizga oshib ketgan."],
 [1,"Да, но без активной кампании мы просто потеряемся среди конкурентов.","Ha, lekin faol kampaniyasiz biz raqobatchilar orasida shunchaki yoʻqolib qolamiz."],
 [2,"Я не против кампании. Я предлагаю разбить её на этапы и смотреть на результаты.","Men kampaniyaga qarshi emasman. Uni bosqichlarga boʻlib, natijalarga qarashni taklif qilaman."],
 [0,"Мне кажется, это разумный компромисс. Сергей, сможете подготовить поэтапный план?","Menimcha, bu oqilona murosa. Sergey, bosqichma-bosqich reja tayyorlay olasizmi?"],
 [1,"Да, к пятнице будет.","Ha, jumagacha boʻladi."],
 [0,"Отлично. Тогда фиксируем: старт в марте, бюджет — поэтапно, план — к пятнице. Всем спасибо.","Ajoyib. Unda qayd etamiz: start martda, byudjet — bosqichma-bosqich, reja — jumagacha. Hammaga rahmat."]],
 q:[["Yigʻilish kun tartibi","Yangi mahsulotni ishga tushirish","Ishdan boʻshatish","Yangi ofis"],["Talab asosan kimlar orasida?","30 yoshgacha yoshlar","Pensionerlar","Bolalar"],["Moliyachi nimaga eʼtiroz bildirdi?","Reklama byudjeti 40% oshib ketgan","Start sanasiga","Mahsulot nomiga"],["Moliyachi nimani taklif qildi?","Kampaniyani bosqichlarga boʻlish","Kampaniyani bekor qilish","Byudjetni ikki baravar oshirish"],["Reja qachongacha tayyor boʻladi?","Jumagacha","Martgacha","Ertaga"],["Yakuniy qaror","Mart, bosqichma-bosqich byudjet","Aprel, toʻliq byudjet","Loyiha bekor"]]},
{ t:"Прогноз погоды и пробки", i:"🌦", lv:"B1", kind:"Radio", sp:[["Ведущий","📻",0.95,1.08]], l:[
 [0,"Друзья, доброе утро! Сейчас семь часов пятнадцать минут, и вот что происходит на дорогах.","Doʻstlar, xayrli tong! Hozir soat yetti-yu oʻn besh daqiqa va mana yoʻllarda nima boʻlyapti."],
 [0,"На кольцевой дороге авария, движение затруднено. Лучше объезжайте через центр.","Halqa yoʻlida avariya, harakat qiyinlashgan. Yaxshisi, markaz orqali aylanib oʻting."],
 [0,"На проспекте Амира Темура ремонт, одна полоса закрыта до конца недели.","Amir Temur shohkoʻchasida taʼmir, bitta qator hafta oxirigacha yopiq."],
 [0,"Теперь погода. Днём до двадцати пяти градусов тепла, солнечно.","Endi ob-havo. Kunduzi yigirma besh daraja issiq, quyoshli."],
 [0,"Но вечером возможен небольшой дождь, так что зонт лучше взять с собой.","Lekin kechqurun biroz yomgʻir yogʻishi mumkin, shuning uchun soyabonni olib olgan maʼqul."],
 [0,"А в выходные — настоящее лето: до тридцати градусов!","Dam olish kunlari esa — haqiqiy yoz: oʻttiz darajagacha!"],
 [0,"Хорошего вам дня, и не забывайте улыбаться!","Kuningiz xayrli oʻtsin va jilmayishni unutmang!"]],
 q:[["Hozir soat necha?","7:15","8:15","7:50"],["Halqa yoʻlida nima boʻldi?","Avariya","Taʼmir","Bayram"],["Amir Temur shohkoʻchasida nima?","Taʼmir, bitta qator yopiq","Avariya","Yoʻl ochiq"],["Kunduzi harorat qancha?","+25","+30","+15"],["Kechqurun nima kutilmoqda?","Biroz yomgʻir","Qor","Kuchli shamol"]]},
{ t:"Спор о воспитании детей", i:"👨‍👩‍👧", lv:"C1", kind:"Teledebat", sp:[["Модератор","🎙",1.0,1.05],["Психолог","👩‍🏫",1.15,1.05],["Отец","👨",0.85,1.08]], l:[
 [0,"Тема сегодняшней дискуссии: нужно ли ограничивать детям доступ к гаджетам?","Bugungi munozara mavzusi: bolalarning gadjetlardan foydalanishini cheklash kerakmi?"],
 [1,"Безусловно. Исследования однозначно связывают избыток экранного времени с проблемами сна и внимания.","Shubhasiz. Tadqiqotlar ortiqcha ekran vaqtini uyqu va diqqat muammolari bilan aniq bogʻlaydi."],
 [2,"Позвольте не согласиться. Запреты только подогревают интерес. Мой сын через планшет выучил английский!","Qoʻshilmaslikka ijozat bering. Taqiqlar faqat qiziqishni kuchaytiradi. Oʻgʻlim planshet orqali ingliz tilini oʻrgandi!"],
 [1,"Я не говорю о запретах. Речь идёт о разумных рамках и о качестве контента.","Men taqiqlar haqida gapirmayapman. Gap oqilona chegaralar va kontent sifati haqida ketyapti."],
 [2,"С этим я, пожалуй, соглашусь. Но кто определяет, что разумно?","Bunga, ehtimol, qoʻshilaman. Lekin nima oqilona ekanini kim belgilaydi?"],
 [1,"Родители — вместе с ребёнком. Важно договариваться, а не диктовать.","Ota-onalar — bola bilan birgalikda. Buyruq bermay, kelishish muhim."],
 [0,"Получается, вы оба за баланс, только с разных сторон?","Demak, ikkalangiz ham muvozanat tarafdorisiz, faqat turli tomondan?"],
 [2,"Выходит, что так. Главное — чтобы гаджет не заменял живое общение.","Shunday chiqyapti. Asosiysi — gadjet jonli muloqot oʻrnini bosmasin."],
 [0,"Прекрасный итог. Спасибо участникам!","Ajoyib yakun. Ishtirokchilarga rahmat!"]],
 q:[["Munozara mavzusi","Bolalarga gadjetlarni cheklash","Maktab formasi","Uy vazifasi"],["Psixolog ortiqcha ekran vaqtini nima bilan bogʻlaydi?","Uyqu va diqqat muammolari","Yaxshi baholar","Sport"],["Ota oʻgʻli haqida nima deydi?","Planshet orqali ingliz tilini oʻrgangan","Planshetni sindirgan","Kitob oʻqimaydi"],["Psixolog nimani taklif qiladi?","Oqilona chegaralar va kelishish","Toʻliq taqiq","Hech qanday cheklov"],["Yakuniy fikr","Gadjet jonli muloqot oʻrnini bosmasin","Gadjetlar zararsiz","Gadjetlarni taqiqlash kerak"],["«Позвольте не согласиться» — qanday uslub?","Muloyim eʼtiroz","Qoʻpol rad","Rozilik"]]},
{ t:"Аудиогид: Третьяковская галерея", i:"🖼", lv:"C1", kind:"Audiogid", sp:[["Аудиогид","🎧",1.05,0.98]], l:[
 [0,"Добро пожаловать в Государственную Третьяковскую галерею — одну из крупнейших коллекций русского искусства.","Davlat Tretyakov galereyasiga xush kelibsiz — rus sanʼatining eng yirik kolleksiyalaridan biri."],
 [0,"Галерея названа в честь купца Павла Третьякова, который в 1892 году передал своё собрание в дар Москве.","Galereya 1892-yilda oʻz kolleksiyasini Moskvaga hadya qilgan savdogar Pavel Tretyakov sharafiga nomlangan."],
 [0,"Перед вами картина Ивана Шишкина «Утро в сосновом лесу».","Oldingizda Ivan Shishkinning «Qaragʻayzordagi tong» kartinasi."],
 [0,"Любопытно, что медведей на ней написал не Шишкин, а его друг, художник Константин Савицкий.","Qizigʻi shundaki, undagi ayiqlarni Shishkin emas, uning doʻsti, rassom Konstantin Savitskiy chizgan."],
 [0,"Однако Третьяков, купив картину, стёр подпись Савицкого, считая основным автором Шишкина.","Biroq Tretyakov kartinani sotib olgach, Shishkinni asosiy muallif deb hisoblab, Savitskiyning imzosini oʻchirgan."],
 [0,"В народе эту картину часто называют просто «Три медведя», хотя медвежат на ней четверо.","Xalq orasida bu kartinani koʻpincha shunchaki «Uch ayiq» deyishadi, garchi unda toʻrtta ayiqcha boʻlsa ham."],
 [0,"Пройдите, пожалуйста, в следующий зал, где представлено творчество Ильи Репина.","Iltimos, Ilya Repin ijodi namoyish etilgan keyingi zalga oʻting."]],
 q:[["Galereya kimning sharafiga nomlangan?","Savdogar Pavel Tretyakov","Ivan Shishkin","Ilya Repin"],["Tretyakov kolleksiyani qachon hadya qilgan?","1892-yilda","1792-yilda","1992-yilda"],["Kartinadagi ayiqlarni kim chizgan?","Konstantin Savitskiy","Shishkinning oʻzi","Repin"],["Tretyakov nima qilgan?","Savitskiy imzosini oʻchirgan","Kartinani sotgan","Ayiqlarni chizgan"],["Kartinada nechta ayiqcha bor?","Toʻrtta","Uchta","Ikkita"]]},
{ t:"Голосовое сообщение от друга", i:"💬", lv:"B1", kind:"Ovozli xabar", sp:[["Дима","🧑",0.95,1.15]], l:[
 [0,"Слушай, привет, это Дима. Короче, планы немного поменялись.","Qara, salom, bu Dima. Qisqasi, rejalar biroz oʻzgardi."],
 [0,"Мы встречаемся не в шесть, а в полседьмого, потому что Аня задерживается на работе.","Oltida emas, olti yarimda uchrashamiz, chunki Anya ishda ushlanib qolyapti."],
 [0,"И не у кинотеатра, а прямо в кафе «Самовар», оно напротив, знаешь?","Va kinoteatr oldida emas, toʻgʻridan-toʻgʻri «Samovar» kafesida, u qarshisida, bilasanmi?"],
 [0,"Билеты я уже купил, сеанс в восемь. Деньги потом отдашь, не парься.","Chiptalarni allaqachon oldim, seans soat sakkizda. Pulni keyin berasan, qaygʻurma."],
 [0,"А, и захвати, пожалуйста, зарядку, у меня телефон садится.","A, va iltimos, quvvatlagichni olib kel, telefonim oʻchyapti."],
 [0,"Ну всё, до вечера! Если что — пиши.","Boʻldi, kechgacha! Biror narsa boʻlsa — yoz."]],
 q:[["Uchrashuv soat nechaga koʻchdi?","Olti yarimga","Oltiga","Sakkizga"],["Nega?","Anya ishda ushlanib qolyapti","Kino bekor qilindi","Dima kasal"],["Qayerda uchrashishadi?","«Samovar» kafesida","Kinoteatr oldida","Dimaning uyida"],["Seans soat nechada?","Sakkizda","Yettida","Oltida"],["Dima nima olib kelishni soʻraydi?","Quvvatlagichni","Pulni","Chiptalarni"],["«Не парься» maʼnosi","Qaygʻurma","Shoshil","Kech qolma"]]},
{ t:"Выступление на конференции", i:"🎤", lv:"C1", kind:"Nutq", sp:[["Спикер","👩‍💼",1.1,1.02]], l:[
 [0,"Уважаемые коллеги! Позвольте начать с простого вопроса: сколько воды вы выпили сегодня?","Hurmatli hamkasblar! Oddiy savoldan boshlashga ruxsat bering: bugun qancha suv ichdingiz?"],
 [0,"А теперь подумайте: сколько воды ушло на производство вашей утренней чашки кофе? Около ста сорока литров.","Endi oʻylab koʻring: ertalabki bir chashka qahvangizni ishlab chiqarishga qancha suv ketgan? Taxminan bir yuz qirq litr."],
 [0,"Это так называемая виртуальная вода, и именно о ней пойдёт речь в моём докладе.","Bu «virtual suv» deb ataladigan narsa va maʼruzam aynan u haqida."],
 [0,"Центральная Азия — один из самых вододефицитных регионов мира. Трагедия Аральского моря — тому печальное доказательство.","Markaziy Osiyo — dunyodagi eng suv tanqis mintaqalardan biri. Orol dengizi fojiasi — buning achchiq isboti."],
 [0,"При этом значительная часть воды до сих пор теряется из-за устаревших систем орошения.","Shu bilan birga, suvning katta qismi hamon eskirgan sugʻorish tizimlari tufayli yoʻqotilmoqda."],
 [0,"Капельное орошение позволяет сократить расход воды почти вдвое, не снижая урожайности.","Tomchilatib sugʻorish hosildorlikni pasaytirmasdan suv sarfini qariyb ikki baravar qisqartirish imkonini beradi."],
 [0,"Подводя итог, хочу подчеркнуть: вода — это не бесконечный ресурс, а общее наследие, которое мы обязаны сохранить.","Xulosa qilib, taʼkidlamoqchiman: suv — cheksiz resurs emas, balki biz saqlab qolishga majbur boʻlgan umumiy meros."],
 [0,"Благодарю за внимание и с удовольствием отвечу на ваши вопросы.","Eʼtiboringiz uchun rahmat, savollaringizga mamnuniyat bilan javob beraman."]],
 q:[["Bir chashka qahvaga qancha «virtual suv» ketadi?","~140 litr","1 litr","1400 litr"],["Maʼruza mavzusi","Virtual suv va suv tanqisligi","Qahva tarixi","Neft"],["Qaysi fojia tilga olingan?","Orol dengizi","Chernobil","Zilzila"],["Suv nima sababdan yoʻqotilmoqda?","Eskirgan sugʻorish tizimlari","Yomgʻir kamligi","Aholi koʻpligi"],["Tomchilatib sugʻorish suv sarfini qanchaga qisqartiradi?","Qariyb ikki baravar","10 foizga","Umuman qisqartirmaydi"],["Spiker nutqni qanday boshladi?","Ritorik savol bilan","Hazil bilan","Statistika bilan"]]}
];

/* ---------- Ovoz ---------- */
let lsTok = 0;
async function lsSay(text, sp, rate){
  const w = vaWord(text, sp && sp[2]);
  if (w) { const ok = await vaWordPlay(w, (rate || 1)); if (ok !== null) return; }
  return lsTts(text, sp, rate);
}
function lsTts(text, sp, rate){
  return new Promise(res => {
    const est = 700 + text.length * 65 / rate;
    if (!("speechSynthesis" in window)) return setTimeout(res, est);
    let done = false; const fin = () => { if (!done) { done = true; clearTimeout(tm); res(); } };
    const u = utter(typeof vClean === "function" ? vClean(text) : text, false);
    const pv = typeof vVoiceFor === "function" ? vVoiceFor(sp[2]) : { v:null, p:1 }; if (pv.v) { u.voice = pv.v; u.lang = pv.v.lang; } u.pitch = pv.p;
    u.rate = Math.min(1.6, rate * sp[3] * (typeof vRate === "function" ? vRate() : 0.95)); u.onend = fin; u.onerror = fin;
    const tm = setTimeout(fin, est * 1.8 + 1500);
    try { keepU.push(u); if (keepU.length > 20) keepU.splice(0, 10); speechSynthesis.speak(u); speechSynthesis.resume(); } catch(e) { fin(); }
  });
}
async function lsPlay(x, from, rate, onLine){
  const tok = ++lsTok; try { if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); await new Promise(r => setTimeout(r, 150)); } } catch(e) {}
  for (let k = from; k < x.l.length; k++) {
    if (tok !== lsTok) return false;
    onLine && onLine(k);
    await lsSay(x.l[k][1], x.sp[x.l[k][0]], rate);
    if (tok !== lsTok) return false;
    await new Promise(r => setTimeout(r, 250));
  }
  onLine && onLine(-1); return true;
}
function lsStop(){ lsTok++; vaWordStop(); try { speechSynthesis.cancel(); } catch(e) {} }

/* ---------- Test ---------- */
function listenItems(x){
  const items = x.q.map(([q, ...o]) => ({ kind:"choice", q, a:o[0], opts:shuffle(o), sub:"🎧 Eshitganingiz asosida" }));
  const lines = x.l.map(z => [z[1], z[2]]);
  pick(lines, 2).forEach(e => items.push(exTr(e, lines, true)));
  pick(lines.filter(okSent), 2).forEach(e => { const g = exGap(e, lines); if (g) items.push(g); });
  const ph = uniq(lines.flatMap(e => e[0].split(/[,.!?:;—]+/).map(s => s.trim()).filter(s => { const n = s.split(" ").length; return n >= 2 && n <= 4 && /^[А-Яа-яЁё\s-]+$/.test(s); })));
  pick(ph, 2).forEach(p => items.push({ kind:"type", dict:true, a:p, uz:"" }));
  return items;
}

/* ---------- Sahifa ---------- */
let lsRate = 1;
function listenPlay(i, back, show){
  const x = LISTEN[i]; back = back || listenHub; lsStop();
  S.st.lis = S.st.lis || {};
  const who = k => x.sp[k];
  page(`${x.i} ${esc(x.t)}`, `
  <div class="row"><span class="badge">${x.lv}</span><span class="muted small">${esc(x.kind)} · ${x.l.length} replika · ${x.sp.length} ovoz</span></div>
  <div class="ls-stage card"><div class="ls-avs">${x.sp.map((s, k) => `<div class="ls-av" data-a="${k}"><div class="e">${s[1]}</div><small>${esc(s[0])}</small></div>`).join("")}</div>
    <div class="ls-wave" id="lw">${Array.from({ length: 28 }, (_, k) => `<i style="animation-delay:${(k % 7) * .09}s"></i>`).join("")}</div>
    <div class="ls-cap" id="lc">${show ? "" : "🙈 Matn yashirin — faqat quloq bilan tushunishga harakat qiling"}</div>
    <div class="ls-bar"><i id="lb"></i></div></div>
  <div class="seg" id="lr"><button data-r="0.8" class="${lsRate === 0.8 ? "on" : ""}">🐢 0.8×</button><button data-r="1" class="${lsRate === 1 ? "on" : ""}">1×</button><button data-r="1.15" class="${lsRate === 1.15 ? "on" : ""}">⚡ Jonli 1.15×</button></div>
  <div class="row mt"><button class="btn" id="lp">▶ Tinglash</button><button class="btn sec" id="ls">⏸ Toʻxtatish</button></div>
  <div class="card small muted mt">1️⃣ Avval matnsiz 1–2 marta tinglang · 2️⃣ Savollarga javob bering · 3️⃣ Transkriptni oʻqib, notanish joylarni qayta tinglang</div>
  <button class="btn mt" id="lq">❓ Tushunish testi (${x.q.length + 6} savol)</button>
  ${vBtn("lv", "Transkript, tarjima va video-test bilan")}
  <button class="btn sec mt" id="lt">${show ? "🙈 Transkriptni yashirish" : "📄 Transkript va tarjima"}</button>
  <div id="ltx">${show ? x.l.map(([w, r, u], k) => `<div class="ls-line" data-k="${k}"><b>${who(w)[1]} ${esc(who(w)[0])}:</b> <span class="r">${esc(r)}</span><div class="u">${esc(u)}</div></div>`).join("") : ""}</div>`, back);
  const hl = k => {
    $$(".ls-av").forEach(a => a.classList.toggle("on", k >= 0 && +a.dataset.a === x.l[k][0]));
    $$(".ls-line").forEach(a => a.classList.toggle("on", +a.dataset.k === k));
    const w = $("#lw"); if (w) w.classList.toggle("on", k >= 0);
    const b = $("#lb"); if (b) b.style.width = (k < 0 ? 100 : k / x.l.length * 100) + "%";
    const c = $("#lc"); if (c && show && k >= 0) c.textContent = x.l[k][1];
  };
  $("#lr").onclick = e => { const b = e.target.closest("[data-r]"); if (!b) return; lsRate = +b.dataset.r; $$("#lr button").forEach(z => z.classList.toggle("on", z === b)); };
  $("#lp").onclick = () => lsPlay(x, 0, lsRate, hl).then(ok => { if (ok) { S.st.lisPlays = (S.st.lisPlays || 0) + 1; save(); } });
  $("#ls").onclick = () => { lsStop(); hl(-1); };
  $("#lt").onclick = () => listenPlay(i, back, !show);
  $("#lv").onclick = () => { lsStop(); videoListen(i, () => listenPlay(i, back)); };
  $$(".ls-line").forEach(el => el.onclick = () => { const k = +el.dataset.k; lsStop(); hl(k); lsSay(x.l[k][1], x.sp[x.l[k][0]], lsRate).then(() => hl(-1)); });
  $("#lq").onclick = () => { lsStop(); runQuiz(shuffle(listenItems(x)), `🎧 ${x.t}`, pct => {
    if (pct >= .7) { const first = !S.st.lis[i]; S.st.lis[i] = 1; markToday("path"); addXp(first ? 20 : 5); return first ? "🎧 Tinglab tushunish oʻzlashtirildi! +20 XP" : "+5 XP"; }
    return "Yana bir bor tinglab, transkript bilan solishtiring.";
  }, () => listenPlay(i, back)); };
}
function listenHub(back){
  back = typeof back === "function" ? back : home; lsStop();
  S.st.lis = S.st.lis || {};
  const done = Object.keys(S.st.lis).length;
  const lvls = ["B1","B2","C1"];
  page("🎧 Tinglab tushunish", `
  <div class="vhero" style="background:linear-gradient(135deg,#0ea5e9,#6366f1,#a855f7)"><div class="big">🎧</div><h2>Jonli nutqni tinglash</h2><p>Radio, intervyu, maʼruza, podkast, eʼlonlar — tabiiy tezlikda, turli ovozlar bilan. Matn yashirin: haqiqiy hayotdagidek faqat quloq bilan tushunasiz.</p>
    <div class="pb"><i style="width:${done / LISTEN.length * 100}%"></i></div><div class="small" style="margin-top:6px">Oʻzlashtirildi: ${done} / ${LISTEN.length}</div></div>
  ${lvls.map(lv => { const ids = LISTEN.map((_, k) => k).filter(k => LISTEN[k].lv === lv); return ids.length ? `<div class="sec-t">${lv}</div>` + ids.map(k => { const x = LISTEN[k]; return `<button class="item" data-l="${k}"><div class="ico">${S.st.lis[k] ? "✅" : x.i}</div><div class="grow"><div class="t">${esc(x.t)}</div><div class="s">${esc(x.kind)} · ${x.sp.map(s => s[1]).join("")} · ${x.l.length} replika</div></div><span style="font-size:20px">🎧</span></button>`; }).join("") : ""; }).join("")}`, back);
  $$("[data-l]").forEach(b => b.onclick = () => listenPlay(+b.dataset.l, () => listenHub(back)));
}

/* ---------- Video versiyasi ---------- */
function listenScenes(i){
  const x = LISTEN[i], sc = [];
  sc.push({ ch:"🎬 Kirish", bg:5, html:`<div class="v-intro"><div class="v-ic vi" data-k="i">${x.i}</div><div class="v-lv vi" data-k="v">${x.lv} · ${esc(x.kind)}</div><h2 class="v-t vi" data-k="t">${esc(x.t)}</h2>
    <div class="v-avs vi" data-k="a">${x.sp.map(s => `<div>${s[1]}<small>${esc(s[0])}</small></div>`).join("")}</div></div>`,
    steps:[{ t:"show", s:'[data-k="i"], [data-k="v"]' }, { t:"show", s:'[data-k="t"]' }, { t:"show", s:'[data-k="a"]' }, { t:"say", l:"uz", x:"Avval matnsiz tinglaymiz. Keyin har bir replikani matn va tarjima bilan tahlil qilamiz." }] });
  sc.push({ ch:"👂 Matnsiz tinglash", bg:2, html:`<div class="v-intro"><div class="v-ic" style="font-size:80px">🎧</div><div class="v-s">Faqat quloq bilan tushunishga harakat qiling</div></div>`,
    steps:x.l.map(([w, r]) => ({ t:"say", l:"ru", x:r, pitch:x.sp[w][2] })) });
  x.l.forEach(([w, r, u], k) => sc.push({ ch:"📄 Transkript", bg:1 + k % 4, html:`<div class="v-dl"><div class="v-bub ${w % 2 ? "me" : "you"} vi" data-k="b"><div class="who">${x.sp[w][1]} ${esc(x.sp[w][0])}</div>
    <div class="r v-ru" style="font-size:19px">${r.split(" ").map(z => `<span class="vw in">${esc(z)}</span>`).join(" ")}</div><div class="u vi" data-k="u">${esc(u)}</div></div></div>`,
    steps:[{ t:"show", s:'[data-k="b"]' }, { t:"say", l:"ru", x:r, pitch:x.sp[w][2], kar:1 }, { t:"show", s:'[data-k="u"]' }, { t:"say", l:"uz", x:u, cap:u }] }));
  x.q.forEach(([q, a, ...o], k) => sc.push(vQuizScene(q, a, o, k, x.q.length, "✅ Tushunish testi")));
  sc.push(vEnd({ msg:`«${esc(x.t)}» materialini tahlil qildingiz.`, say:"Barakalla! Endi matnsiz qayta tinglab, testni ishlang.",
    btns:`<button class="bt pri" data-x="q">🎧 Tinglash va test</button><button class="bt" data-x="again">🔁 Qayta koʻrish</button>`,
    bind: el => el.querySelectorAll("[data-x]").forEach(b => b.onclick = e => { e.stopPropagation(); vPause(); if (b.dataset.x === "again") return vGo(0); listenPlay(i); }) }));
  return sc;
}
function videoListen(i, back){ videoPlayer(listenScenes(i), { key:"s" + i, title:LISTEN[i].t, back: back || videoHub, teacher:"🎧" }); }

/* ---------- Uslublar ---------- */
(() => { const st = document.createElement("style"); st.textContent = `
.ls-stage{text-align:center;padding:16px 12px;background:linear-gradient(160deg,#1e1b4b,#312e81);color:#fff;border:0}
.ls-avs{display:flex;justify-content:center;gap:14px;margin-bottom:8px}
.ls-av{opacity:.5;transition:.25s;transform:scale(.92)}.ls-av .e{font-size:42px}.ls-av small{display:block;font-size:11px;opacity:.85}
.ls-av.on{opacity:1;transform:scale(1.12);filter:drop-shadow(0 0 10px rgba(250,204,21,.8))}
.ls-wave{display:flex;gap:3px;justify-content:center;align-items:center;height:46px;margin:6px 0}
.ls-wave i{display:block;width:4px;height:8px;border-radius:3px;background:#a5b4fc}
.ls-wave.on i{animation:lsw .7s ease-in-out infinite alternate}
@keyframes lsw{from{height:6px}to{height:40px;background:#facc15}}
.ls-cap{min-height:38px;font-size:15px;opacity:.9;padding:0 6px}
.ls-bar{height:5px;border-radius:5px;background:rgba(255,255,255,.2);overflow:hidden;margin-top:8px}.ls-bar i{display:block;height:100%;width:0;background:#facc15;transition:width .4s}
.ls-line{padding:10px 12px;border-radius:12px;margin:6px 0;background:var(--card);border:1px solid var(--line, rgba(0,0,0,.08));cursor:pointer}
.ls-line .u{font-size:13px;opacity:.7;margin-top:3px}.ls-line.on{background:var(--priSoft)}
`; document.head.appendChild(st); })();
