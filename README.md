# Rus tili — Oʻrganamiz 🇷🇺

Rus tilini oʻzbek tilida **noldan B1 darajagacha** oʻrganish uchun telefon ilovasi (PWA). Internetsiz ham ishlaydi.

## Imkoniyatlar
- 🗣 **Gapirish murabbiyi** — 12 ta suhbat vaziyati (A0 → B2): suhbatdosh gapiradi, siz ovoz chiqarib yoki yozib javob berasiz, ilova javobni soʻzma-soʻz tekshirib, xatoni oʻzbekcha tushuntiradi (internetsiz)
- 🤖 **AI suhbatdosh (Masha)** — Claude bilan istalgan mavzuda erkin suhbat; har bir gap tuzatiladi va tushuntiriladi (oʻz Claude API kalitingiz kerak)
- 🧭 **Oʻquv yoʻli** — noldan B2 gacha **9 bosqich** (A0 → A1.1 → A1.2 → A2.1 → A2.2 → A2+ → B1 → B1+ → B2): har bosqichda darslar, soʻzlar, suhbatlar, matnlar va mashqlar toʻgʻri tartibda; bosqich oxirida imtihon va 🎓 sertifikat
- 📘 **50 ta dars** (A1 → A2 → B1 → B2): oʻqish qoidalari, olmoshlar, jins, koʻplik, sonlar, feʼllar, 6 kelishik, zamonlar, feʼl turlari, harakat feʼllari, shart mayli, bogʻlovchilar va kundalik vaziyatlar
- 🎭 **14 ta suhbat** — tinglash va **rol oʻynash** (mikrofon orqali talaffuz tekshiriladi)
- 📖 **9 ta oʻqish matni** — gapni bossangiz tarjimasi chiqadi, oxirida savollar bor
- 🃏 **~490 soʻz, 24 mavzu**, aqlli takrorlash tizimi (SRS), saralangan soʻzlar, xatolar daftari
- 🎯 **12 xil mashq**: aqlli mashq, talaffuz 🎤, gap tuzish, diktant, juftlash oʻyini, tarjima, tinglash, yozish (ichki rus klaviaturasi bilan), feʼl tuslash, kelishiklar, harflar
- 📋 **Grammatika jadvallari** — kelishiklar, olmoshlar, sifatlar, feʼllar, predloglar, imlo
- 🔤 Har bir ruscha soʻz ostida **lotincha oʻqilishi** (sozlamalardan oʻchirsa boʻladi)
- 🔥 Seriya, XP, darajalar, kunlik reja va maqsad, haftalik grafik, **20 ta yutuq**
- 🧸 **Bolalar boʻlimi**: 🗺️ 25 bosqichli **sarguzasht xaritasi**, 12 ta animatsiyali oʻyin (rasmni top, sharlar, 🎣 baliq ovi, 🐸 qurbaqa sakrashi, 🚂 poyezd, 🎨 boʻyash, xotira, sanash, harflar, hayvon ovozlari, 🎤 ayt-chi, rasmli lugʻat), 8 ta qahramon, kunlik sovgʻa sandigʻi, yulduz va stikerlar
- 💬 **Gap oʻyinlari**: bolalar uchun — gap poyezdi, tushib qolgan soʻz, «Toʻgʻrimi?», qahramon bilan suhbat, toʻtiqush; kattalar uchun — suhbatda javob, tushib qolgan soʻz, gap tarjimasi
- ⚡ **Blits** (60 soniyalik tezkor oʻyin, kombo va rekord) va 🎧 **Avto-tinglash** (qoʻl tegizmasdan soʻz va gaplarni eshitib oʻrganish)
- 🏎️ Bolalar uchun **Poyga** va 🧺 **Tutib ol** oʻyinlari, xaritada «Poyga vodiysi» oroli
- ⚔️ **Duel** — ikki kishi bellashuvi: 📱 bitta telefonda (ekran ikkiga boʻlinadi) yoki 🔗 kod/havola orqali (ikkala telefonda aynan bir xil savollar, natijalar solishtiriladi); bolalar va kattalar uchun. Har birida **8 ta oʻyin turi**: bolalar — rasmni top, tinglab top, toʻgʻrimi?, sanash, harflar, hayvon ovozi, ranglar, aralash; kattalar — tarjima, tinglash, gap tarjimasi, tushib qolgan soʻz, feʼl tuslash, kelishiklar, suhbatda javob, aralash
- 🆔 **ID bilan kirish va 🌐 jonli duel**: doʻstingizni ID orqali qoʻshasiz, duel soʻrovi yuborasiz, u qabul qilsa ikkalangiz bir vaqtda oʻynaysiz (raqib progressi jonli koʻrinadi). Ochiq MQTT serverlari (HiveMQ, EMQX) orqali ishlaydi
- 🎯 Darajani aniqlash testi, tanishuv oynasi, yangi daraja tabrigi, «ketma-ket toʻgʻri» seriyalari
- 💾 Natijalarni faylga saqlash va boshqa telefonga koʻchirish
- 🌗 Yorugʻ / qorongʻi mavzu

## Fayllar
| Fayl | Vazifasi |
|---|---|
| `index.html` | Ilovaning oʻzi (dizayn va mantiq) |
| `lessons2.js` | Qoʻshimcha A2–B2 darslari, suhbatlar va matnlar |
| `data.js` | Darslar, lugʻat, suhbatlar, matnlar, jadvallar |
| `kids.js` | Bolalar uchun oʻyinlar |
| `speak.js`, `anthropic.min.js` | Gapirish murabbiyi va AI suhbatdosh (Claude API) |
| `duel.js` | Duel (ikki kishi bellashuvi) |
| `online.js`, `mqtt.min.js` | ID, doʻstlar va jonli onlayn duel |
| `manifest.json`, `sw.js`, `icon-*.png` | Telefonga oʻrnatish va internetsiz ishlash uchun |

## Telefonga oʻrnatish
1. Repozitoriyani ochiq qiling: **Settings → General → Danger Zone → Change visibility → Public**.
2. **Settings → Pages → Branch** boʻlimida ilova turgan branchni va `/ (root)` papkani tanlab, **Save** bosing.
3. 1–2 daqiqadan soʻng sayt manzili chiqadi: `https://<username>.github.io/Rustili-/`
4. Shu manzilni telefonda oching:
   - **Android (Chrome):** ⋮ menyu → «Ilovani oʻrnatish» / «Bosh ekranga qoʻshish»
   - **iPhone (Safari):** Ulashish ⬆️ → «На экран Домой / Add to Home Screen»

> 🔊 Ovoz chiqmasa — telefon sozlamalaridagi «Matnni nutqqa aylantirish» (Text-to-speech) boʻlimidan rus tilini yuklab oling.
> 🎤 Talaffuz tekshiruvi Android'da Chrome, iPhone'da Safari brauzerida ishlaydi.
