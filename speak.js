"use strict";
/* ============================================================
   🗣 GAPIRISH MURABBIYI
   1) Suhbat mashqlari (internetsiz): bot gapiradi → siz javob berasiz (ovoz yoki yozib)
      → ilova javobni soʻzma-soʻz tekshiradi va xatoni tushuntiradi
   ============================================================ */

// [bot ruscha, bot oʻzbekcha, vazifa (oʻzbekcha), [toʻgʻri javob variantlari]]
const COACH = [
 { id:"intro", lv:"A0", i:"👋", t:"Tanishuv", p:"Masha", turns:[
  ["Привет! Как тебя зовут?","Salom! Isming nima?","Salomlashing va ismingizni ayting",["Привет! Меня зовут {name}.","Здравствуйте! Меня зовут {name}.","Меня зовут {name}.","Я {name}."]],
  ["Очень приятно! Откуда ты?","Juda xursandman! Qayerliksan?","Oʻzbekistondan ekaningizni ayting",["Я из Узбекистана.","Я из Узбекистана, из Ташкента.","Из Узбекистана."]],
  ["Сколько тебе лет?","Necha yoshdasan?","«20 yoshdaman» deng",["Мне двадцать лет.","Мне 20 лет."]],
  ["Ты говоришь по-русски?","Ruscha gapirasanmi?","«Ha, ozgina gapiraman» deng",["Да, немного.","Да, я немного говорю по-русски.","Я немного говорю по-русски.","Немного говорю."]],
  ["Отлично! Ну, пока!","Ajoyib! Xoʻp, xayr!","Xayrlashing",["Пока!","До свидания!","Пока, до встречи!"]]]},
 { id:"cafe", lv:"A0", i:"☕", t:"Kafeda", p:"Ofitsiant", turns:[
  ["Здравствуйте! Что вы хотите?","Assalomu alaykum! Nima xohlaysiz?","Choy soʻrang",["Чай, пожалуйста.","Мне чай, пожалуйста.","Я хочу чай.","Можно чай?","Дайте, пожалуйста, чай."]],
  ["Чёрный или зелёный?","Qora yoki koʻk?","Koʻk (зелёный) choy deng",["Зелёный, пожалуйста.","Зелёный.","Зелёный чай."]],
  ["С сахаром?","Shakar bilanmi?","«Shakarsiz» deng",["Без сахара.","Нет, без сахара.","Без сахара, пожалуйста."]],
  ["Что-нибудь ещё?","Yana biror narsa?","Non ham soʻrang",["И хлеб, пожалуйста.","Хлеб, пожалуйста.","Ещё хлеб, пожалуйста.","Да, хлеб, пожалуйста."]],
  ["Хорошо. С вас двести рублей.","Yaxshi. Sizdan 200 rubl.","Rahmat deng va karta bilan toʻlash mumkinmi soʻrang",["Спасибо! Можно картой?","Спасибо, можно картой?","Можно картой? Спасибо."]]]},
 { id:"family", lv:"A1", i:"👨‍👩‍👧", t:"Oilam haqida", p:"Masha", turns:[
  ["У тебя большая семья?","Oilang kattami?","«Ha, oilam katta» deng",["Да, у меня большая семья.","У меня большая семья.","Да, большая."]],
  ["Кто твой папа?","Dadang kim boʻlib ishlaydi?","«Dadam shifokor» deng",["Мой папа врач.","Папа врач.","Мой папа — врач.","Мой папа работает врачом."]],
  ["А мама работает?","Oying-chi, ishlaydimi?","«Ha, oyim oʻqituvchi» deng",["Да, мама учительница.","Да, моя мама учительница.","Да, она учительница.","Мама работает учительницей."]],
  ["У тебя есть брат или сестра?","Aka-uka yoki opa-singling bormi?","«Akam va singlim bor» deng",["У меня есть брат и сестра.","Да, у меня есть брат и сестра.","Есть брат и сестра."]],
  ["Что вы делаете вместе?","Birga nima qilasizlar?","«Kechqurun birga kechki ovqat qilamiz» deng",["Вечером мы вместе ужинаем.","Мы вместе ужинаем вечером.","Вечером ужинаем вместе."]]]},
 { id:"shop", lv:"A1", i:"🛍", t:"Doʻkonda", p:"Sotuvchi", turns:[
  ["Здравствуйте! Вам помочь?","Assalomu alaykum! Yordam kerakmi?","«Ha, kurtka qidiryapman» deng",["Да, я ищу куртку.","Я ищу куртку.","Да, пожалуйста. Я ищу куртку."]],
  ["Какой у вас размер?","Oʻlchamingiz qanday?","48-oʻlcham deng",["Сорок восьмой.","Сорок восьмой размер.","48.","Размер сорок восемь."]],
  ["Вот эта. Нравится?","Mana bu. Yoqdimi?","«Ha, yoqdi. Kiyib koʻrsam boʻladimi?»",["Да, нравится. Можно примерить?","Нравится. Можно примерить?","Да, можно примерить?"]],
  ["Конечно, примерочная там.","Albatta, kiyib koʻrish xonasi u yerda.","«Qancha turadi?» deb soʻrang",["Сколько она стоит?","Сколько стоит?","Сколько это стоит?"]],
  ["Пять тысяч рублей.","Besh ming rubl.","«Qimmat ekan. Arzonroq bormi?»",["Дорого. А есть дешевле?","Это дорого. Есть дешевле?","Дорого. Есть подешевле?"]]]},
 { id:"way", lv:"A2", i:"🗺", t:"Yoʻl soʻrash", p:"Yoʻlovchi", turns:[
  ["Да? Вы что-то хотели?","Ha? Biror narsa demoqchimidingiz?","«Kechirasiz, metro qayerda?» deb soʻrang",["Извините, где метро?","Извините, где находится метро?","Извините, вы не подскажете, где метро?","Подскажите, где метро?"]],
  ["Идите прямо, потом налево.","Toʻgʻriga yuring, keyin chapga.","«Uzoqmi?» deb soʻrang",["Это далеко?","А это далеко?","Далеко?"]],
  ["Минут десять пешком.","Piyoda oʻn daqiqacha.","«Avtobusda borsa boʻladimi?»",["А можно на автобусе?","Можно доехать на автобусе?","Можно на автобусе?"]],
  ["Да, пятый автобус. Остановка вон там.","Ha, 5-avtobus. Bekat ana u yerda.","Katta rahmat ayting",["Большое спасибо!","Спасибо большое!","Огромное спасибо!"]]]},
 { id:"weekend", lv:"A2", i:"🏕", t:"Dam olish kunlari", p:"Masha", turns:[
  ["Что ты делал в выходные?","Dam olish kunlari nima qilding?","«Doʻstlarim bilan togʻga bordim» deng",["Я ездил в горы с друзьями.","Я ездил с друзьями в горы.","Мы с друзьями ездили в горы.","Я ездила в горы с друзьями."]],
  ["Здорово! Какая была погода?","Zoʻr! Havo qanday edi?","«Iliq va quyoshli edi» deng",["Было тепло и солнечно.","Погода была тёплая и солнечная.","Было тепло, светило солнце."]],
  ["Что вы там делали?","U yerda nima qildinglar?","«Sayr qildik va shashlik pishirdik» deng",["Мы гуляли и готовили шашлык.","Мы гуляли и жарили шашлык.","Гуляли и готовили шашлык."]],
  ["А в следующие выходные что будешь делать?","Keyingi dam olish kunlari nima qilasan?","«Uyda dam olaman» deng",["Я буду отдыхать дома.","Буду отдыхать дома.","Я отдохну дома."]]]},
 { id:"doctor", lv:"A2", i:"🩺", t:"Shifokorda", p:"Shifokor", turns:[
  ["На что жалуетесь?","Nimadan shikoyat qilyapsiz?","«Boshim ogʻriyapti» deng",["У меня болит голова.","Болит голова."]],
  ["Давно?","Qachondan beri?","«Ikki kundan beri» deng",["Два дня.","Уже два дня.","Уже два дня болит."]],
  ["Температура есть?","Isitma bormi?","«Ha, 38» deng",["Да, тридцать восемь.","Да, 38.","Да, температура тридцать восемь."]],
  ["Принимайте эти таблетки три раза в день.","Bu tabletkalarni kuniga 3 mahal iching.","«Ovqatdan oldinmi yoki keyinmi?»",["До еды или после?","До еды или после еды?","Принимать до еды или после?"]],
  ["После еды. Выздоравливайте!","Ovqatdan keyin. Tuzalib keting!","«Rahmat, doktor!» deng",["Спасибо, доктор!","Большое спасибо, доктор!"]]]},
 { id:"job", lv:"B1", i:"💼", t:"Ish suhbati", p:"Rahbar", turns:[
  ["Расскажите немного о себе.","Oʻzingiz haqingizda biroz gapirib bering.","«Ismim …, 25 yoshdaman, dasturchiman»",["Меня зовут {name}, мне двадцать пять лет, я программист.","Меня зовут {name}. Мне 25 лет. Я программист.","Я {name}, мне двадцать пять лет, я программист."]],
  ["Где вы работали раньше?","Avval qayerda ishlagansiz?","«Uch yil bankda ishladim»",["Я три года работал в банке.","Я работал в банке три года.","Три года я работал в банке.","Я три года работала в банке."]],
  ["Почему вы хотите работать у нас?","Nega bizda ishlamoqchisiz?","«Chunki kompaniyangiz tez rivojlanmoqda»",["Потому что ваша компания быстро развивается.","Потому что ваша компания быстро растёт."]],
  ["Какие у вас сильные стороны?","Kuchli tomonlaringiz qanday?","«Masʼuliyatliman va jamoada ishlay olaman»",["Я ответственный и умею работать в команде.","Я ответственная и умею работать в команде.","Я ответственный, умею работать в команде."]],
  ["У вас есть вопросы?","Savollaringiz bormi?","«Ha, maosh qancha boʻladi?»",["Да, какая будет зарплата?","Да, какая зарплата?","Да, скажите, какая зарплата?"]]]},
 { id:"opinion", lv:"B1", i:"💭", t:"Fikr bildirish", p:"Oʻqituvchi", turns:[
  ["Как ты думаешь, интернет полезен для учёбы?","Sen qanday oʻylaysan, internet oʻqish uchun foydalimi?","«Menimcha, ha, juda foydali»",["По-моему, да, очень полезен.","Я думаю, да, очень полезен.","По-моему, очень полезен."]],
  ["Почему?","Nega?","«Chunki u yerda koʻp darslik va video bor»",["Потому что там много учебников и видео.","Потому что в интернете много учебников и видео.","Потому что там много уроков и видео."]],
  ["А есть минусы?","Kamchiliklari ham bormi?","«Bir tomondan foydali, boshqa tomondan koʻp vaqt oladi»",["С одной стороны, это полезно, с другой стороны, отнимает много времени.","С одной стороны полезно, а с другой стороны занимает много времени."]],
  ["Что ты посоветуешь студентам?","Talabalarga nima maslahat berasan?","«Kuniga ikki soatdan koʻp oʻtirmaslik kerak»",["Не нужно сидеть больше двух часов в день.","Не надо сидеть в интернете больше двух часов в день.","Нужно сидеть не больше двух часов в день."]]]},
 { id:"plans", lv:"B1", i:"🍕", t:"Doʻst bilan reja", p:"Jasur", turns:[
  ["Слушай, что делаешь в субботу?","Qara, shanba kuni nima qilyapsan?","«Aslida hech narsa. Nimaydi?»",["Вообще-то ничего. А что?","Ничего. А что?","Вообще-то ничего, а что?"]],
  ["Давай сходим в кино!","Qani, kinoga boraylik!","«Zoʻr! Soat nechada?»",["Класс! Во сколько?","Отлично! Во сколько?","Давай! Во сколько?"]],
  ["В семь вечера.","Kechki soat yettida.","«Mayli, kelishdik. Kimni chaqiramiz?»",["Ладно, договорились. Кого позовём?","Хорошо, договорились. Кого позовём?"]],
  ["Может, Азиза?","Balki Azizni?","«Albatta, men unga yozaman»",["Конечно, я ему напишу.","Конечно! Я ему напишу."]]]},
 { id:"debate", lv:"B2", i:"📱", t:"Bahs", p:"Anna", turns:[
  ["Я считаю, что детям не нужны смартфоны.","Menimcha, bolalarga smartfon kerak emas.","«Unchalik rozi emasman»",["Я не совсем согласен.","Я не совсем с тобой согласен.","Я не совсем согласна."]],
  ["Почему?","Nega?","«Chunki smartfon xavfsizlik uchun kerak: ota-ona doim aloqada»",["Потому что смартфон нужен для безопасности: родители всегда на связи.","Потому что смартфон нужен для безопасности, родители всегда на связи."]],
  ["Но дети слишком много играют!","Lekin bolalar juda koʻp oʻynashadi!","«Bu haqiqat, lekin vaqtni nazorat qilish mumkin»",["Это правда, но можно контролировать время.","Это правда, но время можно контролировать."]],
  ["Ну, может быть, ты и прав.","Xoʻsh, balki sen haqdirsan.","«Xulosa qilib aytganda, asosiysi — muvozanat»",["В итоге главное — баланс.","Таким образом, главное — баланс.","В общем, главное — баланс."]]]},
 { id:"complaint", lv:"B2", i:"🧾", t:"Shikoyat", p:"Xodim", turns:[
  ["Добрый день, чем могу помочь?","Xayrli kun, qanday yordam bera olaman?","«Menejer bilan gaplashmoqchi edim»",["Я хотел бы поговорить с менеджером.","Я хотела бы поговорить с менеджером.","Можно поговорить с менеджером?"]],
  ["Я менеджер. Что случилось?","Men menejerman. Nima boʻldi?","«Bir hafta oldin buyurtma berdim, lekin hali yetkazishmadi»",["Я сделал заказ неделю назад, но его до сих пор не доставили.","Неделю назад я сделал заказ, но его до сих пор не доставили.","Я сделала заказ неделю назад, но его до сих пор не доставили."]],
  ["Приношу извинения. Какой номер заказа?","Uzr soʻrayman. Buyurtma raqami qanday?","«415-raqam. Menga u jumagacha kerak»",["Номер четыреста пятнадцать. Мне он нужен к пятнице.","Четыреста пятнадцать. Он нужен мне к пятнице.","415. Мне он нужен к пятнице."]],
  ["Мы доставим заказ завтра и сделаем скидку.","Buyurtmani ertaga yetkazamiz va chegirma qilamiz.","«Muammoni tez hal qilganingiz uchun rahmat»",["Спасибо, что так быстро решили проблему.","Спасибо, что быстро решили проблему."]]]},
 { id:"taxi", lv:"A1", i:"🚕", t:"Taksida", p:"Haydovchi", turns:[
  ["Здравствуйте! Куда едем?","Assalomu alaykum! Qayerga boramiz?","«Aeroportga, iltimos» deng",["В аэропорт, пожалуйста.","Мне в аэропорт, пожалуйста.","В аэропорт."]],
  ["Хорошо. Какой терминал?","Yaxshi. Qaysi terminal?","«B terminal» deng",["Терминал Б.","Терминал B.","Терминал Б, пожалуйста."]],
  ["Садитесь, пожалуйста.","Marhamat, oʻtiring.","«Qancha turadi?» deb soʻrang",["Сколько это стоит?","Сколько стоит?","Сколько будет стоить?"]],
  ["Тысяча рублей.","Ming rubl.","«Tezroq yursak boʻladimi? Kechikyapman»",["Можно побыстрее? Я опаздываю.","Можно быстрее? Я опаздываю."]],
  ["Постараюсь! Мы приехали.","Harakat qilaman! Yetib keldik.","«Rahmat! Mana pul» deng",["Спасибо! Вот деньги.","Спасибо, вот деньги."]]]},
 { id:"hotel", lv:"A1", i:"🏨", t:"Mehmonxonada", p:"Administrator", turns:[
  ["Добрый вечер! Чем могу помочь?","Xayrli kech! Qanday yordam bera olaman?","«Men xona bron qilganman» deng",["Я забронировал номер.","У меня забронирован номер.","Я забронировала номер."]],
  ["Ваша фамилия, пожалуйста?","Familiyangiz, iltimos?","«Karimov» deng",["Каримов.","Моя фамилия Каримов.","Каримова."]],
  ["Да, вижу. Ваш паспорт, пожалуйста.","Ha, koʻryapman. Pasportingiz, iltimos.","«Marhamat. Nonushta soat nechada?»",["Вот, пожалуйста. Во сколько завтрак?","Пожалуйста. Во сколько завтрак?"]],
  ["С семи до десяти.","Yettidan oʻngacha.","«Wi-Fi bormi?» deb soʻrang",["Здесь есть вай-фай?","А вай-фай есть?","Есть вай-фай?"]],
  ["Да, пароль в номере. Хорошего отдыха!","Ha, parol xonada. Yaxshi dam oling!","Rahmat ayting",["Спасибо!","Большое спасибо!","Спасибо большое!"]]]},
 { id:"phone", lv:"A2", i:"📞", t:"Telefonda", p:"Javob beruvchi", turns:[
  ["Алло, слушаю.","Allo, eshitaman.","«Salom, Anvarni chaqirib bera olasizmi?»",["Здравствуйте, можно Анвара?","Здравствуйте! Можно Анвара?","Алло, можно Анвара?"]],
  ["Его сейчас нет. Кто его спрашивает?","U hozir yoʻq. Kim soʻrayapti?","«Bu uning doʻsti Baxtiyor» deng",["Это его друг Бахтиёр.","Это его друг, Бахтиёр."]],
  ["Что ему передать?","Unga nima deb qoʻyay?","«Menga qayta qoʻngʻiroq qilsin» deng",["Передайте, пожалуйста, чтобы он мне перезвонил.","Пусть он мне перезвонит.","Передайте, чтобы он мне перезвонил."]],
  ["Хорошо, обязательно передам.","Yaxshi, albatta aytaman.","Rahmat deb xayrlashing",["Спасибо! До свидания!","Спасибо, до свидания!"]]]},
 { id:"market", lv:"A2", i:"🍅", t:"Bozorda", p:"Sotuvchi", turns:[
  ["Подходите! Что вам?","Keling! Sizga nima?","«Pomidor qancha turadi?» deb soʻrang",["Сколько стоят помидоры?","Почём помидоры?","Сколько стоят помидоры за килограмм?"]],
  ["Двести рублей за килограмм.","Kilosi ikki yuz rubl.","«Qimmat! Arzonroq qilib bermaysizmi?»",["Дорого! Можно дешевле?","Дорого! А можно подешевле?","Это дорого. Можно дешевле?"]],
  ["Ну ладно, для вас — сто восемьдесят.","Mayli, siz uchun — bir yuz sakson.","«Ikki kilo bering» deng",["Дайте два килограмма, пожалуйста.","Два килограмма, пожалуйста.","Дайте два кило."]],
  ["Что-нибудь ещё?","Yana biror narsa?","«Yana bir kilo olma» deng",["Ещё килограмм яблок, пожалуйста.","И килограмм яблок, пожалуйста.","Ещё кило яблок."]],
  ["Всего пятьсот рублей.","Hammasi besh yuz rubl.","«Marhamat. Rahmat!» deng",["Вот, пожалуйста. Спасибо!","Пожалуйста. Спасибо!"]]]},
 { id:"flat", lv:"B1", i:"🏠", t:"Kvartira ijarasi", p:"Uy egasi", turns:[
  ["Алло, слушаю вас.","Allo, eshitaman.","«Eʼlon boʻyicha qoʻngʻiroq qilyapman. Kvartira boʻshmi?»",["Я звоню по объявлению. Квартира ещё свободна?","Здравствуйте, я по объявлению. Квартира свободна?","Я звоню по объявлению. Квартира свободна?"]],
  ["Да, свободна.","Ha, boʻsh.","«Ijara oyiga qancha?» deb soʻrang",["Сколько стоит аренда в месяц?","Сколько стоит в месяц?","Какая цена в месяц?"]],
  ["Сорок тысяч плюс коммуналка.","Qirq ming, kommunal alohida.","«Garov kerakmi?» deb soʻrang",["А залог нужен?","Нужен залог?","Залог нужен?"]],
  ["Да, за один месяц.","Ha, bir oylik.","«Ertaga kechqurun koʻrsam boʻladimi?»",["Можно посмотреть завтра вечером?","Можно прийти посмотреть завтра вечером?"]],
  ["Конечно, приходите в семь.","Albatta, yettida keling.","«Kelishdik, manzilni yuboring» deng",["Договорились, пришлите, пожалуйста, адрес.","Договорились. Пришлите адрес, пожалуйста."]]]},
 { id:"restaurant", lv:"B1", i:"🍽", t:"Restoranda", p:"Ofitsiant", turns:[
  ["Добрый вечер! У вас забронирован столик?","Xayrli kech! Stol bron qilinganmi?","«Yoʻq. Ikki kishilik stol bormi?»",["Нет. У вас есть столик на двоих?","Нет. Есть столик на двоих?"]],
  ["Да, проходите. Вот меню.","Ha, kiring. Mana menyu.","«Nimani maslahat berasiz?» deb soʻrang",["Что вы посоветуете?","Что вы нам посоветуете?","Что вы порекомендуете?"]],
  ["Попробуйте наш фирменный шашлык.","Bizning maxsus shashlikni tatib koʻring.","«Yaxshi, men shashlik va salat olaman»",["Хорошо, я буду шашлык и салат.","Хорошо, мне шашлык и салат."]],
  ["Что будете пить?","Nima ichasiz?","«Gazsiz suv» deng",["Воду без газа, пожалуйста.","Воду без газа.","Мне воду без газа."]],
  ["Всё было хорошо?","Hammasi yaxshi boʻldimi?","«Juda mazali edi! Hisobni keltiring»",["Очень вкусно! Счёт, пожалуйста.","Было очень вкусно! Принесите, пожалуйста, счёт."]]]},
 { id:"story", lv:"B2", i:"📜", t:"Voqea aytib berish", p:"Doʻst", turns:[
  ["Ну, рассказывай, как прошла поездка?","Xoʻsh, gapir, safar qanday oʻtdi?","«Avvaliga hammasi yaxshi edi» deng",["Сначала всё было хорошо.","Сначала всё шло хорошо."]],
  ["А потом?","Keyin-chi?","«Keyin birdan kuchli yomgʻir yogʻa boshladi»",["Потом вдруг пошёл сильный дождь.","А потом вдруг пошёл сильный дождь."]],
  ["Ой! И что вы сделали?","Voy! Nima qildinglar?","«Biz kafega kirdik va yomgʻir tugashini kutdik»",["Мы зашли в кафе и ждали, пока закончится дождь.","Мы зашли в кафе и подождали, пока кончится дождь."]],
  ["Понятно. А чем всё закончилось?","Tushunarli. Hammasi nima bilan tugadi?","«Oxir-oqibat hammasi yaxshi boʻldi»",["В конце концов всё было хорошо.","В конце концов всё закончилось хорошо."]]]},
 { id:"advice", lv:"B2", i:"🎓", t:"Maslahat berish", p:"Ukasi", turns:[
  ["Я хочу выучить русский, но не знаю, с чего начать.","Rus tilini oʻrganmoqchiman, lekin nimadan boshlashni bilmayman.","«Birinchidan, har kuni shugʻullanish kerak» deng",["Во-первых, нужно заниматься каждый день.","Во-первых, надо заниматься каждый день."]],
  ["А сколько времени?","Qancha vaqt?","«Kuniga oʻn besh daqiqa yetarli» deng",["Пятнадцати минут в день достаточно.","Достаточно пятнадцати минут в день.","Хватит пятнадцати минут в день."]],
  ["А что ещё?","Yana nima?","«Ikkinchidan, xatolardan qoʻrqmaslik kerak»",["Во-вторых, не нужно бояться ошибок.","Во-вторых, не надо бояться ошибок."]],
  ["Спасибо за совет!","Maslahat uchun rahmat!","«Arzimaydi! Omad!» deng",["Не за что! Удачи!","Пожалуйста! Удачи!"]]]},
 { id:"present", lv:"C1", i:"🎤", t:"Taqdimot va savollar", p:"Tinglovchi", turns:[
  ["Мы готовы. Можете начинать.","Biz tayyormiz. Boshlashingiz mumkin.","«Hurmatli hamkasblar, boshlashga ijozat bering» deng",["Уважаемые коллеги, позвольте начать.","Уважаемые коллеги, разрешите начать.","Дорогие коллеги, позвольте начать."]],
  ["О чём ваш доклад?","Maʼruzangiz nima haqida?","«Maʼruzamning mavzusi — turizmning rivojlanishi» deng",["Тема моего доклада — развитие туризма.","Мой доклад о развитии туризма.","Тема доклада — развитие туризма."]],
  ["А какие у вас данные?","Qanday maʼlumotlaringiz bor?","«Jadvaldan koʻrinib turibdiki, sayyohlar soni oʻsmoqda» deng",["Как видно из таблицы, число туристов растёт.","Как видно из таблицы, количество туристов растёт."]],
  ["Интересно. Спасибо за доклад!","Qiziq. Maʼruza uchun rahmat!","«Eʼtiboringiz uchun rahmat! Savollarga tayyorman» deng",["Спасибо за внимание! Я готов ответить на вопросы.","Спасибо за внимание! Я готова ответить на вопросы.","Спасибо за внимание! Готов ответить на ваши вопросы."]]]},
 { id:"negotiate", lv:"C1", i:"🤝", t:"Muzokara", p:"Hamkor", turns:[
  ["Наша цена — сто долларов за единицу.","Bizning narx — dona uchun yuz dollar.","«Bu bizga unchalik toʻgʻri kelmaydi» deng",["Это нас не совсем устраивает.","Нас это не совсем устраивает.","Это нам не совсем подходит."]],
  ["А какая цена вас устроит?","Qanday narx sizni qoniqtiradi?","«Biz sakson dollarni taklif qilamiz» deng",["Мы предлагаем восемьдесят долларов.","Мы предлагаем восемьдесят."]],
  ["Это слишком мало для нас.","Bu biz uchun juda kam.","«Keling, murosaga kelaylik» deng",["Давайте найдём компромисс.","Давайте найдём компромисс!"]],
  ["Девяносто, если вы подпишете договор на год.","Agar bir yilga shartnoma imzolasangiz, toʻqson.","«Kelishdik! Shartnoma loyihasini yuboring» deng",["Договорились! Пришлите проект договора.","Договорились! Пришлите, пожалуйста, проект договора."]]]},
 { id:"refuse", lv:"C1", i:"🕊", t:"Muloyim rad etish", p:"Boshliq", turns:[
  ["Можете закончить проект к пятнице?","Loyihani jumagacha tugata olasizmi?","«Afsuski, bu imkonsiz boʻlsa kerak» deng",["К сожалению, это вряд ли возможно.","К сожалению, это вряд ли получится."]],
  ["Почему?","Nega?","«Gap shundaki, bizda odam yetishmayapti» deng",["Дело в том, что нам не хватает людей.","Дело в том, что у нас не хватает людей."]],
  ["А что вы предлагаете?","Siz nima taklif qilasiz?","«Men boshqa variantni taklif qilgan boʻlardim: dushanbagacha» deng",["Я бы предложил другой вариант: до понедельника.","Я бы предложила другой вариант: до понедельника."]],
  ["Хорошо, договорились.","Yaxshi, kelishdik.","«Tushunganingiz uchun rahmat» deng",["Спасибо за понимание.","Спасибо вам за понимание."]]]},
 { id:"irony", lv:"C1", i:"😏", t:"Doʻst bilan jonli suhbat", p:"Doʻst", turns:[
  ["Ты рад, что скоро отпуск?","Taʼtil yaqinlashganidan xursandmisan?","«Boʻlmasam-chi!» deng",["Ещё бы!","Ещё бы! Конечно!"]],
  ["А я выиграл в лотерею миллион!","Men lotereyada million yutdim!","«Rostdanmi?! Boʻlishi mumkin emas!» deng",["Да ладно! Не может быть!","Да ладно! Не может быть."]],
  ["Шучу. Но тысячу правда выиграл.","Hazillashdim. Lekin mingtasini rostdan yutdim.","«Voy, qoyil! Nishonlaymiz?» deng",["Ну ты даёшь! Отметим?","Ну ты даёшь! Отпразднуем?"]],
  ["Конечно! Сегодня я угощаю.","Albatta! Bugun men mehmon qilaman.","«Zoʻr, kelishdik!» deng",["Класс, договорились!","Отлично, договорились!","Супер, договорились!"]]]}
];

/* ---------- Ism: lotinchadan kirillchaga (Aziz → Азиз) ---------- */
function latToCyr(t){
  const M = [["sh","ш"],["ch","ч"],["yo","ё"],["yu","ю"],["ya","я"],["ye","е"],["ts","ц"],["oʻ","о"],["o'","о"],["gʻ","г"],["g'","г"],["a","а"],["b","б"],["d","д"],["e","е"],["f","ф"],["g","г"],["h","х"],["i","и"],["j","ж"],["k","к"],["l","л"],["m","м"],["n","н"],["o","о"],["p","п"],["q","к"],["r","р"],["s","с"],["t","т"],["u","у"],["v","в"],["x","х"],["y","й"],["z","з"],["ʼ",""],["'",""]];
  let out = "", i = 0; const low = t.toLowerCase();
  while (i < low.length) { const m = M.find(([l]) => low.startsWith(l, i)); if (m) { out += m[1]; i += m[0].length; } else { out += low[i]; i++; } }
  return out.charAt(0).toUpperCase() + out.slice(1);
}
const nameForms = () => { const n = (S.name || "Азиз").trim(); return /[a-z]/i.test(n) ? [latToCyr(n), n] : [n]; };
const withName = acc0 => acc0.flatMap(a => a.includes("{name}") ? nameForms().map(n => a.replace(/\{name\}/g, n)) : [a]);

/* ---------- Javobni tekshirish: soʻzma-soʻz solishtirish ---------- */
const cWords = s => norm(s).split(" ").filter(Boolean);
function wAlign(u, c){ // u — foydalanuvchi soʻzlari, c — toʻgʻri soʻzlar
  const n = u.length, m = c.length, D = [], B = [];
  for (let i = 0; i <= n; i++) { D.push(Array(m + 1).fill(0)); B.push(Array(m + 1).fill("")); }
  for (let i = 1; i <= n; i++) { D[i][0] = i; B[i][0] = "del"; }
  for (let j = 1; j <= m; j++) { D[0][j] = j; B[0][j] = "ins"; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const same = u[i - 1] === c[j - 1], sc = same ? 0 : sim(u[i - 1], c[j - 1]) >= .5 ? .6 : 1.4;
    const opts = [[D[i - 1][j - 1] + sc, same ? "ok" : "sub"], [D[i - 1][j] + 1, "del"], [D[i][j - 1] + 1, "ins"]];
    const best = opts.reduce((a, b) => b[0] < a[0] ? b : a); D[i][j] = best[0]; B[i][j] = best[1];
  }
  const ops = []; let i = n, j = m;
  while (i > 0 || j > 0) { const b = B[i][j]; if (b === "ok" || b === "sub") { ops.unshift({ t:b, u:u[i - 1], c:c[j - 1] }); i--; j--; } else if (b === "del") { ops.unshift({ t:"del", u:u[i - 1] }); i--; } else { ops.unshift({ t:"ins", c:c[j - 1] }); j--; } }
  return ops;
}
const sameStem = (a, b) => { const k = Math.max(2, Math.min(a.length, b.length) - 2); return a.slice(0, k) === b.slice(0, k); };
function checkAnswer(said, accepts){
  let best = 0, ref = accepts[0];
  accepts.forEach(a => { const v = sim(said, a); if (v > best) { best = v; ref = a; } });
  const ops = wAlign(cWords(said), cWords(ref)), notes = [];
  ops.forEach(o => {
    if (o.t === "sub") notes.push(sameStem(o.u, o.c) ? `«${o.u}» → «${o.c}»: soʻz oxiri (qoʻshimcha) notoʻgʻri` : `«${o.u}» oʻrniga «${o.c}» boʻlishi kerak`);
    else if (o.t === "ins") notes.push(`«${o.c}» soʻzi tushib qoldi`);
    else if (o.t === "del") notes.push(`«${o.u}» — ortiqcha soʻz`);
  });
  const su = cWords(said).sort().join(" "), sr = cWords(ref).sort().join(" ");
  if (su === sr && norm(said) !== norm(ref)) { notes.length = 0; notes.push("Soʻzlar toʻgʻri, lekin tartibi boshqacha. Rus tilida tartib erkinroq, ammo tabiiyroq variant quyida."); }
  const grade = !notes.length ? 2 : best >= .7 ? 1 : 0;
  return { score: Math.round(best * 100), grade, ref, ops, notes };
}
function diffHTML(r){
  return r.ops.map(o => o.t === "ok" ? `<span class="wd ok">${esc(o.c)}</span>` : o.t === "sub" ? `<span class="wd sub"><s>${esc(o.u)}</s> ${esc(o.c)}</span>` : o.t === "ins" ? `<span class="wd ins">${esc(o.c)}</span>` : `<span class="wd del"><s>${esc(o.u)}</s></span>`).join(" ");
}

/* ---------- Murabbiy bosh sahifasi ---------- */
function coachHub(back){
  back = back || home;
  const best = S.coach || {}, lvls = ["A0","A1","A2","B1","B2","C1"], done = COACH.filter(c => best[c.id] >= 70).length;
  page("🗣 Gapirish", `
  <div class="phero" style="background:linear-gradient(135deg,#f97316,#ec4899,#8b5cf6)">
    <b>🗣 Gapirish murabbiyi</b><div class="small" style="opacity:.92;margin-top:4px">Suhbatdosh gapiradi — siz ovoz chiqarib (yoki yozib) javob berasiz. Ilova har bir soʻzingizni tekshiradi va xatoni tushuntiradi.</div>
    <div class="bar" style="margin-top:12px"><i style="width:${done / COACH.length * 100}%"></i></div><div class="small" style="margin-top:6px">${done}/${COACH.length} vaziyat oʻzlashtirildi</div></div>
  ${lvls.map(lv => `<div class="sec-t">${lv === "A0" ? "🌱 A0 — Ilk soʻzlar" : lv === "A1" ? "🌿 A1 — Oddiy suhbat" : lv === "A2" ? "🌳 A2 — Kundalik vaziyatlar" : lv === "B1" ? "🗣 B1 — Fikr va muloqot" : lv === "B2" ? "💎 B2 — Ravon nutq" : "🏔 C1 — Mahorat"}</div>
    ${COACH.filter(c => c.lv === lv).map(c => { const b = best[c.id]; return `<button class="item" data-cs="${c.id}"><div class="ico">${c.i}</div><div class="grow"><div class="t">${esc(c.t)}</div><div class="s">${c.turns.length} ta javob · suhbatdosh: ${esc(c.p)}</div></div>${b !== undefined ? `<span class="badge" style="${b >= 70 ? "background:var(--okSoft);color:var(--ok)" : ""}">${b}%</span>` : `<span class="muted">›</span>`}</button>`; }).join("")}`).join("")}
  <div class="tip small">💡 <b>Maslahat:</b> avval 🔊 bilan tinglang, keyin ovoz chiqarib takrorlang. Xato qilishdan qoʻrqmang — har bir xato tuzatiladi va eslab qolinadi!</div>`, back);
  $$("[data-cs]").forEach(b => b.onclick = () => coachRun(COACH.find(c => c.id === b.dataset.cs), () => coachHub(back)));
}

/* ---------- Bitta vaziyat ---------- */
function coachRun(sc, back){
  const id = Date.now();
  let k = 0, sum = 0, tries = 0, firstScore = null;
  page(`${sc.i} ${esc(sc.t)}`, `<div class="kz" data-coach="${id}"><div class="pbar" style="margin:4px 0 10px"><i id="cpb" style="width:0%"></i></div><div class="chatw" id="cch"></div><div id="cin"></div></div>`, back);
  const alive = () => { const e = $(`.kz[data-coach="${id}"]`); return !!e; };
  const chat = $("#cch");
  const add = html => { chat.insertAdjacentHTML("beforeend", html); const el = chat.lastElementChild; el.scrollIntoView({ behavior:"smooth", block:"end" }); return el; };
  const turn = () => {
    if (!alive()) return;
    if (k >= sc.turns.length) return finish();
    const [ru, uz, task, acc0] = sc.turns[k], acc = withName(acc0);
    tries = 0; firstScore = null;
    $("#cpb").style.width = (k / sc.turns.length * 100) + "%";
    add(`<div class="cmsg them"><span class="cav">${sc.i}</span><div class="cb"><div class="who2">${esc(sc.p)}</div><b>${esc(ru)}</b>${trHTML(ru)}<small class="cuz">${esc(uz)}</small><button class="chip mt" data-say="${esc(ru)}">🔊</button></div></div>`);
    setTimeout(() => alive() && speak(ru), 300);
    renderInput(task, acc);
  };
  const renderInput = (task, acc) => {
    $("#cin").innerHTML = `<div class="ctask"><small>🎯 SIZNING NAVBATINGIZ</small><b>${esc(task)}</b>
      <div class="chint" id="chint"></div>
      <div class="cbtns">${SR ? `<button class="cmic" id="cmic">🎤<span>Gapirish</span></button>` : ""}
        <div class="ctype"><input class="search" id="ctx" placeholder="…yoki ruscha yozing" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn" id="csd" style="width:auto;padding:12px 16px">➤</button></div></div>
      <div class="row mt"><button class="chip" id="chl">💡 Yordam</button><button class="chip" id="cshow">👁 Javobni koʻrish</button><button class="chip" id="cskp">⏭ Oʻtkazish</button></div></div>`;
    let hint = 0;
    $("#chl").onclick = () => { hint++; const ws = acc[0].split(" "); $("#chint").innerHTML = `💡 ${esc(ws.slice(0, Math.min(ws.length, hint * 2)).join(" "))}${hint * 2 < ws.length ? " …" : ""}`; };
    $("#cshow").onclick = () => { $("#chint").innerHTML = `👁 <b>${esc(acc[0])}</b> <button class="chip" data-say="${esc(acc[0])}">🔊</button>`; speak(acc[0]); if (firstScore === null) firstScore = 0; };
    $("#cskp").onclick = () => { if (firstScore === null) firstScore = 0; sum += firstScore; k++; turn(); };
    const submit = said => {
      said = String(said || "").trim(); if (!said) return;
      tries++;
      const r = checkAnswer(said, acc);
      if (firstScore === null) firstScore = r.score;
      add(`<div class="cmsg me"><div class="cb">${esc(said)}</div><span class="cav">🧑</span></div>`);
      const fb = add(`<div class="cfb g${r.grade}">
        <div class="row"><b class="grow">${r.grade === 2 ? "✅ Ajoyib! Toʻgʻri." : r.grade === 1 ? "🟡 Deyarli toʻgʻri!" : "🔴 Yana urinib koʻring"}</b><span class="cscore">${r.score}%</span></div>
        ${r.grade < 2 ? `<div class="cdiff">${diffHTML(r)}</div><ul class="cnotes">${r.notes.slice(0, 4).map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : r.ref && norm(r.ref) !== norm(said) ? `<div class="small muted">Yana bir variant: ${esc(r.ref)}</div>` : ""}
        <div class="row mt">${r.grade < 2 ? `<button class="chip" data-say="${esc(r.ref)}">🔊 Toʻgʻrisini tinglash</button>` : ""}</div></div>`);
      if (r.grade === 2) { beep(true); burst(fb); }
      else { beep(false); setTimeout(() => speak(r.ref), 400); }
      if (r.grade >= 1 || tries >= 3) {
        $("#cin").innerHTML = `<div class="row">${r.grade < 2 ? `<button class="btn sec" id="crt">🔁 Yana aytish</button>` : ""}<button class="btn" id="cnx">Davom ➜</button></div>`;
        const rt = $("#crt"); if (rt) rt.onclick = () => renderInput(task, acc);
        $("#cnx").onclick = () => { sum += firstScore; k++; turn(); };
      }
    };
    const inp = $("#ctx");
    $("#csd").onclick = () => submit(inp.value);
    inp.onkeydown = e => { if (e.key === "Enter") submit(inp.value); };
    const mic = $("#cmic");
    if (mic) mic.onclick = async () => {
      if (mic.classList.contains("rec")) return;
      mic.classList.add("rec"); $("#chint").innerHTML = "🎙 Gapiring…";
      try {
        const alts = await recognize(); let best = alts[0] || "", bv = -1;
        alts.forEach(a => { acc.forEach(x => { const v = sim(a, x); if (v > bv) { bv = v; best = a; } }); });
        $("#chint").innerHTML = ""; mic.classList.remove("rec"); submit(best);
      } catch(err) {
        mic.classList.remove("rec");
        $("#chint").innerHTML = err === "not-allowed" || err === "service-not-allowed" ? "🎙 Mikrofonga ruxsat bering yoki yozib javob bering." : "🎙 Eshitilmadi — yana bosing yoki yozib javob bering.";
      }
    };
  };
  const finish = () => {
    const pct = Math.round(sum / sc.turns.length);
    S.coach = S.coach || {}; S.coach[sc.id] = Math.max(S.coach[sc.id] || 0, pct); addXp(Math.round(pct / 5)); markToday("practice"); save();
    $("#cpb").style.width = "100%";
    $("#cin").innerHTML = `<div class="card center"><div style="font-size:56px">${pct >= 85 ? "🏆" : pct >= 60 ? "👍" : "💪"}</div><h2 style="margin:4px 0">${pct}%</h2>
      <p class="muted">${pct >= 85 ? "Zoʻr! Siz bu vaziyatda bemalol gaplasha olasiz." : pct >= 60 ? "Yaxshi! Yana bir marta takrorlasangiz, mukammal boʻladi." : "Mashq davom etadi — har safar yaxshiroq chiqadi!"}</p>
      <button class="btn" id="cag">🔁 Qaytadan</button><button class="btn sec mt" id="cbk">Boshqa vaziyat</button></div>`;
    $("#cin").scrollIntoView({ behavior:"smooth" });
    if (pct >= 85) confetti();
    $("#cag").onclick = () => coachRun(sc, back); $("#cbk").onclick = back;
  };
  turn();
}

/* ---------- Bezak ---------- */
(() => { const st = document.createElement("style"); st.textContent = `
.who2{font-size:11px;font-weight:900;color:var(--muted);text-transform:uppercase;letter-spacing:.5px}
.cuz{display:block;color:var(--muted);font-size:13px;margin-top:4px}
.ctask{background:var(--card);border-radius:22px;box-shadow:var(--shadow);padding:14px;margin-top:10px;border:2px solid var(--priSoft)}
.ctask small{font-size:11px;font-weight:900;letter-spacing:1px;color:var(--pri)}
.ctask>b{display:block;font-size:17px;margin:4px 0 8px}
.cbtns{display:flex;gap:10px;align-items:center}
.cmic{width:74px;height:74px;border-radius:50%;flex:none;background:linear-gradient(135deg,#ef4444,#f97316);color:#fff;font-size:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(239,68,68,.35)}
.cmic span{font-size:10px;font-weight:800}
.cmic.rec{animation:pulse 1s infinite}
.ctype{flex:1;display:flex;gap:6px;align-items:center;min-width:0}.ctype .search{margin:0;min-width:0}
.chint{margin-top:8px;font-weight:700;min-height:4px}
.cfb{border-radius:18px;padding:12px 14px;margin:4px 0 6px;animation:kmsg .35s}
.cfb.g2{background:var(--okSoft)}.cfb.g1{background:var(--warnSoft)}.cfb.g0{background:var(--badSoft)}
.cscore{font-weight:900;font-size:20px}
.cdiff{font-size:18px;font-weight:700;line-height:1.8;margin:6px 0}
.wd{padding:1px 4px;border-radius:6px}
.wd.ok{color:var(--ok)}
.wd.sub{background:rgba(245,158,11,.18)}.wd.sub s{color:var(--bad);opacity:.8}
.wd.ins{background:rgba(34,197,94,.2);color:var(--ok);border-bottom:2px dashed var(--ok)}
.wd.del s{color:var(--bad)}
.cnotes{margin:4px 0 0;padding-left:18px;font-size:14px}
.cfix{font-weight:800;margin-top:4px}
`; document.head.appendChild(st); })();
