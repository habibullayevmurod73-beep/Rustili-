"use strict";
/* ============================================================
   🧸 BOLALAR UCHUN OʻYINLAR
   Rasm + ovoz orqali oʻrganish. Asosiy ilovadagi page(), speak(),
   speakSeq(), shuffle(), pick(), rnd(), esc(), addXp(), S va boshqalardan foydalanadi.
   ============================================================ */

/* ---------- Maʼlumotlar: "emoji ruscha oʻzbekcha" ---------- */
const KID_CATS = [
 { id:"animals", n:"Hayvonlar", i:"🐶", bg:"linear-gradient(135deg,#fbbf24,#f97316)", raw:"🐶 собака it|🐱 кошка mushuk|🐮 корова sigir|🐴 лошадь ot|🐑 овца qoʻy|🐔 курица tovuq|🐰 заяц quyon|🐻 медведь ayiq|🦊 лиса tulki|🐺 волк boʻri|🐘 слон fil|🦁 лев sher|🐯 тигр yoʻlbars|🐵 обезьяна maymun|🐸 лягушка qurbaqa|🐟 рыба baliq|🐦 птица qush|🐭 мышь sichqon|🐫 верблюд tuya|🦒 жираф jirafa|🐢 черепаха toshbaqa|🦆 утка oʻrdak" },
 { id:"fruits", n:"Meva va sabzavot", i:"🍎", bg:"linear-gradient(135deg,#f87171,#ec4899)", raw:"🍎 яблоко olma|🍐 груша nok|🍌 банан banan|🍇 виноград uzum|🍉 арбуз tarvuz|🍒 вишня olcha|🍓 клубника qulupnay|🍑 персик shaftoli|🍋 лимон limon|🍊 апельсин apelsin|🥕 морковь sabzi|🍅 помидор pomidor|🥒 огурец bodring|🥔 картошка kartoshka|🧅 лук piyoz" },
 { id:"colors", n:"Ranglar", i:"🎨", bg:"linear-gradient(135deg,#a78bfa,#f472b6,#fbbf24)", colors:[["#ef4444","красный","qizil"],["#f97316","оранжевый","toʻq sariq"],["#facc15","жёлтый","sariq"],["#22c55e","зелёный","yashil"],["#38bdf8","голубой","havorang"],["#2563eb","синий","koʻk"],["#a855f7","фиолетовый","binafsha"],["#f472b6","розовый","pushti"],["#92400e","коричневый","jigarrang"],["#111827","чёрный","qora"],["#ffffff","белый","oq"],["#9ca3af","серый","kulrang"]] },
 { id:"numbers", n:"Raqamlar", i:"🔢", bg:"linear-gradient(135deg,#34d399,#06b6d4)", nums:["один|bir","два|ikki","три|uch","четыре|toʻrt","пять|besh","шесть|olti","семь|yetti","восемь|sakkiz","девять|toʻqqiz","десять|oʻn"] },
 { id:"food", n:"Ovqat", i:"🍞", bg:"linear-gradient(135deg,#fcd34d,#fb923c)", raw:"🍞 хлеб non|🥛 молоко sut|🧀 сыр pishloq|🥚 яйцо tuxum|🎂 торт tort|🍬 конфета konfet|🍦 мороженое muzqaymoq|💧 вода suv|🍵 чай choy|🍪 печенье pechenye|🍯 мёд asal|🥣 каша boʻtqa" },
 { id:"transport", n:"Transport", i:"🚗", bg:"linear-gradient(135deg,#60a5fa,#6366f1)", raw:"🚗 машина mashina|🚌 автобус avtobus|✈️ самолёт samolyot|🚂 поезд poyezd|🚲 велосипед velosiped|🚢 корабль kema|🚁 вертолёт vertolyot|🚀 ракета raketa|🚕 такси taksi|🚜 трактор traktor" },
 { id:"family", n:"Oila", i:"👨‍👩‍👧", bg:"linear-gradient(135deg,#f9a8d4,#c084fc)", raw:"👩 мама ona|👨 папа ota|👵 бабушка buvi|👴 дедушка bobo|👦 мальчик oʻgʻil bola|👧 девочка qiz bola|👶 малыш chaqaloq|👪 семья oila" },
 { id:"body", n:"Tana", i:"👀", bg:"linear-gradient(135deg,#fda4af,#fb7185)", raw:"👁️ глаз koʻz|👂 ухо quloq|👃 нос burun|👄 рот ogʻiz|✋ рука qoʻl|🦶 нога oyoq|🦷 зуб tish|🧠 голова bosh" },
 { id:"home", n:"Uy va oʻyinchoq", i:"🧸", bg:"linear-gradient(135deg,#5eead4,#22c55e)", raw:"🏠 дом uy|⚽ мяч toʻp|🧸 мишка ayiqcha|📚 книга kitob|✏️ карандаш qalam|⏰ часы soat|🛏️ кровать karavot|🪑 стул stul|🎁 подарок sovgʻa|🎈 шарик shar|🚪 дверь eshik|👕 футболка futbolka|👟 кроссовки krossovka|🎒 рюкзак ryukzak" },
 { id:"nature", n:"Tabiat", i:"🌈", bg:"linear-gradient(135deg,#7dd3fc,#818cf8)", raw:"☀️ солнце quyosh|🌙 луна oy|⭐ звезда yulduz|☁️ облако bulut|🌧️ дождь yomgʻir|❄️ снег qor|🌳 дерево daraxt|🌸 цветок gul|🌈 радуга kamalak|🔥 огонь olov|🌊 море dengiz|⛰️ гора togʻ" }
];
KID_CATS.forEach(c => {
  if (c.raw) c.items = c.raw.split("|").map(s => { const p = s.trim().split(" "); return { e:p[0], ru:p[1], uz:p.slice(2).join(" ") }; });
  if (c.colors) c.items = c.colors.map(([col, ru, uz]) => ({ col, ru, uz }));
  if (c.nums) c.items = c.nums.map((s, i) => { const [ru, uz] = s.split("|"); return { num:i + 1, ru, uz }; });
});
const KID_ALL = KID_CATS.filter(c => c.raw).flatMap(c => c.items);
const KID_LETTERS = [["А","арбуз","🍉"],["Б","банан","🍌"],["В","вода","💧"],["Г","гриб","🍄"],["Д","дом","🏠"],["Ж","жук","🐞"],["З","заяц","🐰"],["И","игрушка","🧸"],["К","кошка","🐱"],["Л","лиса","🦊"],["М","мяч","⚽"],["Н","нос","👃"],["О","облако","☁️"],["П","птица","🐦"],["Р","рыба","🐟"],["С","солнце","☀️"],["Т","торт","🎂"],["У","утка","🦆"],["Ф","флаг","🚩"],["Х","хлеб","🍞"],["Ц","цветок","🌸"],["Ч","чай","🍵"],["Ш","шарик","🎈"],["Щ","щётка","🪥"],["Ё","ёжик","🦔"],["Ю","юбка","👗"],["Я","яблоко","🍎"]];
const KID_SOUNDS = [["🐶","собака","Гав-гав!"],["🐱","кошка","Мяу-мяу!"],["🐮","корова","Му-у-у!"],["🦆","утка","Кря-кря!"],["🐓","петух","Кукареку!"],["🐸","лягушка","Ква-ква!"],["🐑","овца","Бе-е-е!"],["🐴","лошадь","И-го-го!"],["🐭","мышь","Пи-пи-пи!"],["🐔","курица","Ко-ко-ко!"],["🐝","пчела","Ж-ж-ж!"],["🐍","змея","Ш-ш-ш!"]];
const KID_STICKERS = ["🦄","🐼","🦁","🐬","🦋","🌈","🚀","🍭","🎠","🐙","🦖","🐝","🍩","🎨","🏰","🧁","🐧","🌻","🦜","🎪","🐳","🍄","🎸","🦒","🚂","🌟","🐨","🍉","👑","🏆"];
const KPRAISE = [["Молодец!","Barakalla!"],["Умница!","Aqlli bola!"],["Отлично!","Aʼlo!"],["Супер!","Super!"],["Здорово!","Zoʻr!"],["Ура!","Ura!"],["Правильно!","Toʻgʻri!"]];
const BAL_COLORS = ["#ef4444","#f97316","#facc15","#22c55e","#38bdf8","#a855f7","#f472b6","#14b8a6"];
const FISH_COLORS = ["#fb923c","#f472b6","#facc15","#a78bfa","#34d399"];
const KID_MASCOTS = [["🐻","Миша","Misha"],["🐰","Зайка","Zayka"],["🦊","Алиса","Alisa"],["🐱","Мурка","Murka"],["🐼","Панда","Panda"],["🦁","Лёва","Lyova"],["🐸","Квака","Kvaka"],["🦄","Единорог","Yedinorog"]];

/* ---------- Boʻyash rasmlari ---------- */
const KPAINT = [
 { n:"Uy", svg:`<svg viewBox="0 0 300 260" class="kpaint">
  <rect class="pr r-sky" x="0" y="0" width="300" height="205"/>
  <circle class="pr r-sun" cx="250" cy="48" r="26"/>
  <ellipse class="pr r-cloud" cx="80" cy="50" rx="34" ry="16"/><ellipse class="pr r-cloud" cx="102" cy="40" rx="22" ry="16"/><ellipse class="pr r-cloud" cx="60" cy="42" rx="18" ry="13"/>
  <rect class="pr r-grass" x="0" y="195" width="300" height="65"/>
  <rect class="pr r-house" x="55" y="118" width="110" height="82"/>
  <polygon class="pr r-roof" points="45,120 110,68 175,120"/>
  <rect class="pr r-door" x="95" y="150" width="30" height="50" rx="3"/>
  <rect class="pr r-win" x="135" y="138" width="22" height="22"/>
  <rect class="pr r-trunk" x="228" y="160" width="14" height="45"/>
  <circle class="pr r-tree" cx="235" cy="140" r="32"/>
  <line x1="30" y1="230" x2="30" y2="250" stroke="#15803d" stroke-width="3"/><circle class="pr r-flower" cx="30" cy="224" r="9"/></svg>`,
  steps:[["sky","голубой","небо","osmon"],["sun","жёлтый","солнце","quyosh"],["cloud","белый","облако","bulut"],["grass","зелёный","трава","oʻt"],["house","оранжевый","дом","uy"],["roof","красный","крыша","tom"],["door","коричневый","дверь","eshik"],["win","синий","окно","deraza"],["tree","зелёный","дерево","daraxt"],["trunk","коричневый","ствол","tana"],["flower","розовый","цветок","gul"]] },
 { n:"Dengiz", svg:`<svg viewBox="0 0 300 260" class="kpaint">
  <rect class="pr r-sky" x="0" y="0" width="300" height="160"/>
  <circle class="pr r-sun" cx="55" cy="45" r="24"/>
  <ellipse class="pr r-cloud" cx="215" cy="42" rx="32" ry="14"/><ellipse class="pr r-cloud" cx="235" cy="33" rx="20" ry="14"/>
  <path class="pr r-sea" d="M0 150 Q 37 140 75 150 T 150 150 T 225 150 T 300 150 V 228 H 0 Z"/>
  <rect class="pr r-sand" x="0" y="222" width="300" height="38"/>
  <line x1="150" y1="58" x2="150" y2="150" stroke="#334155" stroke-width="3"/>
  <polygon class="pr r-flag" points="150,58 150,72 170,65"/>
  <polygon class="pr r-sail" points="153,74 153,145 208,145"/>
  <path class="pr r-boat" d="M92 150 L208 150 L190 180 L110 180 Z"/>
  <ellipse class="pr r-fish" cx="78" cy="198" rx="18" ry="9"/><polygon class="pr r-fish" points="60,198 48,189 48,207"/></svg>`,
  steps:[["sky","голубой","небо","osmon"],["sun","жёлтый","солнце","quyosh"],["cloud","белый","облако","bulut"],["sea","синий","море","dengiz"],["sand","жёлтый","песок","qum"],["boat","коричневый","лодка","qayiq"],["sail","белый","парус","yelkan"],["flag","красный","флаг","bayroq"],["fish","оранжевый","рыба","baliq"]] }
];
const PAINT_PAL = ["красный","оранжевый","жёлтый","зелёный","голубой","синий","розовый","коричневый","белый","чёрный"];
const KCOL = Object.fromEntries(KID_CATS.find(c => c.id === "colors").items.map(c => [c.ru, c.col]));

/* ---------- Sarguzasht xaritasi ---------- */
const KGM = { pick:["🖼️","Rasmni top"], balloons:["🎈","Sharlar"], memory:["🧠","Xotira"], count:["🔢","Sanash"], fish:["🎣","Baliq ovi"], paint:["🎨","Boʻyash"], train:["🚂","Poyezd"], sounds:["🐾","Kim nima deydi?"], frog:["🐸","Qurbaqa"], letters:["🔤","Harflar"], speak:["🎤","Ayt-chi!"], chest:["🎁","Sandiq"], dict:["📖","Rasmli lugʻat"], sent:["🚃","Gap poyezdi"], gap:["🧩","Tushib qolgan soʻz"], tf:["👍","Toʻgʻrimi?"], chat:["💬","Suhbat"], parrot:["🦜","Toʻtiqush"], race:["🏎️","Poyga"], catch:["🧺","Tutib ol"] };
const KMAP = [
 { g:"pick", c:"animals" }, { g:"balloons", c:"colors" }, { g:"memory", c:"fruits" }, { g:"count" }, { g:"chest" },
 { g:"fish", c:"animals" }, { g:"paint", s:0 }, { g:"train", c:"transport" }, { g:"sounds" }, { g:"chest" },
 { g:"frog", c:"food" }, { g:"pick", c:"family" }, { g:"tf" }, { g:"letters" }, { g:"chest" },
 { g:"fish", c:"nature" }, { g:"memory", c:"home" }, { g:"paint", s:1 }, { g:"sent" }, { g:"chest" },
 { g:"frog", c:"body" }, { g:"speak", c:"animals" }, { g:"chat" }, { g:"gap" }, { g:"chest" },
 { g:"sent" }, { g:"tf" }, { g:"gap" }, { g:"parrot" }, { g:"chat" }, { g:"chest" },
 { g:"race", c:"animals" }, { g:"catch", c:"fruits" }, { g:"race", c:"transport" }, { g:"catch", c:"food" }, { g:"race", c:"colors" }, { g:"chest" }
];
const KISL_START = [0, 5, 10, 15, 20, 25, 31];
const kIsl = i => KISL_START.filter(s => s <= i).length - 1;
const KISLANDS = [["🌴","Hayvonlar oroli"],["🍭","Shirinliklar oʻlkasi"],["🏰","Sehrli qalʼa"],["🌋","Vulqon toʻgʻi"],["🌈","Kamalak osmoni"],["💬","Gaplar shahri"],["🏁","Poyga vodiysi"]];

/* ---------- Bezak (CSS) ---------- */
(() => { const st = document.createElement("style"); st.textContent = `
.kz{font-family:ui-rounded,"SF Pro Rounded","Nunito","Varela Round",system-ui,sans-serif}
.kban{display:flex;align-items:center;gap:12px;border-radius:26px;padding:16px;color:#fff;background:linear-gradient(135deg,#f472b6,#fb923c,#facc15);box-shadow:0 10px 26px rgba(249,115,22,.3);margin:6px 0 12px;position:relative;overflow:hidden}
.kban:after{content:"✨";position:absolute;right:12px;top:8px;font-size:22px;animation:ktw 1.6s infinite}
@keyframes ktw{50%{opacity:.2;transform:scale(.6) rotate(40deg)}}
.kban b{font-size:19px}
.kmas{font-size:54px;line-height:1;animation:kbob 2s ease-in-out infinite;flex:none;display:inline-block}
.kmas.yay{animation:kyay .8s}
.kmas.oh{animation:kwob .5s}
@keyframes kbob{50%{transform:translateY(-6px) rotate(-4deg)}}
@keyframes kyay{25%{transform:translateY(-22px) rotate(-15deg) scale(1.2)}55%{transform:translateY(0) rotate(12deg)}80%{transform:translateY(-8px) rotate(0)}}
.kstat{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px}
.kstat div{background:var(--card);border-radius:20px;box-shadow:var(--shadow);padding:10px 4px;text-align:center;font-size:22px}
.kstat small{display:block;font-size:11px;color:var(--muted);font-weight:700}
.kgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kgrid.k3{grid-template-columns:1fr 1fr 1fr;gap:10px}
.kcard{border-radius:26px;padding:18px 10px;color:#fff;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,.12);transition:transform .12s;text-shadow:0 2px 4px rgba(0,0,0,.18);position:relative;overflow:hidden}
.kcard:active{transform:scale(.94) rotate(-1deg)}
.kcard span{display:block;font-size:50px;line-height:1.1;filter:drop-shadow(0 3px 3px rgba(0,0,0,.2))}
.kcard b{display:block;font-size:17px;margin-top:6px}
.kcard small{font-size:12px;opacity:.95;font-weight:700}
.k3 .kcard{padding:14px 4px;border-radius:22px}.k3 .kcard span{font-size:40px}.k3 .kcard b{font-size:13px}
.kcard:hover span{animation:kjump .6s}
.kmapcta{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border-radius:28px;padding:18px;color:#fff;background:linear-gradient(135deg,#22c55e,#0ea5e9);box-shadow:0 10px 26px rgba(14,165,233,.35);margin-bottom:12px;position:relative;overflow:hidden}
.kmapcta:before{content:"🗺️";font-size:58px;animation:kbob 2.4s infinite}
.kmapcta b{font-size:20px;display:block}
.kmapcta .pbar{background:rgba(255,255,255,.3);margin-top:8px}.kmapcta .pbar i{background:#fff}
.kgift{display:flex;align-items:center;gap:12px;width:100%;border-radius:22px;padding:12px 16px;background:linear-gradient(135deg,#fde68a,#fca5a5);margin-bottom:12px;font-weight:800;color:#7c2d12;box-shadow:var(--shadow)}
.kgift span{font-size:40px;animation:kshake 1.2s infinite}
@keyframes kshake{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-14deg)}80%{transform:rotate(14deg)}90%{transform:rotate(-8deg)}}
.kprog{display:flex;gap:6px;justify-content:center;margin:4px 0 8px;flex-wrap:wrap}
.kprog i{width:24px;height:24px;border-radius:50%;background:var(--card2);display:grid;place-items:center;font-style:normal;font-size:15px}
.kprog i.on{background:none;animation:kstar .4s}
.kprog i.cur{box-shadow:0 0 0 3px var(--pri);animation:kpulse 1.2s infinite}
@keyframes kpulse{50%{transform:scale(1.15)}}
.kask{display:flex;align-items:center;gap:10px;margin:6px 0 12px}
.kask .kmas{font-size:46px}
.kbub{flex:1;background:var(--card);border-radius:20px;padding:12px 14px;box-shadow:var(--shadow);font-size:17px;font-weight:700;position:relative;animation:kin .35s}
.kbub:before{content:"";position:absolute;left:-8px;top:50%;margin-top:-8px;border:8px solid transparent;border-right-color:var(--card);border-left:0}
.kbub b{color:var(--pri);font-size:20px}
@keyframes kin{from{transform:scale(.7);opacity:0}}
.kspk{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#f472b6,#fb923c);color:#fff;font-size:26px;display:grid;place-items:center;box-shadow:0 6px 16px rgba(244,114,182,.4);flex:none}
.kspk:active{transform:scale(.9)}
.kopts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kopts.k3{grid-template-columns:1fr 1fr 1fr}
.kpic{background:var(--card);border-radius:26px;box-shadow:var(--shadow);aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;border:4px solid transparent;transition:transform .12s;position:relative;animation:kin .35s backwards}
.kopts .kpic:nth-child(2){animation-delay:.07s}.kopts .kpic:nth-child(3){animation-delay:.14s}.kopts .kpic:nth-child(4){animation-delay:.21s}
.kpic:active{transform:scale(.93)}
.kpic.ok,.knb.ok{border-color:#22c55e;background:#dcfce7;animation:kjump .5s}
.kpic.no,.knb.no,.pad.no{animation:kwob .45s}
.kpic em,.pad em{font-style:normal;font-weight:800;color:#15803d;font-size:16px;margin-top:2px}
.kpic .lbl{font-weight:800;font-size:16px;color:var(--pri);margin-top:4px}
.kpic .lbl small{display:block;font-size:12px;color:var(--muted);font-weight:600}
.kemo{font-size:68px;line-height:1.05}
.kopts.k3 .kemo{font-size:52px}
.kcol{width:64%;aspect-ratio:1;border-radius:50%;box-shadow:inset -8px -10px 0 rgba(0,0,0,.12),0 0 0 3px rgba(0,0,0,.06);display:inline-block}
.knum{font-size:72px;font-weight:900;background:linear-gradient(135deg,#6366f1,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1}
@keyframes kjump{40%{transform:scale(1.12) translateY(-8px)}}
@keyframes kwob{20%{transform:rotate(-7deg)}40%{transform:rotate(7deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}
@keyframes kstar{0%{transform:scale(0)}70%{transform:scale(1.4)}}
.kfloat{position:fixed;left:50%;top:36%;transform:translate(-50%,0);font-size:32px;font-weight:900;color:#f59e0b;text-shadow:0 3px 0 #fff,0 0 18px rgba(255,255,255,.9);z-index:97;pointer-events:none;animation:kfl 1.3s ease-out forwards;white-space:nowrap;font-family:ui-rounded,system-ui,sans-serif}
.kfloat.combo{color:#ef4444;top:46%}
@keyframes kfl{0%{opacity:0;transform:translate(-50%,20px) scale(.5)}20%{opacity:1;transform:translate(-50%,0) scale(1.15)}100%{opacity:0;transform:translate(-50%,-90px) scale(1)}}
/* sharlar */
.sky{position:relative;height:54vh;min-height:320px;border-radius:26px;overflow:hidden;background:linear-gradient(180deg,#7dd3fc,#bae6fd 60%,#dcfce7)}
.sky:before{content:"☁️      ☁️";position:absolute;top:10%;left:6%;font-size:40px;opacity:.8;white-space:pre;animation:kcloud 14s linear infinite alternate}
.sky:after{content:"🌳     🌷   🌳";position:absolute;bottom:-4px;left:4%;font-size:34px;white-space:pre}
@keyframes kcloud{to{transform:translateX(30%)}}
.bw{position:absolute;bottom:-150px;width:25%;display:flex;justify-content:center;animation:krise linear infinite;z-index:2}
@keyframes krise{from{transform:translateY(0)}to{transform:translateY(calc(-54vh - 170px))}}
.bal{width:78px;height:94px;border-radius:50% 50% 48% 52%/56% 56% 44% 44%;background:var(--b);display:grid;place-items:center;font-size:40px;position:relative;box-shadow:inset -9px -11px 0 rgba(0,0,0,.13),inset 7px 7px 0 rgba(255,255,255,.35);animation:ksway 2s ease-in-out infinite}
@keyframes ksway{50%{transform:rotate(6deg)}}
.bal:after{content:"";position:absolute;bottom:-36px;left:50%;width:2px;height:36px;background:rgba(0,0,0,.25)}
.bal:before{content:"";position:absolute;bottom:-6px;left:50%;margin-left:-6px;border:6px solid transparent;border-bottom-color:var(--b)}
.bal .kemo{font-size:40px}.bal .knum{font-size:46px;background:none;color:#fff;-webkit-text-fill-color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.3)}
.bal.pop{animation:kpop .3s forwards}
.bal.no{animation:kwob .45s}
@keyframes kpop{to{transform:scale(1.8);opacity:0}}
/* baliq ovi */
.pond{position:relative;height:54vh;min-height:330px;border-radius:26px;overflow:hidden;background:linear-gradient(180deg,#7dd3fc 0,#38bdf8 12%,#0284c7 60%,#075985)}
.pond:before{content:"";position:absolute;left:0;right:0;top:9%;height:14px;background:radial-gradient(circle at 10px -4px,transparent 12px,rgba(255,255,255,.55) 13px) 0 0/24px 14px repeat-x;animation:kwave 3s linear infinite}
@keyframes kwave{to{background-position:24px 0}}
.fw{position:absolute;left:0;animation:kswim linear infinite alternate;z-index:2}
@keyframes kswim{from{left:0%}to{left:66%}}
.fish{display:grid;place-items:center;width:92px;height:62px;background:var(--f);border-radius:55% 45% 45% 55%/50%;position:relative;box-shadow:inset -6px -6px 0 rgba(0,0,0,.12)}
.fish:after{content:"";position:absolute;right:-20px;top:50%;margin-top:-14px;border-top:14px solid transparent;border-bottom:14px solid transparent;border-left:22px solid var(--f)}
.fish:before{content:"";position:absolute;left:12px;top:16px;width:9px;height:9px;border-radius:50%;background:#111;box-shadow:0 0 0 3px #fff}
.fish .kemo{font-size:34px;margin-left:14px}.fish .kcol{width:40px;margin-left:14px}.fish .knum{font-size:38px;margin-left:14px}
.fw.caught{animation:kcaught .9s ease-in forwards!important}
@keyframes kcaught{to{transform:translateY(-320px) rotate(-25deg);opacity:0}}
.fw.no .fish{animation:kwob .45s}
.hook{position:absolute;top:0;width:2px;background:#1e293b;height:0;transition:height .5s ease-out;z-index:3}
.hook:after{content:"🪝";position:absolute;bottom:-20px;left:-10px;font-size:20px}
.weed{position:absolute;bottom:-4px;left:0;right:0;font-size:30px;letter-spacing:14px;text-align:center}
.bub2{position:absolute;bottom:-20px;width:12px;height:12px;border-radius:50%;border:2px solid rgba(255,255,255,.6);animation:kbubble 5s linear infinite}
@keyframes kbubble{to{transform:translateY(-60vh);opacity:0}}
/* qurbaqa */
.river{position:relative;height:50vh;min-height:320px;border-radius:26px;overflow:hidden;background:repeating-linear-gradient(170deg,#38bdf8 0 22px,#0ea5e9 22px 44px);background-size:100% 200%;animation:kriver 4s linear infinite}
@keyframes kriver{to{background-position:0 88px}}
.bank{position:absolute;left:0;right:0;height:16%;background:linear-gradient(#86efac,#22c55e);display:flex;align-items:center;justify-content:space-around;font-size:30px}
.bank.top{top:0;border-radius:0 0 40% 40%/0 0 30px 30px}.bank.bot{bottom:0;border-radius:40% 40% 0 0/30px 30px 0 0}
.pads{position:absolute;top:30%;left:0;right:0;display:flex;justify-content:space-around}
.pad{width:96px;height:96px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#86efac,#16a34a 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 6px 0 rgba(0,0,0,.15);animation:kbob 2.2s ease-in-out infinite;border:3px solid transparent}
.pad:nth-child(2){animation-delay:.5s}.pad:nth-child(3){animation-delay:1s}
.pad .kemo{font-size:42px}.pad .kcol{width:52px}.pad .knum{font-size:46px}
.pad.ok{border-color:#fde047}
.frog{position:absolute;bottom:6%;left:50%;margin-left:-28px;font-size:56px;line-height:1;transition:left .55s cubic-bezier(.3,.6,.4,1),bottom .55s cubic-bezier(.3,.6,.4,1);z-index:3}
.frog.jmp{animation:kfrog .55s}
@keyframes kfrog{50%{transform:scale(1.6) rotate(-10deg)}}
/* poyezd */
.track{position:relative;height:130px;background:linear-gradient(#bae6fd,#e0f2fe 68%,#a3e635 68%);border-radius:22px;overflow:hidden;margin-bottom:12px}
.track:before{content:"⛰️       🌳   ⛰️";position:absolute;top:22px;left:10px;font-size:34px;opacity:.6;white-space:pre}
.train{position:absolute;bottom:22px;left:8px;display:flex;align-items:flex-end;gap:4px;z-index:2}
.train.go{animation:kgo 2.4s ease-in forwards}
@keyframes kgo{to{transform:translateX(-120vw)}}
.eng{font-size:58px;line-height:.9;display:inline-block;animation:kchug .5s infinite alternate}
@keyframes kchug{to{transform:translateY(-2px)}}
.smoke{position:absolute;left:30px;bottom:56px;font-size:22px;animation:ksmoke 1.4s infinite}
@keyframes ksmoke{from{opacity:.9;transform:translate(0,0) scale(.6)}to{opacity:0;transform:translate(-20px,-30px) scale(1.4)}}
.wag{width:46px;height:44px;border-radius:9px 9px 4px 4px;display:grid;place-items:center;position:relative;background:#ef4444;box-shadow:inset 0 -6px 0 rgba(0,0,0,.15)}
.wag:nth-child(3n){background:#3b82f6}.wag:nth-child(3n+1){background:#f59e0b}
.wag:after{content:"";position:absolute;bottom:-8px;left:6px;right:6px;height:12px;background:radial-gradient(circle,#1f2937 5px,transparent 6px) 0 0/17px 12px repeat-x}
.wag .kemo{font-size:28px}.wag .kcol{width:30px}.wag .knum{font-size:28px;background:none;color:#fff;-webkit-text-fill-color:#fff}
.wag.new{animation:kwag .6s cubic-bezier(.2,1.4,.5,1)}
@keyframes kwag{from{transform:translateX(220px);opacity:0}}
.rails{position:absolute;bottom:12px;left:0;right:0;height:9px;background:repeating-linear-gradient(90deg,#78350f 0 6px,transparent 6px 18px);border-top:3px solid #475569}
/* xotira */
.mem{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;perspective:900px}
.mc2{aspect-ratio:3/4;position:relative;animation:kin .4s backwards}
.mc2 .mi{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .4s}
.mc2.on .mi,.mc2.done .mi{transform:rotateY(180deg)}
.mc2.peek .mi{transform:rotateY(180deg)}
.mf{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:var(--shadow)}
.mf.front{background:linear-gradient(135deg,#a78bfa,#f472b6);font-size:40px;color:#fff}
.mf.back{background:var(--card);transform:rotateY(180deg)}
.mf.back .kemo{font-size:46px}.mf.back .knum{font-size:50px}.mf.back .kcol{width:58%}
.mf.back em{font-style:normal;font-weight:800;font-size:13px;color:var(--pri);opacity:0}
.mc2.done .mf.back{background:#dcfce7;animation:kjump .5s}.mc2.done .mf.back em{opacity:1;color:#15803d}
/* sanash */
.cnt{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;background:var(--card);border-radius:26px;padding:16px;box-shadow:var(--shadow);min-height:150px;align-items:center;margin-bottom:12px}
.cnt span{font-size:44px;animation:kstar .35s backwards;position:relative}
.cnt span.lit:after{content:attr(data-n);position:absolute;top:-6px;right:-6px;background:#ef4444;color:#fff;font-size:13px;font-weight:900;border-radius:99px;padding:0 6px}
.knb{background:var(--card);border-radius:22px;box-shadow:var(--shadow);padding:12px 4px;border:4px solid transparent}
.knb b{display:block;font-size:44px;font-weight:900;color:var(--pri);line-height:1.1}
.knb small{font-weight:800;font-size:14px;color:var(--muted)}
.klet{font-size:110px;font-weight:900;text-align:center;line-height:1;background:linear-gradient(135deg,#f97316,#ec4899,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent;margin:4px 0 10px;animation:kin .5s}
/* boʻyash */
.kpaint{width:100%;border-radius:22px;background:#fff;box-shadow:var(--shadow);display:block}
.kpaint .pr{fill:#fff;stroke:#334155;stroke-width:2;transition:fill .6s}
.kpaint .pr.hl{stroke:#f43f5e;stroke-width:4;stroke-dasharray:8 5;animation:kdash .6s linear infinite}
@keyframes kdash{to{stroke-dashoffset:-13}}
.pal{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:12px}
.pal button{aspect-ratio:1;border-radius:50%;background:var(--c);box-shadow:inset -5px -6px 0 rgba(0,0,0,.15),0 4px 10px rgba(0,0,0,.12);border:3px solid #fff}
.pal button.hint{animation:kpulse .8s infinite;box-shadow:0 0 0 4px #f43f5e}
.pal button.no{animation:kwob .45s}
/* mikrofon */
.kmic{width:96px;height:96px;border-radius:50%;background:linear-gradient(135deg,#ef4444,#f97316);color:#fff;font-size:42px;display:grid;place-items:center;margin:14px auto;box-shadow:0 8px 24px rgba(239,68,68,.35)}
.kmic.rec{animation:pulse 1s infinite}
/* xarita */
.kmapbar{display:flex;justify-content:space-between;align-items:center;font-weight:800;margin-bottom:8px}
.kmap{position:relative;border-radius:28px;overflow:hidden;background:linear-gradient(180deg,#bbf7d0,#a5f3fc 25%,#fde68a 50%,#fbcfe8 75%,#c4b5fd)}
.kmap svg{position:absolute;inset:0;width:100%;height:100%}
.kdec{position:absolute;font-size:30px;opacity:.85;pointer-events:none}
.kisl{position:absolute;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.85);border-radius:99px;padding:4px 14px;font-weight:900;font-size:14px;white-space:nowrap;box-shadow:var(--shadow);color:#1f2937}
.knode{position:absolute;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;display:grid;place-items:center;font-size:36px;background:linear-gradient(135deg,#fff,#e0e7ff);box-shadow:0 6px 0 #6366f1,0 10px 20px rgba(0,0,0,.15);border:4px solid #fff}
.knode.done{background:linear-gradient(135deg,#fde68a,#f59e0b);box-shadow:0 6px 0 #b45309,0 10px 20px rgba(0,0,0,.15)}
.knode.cur{animation:kpulse 1.2s infinite;background:linear-gradient(135deg,#f472b6,#a855f7);box-shadow:0 6px 0 #7e22ce,0 0 0 8px rgba(244,114,182,.35)}
.knode.lock{background:#e5e7eb;box-shadow:0 6px 0 #9ca3af;filter:grayscale(1);font-size:26px}
.knode .kst{position:absolute;bottom:-24px;font-size:13px;white-space:nowrap;letter-spacing:-1px}
.knode .kme{position:absolute;top:-46px;font-size:40px;animation:kbob 1.4s infinite}
/* oyna (overlay) */
.kov{position:fixed;inset:0;z-index:96;background:rgba(15,23,42,.55);display:grid;place-items:center;padding:20px;animation:kfade .25s}
@keyframes kfade{from{opacity:0}}
.kovc{background:var(--card);border-radius:30px;padding:24px 20px;text-align:center;width:100%;max-width:380px;animation:kin .35s;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.kchest{font-size:110px;line-height:1.1;display:inline-block;cursor:pointer;animation:kshake 1.2s infinite}
.kchest.open{animation:kopen .8s forwards}
@keyframes kopen{30%{transform:scale(1.3) rotate(-10deg)}60%{transform:scale(.8) rotate(10deg)}100%{transform:scale(1.2)}}
.kmasc{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}
.kmasc button{font-size:44px;border-radius:20px;background:var(--card2);padding:8px 0;border:3px solid transparent}
.kmasc button.on{border-color:var(--pri);background:var(--priSoft)}
.kmasc small{display:block;font-size:11px;font-weight:800}
/* natija */
.kres{text-align:center}
.kres .stars{font-size:62px;letter-spacing:4px;margin:6px 0}
.kres .stars span{display:inline-block;animation:kstar .5s backwards}
.kres .stars span.off{filter:grayscale(1);opacity:.25}
.kstick{font-size:96px;animation:kjump 1s infinite}
.kalb{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.kalb div{aspect-ratio:1;border-radius:16px;background:var(--card);box-shadow:var(--shadow);display:grid;place-items:center;font-size:34px}
.kalb div.lock{background:var(--card2);font-size:20px;filter:grayscale(1);opacity:.5}
.kbig{display:flex;gap:10px;margin-top:14px}
.kbig button{flex:1;padding:16px 8px;border-radius:22px;font-weight:900;font-size:17px;color:#fff;background:linear-gradient(135deg,#22c55e,#14b8a6);box-shadow:0 6px 16px rgba(34,197,94,.35)}
.kbig button.alt{background:linear-gradient(135deg,#a78bfa,#f472b6);box-shadow:0 6px 16px rgba(167,139,250,.35)}
.kskip{display:block;margin:10px auto 0;font-weight:800;color:var(--muted);padding:8px 16px}
`; document.head.appendChild(st); })();

/* ---------- Yordamchilar ---------- */
const K = () => { const k = S.kids = S.kids || {}; k.stars = k.stars || 0; k.games = k.games || 0; k.map = k.map || {}; k.m = k.m || 0; return k; };
const masc = () => KID_MASCOTS[K().m] || KID_MASCOTS[0];
let kidRun = 0, kCombo = 0;
const kAlive = id => !!document.querySelector(`.kz[data-run="${id}"]`);
const pic = it => it.col ? `<span class="kcol" style="background:${it.col}"></span>` : it.num ? `<span class="knum">${it.num}</span>` : `<span class="kemo${it.e.length > 4 ? " sm" : ""}">${it.e}</span>`;
const kprog = (r, n) => `<div class="kprog">${Array.from({ length:n }, (_, i) => `<i class="${i < r ? "on" : i === r ? "cur" : ""}">${i < r ? "⭐" : ""}</i>`).join("")}</div>`;
const kAsk = (ask, say) => `<div class="kask"><div class="kmas">${masc()[0]}</div><div class="kbub">${ask}</div>${say ? `<button class="kspk" data-say="${esc(say)}">🔊</button>` : ""}</div>`;
const kPool = c => !c || c === "mix" ? KID_ALL : KID_CATS.find(x => x.id === c).items;
let kctx = null;
function ksnd(type){
  if (!S.sound) return;
  try {
    kctx = kctx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = kctx.currentTime;
    const tone = (f, t, d, tp, v, f2) => { const o = kctx.createOscillator(), g = kctx.createGain(); o.type = tp; o.frequency.setValueAtTime(f, t0 + t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + t + d); o.connect(g); g.connect(kctx.destination); g.gain.setValueAtTime(.0001, t0 + t); g.gain.exponentialRampToValueAtTime(v, t0 + t + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + t + d); o.start(t0 + t); o.stop(t0 + t + d + .05); };
    if (type === "pop") tone(900, 0, .09, "triangle", .3, 180);
    else if (type === "ok") [523, 659, 784].forEach((f, i) => tone(f, i * .09, .2, "sine", .17));
    else if (type === "no") tone(330, 0, .3, "triangle", .14, 140);
    else if (type === "flip") tone(500, 0, .07, "sine", .1, 900);
    else if (type === "jump") tone(300, 0, .25, "sine", .2, 900);
    else if (type === "splash") tone(1200, 0, .25, "sawtooth", .05, 200);
    else if (type === "combo") [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .07, .15, "square", .07));
    else if (type === "coin") { tone(988, 0, .08, "square", .08); tone(1319, .08, .25, "square", .08); }
    else if (type === "win") [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .13, .25, "triangle", .17));
  } catch(e) {}
}
function kfloat(txt, cls){ const d = document.createElement("div"); d.className = "kfloat " + (cls || ""); d.textContent = txt; document.body.appendChild(d); setTimeout(() => d.remove(), 1300); }
function kReact(ok){ const m = $(".kask .kmas"); if (!m) return; m.classList.remove("yay", "oh"); void m.offsetWidth; m.classList.add(ok ? "yay" : "oh"); }
function kAddStars(n){ const k = K(); for (let i = 0; i < n; i++) { k.stars++; if (k.stars % 10 === 0 && k.stars / 10 <= KID_STICKERS.length) k.newSticker = true; } save(); }
function kidCorrect(say, first){
  kAddStars(1); addXp(1); ksnd("ok"); kReact(true); if (navigator.vibrate) navigator.vibrate(25);
  const p = rnd(KPRAISE);
  kfloat(`⭐ ${p[1]}`);
  if (first !== false) { kCombo++; if ([3, 5, 8, 12].includes(kCombo)) { kAddStars(1); const c = kCombo; setTimeout(() => { kfloat(`🔥 ${c} ketma-ket! +⭐`, "combo"); ksnd("combo"); }, 900); } }
  else kCombo = 0;
  speakSeq((say ? [{ text:say }] : []).concat([{ text:p[0], pitch:1.2 }]));
}
function kidWrong(el, say){ kCombo = 0; ksnd("no"); kReact(false); if (navigator.vibrate) navigator.vibrate(60); if (el) { el.classList.remove("no"); void el.offsetWidth; el.classList.add("no"); } if (say) speak(say); }
function kOverlay(html){ const o = document.createElement("div"); o.className = "kov"; o.innerHTML = `<div class="kovc kz">${html}</div>`; document.body.appendChild(o); return o; }

/* ---------- Umumiy «tanlash» dvigateli ----------
   cfg: { title, back, onDone, again, N, round(r) => {t, opts, ask, say, html, praise, wrongSay(o), ok(o)}, onRight(btn, o, R) => ms, outro(cb) } */
function kChoice(cfg){
  const id = ++kidRun; let r = 0, good = 0; kCombo = 0;
  const next = () => {
    if (r >= cfg.N) { if (cfg.outro) return cfg.outro(() => kidFinish(cfg.title, good, cfg.N, cfg.again, cfg.back, cfg.onDone)); return kidFinish(cfg.title, good, cfg.N, cfg.again, cfg.back, cfg.onDone); }
    const R = cfg.round(r); let first = true;
    page(cfg.title, `<div class="kz" data-run="${id}">${kprog(r, cfg.N)}${kAsk(R.ask, R.say)}${R.html}</div>`, cfg.back);
    if (R.say) setTimeout(() => kAlive(id) && speak(R.say), 400);
    $$(".kopt").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      const o = R.opts[+b.dataset.i];
      if (R.ok ? R.ok(o) : o === R.t) {
        $$(".kopt").forEach(x => x.disabled = true); if (first) good++;
        const extra = cfg.onRight ? cfg.onRight(b, o, R) || 0 : (b.classList.add("ok"), b.insertAdjacentHTML("beforeend", o.ru ? `<em>${esc(o.ru)}</em>` : ""), 0);
        kidCorrect(R.praise !== undefined ? R.praise : o.ru, first); burst(b);
        r++; setTimeout(() => kAlive(id) && next(), 1700 + extra);
      } else { first = false; const ws = R.wrongSay || cfg.wrongSay; kidWrong(b, ws ? ws(o) : "Это " + o.ru); }
    });
  };
  next();
}

/* ---------- Bolalar bosh sahifasi ---------- */
const KFREE = [["race","linear-gradient(135deg,#64748b,#0f172a)",1],["catch","linear-gradient(135deg,#38bdf8,#4ade80)",1],["pick","linear-gradient(135deg,#f472b6,#fb7185)",1],["balloons","linear-gradient(135deg,#38bdf8,#22d3ee)",1],["fish","linear-gradient(135deg,#0ea5e9,#2563eb)",1],["frog","linear-gradient(135deg,#4ade80,#16a34a)",1],["train","linear-gradient(135deg,#f87171,#f59e0b)",1],["memory","linear-gradient(135deg,#a78bfa,#ec4899)",1],["paint","linear-gradient(135deg,#facc15,#f472b6,#60a5fa)",0],["count","linear-gradient(135deg,#34d399,#10b981)",0],["letters","linear-gradient(135deg,#fb923c,#f43f5e)",0],["sounds","linear-gradient(135deg,#facc15,#f97316)",0],["speak","linear-gradient(135deg,#ef4444,#f97316)",1],["dict","linear-gradient(135deg,#60a5fa,#8b5cf6)",1]];
const KSENTG = [["sent","linear-gradient(135deg,#f97316,#ef4444)"],["gap","linear-gradient(135deg,#8b5cf6,#6366f1)"],["tf","linear-gradient(135deg,#22c55e,#0ea5e9)"],["chat","linear-gradient(135deg,#ec4899,#a855f7)"],["parrot","linear-gradient(135deg,#84cc16,#10b981)"],["speak","linear-gradient(135deg,#ef4444,#f97316)"]];
const KG = () => ({ pick:kidPick, balloons:kidBalloons, memory:kidMemory, count:kidCount, fish:kidFish, paint:kidPaint, train:kidTrain, sounds:kidSounds, frog:kidFrog, letters:kidLetters, speak:kidSpeak, dict:kidDict, sent:kidSent, gap:kidGap, tf:kidTF, chat:kidChat, parrot:kidParrot, race:kidRace, catch:kidCatch });
const kTitle = g => `${KGM[g][0]} ${KGM[g][1]}`;
function kRun(g, pool, back, onDone, extra){ KG()[g](pool, kTitle(g), back, onDone, extra); }
function kidsHome(){
  const k = K(), got = Math.min(KID_STICKERS.length, Math.floor(k.stars / 10)), m = masc();
  const mapDone = KMAP.filter((_, i) => k.map[i]).length;
  page("🧸 Bolalar", `<div class="kz">
  <div class="kban"><button class="kmas" id="kmB" style="background:none">${m[0]}</button><div class="grow"><b>Привет${S.name ? ", " + esc(S.name) : ""}! Я — ${m[1]}!</b><div>Keling, oʻynab rus tilini oʻrganamiz!</div><small style="opacity:.9">👆 Meni bosib, doʻstingni tanla</small></div></div>
  ${k.gift !== today() ? `<button class="kgift" id="kgB"><span>🎁</span><div class="grow">Kunlik sovgʻa tayyor!<div style="font-weight:600;font-size:13px">Bos va och!</div></div>›</button>` : ""}
  <button class="kmapcta" id="kmapB"><div class="grow"><b>Sarguzasht xaritasi</b>${mapDone}/${KMAP.length} bosqich · ⭐ ${Object.values(k.map).reduce((a, b) => a + b, 0)}<div class="pbar"><i style="width:${mapDone / KMAP.length * 100}%"></i></div></div><span style="font-size:26px">›</span></button>
  <button class="kduel" id="kdB"><span>⚔️</span><div class="grow"><b>Duel — doʻsting bilan bellash!</b><small>Bitta telefonda yoki kod orqali</small></div><span style="font-size:24px;animation:none">›</span></button>
  <div class="kstat"><div>⭐ <b>${k.stars}</b><small>yulduz</small></div><div>🎁 <b>${got}</b><small>stiker</small></div><div>🎯 <b>${10 - k.stars % 10}</b><small>yangi stikergacha</small></div></div>
  <div class="sec-t ksec">💬 Gap oʻyinlari <span class="knew">YANGI</span></div>
  <div class="kgrid k3">${KSENTG.map(([g, bg]) => `<button class="kcard" style="background:${bg}" data-ks="${g}"><span>${KGM[g][0]}</span><b>${KGM[g][1]}</b></button>`).join("")}</div>
  <div class="sec-t">🎮 Soʻz oʻyinlari</div>
  <div class="kgrid k3">${KFREE.map(([g, bg]) => `<button class="kcard" style="background:${bg}" data-kf="${g}"><span>${KGM[g][0]}</span><b>${KGM[g][1]}</b></button>`).join("")}</div>
  <button class="kcard" id="kalB" style="width:100%;margin-top:12px;background:linear-gradient(135deg,#6366f1,#a855f7);display:flex;align-items:center;gap:12px;justify-content:center"><span style="font-size:36px;display:inline">🏆</span><b style="margin:0">Stikerlar albomi · ${got}/${KID_STICKERS.length}</b></button>
  <div class="tip small" style="margin-top:14px">👨‍👩‍👧 <b>Ota-onalar uchun:</b> hamma soʻz ovoz bilan aytiladi — oʻqishni bilmagan bola ham oʻynay oladi. «Sarguzasht xaritasi»dan ketma-ket oʻynash eng yaxshi yoʻl: oʻyinlar osondan qiyinga qarab boradi. Soʻzlarni bola bilan birga ovoz chiqarib takrorlang!</div>
  </div>`);
  $("#kmB").onclick = kidMascotPick;
  const g = $("#kgB"); if (g) g.onclick = () => openChest("Kunlik sovgʻa!", 3 + (Math.random() * 4 | 0), () => { K().gift = today(); save(); kidsHome(); });
  $("#kmapB").onclick = () => { ksnd("pop"); kidMap(); };
  $("#kalB").onclick = kidAlbum;
  $("#kdB").onclick = () => { ksnd("pop"); duelMode = "k"; duelHub(kidsHome); };
  $$("[data-ks]").forEach(b => b.onclick = () => { ksnd("pop"); kRun(b.dataset.ks, null, kidsHome); });
  $$("[data-kf]").forEach(b => b.onclick = () => { ksnd("pop"); const g = b.dataset.kf, f = KFREE.find(x => x[0] === g); if (f[2]) kidChoose(g); else kRun(g, null, kidsHome); });
  if (!S.kidsHi) { S.kidsHi = 1; save(); setTimeout(() => speak(`Привет! Я — ${m[1]}! Давай играть!`), 400); }
}
function kidMascotPick(){
  const o = kOverlay(`<h2 style="margin:0">Doʻstingni tanla!</h2><div class="kmasc">${KID_MASCOTS.map((m, i) => `<button class="${K().m === i ? "on" : ""}" data-m="${i}">${m[0]}<small>${m[2]}</small></button>`).join("")}</div><button class="btn mt" id="kmx">Tayyor</button>`);
  o.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { K().m = +b.dataset.m; save(); o.querySelectorAll("[data-m]").forEach(x => x.classList.toggle("on", x === b)); ksnd("pop"); speak(`Привет! Я — ${masc()[1]}!`); });
  o.querySelector("#kmx").onclick = () => { o.remove(); kidsHome(); };
}
function openChest(title, n, onDone){
  const o = kOverlay(`<h2 style="margin:0 0 6px">${title}</h2><div class="kchest" id="kch">🎁</div><p class="muted" id="kchT" style="font-weight:800">Sandiqni bos!</p><div id="kchR"></div>`);
  const ch = o.querySelector("#kch");
  ch.onclick = () => {
    if (ch.classList.contains("open")) return;
    ch.classList.add("open"); ksnd("pop");
    setTimeout(() => {
      ch.textContent = "✨"; kAddStars(n); ksnd("coin"); confetti();
      const k = K(), st = k.newSticker ? KID_STICKERS[Math.min(KID_STICKERS.length, Math.floor(k.stars / 10)) - 1] : null; k.newSticker = false; save();
      o.querySelector("#kchT").textContent = `+${n} ⭐ yulduz!`;
      o.querySelector("#kchR").innerHTML = `${st ? `<p style="font-weight:800">🎁 Yangi stiker: <span style="font-size:40px">${st}</span></p>` : ""}<button class="btn" id="kchX">Rahmat! 🎉</button>`;
      speak("Ура! Подарок!");
      o.querySelector("#kchX").onclick = () => { o.remove(); onDone && onDone(); };
    }, 800);
  };
}
function kidChoose(g){
  const title = kTitle(g);
  page(title, `<div class="kz">${kAsk("Mavzuni tanla!")}
  <div class="kgrid">${KID_CATS.filter(c => g !== "speak" || c.raw).map(c => `<button class="kcard" style="background:${c.bg}" data-kc="${c.id}"><span>${c.i}</span><b>${c.n}</b><small>${c.items.length} ta soʻz</small></button>`).join("")}
  <button class="kcard" style="background:linear-gradient(135deg,#64748b,#334155)" data-kc="mix"><span>🎲</span><b>Aralash</b><small>hammasidan</small></button></div></div>`, kidsHome);
  $$("[data-kc]").forEach(b => b.onclick = () => { ksnd("pop"); kRun(g, kPool(b.dataset.kc), () => kidChoose(g)); });
}

/* ---------- Sarguzasht xaritasi ---------- */
function kidMap(){
  const k = K(), cur = KMAP.findIndex((_, i) => !k.map[i]), H = 124, TOP = 150, XS = [50, 76, 66, 34, 22, 40];
  const pts = KMAP.map((_, i) => [XS[i % XS.length], TOP + i * H + kIsl(i) * 84]);
  const total = pts[pts.length - 1][1] + 110;
  const sum = Object.values(k.map).reduce((a, b) => a + b, 0);
  const dec = ["🌳","🌷","🍄","🌲","🐞","🌻","🦋","⛰️","🌴","🐿️","🌼","🪨"];
  let decor = ""; for (let i = 0; i < KMAP.length * 1.6; i++) { const y = 40 + i * (total - 80) / (KMAP.length * 1.6), x = (i * 37) % 2 ? 4 + (i * 13) % 14 : 82 + (i * 7) % 12; decor += `<span class="kdec" style="left:${x}%;top:${y}px">${dec[i % dec.length]}</span>`; }
  const isl = KISL_START.map((s, j) => `<div class="kisl" style="top:${pts[s][1] - 112}px">${KISLANDS[j][0]} ${KISLANDS[j][1]}</div>`).join("");
  page("🗺️ Sarguzasht", `<div class="kz">
  <div class="kmapbar"><span>⭐ ${sum} / ${KMAP.length * 3}</span><span>${KMAP.filter((_, i) => k.map[i]).length}/${KMAP.length} bosqich</span></div>
  <div class="kmap" id="kmap" style="height:${total}px">
    <svg viewBox="0 0 100 ${total}" preserveAspectRatio="none"><polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" opacity=".7"/><polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="#a16207" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
    ${decor}${isl}
    ${KMAP.map((n, i) => { const st = k.map[i] || 0, state = st ? "done" : i === cur ? "cur" : i < cur || cur < 0 ? "done" : "lock";
      return `<button class="knode ${state}" data-n="${i}" style="left:${pts[i][0]}%;top:${pts[i][1]}px">${state === "lock" ? "🔒" : KGM[n.g][0]}${i === cur ? `<span class="kme">${masc()[0]}</span>` : ""}${st ? `<span class="kst">${"⭐".repeat(st)}</span>` : ""}</button>`; }).join("")}
  </div>
  ${cur < 0 ? `<div class="card center"><div style="font-size:60px">🏆</div><b>Barcha bosqichlar oʻtildi! Siz chempionsiz!</b></div>` : ""}</div>`, kidsHome);
  const c = $(".knode.cur"); if (c) setTimeout(() => c.scrollIntoView({ behavior:"smooth", block:"center" }), 200);
  $$(".knode").forEach(b => b.onclick = () => {
    const i = +b.dataset.n, n = KMAP[i];
    if (b.classList.contains("lock")) { kidWrong(b); toast("🔒 Avval oldingi bosqichni oʻyna!"); return; }
    ksnd("pop");
    const done = stars => { K().map[i] = Math.max(K().map[i] || 0, stars); save(); };
    if (n.g === "chest") return openChest("Xazina sandigʻi!", 5, () => { done(3); kidMap(); });
    kRun(n.g, kPool(n.c), kidMap, done, n.s);
  });
}

/* ---------- Natija ---------- */
function kidFinish(title, good, total, again, back, onDone, extra){
  const k = K(); k.games++;
  const r = good / total, stars = r >= .85 ? 3 : r >= .55 ? 2 : 1;
  if (onDone) onDone(stars);
  const sticker = k.newSticker ? KID_STICKERS[Math.min(KID_STICKERS.length, Math.floor(k.stars / 10)) - 1] : null;
  k.newSticker = false; save();
  page(title, `<div class="kz kres">
  <div class="kmas yay" style="font-size:80px;margin-top:10px">${masc()[0]}</div>
  <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? "" : "off"}" style="animation-delay:${i * .25}s">⭐</span>`).join("")}</div>
  <h2 style="margin:0">${stars === 3 ? "Молодец! Barakalla!" : stars === 2 ? "Хорошо! Yaxshi!" : "Ещё раз! Yana bir bor!"}</h2>
  <p class="muted" style="font-weight:700">${good} / ${total} toʻgʻri · Jami ⭐ ${k.stars}</p>
  ${extra || ""}
  ${sticker ? `<div class="card"><b>🎁 Yangi stiker!</b><div class="kstick">${sticker}</div><small class="muted">Albomingga qoʻshildi</small></div>` : ""}
  <div class="kbig"><button id="kag">🔁 Yana</button><button class="alt" id="kbk">${onDone ? "🗺️ Xarita" : "🎮 Oʻyinlar"}</button></div></div>`, back || kidsHome);
  ksnd("win"); confetti(); if (stars === 3) setTimeout(confetti, 700); if (sticker) setTimeout(confetti, 1400);
  speak(stars === 3 ? "Молодец! Ты настоящий чемпион!" : stars === 2 ? "Хорошо! Молодец!" : "Давай ещё раз!");
  $("#kag").onclick = again; $("#kbk").onclick = onDone ? kidMap : kidsHome;
}

/* ---------- 📖 Rasmli lugʻat ---------- */
function kidDict(pool, title, back){
  pool = pool || KID_ALL;
  page(title, `<div class="kz">${kAsk("Rasmni bos — men aytib beraman!")}
  <button class="btn" id="kall" style="margin-bottom:12px;background:linear-gradient(135deg,#f472b6,#fb923c)">▶ Hammasini tinglash</button>
  <div class="kopts k3" id="kd">${pool.map((o, i) => `<button class="kpic" data-i="${i}">${pic(o)}<div class="lbl" style="display:none">${esc(o.ru)}<small>${esc(o.uz)}</small></div></button>`).join("")}</div></div>`, back);
  const cards = $$("#kd .kpic");
  const reveal = (i, on) => { cards[i].querySelector(".lbl").style.display = "block"; cards[i].style.borderColor = on ? "var(--pri)" : "transparent"; };
  cards.forEach(b => b.onclick = () => { const i = +b.dataset.i; ksnd("pop"); reveal(i, false); b.classList.remove("ok"); void b.offsetWidth; b.classList.add("ok"); speak(pool[i].ru); });
  $("#kall").onclick = () => speakSeq(pool.map(o => ({ text:o.ru })), k => cards.forEach((c, j) => { if (j === k) { reveal(j, true); c.scrollIntoView({ behavior:"smooth", block:"center" }); } else c.style.borderColor = "transparent"; }));
}

/* ---------- 🖼️ Rasmni top ---------- */
function kidPick(pool, title, back, onDone){
  const N = 8, T = pick(pool, N);
  kChoice({ title, back, onDone, N, again: () => kidPick(pool, title, back, onDone),
    round: r => { const t = T[r], opts = shuffle([t, ...pick(pool.filter(x => x !== t), 3)]);
      return { t, opts, say:t.ru, ask:`Qani, top-chi: <b>«${esc(t.ru)}»</b>`, html:`<div class="kopts">${opts.map((o, i) => `<button class="kpic kopt" data-i="${i}">${pic(o)}</button>`).join("")}</div>` }; } });
}

/* ---------- 🎈 Sharlar ---------- */
function kidBalloons(pool, title, back, onDone){
  const N = 8, T = pick(pool, N);
  kChoice({ title, back, onDone, N, again: () => kidBalloons(pool, title, back, onDone),
    round: r => { const t = T[r], opts = shuffle([t, ...pick(pool.filter(x => x !== t), 3)]), cols = shuffle(BAL_COLORS);
      return { t, opts, say:t.ru, ask:`Sharni yor: <b>«${esc(t.ru)}»</b>`,
        html:`<div class="sky">${opts.map((o, i) => `<div class="bw" style="left:${i * 25}%;animation-duration:${7 + Math.random() * 3}s;animation-delay:-${(Math.random() * 3 + i * 1.3).toFixed(1)}s"><button class="bal kopt" data-i="${i}" style="--b:${o.col || cols[i]};animation-delay:-${i * .5}s">${o.col ? "" : pic(o)}</button></div>`).join("")}</div>` }; },
    onRight: b => { ksnd("pop"); b.classList.add("pop"); return 0; } });
}

/* ---------- 🎣 Baliq ovi ---------- */
function kidFish(pool, title, back, onDone){
  const N = 8, T = pick(pool, N);
  kChoice({ title, back, onDone, N, again: () => kidFish(pool, title, back, onDone),
    round: r => { const t = T[r], opts = shuffle([t, ...pick(pool.filter(x => x !== t), 3)]);
      return { t, opts, say:t.ru, ask:`Baliqni tut: <b>«${esc(t.ru)}»</b>`,
        html:`<div class="pond" id="pond">${[10, 35, 62, 84].map((x, i) => `<span class="bub2" style="left:${x}%;animation-delay:${i * 1.2}s"></span>`).join("")}${opts.map((o, i) => `<button class="fw kopt" data-i="${i}" style="top:${16 + i * 19}%;animation-duration:${5 + Math.random() * 3}s;animation-delay:-${(Math.random() * 5).toFixed(1)}s"><span class="fish" style="--f:${FISH_COLORS[i]}">${pic(o)}</span></button>`).join("")}<div class="weed">🌿🪸🌿🐚🌿</div></div>` }; },
    onRight: b => {
      const pond = $("#pond"), pr = pond.getBoundingClientRect(), br = b.getBoundingClientRect();
      b.style.left = getComputedStyle(b).left; b.style.animation = "none";
      const h = document.createElement("div"); h.className = "hook"; h.style.left = (br.left - pr.left + br.width / 2) + "px"; pond.appendChild(h);
      requestAnimationFrame(() => h.style.height = (br.top - pr.top + 8) + "px");
      ksnd("splash");
      setTimeout(() => { b.style.animation = ""; b.classList.add("caught"); h.style.height = "0px"; ksnd("coin"); }, 550);
      return 400;
    } });
}

/* ---------- 🐸 Qurbaqa ---------- */
function kidFrog(pool, title, back, onDone){
  const N = 7, T = pick(pool, N);
  kChoice({ title, back, onDone, N, again: () => kidFrog(pool, title, back, onDone),
    round: r => { const t = T[r], opts = shuffle([t, ...pick(pool.filter(x => x !== t), 2)]);
      return { t, opts, say:t.ru, ask:`Sakra: <b>«${esc(t.ru)}»</b>`,
        html:`<div class="river" id="riv"><div class="bank top">🌳 🏡 🌷</div><div class="pads">${opts.map((o, i) => `<button class="pad kopt" data-i="${i}">${pic(o)}</button>`).join("")}</div><div class="frog" id="frog">🐸</div><div class="bank bot">🌾 🍄 🌾</div></div>` }; },
    onRight: b => {
      const riv = $("#riv"), rr = riv.getBoundingClientRect(), br = b.getBoundingClientRect(), f = $("#frog");
      f.style.left = (br.left - rr.left + br.width / 2) + "px"; f.style.bottom = (rr.bottom - br.bottom + 20) + "px";
      f.classList.add("jmp"); ksnd("jump"); b.classList.add("ok");
      return 200;
    },
    wrongSay: o => { ksnd("splash"); return "Это " + o.ru; },
    outro: cb => { const f = $("#frog"); if (!f) return cb(); f.style.bottom = "84%"; f.style.left = "50%"; f.classList.remove("jmp"); void f.offsetWidth; f.classList.add("jmp"); ksnd("jump"); speak("Ура! Я дома!"); setTimeout(cb, 1500); } });
}

/* ---------- 🚂 Poyezd ---------- */
function kidTrain(pool, title, back, onDone){
  const N = 6, T = pick(pool, N), wag = [];
  const trainHTML = () => `<div class="track"><div class="train" id="train"><span class="smoke">💨</span><span class="eng">🚂</span>${wag.map(w => `<span class="wag">${pic(w)}</span>`).join("")}</div><div class="rails"></div></div>`;
  kChoice({ title, back, onDone, N, again: () => kidTrain(pool, title, back, onDone),
    round: r => { const t = T[r], opts = shuffle([t, ...pick(pool.filter(x => x !== t), 2)]);
      return { t, opts, say:t.ru, ask:`Vagonga yukla: <b>«${esc(t.ru)}»</b>`, html: trainHTML() + `<div class="kopts k3">${opts.map((o, i) => `<button class="kpic kopt" data-i="${i}">${pic(o)}</button>`).join("")}</div>` }; },
    onRight: (b, o) => { b.classList.add("ok"); wag.push(o); $("#train").insertAdjacentHTML("beforeend", `<span class="wag new">${pic(o)}</span>`); ksnd("coin"); return 0; },
    outro: cb => { const t = $("#train"); if (!t) return cb(); t.classList.add("go"); speak("Ту-ту! Поехали!"); ksnd("win"); setTimeout(cb, 2400); } });
}

/* ---------- 🧠 Xotira ---------- */
function kidMemory(pool, title, back, onDone){
  const id = ++kidRun, items = pick(pool, 6), cards = shuffle(items.concat(items));
  let open = [], matched = 0, moves = 0, lock = true;
  page(title, `<div class="kz" data-run="${id}">
    ${kAsk(`Bir xil rasmlarni top! <span class="muted small" id="mv">Urinish: 0</span>`)}
    <div class="mem" id="mem">${cards.map((c, i) => `<button class="mc2 peek" data-i="${i}" style="animation-delay:${i * .04}s"><div class="mi"><div class="mf front">${masc()[0]}</div><div class="mf back">${pic(c)}<em>${esc(c.ru)}</em></div></div></button>`).join("")}</div></div>`, back);
  const els = $$(".mc2");
  setTimeout(() => { els.forEach(e => e.classList.remove("peek")); lock = false; }, 1800); // avval hammasini qisqa koʻrsatamiz
  els.forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (lock || b.classList.contains("on") || b.classList.contains("done")) return;
    b.classList.add("on"); ksnd("flip"); speak(cards[i].ru); open.push(i);
    if (open.length < 2) return;
    moves++; $("#mv").textContent = `Urinish: ${moves}`;
    const [a, c] = open; open = [];
    if (cards[a] === cards[c]) {
      setTimeout(() => { els[a].classList.add("done"); els[c].classList.add("done"); kidCorrect(cards[a].ru); burst(els[a]); burst(els[c]); }, 400);
      matched++;
      if (matched === items.length) setTimeout(() => kAlive(id) && kidFinish(title, Math.max(1, Math.min(6, 15 - moves)), 6, () => kidMemory(pool, title, back, onDone), back, onDone), 2000);
    } else { lock = true; setTimeout(() => { els[a].classList.remove("on"); els[c].classList.remove("on"); lock = false; }, 1100); }
  });
}

/* ---------- 🎨 Boʻyash ---------- */
function kidPaint(_, title, back, onDone, sceneIdx){
  const id = ++kidRun, sc = KPAINT[sceneIdx !== undefined ? sceneIdx : Math.random() * KPAINT.length | 0];
  let s = 0, good = 0, wrong = 0; kCombo = 0;
  page(title, `<div class="kz" data-run="${id}"><div id="pask"></div>${sc.svg}<div class="pal">${PAINT_PAL.map(c => `<button data-c="${c}" style="--c:${KCOL[c]}"></button>`).join("")}</div></div>`, back);
  const step = () => {
    if (s >= sc.steps.length) {
      const svg = $(".kpaint").outerHTML;
      return setTimeout(() => kAlive(id) && kidFinish(title, good, sc.steps.length, () => kidPaint(_, title, back, onDone, sceneIdx), back, onDone, `<div style="max-width:260px;margin:8px auto">${svg}</div>`), 900);
    }
    const [reg, col, noun, uz] = sc.steps[s]; wrong = 0;
    $$(".kpaint .pr").forEach(e => e.classList.toggle("hl", e.classList.contains("r-" + reg)));
    $("#pask").innerHTML = `${kprog(s, sc.steps.length)}${kAsk(`<b>${esc(noun)}</b> <small class="muted">(${esc(uz)})</small> — <b>${esc(col)}</b>`, `${noun}. ${col}.`)}`;
    setTimeout(() => kAlive(id) && speak(`${noun}. ${col}.`), 300);
  };
  $$(".pal button").forEach(b => b.onclick = () => {
    if (s >= sc.steps.length) return;
    const [reg, col, noun] = sc.steps[s], c = b.dataset.c;
    if (c === col) {
      $$(`.kpaint .r-${reg}`).forEach(e => { e.style.fill = KCOL[c]; e.classList.remove("hl"); });
      $$(".pal button").forEach(x => x.classList.remove("hint"));
      if (!wrong) good++; burst(b, "🎨✨⭐");
      kidCorrect(`${noun} — ${col}`, !wrong); s++; setTimeout(() => kAlive(id) && step(), 1500);
    } else { wrong++; kidWrong(b, "Это " + c); if (wrong >= 2) $(`.pal [data-c="${col}"]`).classList.add("hint"); }
  });
  step();
}

/* ---------- 🔢 Sanash ---------- */
function kidCount(_, title, back, onDone){
  title = title || kTitle("count"); back = back || kidsHome;
  const N = 8, nums = KID_CATS.find(c => c.id === "numbers").items, emo = KID_CATS.filter(c => c.id === "animals" || c.id === "fruits").flatMap(c => c.items);
  kChoice({ title, back, onDone, N, again: () => kidCount(_, title, back, onDone),
    round: () => { const n = 1 + (Math.random() * 10 | 0), e = rnd(emo), t = nums[n - 1], opts = shuffle([t, ...pick(nums.filter(x => x !== t), 2)]);
      return { t, opts, say:"Сколько?", ask:"Nechta? <b>Сколько?</b>",
        html:`<div class="cnt" id="cnt">${Array.from({ length:n }, (_, i) => `<span data-n="${i + 1}" style="animation-delay:${i * .08}s">${e.e}</span>`).join("")}</div><div class="kopts k3">${opts.map((o, i) => `<button class="knb kopt" data-i="${i}"><b>${o.num}</b><small>${esc(o.ru)}</small></button>`).join("")}</div>` }; },
    onRight: (b, o) => { b.classList.add("ok"); const sp = $$("#cnt span"); sp.forEach((x, i) => setTimeout(() => { x.classList.add("lit"); ksnd("flip"); }, i * 160)); return sp.length * 120; },
    wrongSay: o => o.ru + "? Нет!" });
}

/* ---------- 🔤 Harflar ---------- */
function kidLetters(_, title, back, onDone){
  title = title || kTitle("letters"); back = back || kidsHome;
  const N = 8, T = pick(KID_LETTERS, N);
  kChoice({ title, back, onDone, N, again: () => kidLetters(_, title, back, onDone),
    round: r => { const t = T[r], opts = shuffle([t, ...pick(KID_LETTERS.filter(x => x[0] !== t[0]), 2)]);
      return { t, opts, say:t[0], praise:`${t[0]}. ${t[1]}`, ask:`Qaysi rasm <b>«${t[0]}»</b> bilan boshlanadi?`, wrongSay: o => `${o[1]}. ${o[0]}`,
        html:`<div class="klet">${t[0]}${t[0].toLowerCase()}</div><div class="kopts k3">${opts.map((o, i) => `<button class="kpic kopt" data-i="${i}"><span class="kemo">${o[2]}</span></button>`).join("")}</div>` }; },
    onRight: (b, o) => { b.classList.add("ok"); b.insertAdjacentHTML("beforeend", `<em>${esc(o[1])}</em>`); return 200; } });
}

/* ---------- 🐾 Kim nima deydi? ---------- */
function kidSounds(_, title, back, onDone){
  title = title || kTitle("sounds"); back = back || kidsHome;
  const N = 8, T = pick(KID_SOUNDS, N);
  kChoice({ title, back, onDone, N, again: () => kidSounds(_, title, back, onDone),
    round: r => { const t = T[r], opts = shuffle([t, ...pick(KID_SOUNDS.filter(x => x !== t), 2)]);
      return { t, opts, say:t[2], praise:`${t[1]} говорит: ${t[2]}`, ask:"Kim shunday deydi?", wrongSay: o => `${o[1]} говорит: ${o[2]}`,
        html:`<div class="cnt" style="min-height:110px"><span style="font-size:40px;font-weight:900;color:var(--pri)">«${esc(t[2])}»</span></div><div class="kopts k3">${opts.map((o, i) => `<button class="kpic kopt" data-i="${i}"><span class="kemo">${o[0]}</span></button>`).join("")}</div>` }; },
    onRight: (b, o) => { b.classList.add("ok"); b.insertAdjacentHTML("beforeend", `<em>${esc(o[1])}</em>`); return 600; } });
}

/* ---------- 🎤 Ayt-chi! ---------- */
function kidSpeak(pool, title, back, onDone, sent){
  pool = (pool || KID_ALL).filter(x => x.e);
  if (pool.length < 6) pool = KID_ALL;
  const id = ++kidRun, N = 6, T = pick(pool, N); let r = 0, good = 0; kCombo = 0;
  const next = () => {
    if (r >= N) return kidFinish(title, good, N, () => kidSpeak(pool, title, back, onDone), back, onDone);
    const t = T[r]; let tries = 0, done = false;
    page(title, `<div class="kz" data-run="${id}">${kprog(r, N)}${kAsk(sent ? `Men kabi takrorla: <b>«${esc(t.ru)}»</b>` : `Ayt-chi: <b>«${esc(t.ru)}»</b>`, t.ru)}
      <div class="kpic" style="max-width:220px;margin:0 auto;aspect-ratio:1">${pic(t)}<div class="lbl">${esc(t.ru)}<small>${esc(t.uz)}</small></div></div>
      ${SR ? `<button class="kmic" id="kmic">🎤</button><div id="kout"></div>` : `<div class="kbig"><button id="ky">✅ Aytdim!</button></div>`}
      <button class="kskip" id="kskip">Oʻtkazib yuborish ›</button></div>`, back);
    setTimeout(() => kAlive(id) && speak(t.ru), 400);
    const fin = ok => { if (done) return; done = true; if (ok) { if (!tries || tries === 1) good++; kidCorrect(t.ru); } r++; setTimeout(() => kAlive(id) && next(), ok ? 1700 : 200); };
    $("#kskip").onclick = () => fin(false);
    if (!SR) { $("#ky").onclick = () => fin(true); return; }
    const mic = $("#kmic"), out = $("#kout");
    mic.onclick = async () => {
      if (mic.classList.contains("rec") || done) return;
      mic.classList.add("rec"); out.innerHTML = `<p class="center" style="font-weight:800">🎙 Gapir…</p>`;
      try {
        const alts = await recognize(); let best = 0, heard = alts[0] || "";
        alts.forEach(a => { const v = sim(a, t.ru); if (v > best) { best = v; heard = a; } });
        tries++;
        if (best >= (sent ? .55 : .6)) { out.innerHTML = `<div class="fb ok center">✅ «${esc(heard)}»</div>`; fin(true); }
        else { out.innerHTML = `<div class="fb no center">🔁 «${esc(heard)}» — yana bir bor!</div>`; kidWrong(null, t.ru); if (tries >= 3) setTimeout(() => fin(false), 1200); }
      } catch(err) { out.innerHTML = `<div class="fb no center">🎙 ${err === "not-allowed" || err === "service-not-allowed" ? "Mikrofonga ruxsat bering" : "Eshitilmadi, yana bos!"}</div>`; }
      mic.classList.remove("rec");
    };
  };
  next();
}

/* ---------- 🏆 Stikerlar albomi ---------- */
function kidAlbum(){
  const k = K(), got = Math.min(KID_STICKERS.length, Math.floor(k.stars / 10));
  page("🏆 Stikerlar", `<div class="kz">
  ${kAsk(`Sende <b>${got}</b> ta stiker bor! Har 10 ⭐ uchun yangi stiker.`)}
  <div class="card"><div class="row" style="justify-content:space-between"><b>Keyingi stiker</b><span class="muted">${k.stars % 10}/10 ⭐</span></div><div class="pbar" style="margin-top:8px;height:12px"><i style="width:${k.stars % 10 * 10}%;background:linear-gradient(90deg,#facc15,#f97316)"></i></div></div>
  <div class="kalb">${KID_STICKERS.map((s, i) => `<div class="${i < got ? "" : "lock"}">${i < got ? s : "🔒"}</div>`).join("")}</div></div>`, kidsHome);
  $$(".kalb div:not(.lock)").forEach(d => d.onclick = () => { d.style.animation = "none"; void d.offsetWidth; d.style.animation = "kjump .5s"; ksnd("pop"); });
}

/* ============================================================
   💬 GAP OʻYINLARI (bolalar uchun)
   ============================================================ */
const KID_SENT = [
 ["🐱","Это кошка.","Bu mushuk."],["🐶🏃","Собака бежит.","It yuguryapti."],["🍎❤️","Я люблю яблоки.","Men olmani yaxshi koʻraman."],
 ["👧📚","Девочка читает книгу.","Qiz kitob oʻqiyapti."],["👦⚽","Мальчик играет в мяч.","Bola toʻp oʻynayapti."],["☀️","Солнце светит.","Quyosh charaqlayapti."],
 ["🌧️","Идёт дождь.","Yomgʻir yogʻyapti."],["❄️⛄","Идёт снег.","Qor yogʻyapti."],["🐟💧","Рыба плавает.","Baliq suzyapti."],
 ["🐦🌳","Птица на дереве.","Qush daraxtda."],["👩🎂","Мама печёт торт.","Oyim tort pishiryapti."],["👨🚗","Папа ведёт машину.","Dadam mashina haydayapti."],
 ["🐻🍯","Медведь ест мёд.","Ayiq asal yeyapti."],["🐰🥕","Заяц ест морковь.","Quyon sabzi yeyapti."],["🐮🥛","Корова даёт молоко.","Sigir sut beradi."],
 ["👶😴","Малыш спит.","Chaqaloq uxlayapti."],["🌸","Цветок красивый.","Gul chiroyli."],["🐘","Слон большой.","Fil katta."],
 ["🐭","Мышь маленькая.","Sichqon kichkina."],["🍵","Чай горячий.","Choy issiq."],["🍦","Мороженое холодное.","Muzqaymoq sovuq."],
 ["🚀🌙","Ракета летит к луне.","Raketa oyga uchyapti."],["🐸💦","Лягушка прыгает.","Qurbaqa sakrayapti."],["🏠","Это мой дом.","Bu mening uyim."],
 ["🐱🧶","Кошка играет.","Mushuk oʻynayapti."],["🦁💪","Лев очень сильный.","Sher juda kuchli."],["🍞","Я ем хлеб.","Men non yeyapman."],
 ["💧","Я пью воду.","Men suv ichyapman."],["🚌🏫","Мы едем в школу.","Biz maktabga ketyapmiz."],["🌙⭐","Ночью светят звёзды.","Kechasi yulduzlar charaqlaydi."],
 ["👵🧦","Бабушка вяжет носки.","Buvim paypoq toʻqiyapti."],["🐢","Черепаха идёт медленно.","Toshbaqa sekin yuradi."],["🐴","Лошадь бежит быстро.","Ot tez chopadi."],
 ["🎈🎁","У меня есть подарок.","Mening sovgʻam bor."],["🌈","Радуга очень красивая.","Kamalak juda chiroyli."],["🐝🌻","Пчела летит к цветку.","Ari gulga uchyapti."]
].map(([e, ru, uz]) => ({ e, ru, uz }));
const KCHAT = [
 ["Привет!","Salom!",["Привет!","Пока!","Спасибо!"]],
 ["Как тебя зовут?","Isming nima?",["Меня зовут {name}.","Мне пять лет.","Это кошка."]],
 ["Сколько тебе лет?","Necha yoshdasan?",["Мне шесть лет.","Меня зовут Миша.","Я ем хлеб."]],
 ["Как дела?","Ishlar qalay?",["Хорошо, спасибо!","Это собака.","Идёт снег."]],
 ["Ты любишь мороженое? 🍦","Muzqaymoqni yaxshi koʻrasanmi?",["Да, люблю!","Это мама.","Пока!"]],
 ["Кто это? 🐶","Bu kim?",["Это собака.","Это кошка.","Это рыба."]],
 ["Какого цвета яблоко? 🍎","Olma qanday rangda?",["Красное.","Синее.","Чёрное."]],
 ["Что ты пьёшь? 🥛","Nima ichyapsan?",["Я пью молоко.","Я ем торт.","Я сплю."]],
 ["Где рыба? 🐟","Baliq qayerda?",["Рыба в воде.","Рыба на дереве.","Рыба в небе."]],
 ["Сколько здесь? 🍌🍌🍌","Bu yerda nechta?",["Три.","Пять.","Один."]],
 ["Что делает мальчик? 👦⚽","Bola nima qilyapti?",["Мальчик играет.","Мальчик спит.","Мальчик плачет."]],
 ["Ты хочешь играть?","Oʻynashni xohlaysanmi?",["Да, хочу!","Это дом.","Синий."]],
 ["Какая сегодня погода? ☀️","Bugun havo qanday?",["Сегодня тепло.","Это слон.","Мне семь лет."]],
 ["Кого ты любишь? 👩","Kimni yaxshi koʻrasan?",["Я люблю маму.","Я пью чай.","Идёт дождь."]],
 ["Пока! До завтра!","Xayr! Ertagacha!",["Пока! До завтра!","Привет!","Сколько?"]]
];
const kWords = ru => ru.replace(/[.,!?«»—:]/g, "").split(/\s+/).filter(Boolean);

/* ---------- 🚃 Gap poyezdi ---------- */
function kidSent(_, title, back, onDone){
  const id = ++kidRun, N = 5, T = pick(KID_SENT.filter(s => { const n = kWords(s.ru).length; return n >= 3 && n <= 5; }), N); let r = 0, good = 0; kCombo = 0;
  const next = () => {
    if (r >= N) return kidFinish(title, good, N, () => kidSent(_, title, back, onDone), back, onDone);
    const s = T[r], ws = kWords(s.ru); let tiles = shuffle(ws.map((w, k) => ({ w, k }))); if (tiles.every((t, k) => t.k === k)) tiles.reverse();
    let pos = 0, errs = 0;
    page(title, `<div class="kz" data-run="${id}">${kprog(r, N)}${kAsk(`Gapni yigʻ: <b>${esc(s.uz)}</b>`, s.ru)}
      <div class="kscene">${s.e}</div>
      <div class="track strk"><div class="train rt" id="train"><span class="eng flip">🚂</span><span class="smoke r">💨</span></div><div class="rails"></div></div>
      <div class="wpool">${tiles.map((t, i) => `<button class="wtile" data-i="${i}" style="animation-delay:${i * .08}s">${esc(t.w)}</button>`).join("")}</div></div>`, back);
    setTimeout(() => kAlive(id) && speak(s.ru), 400);
    $$(".wtile").forEach(b => b.onclick = () => {
      if (b.classList.contains("used")) return;
      const t = tiles[+b.dataset.i];
      if (t.w === ws[pos]) {
        b.classList.add("used"); burst(b, "✨⭐"); ksnd("coin"); speak(t.w);
        $("#train .eng").insertAdjacentHTML("beforebegin", `<span class="wag wword new">${esc(t.w)}</span>`);
        pos++;
        if (pos === ws.length) {
          if (!errs) good++; r++;
          setTimeout(() => { if (!kAlive(id)) return; kidCorrect(s.ru, !errs); $("#train").classList.add("go"); }, 500);
          setTimeout(() => kAlive(id) && next(), 3600);
        }
      } else { errs++; kidWrong(b); }
    });
  };
  next();
}

/* ---------- 🧩 Tushib qolgan soʻz ---------- */
function kidGap(_, title, back, onDone){
  const N = 6, T = pick(KID_SENT.filter(s => kWords(s.ru).length >= 2), N);
  const longest = s => kWords(s.ru).reduce((a, w) => w.length > a.length ? w : a, "");
  kChoice({ title, back, onDone, N, again: () => kidGap(_, title, back, onDone),
    round: r => { const s = T[r], ans = longest(s), others = shuffle(uniq(KID_SENT.filter(x => x !== s).map(longest).filter(w => w.toLowerCase() !== ans.toLowerCase()))).slice(0, 2);
      const opts = shuffle([{ ru:ans }, ...others.map(w => ({ ru:w }))]), t = opts.find(o => o.ru === ans);
      const shown = esc(s.ru).replace(esc(ans), `<span class="gapslot" id="slot">❓</span>`);
      return { t, opts, say:s.ru, praise:s.ru, ask:`Qaysi soʻz yetishmayapti? <small class="muted">(${esc(s.uz)})</small>`, wrongSay: o => o.ru + "? Нет!",
        html:`<div class="kscene sm">${s.e}</div><div class="ksent">${shown}</div><div class="kopts k3">${opts.map((o, i) => `<button class="wcard kopt" data-i="${i}">${esc(o.ru)}</button>`).join("")}</div>` }; },
    onRight: (b, o) => {
      const slot = $("#slot"), br = b.getBoundingClientRect(), sr = slot.getBoundingClientRect();
      b.style.transition = "transform .5s cubic-bezier(.3,1.4,.5,1)"; b.style.zIndex = 5;
      b.style.transform = `translate(${sr.left - br.left + (sr.width - br.width) / 2}px,${sr.top - br.top + (sr.height - br.height) / 2}px) scale(.85)`;
      setTimeout(() => { slot.textContent = o.ru; slot.classList.add("ok"); b.style.opacity = 0; burst(slot); }, 480);
      return 500;
    } });
}

/* ---------- 👍 Toʻgʻrimi? ---------- */
function kidTF(_, title, back, onDone){
  const N = 8;
  const mk = () => {
    const truth = Math.random() < .5;
    if (Math.random() < .5) { const it = rnd(KID_ALL), other = rnd(KID_ALL.filter(x => x !== it)), shown = truth ? it : other;
      return { truth, pic:pic(shown), ru:`Это ${it.ru}.`, fix:`Нет! Это ${shown.ru}.`, uz:`Bu — ${shown.uz}` }; }
    const s = rnd(KID_SENT), o = rnd(KID_SENT.filter(x => x !== s)), shownS = truth ? s : o;
    return { truth, pic:`<span class="kemo sm">${s.e}</span>`, ru:shownS.ru, fix:`Нет! ${s.ru}`, uz:s.uz };
  };
  const Q = Array.from({ length:N }, mk);
  kChoice({ title, back, onDone, N, again: () => kidTF(_, title, back, onDone),
    round: r => { const q = Q[r], opts = [{ v:true, ru:"Да" }, { v:false, ru:"Нет" }];
      return { t:null, opts, ok: o => o.v === q.truth, say:q.ru, praise: q.truth ? `Да! ${q.ru}` : q.fix, ask:"Rasm va gap mos keladimi?", wrongSay: () => q.truth ? `Да! ${q.ru}` : q.fix,
        html:`<div class="tfcard"><div class="tfpic">${q.pic}</div><div class="tfsay">«${esc(q.ru)}»</div><div class="tfuz" id="tfuz">${esc(q.uz)}</div></div>
          <div class="kopts"><button class="tfb tyes kopt" data-i="0">👍<b>Да</b><small>Ha, toʻgʻri</small></button><button class="tfb tno kopt" data-i="1">👎<b>Нет</b><small>Yoʻq, xato</small></button></div>` }; },
    onRight: b => { b.classList.add("ok"); const u = $("#tfuz"); if (u) u.classList.add("on"); return 600; } });
}

/* ---------- 💬 Suhbat ---------- */
function kidChat(_, title, back, onDone){
  const id = ++kidRun, name = S.name || "Аля";
  const script = KCHAT.slice(0, 4).concat(pick(KCHAT.slice(4, KCHAT.length - 1), 3), [KCHAT[KCHAT.length - 1]]);
  let r = 0, good = 0; kCombo = 0;
  const m = masc();
  page(title, `<div class="kz" data-run="${id}"><div class="chatw" id="chat"></div><div id="copts"></div></div>`, back);
  const chat = $("#chat");
  const add = (html, cls) => { chat.insertAdjacentHTML("beforeend", html); const el = chat.lastElementChild; el.scrollIntoView({ behavior:"smooth", block:"end" }); return el; };
  const turn = () => {
    if (!kAlive(id)) return;
    if (r >= script.length) return setTimeout(() => kAlive(id) && kidFinish(title, good, script.length, () => kidChat(_, title, back, onDone), back, onDone), 1200);
    const [q, qu, ans] = script[r], correct = ans[0].replace("{name}", name);
    const typing = add(`<div class="cmsg them"><span class="cav">${m[0]}</span><div class="cb typing"><i></i><i></i><i></i></div></div>`);
    setTimeout(() => {
      if (!kAlive(id)) return;
      typing.querySelector(".cb").outerHTML = `<div class="cb"><b>${esc(q)}</b><small>${esc(qu)}</small></div>`;
      typing.scrollIntoView({ behavior:"smooth", block:"end" });
      speak(q); ksnd("flip");
      let sel = null, first = true;
      const opts = shuffle(ans.map(a => a.replace("{name}", name)));
      $("#copts").innerHTML = `<div class="sec-t" style="margin-top:8px">Javob tanla 👇</div>${opts.map((o, i) => `<button class="copt" data-i="${i}" style="animation-delay:${i * .1}s">🔊 ${esc(o)}</button>`).join("")}<button class="kbig1" id="csend" disabled>Yuborish ➤</button>`;
      $$(".copt").forEach(b => b.onclick = () => { $$(".copt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = opts[+b.dataset.i]; speak(sel); $("#csend").disabled = false; });
      $("#csend").onclick = () => {
        if (!sel) return;
        const mine = add(`<div class="cmsg me"><div class="cb">${esc(sel)}</div><span class="cav">🧒</span></div>`);
        if (sel === correct) { $("#copts").innerHTML = ""; if (first) good++; kidCorrect(null, first); burst(mine.querySelector(".cb"), "💬⭐✨"); r++; setTimeout(turn, 1300); }
        else { first = false; kidWrong(mine.querySelector(".cb")); setTimeout(() => { mine.classList.add("gone"); setTimeout(() => mine.remove(), 300); const hm = add(`<div class="cmsg them"><span class="cav">${m[0]}</span><div class="cb">🤔 Хм… Yana oʻylab koʻr!</div></div>`); setTimeout(() => { hm.classList.add("gone"); setTimeout(() => hm.remove(), 300); }, 1800); }, 500); sel = null; $("#csend").disabled = true; $$(".copt").forEach(x => x.classList.remove("sel")); }
      };
    }, 900);
  };
  turn();
}

/* ---------- 🦜 Toʻtiqush (gapni takrorlash) ---------- */
function kidParrot(_, title, back, onDone){ kidSpeak(KID_SENT, title, back, onDone, true); }

/* ---------- Bezak ---------- */
(() => { const st = document.createElement("style"); st.textContent = `
.kemo.sm{font-size:52px;letter-spacing:4px}
.kscene{font-size:64px;text-align:center;line-height:1.1;letter-spacing:6px;margin:4px 0 8px;animation:kbob 2.4s ease-in-out infinite}
.kscene.sm{font-size:50px}
.strk{height:110px}
.train.rt{left:auto;right:8px}
.train.rt.go{animation:kgoR 2.4s ease-in forwards}
@keyframes kgoR{to{transform:translateX(120vw)}}
.eng.flip{transform:scaleX(-1);animation:none}
.smoke.r{left:auto;right:24px}
.wag.wword{width:auto;min-width:40px;padding:0 8px;height:38px;color:#fff;font-weight:900;font-size:14px;white-space:nowrap}
.wpool{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:6px}
.wtile{padding:14px 18px;border-radius:18px;background:var(--card);box-shadow:0 5px 0 var(--line),var(--shadow);font-weight:900;font-size:20px;animation:kin .4s backwards;color:var(--text)}
.wtile:active{transform:translateY(3px);box-shadow:0 2px 0 var(--line)}
.wtile.used{visibility:hidden}
.wtile.no{animation:kwob .45s}
.ksent{background:var(--card);border-radius:22px;box-shadow:var(--shadow);padding:18px 14px;font-size:24px;font-weight:900;text-align:center;line-height:1.6;margin-bottom:12px}
.gapslot{display:inline-block;min-width:90px;padding:0 10px;border-radius:12px;border:3px dashed var(--pri);color:var(--pri);background:var(--priSoft);animation:kpulse 1.2s infinite}
.gapslot.ok{border:3px solid #22c55e;background:#dcfce7;color:#15803d;animation:kjump .5s}
.wcard{background:var(--card);border-radius:20px;box-shadow:0 5px 0 var(--line),var(--shadow);padding:16px 6px;font-weight:900;font-size:17px;border:3px solid transparent;position:relative;color:var(--text);animation:kin .4s backwards}
.wcard.no{animation:kwob .45s}
.tfcard{background:var(--card);border-radius:26px;box-shadow:var(--shadow);padding:16px;text-align:center;margin-bottom:12px;animation:kin .4s}
.tfpic{font-size:80px;line-height:1.1;min-height:96px;display:grid;place-items:center}
.tfpic .kemo{font-size:80px}.tfpic .kemo.sm{font-size:56px}.tfpic .kcol{width:90px}.tfpic .knum{font-size:80px}
.tfsay{font-size:24px;font-weight:900;color:var(--pri);margin-top:8px}
.tfuz{font-size:15px;color:var(--muted);font-weight:700;opacity:0;transition:opacity .4s;margin-top:4px}
.tfuz.on{opacity:1}
.tfb{border-radius:26px;padding:16px 6px;color:#fff;font-size:44px;display:flex;flex-direction:column;align-items:center;box-shadow:0 7px 0 rgba(0,0,0,.18)}
.tfb b{font-size:22px}.tfb small{font-size:12px;font-weight:700;opacity:.9}
.tfb.tyes{background:linear-gradient(135deg,#4ade80,#16a34a)}.tfb.tno{background:linear-gradient(135deg,#fb7185,#e11d48)}
.tfb:active{transform:translateY(4px);box-shadow:0 3px 0 rgba(0,0,0,.18)}
.tfb.ok{animation:kjump .5s;outline:4px solid #fde047}
.tfb.no{animation:kwob .45s}
.chatw{min-height:42vh;display:flex;flex-direction:column;gap:10px;padding:6px 0}
.cmsg{display:flex;align-items:flex-end;gap:8px;animation:kmsg .35s cubic-bezier(.2,1.3,.5,1)}
.cmsg.me{justify-content:flex-end}
.cmsg.gone{opacity:0;transform:scale(.8);transition:.3s}
@keyframes kmsg{from{opacity:0;transform:translateY(16px) scale(.9)}}
.cav{font-size:34px;flex:none}
.cb{max-width:76%;padding:12px 14px;border-radius:20px;background:var(--card);box-shadow:var(--shadow);font-size:17px}
.cb b{display:block;font-size:19px}
.cb small{display:block;color:var(--muted);font-size:13px;margin-top:2px}
.them .cb{border-bottom-left-radius:6px}
.me .cb{background:linear-gradient(135deg,#a78bfa,#6366f1);color:#fff;font-weight:800;border-bottom-right-radius:6px}
.cb.typing{display:flex;gap:5px;padding:16px}
.cb.typing i{width:9px;height:9px;border-radius:50%;background:var(--muted);animation:ktype 1s infinite}
.cb.typing i:nth-child(2){animation-delay:.15s}.cb.typing i:nth-child(3){animation-delay:.3s}
@keyframes ktype{50%{transform:translateY(-6px);opacity:.4}}
.copt{display:block;width:100%;text-align:left;padding:13px 16px;margin:8px 0;border-radius:18px;background:var(--card);box-shadow:var(--shadow);font-weight:800;font-size:17px;border:3px solid transparent;animation:kin .35s backwards;color:var(--text)}
.copt.sel{border-color:var(--pri);background:var(--priSoft)}
.kbig1{display:block;width:100%;margin-top:6px;padding:16px;border-radius:22px;font-weight:900;font-size:18px;color:#fff;background:linear-gradient(135deg,#22c55e,#14b8a6);box-shadow:0 6px 16px rgba(34,197,94,.35)}
.kbig1:disabled{opacity:.4}
.ksec{display:flex;align-items:center;gap:8px}
.knew{background:#ef4444;color:#fff;font-size:10px;font-weight:900;padding:2px 7px;border-radius:99px;animation:kpulse 1.2s infinite;letter-spacing:.5px}
`; document.head.appendChild(st); })();

/* ============================================================
   🏎️ POYGA va 🧺 TUTIB OL
   ============================================================ */
function kidRace(pool, title, back, onDone){
  pool = pool || KID_ALL;
  const id = ++kidRun, N = 8, T = pick(pool, N); let r = 0, good = 0, rival = 0, over = false, first = true; kCombo = 0;
  const GOAL = 84, RSTEP = GOAL / (N + 4);
  page(title, `<div class="kz" data-run="${id}">
    <div class="kask"><div class="kmas">${masc()[0]}</div><div class="kbub" id="rbub">Tayyormisan? 🚦</div><button class="kspk" id="rsp">🔊</button></div>
    <div class="road"><div class="lane"><span class="car" id="cme">🏎️<small>Sen</small></span></div><div class="lane"><span class="car" id="crv">🚙<small>${esc(masc()[1])}</small></span></div><div class="fin">🏁</div></div>
    <div id="rq"></div></div>`, back);
  const done = win => {
    if (over) return; over = true;
    const msg = win ? `<div class="card center"><div style="font-size:54px">🏆</div><b>Sen birinchi kelding! Чемпион!</b></div>` : `<div class="card center"><div style="font-size:54px">🚙</div><b>${esc(masc()[1])} birinchi keldi. Yana urinib koʻr!</b></div>`;
    setTimeout(() => kAlive(id) && kidFinish(title, win ? good : Math.min(good, 4), N, () => kidRace(pool, title, back, onDone), back, onDone, msg), 1400);
  };
  const round = () => {
    if (!kAlive(id) || over) return;
    if (r >= N) { speak("Ура! Победа!"); return done(true); }
    const t = T[r], opts = shuffle([t, ...pick(pool.filter(x => x !== t), 2)]); first = true;
    $("#rbub").innerHTML = `Tez top: <b>«${esc(t.ru)}»</b>`; $("#rsp").dataset.say = t.ru;
    $("#rq").innerHTML = `${kprog(r, N)}<div class="kopts k3">${opts.map((o, i) => `<button class="kpic" data-i="${i}">${pic(o)}</button>`).join("")}</div>`;
    speak(t.ru);
    $$("#rq .kpic").forEach(b => b.onclick = () => {
      if (b.disabled || over) return;
      const o = opts[+b.dataset.i];
      if (o === t) {
        $$("#rq .kpic").forEach(x => x.disabled = true); b.classList.add("ok"); burst(b); if (first) good++;
        kidCorrect(t.ru, first); r++;
        const me = $("#cme"); me.style.left = (r / N * GOAL) + "%"; me.classList.remove("zoom"); void me.offsetWidth; me.classList.add("zoom"); ksnd("jump");
        setTimeout(round, 1500);
      } else { first = false; kidWrong(b, "Это " + o.ru); }
    });
  };
  const rivalTick = () => {
    if (!kAlive(id) || over) return;
    rival = Math.min(GOAL, rival + RSTEP); const rv = $("#crv"); rv.style.left = rival + "%";
    if (rival >= GOAL) { speak("Ой! Я первый!"); return done(false); }
    setTimeout(rivalTick, 3800);
  };
  setTimeout(() => { if (!kAlive(id)) return; $("#rbub").textContent = "3… 2… 1… Ketdik! 🚦"; speak("Три, два, один! Поехали!"); }, 300);
  setTimeout(() => { round(); setTimeout(rivalTick, 4500); }, 2600);
}

function kidCatch(pool, title, back, onDone){
  pool = pool || KID_ALL;
  const id = ++kidRun, N = 8; let r = 0, good = 0, first = true, target = null, set = []; kCombo = 0;
  page(title, `<div class="kz" data-run="${id}">${kAsk(`<span id="cbub">Tayyorlan…</span>`, "…")}<div id="cprog">${kprog(0, N)}</div>
    <div class="catch" id="ca"><div class="basket" id="bk">🧺<i id="bkn">0</i></div></div></div>`, back);
  const area = $("#ca");
  const newTarget = () => {
    set = pick(pool, 4); target = set[0]; first = true;
    $("#cbub").innerHTML = `Tut: <b>«${esc(target.ru)}»</b>`; const sp = $(".kask .kspk"); if (sp) sp.dataset.say = target.ru; speak(target.ru);
  };
  const spawn = () => {
    if (!kAlive(id) || r >= N) return;
    const o = Math.random() < .42 ? target : rnd(set.slice(1)), el = document.createElement("button");
    el.className = "fall"; el.innerHTML = pic(o); el.style.left = (4 + Math.random() * 74) + "%";
    el.style.animationDuration = (4.2 + Math.random() * 1.8) + "s";
    el.onclick = () => {
      if (el.dataset.done) return;
      if (o === target) {
        el.dataset.done = 1; const ar = area.getBoundingClientRect(), er = el.getBoundingClientRect(), br = $("#bk").getBoundingClientRect();
        el.style.animation = "none"; el.style.top = (er.top - ar.top) + "px"; el.style.left = (er.left - ar.left) + "px";
        requestAnimationFrame(() => { el.classList.add("got"); el.style.left = (br.left - ar.left + 10) + "px"; el.style.top = (br.top - ar.top) + "px"; });
        setTimeout(() => el.remove(), 600);
        burst(el); if (first) good++; kidCorrect(target.ru, first); r++;
        $("#bkn").textContent = r; $("#bk").classList.remove("hop"); void $("#bk").offsetWidth; $("#bk").classList.add("hop");
        $("#cprog").innerHTML = kprog(r, N);
        if (r >= N) { setTimeout(() => kAlive(id) && kidFinish(title, good, N, () => kidCatch(pool, title, back, onDone), back, onDone), 1500); return; }
        setTimeout(() => kAlive(id) && newTarget(), 1300);
      } else { first = false; kidWrong(null, "Это " + o.ru); el.classList.add("bad"); setTimeout(() => el.classList.remove("bad"), 450); }
    };
    el.addEventListener("animationend", e => { if (e.animationName === "kfall2") el.remove(); });
    area.appendChild(el);
    setTimeout(spawn, 1000 + Math.random() * 500);
  };
  setTimeout(() => { if (!kAlive(id)) return; newTarget(); spawn(); }, 600);
}

(() => { const st = document.createElement("style"); st.textContent = `
.road{position:relative;border-radius:22px;overflow:hidden;background:#475569;padding:10px 0;margin-bottom:12px;box-shadow:inset 0 0 0 6px #22c55e}
.lane{position:relative;height:64px}
.lane+.lane{border-top:4px dashed rgba(255,255,255,.7);background-image:none}
.road:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 30px,rgba(255,255,255,.06) 30px 60px);animation:kroad 1s linear infinite}
@keyframes kroad{to{background-position:60px 0}}
.car{position:absolute;left:0;top:6px;font-size:44px;line-height:1;transition:left 1s cubic-bezier(.3,1.3,.5,1);display:inline-block;transform:scaleX(-1)}
.car small{display:block;transform:scaleX(-1);font-size:10px;font-weight:900;color:#fff;text-align:center;margin-top:-4px}
.car.zoom{animation:kzoom .6s}
@keyframes kzoom{30%{transform:scaleX(-1) translateY(-6px) rotate(8deg)}}
.fin{position:absolute;right:6px;top:0;bottom:0;display:flex;align-items:center;font-size:34px;border-left:6px dashed #fff;padding-left:4px}
.catch{position:relative;height:52vh;min-height:320px;border-radius:26px;overflow:hidden;background:linear-gradient(180deg,#bae6fd,#e0f2fe 70%,#bbf7d0 70%)}
.catch:before{content:"☁️        ☁️";position:absolute;top:6%;left:8%;font-size:36px;white-space:pre;opacity:.8}
.fall{position:absolute;top:-90px;width:78px;height:78px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 6px 14px rgba(0,0,0,.15);display:grid;place-items:center;animation:kfall2 linear forwards;z-index:2}
.fall .kemo{font-size:44px}.fall .kcol{width:52px}.fall .knum{font-size:46px}
@keyframes kfall2{to{transform:translateY(calc(52vh + 140px)) rotate(25deg)}}
.fall.bad{background:#fecaca;box-shadow:0 0 0 4px #ef4444}
.fall.got{transition:left .5s cubic-bezier(.3,1.2,.5,1),top .5s,transform .5s,opacity .5s;transform:scale(.4);opacity:.2}
.basket{position:absolute;bottom:8px;left:50%;margin-left:-40px;width:80px;text-align:center;font-size:64px;line-height:1;z-index:3}
.basket i{position:absolute;top:-6px;right:-6px;background:#ef4444;color:#fff;font-style:normal;font-size:14px;font-weight:900;border-radius:99px;padding:2px 8px}
.basket.hop{animation:kjump .5s}
`; document.head.appendChild(st); })();
