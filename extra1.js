"use strict";
/* ============================================================
   ➕ QOʻSHIMCHA MISOLLAR VA SAVOLLAR — A1, A2 darslari
   X(darsNomi, [misollar], [savollar]) — mavjud darsga qoʻshiladi
   ============================================================ */
const X = (t, ex, q) => { const l = LESSONS.find(x => x.t === t); if (!l) { console.warn("Dars topilmadi:", t); return; } l.ex.push(...ex); l.q.push(...q); };

X("Oʻqish qoidalari",
[["Молоко очень вкусное.","Sut juda mazali."],["Хлеб лежит на столе.","Non stol ustida yotibdi."],["Это хорошая погода.","Bu yaxshi ob-havo."],["Сегодня мой друг дома.","Bugun doʻstim uyda."]],
[["«молоко» qanday oʻqiladi?","malako","moloko","maloka"],["«хлеб» oxiridagi «б» qanday eshitiladi?","p","b","v"],["«его» qanday oʻqiladi?","yevo","yego","ego"],["Urgʻusiz «о» qanday oʻqiladi?","a kabi","o kabi","u kabi"],["«сегодня» qanday oʻqiladi?","sivodnya","segodnya","segodna"]]);

X("Salomlashish va tanishish",
[["Как вас зовут?","Ismingiz nima? (hurmat bilan)"],["Меня зовут Азиз, а вас?","Mening ismim Aziz, sizniki-chi?"],["Откуда вы?","Qayerliksiz?"],["Я из Узбекистана.","Men Oʻzbekistondanman."]],
[["Notanish kattaga qanday murojaat qilinadi?","Вы","Ты","Он"],["«Qayerliksiz?»","Откуда вы?","Куда вы?","Где вы?"],["«Men Oʻzbekistondanman»","Я из Узбекистана","Я в Узбекистан","Я Узбекистан"],["«Tanishganimdan xursandman»","Очень приятно","Очень хорошо","Очень спасибо"],["Kechqurun salomlashish:","Добрый вечер","Доброе утро","Спокойной ночи"]]);

X("Olmoshlar va «boʻlmoq»",
[["Он врач, а она учитель.","U shifokor, u (ayol) esa oʻqituvchi."],["Мы студенты.","Biz talabamiz."],["Вы дома?","Siz uydamisiz?"],["Они мои друзья.","Ular mening doʻstlarim."]],
[["«Biz talabamiz»","Мы студенты","Мы есть студенты","Мы студент"],["«u» (ayol)","она","он","оно"],["«ular»","они","оно","она"],["«siz» (koʻplik / hurmat)","вы","ты","мы"],["Hozirgi zamonda «boʻlmoq» feʼli…","tushib qoladi","har doim aytiladi","oxirida turadi"]]);

X("Otlarning jinsi",
[["Это мой стол.","Bu mening stolim."],["Это моя книга.","Bu mening kitobim."],["Это моё окно.","Bu mening derazam."],["Где мой телефон?","Telefonim qayerda?"]],
[["«окно» qaysi jins?","oʻrta","erkak","ayol"],["«папа» qaysi jins?","erkak","ayol","oʻrta"],["«ночь» qaysi jins?","ayol","erkak","oʻrta"],["«машина» qaysi jins?","ayol","erkak","oʻrta"],["«музей» qaysi jins?","erkak","ayol","oʻrta"]]);

X("Koʻplik",
[["У меня две книги.","Menda ikkita kitob bor."],["Где мои ключи?","Kalitlarim qayerda?"],["Эти дома новые.","Bu uylar yangi."],["Дети играют в парке.","Bolalar parkda oʻynayapti."]],
[["«стол» koʻpligi","столы","столи","стола"],["«ребёнок» koʻpligi","дети","ребёнки","ребята"],["«человек» koʻpligi","люди","человеки","человека"],["«дом» koʻpligi","дома","домы","доми"],["«друг» koʻpligi","друзья","други","друга"]]);

X("Sonlar va yosh",
[["Мне двадцать пять лет.","Men yigirma besh yoshdaman."],["Брату тридцать один год.","Akamga oʻttiz bir yosh."],["Сестре три года.","Singlimga uch yosh."],["Это стоит сто рублей.","Bu yuz rubl turadi."]],
[["«Menga 22 yosh»","Мне двадцать два года","Мне двадцать два лет","Я двадцать два года"],["«5 yil»","пять лет","пять года","пять год"],["«40»","сорок","четырдесят","четыресто"],["«21 yosh»","двадцать один год","двадцать один года","двадцать один лет"],["«Necha yoshdasiz?»","Сколько вам лет?","Сколько вы лет?","Сколько у вас год?"]]);

X("Hozirgi zamon feʼllari",
[["Я читаю книгу.","Men kitob oʻqiyapman."],["Ты говоришь по-русски?","Sen ruscha gapirasanmi?"],["Мы работаем в офисе.","Biz ofisda ishlaymiz."],["Они смотрят фильм.","Ular kino koʻryapti."]],
[["ты … (читать)","читаешь","читает","читаю"],["они … (говорить)","говорят","говорют","говорит"],["мы … (работать)","работаем","работаим","работают"],["он … (смотреть)","смотрит","смотрет","смотреет"],["я … (любить)","люблю","любю","любит"]]);

X("Egalik olmoshlari",
[["Это мой брат.","Bu mening akam."],["Это твоя сумка?","Bu sening sumkangmi?"],["Наш дом большой.","Bizning uyimiz katta."],["Их дети в школе.","Ularning bolalari maktabda."]],
[["«mening kitobim»","моя книга","мой книга","моё книга"],["«bizning uyimiz»","наш дом","наша дом","наше дом"],["«sening derazang»","твоё окно","твой окно","твоя окно"],["«ularning mashinasi»","их машина","ихная машина","они машина"],["«uning (ayol) otasi»","её папа","его папа","свой папа"]]);

X("Savol soʻzlari",
[["Кто это?","Bu kim?"],["Где ты живёшь?","Qayerda yashaysan?"],["Когда начинается урок?","Dars qachon boshlanadi?"],["Почему ты не пришёл?","Nega kelmading?"]],
[["«Qayerga?»","Куда?","Где?","Откуда?"],["«Nega?»","Почему?","Сколько?","Как?"],["«Qancha?»","Сколько?","Какой?","Когда?"],["«Qanday?» (usul)","Как?","Какой?","Чей?"],["«Kimning?» (erkak jins)","Чей?","Кто?","Кого?"]]);

X("Kelishiklar (падежи)",
[["Я живу в Ташкенте.","Men Toshkentda yashayman."],["Я вижу маму.","Men onamni koʻryapman."],["Я иду к другу.","Men doʻstimnikiga ketyapman."],["Он пишет ручкой.","U ruchka bilan yozyapti."]],
[["«Toshkentda»","в Ташкенте","в Ташкент","в Ташкента"],["«onamni koʻraman»","вижу маму","вижу мама","вижу маме"],["«ruchka bilan»","ручкой","ручку","ручки"],["«doʻstga»","другу","друга","другом"],["Rus tilida nechta kelishik bor?","6","5","8"]]);

X("Oʻtgan zamon",
[["Вчера я работал.","Kecha ishladim."],["Она читала книгу.","U kitob oʻqidi."],["Мы были в Москве.","Biz Moskvada boʻldik."],["Что ты делал вчера?","Kecha nima qilding?"]],
[["Ayol: «Men oʻqidim»","я читала","я читал","я читало"],["«Biz edik»","мы были","мы был","мы было"],["«U (erkak) keldi»","он пришёл","он пришла","он пришли"],["Oʻtgan zamon koʻplik qoʻshimchasi","-ли","-ла","-ло"],["«Kecha issiq edi»","Вчера было жарко","Вчера был жарко","Вчера была жарко"]]);

X("Kelasi zamon",
[["Завтра я буду работать.","Ertaga men ishlayman."],["Мы будем смотреть фильм.","Biz kino koʻramiz."],["Ты будешь чай?","Choy ichasanmi?"],["Летом они будут отдыхать.","Yozda ular dam oladi."]],
[["«Biz oʻqiymiz» (kelasi)","мы будем читать","мы будем читаем","мы буду читать"],["«Sen boʻlasan»","ты будешь","ты будет","ты буду"],["«Ular ishlaydi» (kelasi)","они будут работать","они будет работать","они будут работают"],["«Ertaga» ruschasi","завтра","вчера","сегодня"],["«Men uyda boʻlaman»","Я буду дома","Я будет дома","Я есть дома"]]);

X("Sifatlar",
[["У меня новый телефон.","Menda yangi telefon bor."],["Это красивая девушка.","Bu chiroyli qiz."],["Сегодня хорошая погода.","Bugun yaxshi ob-havo."],["Это большие дома.","Bu katta uylar."]],
[["«yangi mashina»","новая машина","новый машина","новое машина"],["«katta deraza»","большое окно","большой окно","большая окно"],["«yaxshi doʻstlar»","хорошие друзья","хороший друзья","хорошая друзья"],["«qizil olma»","красное яблоко","красный яблоко","красная яблоко"],["«chiroyli shahar»","красивый город","красивая город","красивое город"]]);

X("Doʻkon va restoranda",
[["Сколько это стоит?","Bu qancha turadi?"],["Дайте, пожалуйста, хлеб.","Iltimos, non bering."],["Можно меню?","Menyuni bersangiz?"],["Принесите, пожалуйста, счёт.","Iltimos, hisobni olib keling."]],
[["«Qancha turadi?»","Сколько стоит?","Сколько стоять?","Как стоит?"],["«Hisobni olib keling»","Принесите счёт","Принесите чек деньги","Дайте счёта"],["«Karta bilan toʻlasam boʻladimi?»","Можно картой?","Можно карта?","Можно с карту?"],["«Menga choy kerak»","Мне нужен чай","Я нужен чай","Мне нужна чай"],["«Juda mazali!»","Очень вкусно!","Очень вкус!","Много вкусно!"]]);

X("Shaharda va yoʻlda",
[["Где находится метро?","Metro qayerda joylashgan?"],["Идите прямо, потом направо.","Toʻgʻri yuring, keyin oʻngga."],["Это далеко?","Bu uzoqmi?"],["Остановка рядом с банком.","Bekat bankning yonida."]],
[["«Toʻgʻriga yuring»","Идите прямо","Идите направо","Идите налево"],["«Bu uzoqmi?»","Это далеко?","Это близко?","Это долго?"],["«bankning yonida»","рядом с банком","рядом банка","рядом с банк"],["«oʻngga»","направо","налево","прямо"],["«Metro qayerda?»","Где метро?","Куда метро?","Откуда метро?"]]);

X("Vaqt va kun tartibi",
[["Который час? — Три часа.","Soat necha? — Uch."],["Я встаю в семь часов.","Men soat yettida turaman."],["В понедельник я работаю.","Dushanba kuni ishlayman."],["Урок начинается в девять.","Dars toʻqqizda boshlanadi."]],
[["«Soat necha?»","Который час?","Какой час?","Сколько час?"],["«soat beshda»","в пять часов","в пять час","на пять часов"],["«seshanba kuni»","во вторник","в вторник","на вторник"],["«ikki soat»","два часа","два часов","два час"],["«ertalab»","утром","утро","утра"]]);

X("У меня есть — bor / yoʻq",
[["У меня есть брат.","Mening akam bor."],["У тебя есть время?","Vaqting bormi?"],["У нас нет машины.","Bizda mashina yoʻq."],["У неё есть собака.","Uning (ayol) iti bor."]],
[["«Mening mashinam bor»","У меня есть машина","Я есть машина","Мне есть машина"],["«Menda vaqt yoʻq»","У меня нет времени","У меня нет время","У меня не время"],["«Uning (erkak) uyi bor»","У него есть дом","У его есть дом","У он есть дом"],["«Sizda savol bormi?»","У вас есть вопрос?","Вы есть вопрос?","У вас вопрос есть ли?"],["«Bizda pul yoʻq»","У нас нет денег","У нас нет деньги","У нас не деньги"]]);

X("Мне нравится — yoqtirish",
[["Мне нравится эта песня.","Menga bu qoʻshiq yoqadi."],["Тебе нравятся фрукты?","Senga mevalar yoqadimi?"],["Я люблю футбол.","Men futbolni yaxshi koʻraman."],["Ему не нравится холод.","Unga sovuq yoqmaydi."]],
[["«Menga yoqadi» (bitta narsa)","Мне нравится","Я нравится","Мне нравятся"],["«Senga yoqadimi?» (koʻp narsa)","Тебе нравятся?","Ты нравишься?","Тебе нравится ли?"],["«Unga (ayol) yoqadi»","Ей нравится","Её нравится","Она нравится"],["«Men choyni yaxshi koʻraman»","Я люблю чай","Мне люблю чай","Я люблю чая"],["«Bizga yoqmaydi»","Нам не нравится","Мы не нравится","Нас не нравится"]]);

X("Ob-havo va fasllar",
[["Сегодня тепло и солнечно.","Bugun iliq va quyoshli."],["Зимой часто идёт снег.","Qishda tez-tez qor yogʻadi."],["Какая сегодня погода?","Bugun ob-havo qanday?"],["Летом в Ташкенте очень жарко.","Yozda Toshkentda juda issiq."]],
[["«Yomgʻir yogʻyapti»","Идёт дождь","Падает дождь","Есть дождь"],["«qishda»","зимой","в зима","зима"],["«Bugun sovuq»","Сегодня холодно","Сегодня холодный","Сегодня холод"],["«bahorda»","весной","весна","в весну"],["«Ob-havo qanday?»","Какая погода?","Как погода есть?","Какой погода?"]]);

X("Sana va oylar",
[["Сегодня первое мая.","Bugun birinchi may."],["Я родился в марте.","Men martda tugʻilganman."],["Какое сегодня число?","Bugun nechanchi sana?"],["Мой день рождения десятого июня.","Tugʻilgan kunim oʻninchi iyunda."]],
[["«martda»","в марте","в март","на марте"],["«Bugun nechanchi?»","Какое сегодня число?","Какой сегодня число?","Сколько сегодня число?"],["«beshinchi yanvar» (sana)","пятое января","пятый январь","пять январь"],["«Men iyulda tugʻilganman»","Я родился в июле","Я родился в июль","Я родился на июле"],["«tugʻilgan kun»","день рождения","день родился","рождение день"]]);

X("Predloglar",
[["Книга на столе.","Kitob stol ustida."],["Кошка под столом.","Mushuk stol tagida."],["Я иду в магазин.","Men doʻkonga ketyapman."],["Это подарок для мамы.","Bu onam uchun sovgʻa."]],
[["«stol tagida»","под столом","под стол","на столе"],["«onam uchun»","для мамы","для маме","для маму"],["«shakarsiz»","без сахара","без сахар","без сахаром"],["«doʻkondan»","из магазина","из магазин","от магазина"],["«doʻst bilan»","с другом","с друг","с друга"]]);

X("Mumkin, kerak, majbur",
[["Здесь можно сидеть?","Bu yerda oʻtirish mumkinmi?"],["Здесь нельзя курить.","Bu yerda chekish mumkin emas."],["Мне нужно идти.","Men ketishim kerak."],["Ты должен отдыхать.","Sen dam olishing kerak."]],
[["«mumkin emas»","нельзя","можно","нужно"],["«Men ishlashim kerak»","Мне нужно работать","Я нужно работать","Мне нужен работать"],["Ayol: «Men majburman»","я должна","я должен","я должно"],["«Kirsam boʻladimi?»","Можно войти?","Нельзя войти?","Нужно войти?"],["«Ular … kerak» (должен)","должны","должен","должна"]]);

X("Buyruq mayli",
[["Читайте текст.","Matnni oʻqing."],["Говори медленнее, пожалуйста.","Iltimos, sekinroq gapir."],["Давайте пойдём в кино.","Keling, kinoga boramiz."],["Не кури здесь!","Bu yerda chekma!"]],
[["«Yozing!» (siz)","Пишите!","Писать!","Пишете!"],["«Gapir!» (sen)","Говори!","Говорить!","Говоришь!"],["«Keling, boramiz»","Давайте пойдём","Давай идти мы","Пойдём давайте мы"],["«Kechikma!»","Не опаздывай!","Не опаздываешь!","Не опаздывать ты!"],["«Tinglang!»","Слушайте!","Слушаете!","Слушать!"]]);

X("Qaytma feʼllar (-ся)",
[["Я учусь в университете.","Men universitetda oʻqiyman."],["Как тебя зовут? — Меня зовут Лола.","Isming nima? — Ismim Lola."],["Урок начинается в восемь.","Dars sakkizda boshlanadi."],["Мы встречаемся в субботу.","Biz shanba kuni uchrashamiz."]],
[["я … (учиться)","учусь","учуся","учится"],["он … (заниматься)","занимается","занимаеться","занимаюсь"],["«Magazin ochiladi»","Магазин открывается","Магазин открывает","Магазин открыться"],["«Biz uchrashamiz»","Мы встречаемся","Мы встречаем","Мы встречаемсь"],["Unlidan keyin -ся oʻrniga…","-сь","-ся","-с"]]);

X("Shifokorda",
[["У меня болит голова.","Boshim ogʻriyapti."],["У меня высокая температура.","Isitmam baland."],["Что у вас болит?","Sizning qayeringiz ogʻriyapti?"],["Принимайте лекарство три раза в день.","Dorini kuniga uch marta iching."]],
[["«Tishim ogʻriyapti»","У меня болит зуб","Я болит зуб","У меня болят зуб"],["«Oyoqlarim ogʻriyapti»","У меня болят ноги","У меня болит ноги","Мне болят ноги"],["«Men kasalman» (erkak)","Я болен","Я больной есть","Мне болен"],["«dori»","лекарство","рецепт","больница"],["«Tuzalib keting!»","Выздоравливайте!","Болейте!","Здоровайтесь!"]]);

X("Sayohat va mehmonxona",
[["Я хочу забронировать номер.","Men xona band qilmoqchiman."],["Номер на двоих, пожалуйста.","Iltimos, ikki kishilik xona."],["Во сколько завтрак?","Nonushta soat nechada?"],["Где можно купить билет?","Chiptani qayerdan sotib olsa boʻladi?"]],
[["«xona band qilmoq»","забронировать номер","бронировать комнату есть","номер забронирован я"],["«Nonushta soat nechada?»","Во сколько завтрак?","Сколько завтрак?","Когда завтрака?"],["«poyezd chiptasi»","билет на поезд","билет поезда в","поездный билет"],["«pasport»","паспорт","пасспорт","паспортс"],["«Joʻnash qachon?»","Когда отправление?","Когда прибытие?","Где отправление?"]]);

X("Inkor: никто, ничего, никогда",
[["Я никогда не был в Москве.","Men hech qachon Moskvada boʻlmaganman."],["Никто не знает.","Hech kim bilmaydi."],["Я ничего не понимаю.","Men hech narsani tushunmayapman."],["Он нигде не работает.","U hech qayerda ishlamaydi."]],
[["«Hech kim kelmadi»","Никто не пришёл","Никто пришёл","Кто-то не пришёл"],["«Men hech narsa bilmayman»","Я ничего не знаю","Я ничего знаю","Я не знаю что-то"],["«hech qachon»","никогда","нигде","никуда"],["«U hech qayerga bormaydi»","Он никуда не ходит","Он нигде не ходит","Он никуда ходит"],["Rus tilida ikki marta inkor…","majburiy","xato","kamdan-kam"]]);

X("Qisqa sifatlar",
[["Я рад тебя видеть.","Seni koʻrganimdan xursandman."],["Ужин готов!","Kechki ovqat tayyor!"],["Она занята сегодня.","U bugun band."],["Вы правы.","Siz haqsiz."]],
[["Ayol: «Men bandman»","Я занята","Я занят","Я занято"],["«Ular tayyor»","Они готовы","Они готов","Они готова"],["«Siz haqsiz»","Вы правы","Вы прав","Вы правый"],["«Men xursandman» (erkak)","Я рад","Я рада","Я радый"],["«Menga yordam kerak»","Мне нужна помощь","Мне нужен помощь","Мне нужно помощь"]]);

X("Hikoya qilish",
[["Сначала я позавтракал, потом пошёл на работу.","Avval nonushta qildim, keyin ishga ketdim."],["Вдруг пошёл дождь.","Birdan yomgʻir yogʻa boshladi."],["Наконец мы приехали домой.","Nihoyat uyga yetib keldik."],["Однажды я встретил старого друга.","Bir kuni eski doʻstimni uchratdim."]],
[["«birdan»","вдруг","сначала","потом"],["«nihoyat»","наконец","однажды","затем"],["«avval»","сначала","наконец","вдруг"],["«bir kuni»","однажды","иногда","всегда"],["«keyin»","потом","раньше","сразу"]]);

X("Родительный — chuqur",
[["У меня нет брата.","Mening akam yoʻq."],["Это сумка сестры.","Bu opamning sumkasi."],["Я из Самарканда.","Men Samarqanddanman."],["Около дома есть парк.","Uyning yonida park bor."]],
[["«oʻn kitob»","десять книг","десять книги","десять книгов"],["«Bizda non yoʻq»","У нас нет хлеба","У нас нет хлеб","У нас нет хлебом"],["«Samarqanddan»","из Самарканда","из Самарканд","из Самарканде"],["«koʻp doʻst»","много друзей","много други","много друзья"],["«ikki yil»","два года","два лет","два год"]]);

X("Дательный — chuqur",
[["Я звоню маме.","Men onamga qoʻngʻiroq qilyapman."],["Дай мне, пожалуйста, ручку.","Iltimos, menga ruchka ber."],["Мне холодно.","Menga sovuq (sovqotyapman)."],["Мы идём к врачу.","Biz shifokorga ketyapmiz."]],
[["«akamga yordam beraman»","помогаю брату","помогаю брата","помогаю братом"],["«shifokorga»","к врачу","к врача","к врачом"],["«Menga 20 yosh»","Мне двадцать лет","Я двадцать лет","Меня двадцать лет"],["«Unga (ayol) zerikarli»","Ей скучно","Её скучно","Она скучно"],["«Doʻstga sovgʻa beraman»","Дарю другу подарок","Дарю друга подарок","Дарю друг подарок"]]);

X("Винительный — chuqur",
[["Я люблю свою семью.","Men oilamni yaxshi koʻraman."],["Я жду автобус.","Men avtobus kutyapman."],["Мы идём в театр.","Biz teatrga ketyapmiz."],["Я знаю этого человека.","Men bu odamni taniyman."]],
[["«Men opamni koʻryapman»","Я вижу сестру","Я вижу сестра","Я вижу сестре"],["«Men akamni koʻryapman»","Я вижу брата","Я вижу брат","Я вижу брату"],["«Kitob oʻqiyapman»","Читаю книгу","Читаю книга","Читаю книги"],["«maktabga»","в школу","в школе","в школа"],["«bir haftaga»","на неделю","на неделе","на неделя"]]);

X("Творительный — chuqur",
[["Я пью чай с лимоном.","Limonli choy ichaman."],["Мой брат работает врачом.","Akam shifokor boʻlib ishlaydi."],["Я пишу карандашом.","Qalam bilan yozyapman."],["Мы гуляли с друзьями.","Doʻstlar bilan sayr qildik."]],
[["«shakar bilan»","с сахаром","с сахар","с сахара"],["«U oʻqituvchi boʻlib ishlaydi»","Он работает учителем","Он работает учитель","Он работает учителя"],["«onam bilan»","с мамой","с мама","с маму"],["«Men sport bilan shugʻullanaman»","Я занимаюсь спортом","Я занимаюсь спорт","Я занимаюсь спорта"],["«uy oldida»","перед домом","перед дом","перед дома"]]);

X("Предложный — chuqur",
[["Мы говорим о работе.","Biz ish haqida gaplashyapmiz."],["Я живу на третьем этаже.","Men uchinchi qavatda yashayman."],["Он учится в университете.","U universitetda oʻqiydi."],["Я думаю о тебе.","Men sen haqingda oʻylayman."]],
[["«ishda»","на работе","в работе","на работу"],["«zavodda»","на заводе","в заводе","на завод"],["«sen haqingda»","о тебе","о ты","о тебя"],["«oʻrmonda»","в лесу","в лесе","на лесу"],["«koʻchada»","на улице","в улице","на улица"]]);

X("Vaqt ifodalari",
[["Через неделю у меня экзамен.","Bir haftadan keyin imtihonim bor."],["Я приехал два дня назад.","Ikki kun oldin keldim."],["Я сделал это за час.","Buni bir soatda qildim."],["Он уехал на месяц.","U bir oyga ketdi."]],
[["«bir soatdan keyin»","через час","за час","на час"],["«ikki yil oldin»","два года назад","назад два года","через два года"],["«bir kunga» (muddat)","на день","за день","через день"],["«bir haftada (bajardim)»","за неделю","на неделю","через неделю"],["«yil davomida»","в течение года","в течение год","течение года в"]]);
