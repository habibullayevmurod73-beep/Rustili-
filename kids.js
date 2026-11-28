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

/* ---------- Bezak (CSS) ---------- */
(() => { const st = document.createElement("style"); st.textContent = `
.kz{font-family:ui-rounded,"SF Pro Rounded","Nunito","Varela Round",system-ui,sans-serif}
.kban{display:flex;align-items:center;gap:12px;border-radius:26px;padding:16px;color:#fff;background:linear-gradient(135deg,#f472b6,#fb923c,#facc15);box-shadow:0 10px 26px rgba(249,115,22,.3);margin:6px 0 12px}
.kban b{font-size:19px}
.kmas{font-size:54px;line-height:1;animation:kbob 2s ease-in-out infinite;flex:none}
@keyframes kbob{50%{transform:translateY(-6px) rotate(-4deg)}}
.kstat{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px}
.kstat div{background:var(--card);border-radius:20px;box-shadow:var(--shadow);padding:10px 4px;text-align:center;font-size:22px}
.kstat small{display:block;font-size:11px;color:var(--muted);font-weight:700}
.kgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kcard{border-radius:26px;padding:18px 10px;color:#fff;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,.12);transition:transform .12s;text-shadow:0 2px 4px rgba(0,0,0,.18)}
.kcard:active{transform:scale(.94) rotate(-1deg)}
.kcard span{display:block;font-size:50px;line-height:1.1;filter:drop-shadow(0 3px 3px rgba(0,0,0,.2))}
.kcard b{display:block;font-size:17px;margin-top:6px}
.kcard small{font-size:12px;opacity:.95;font-weight:700}
.kprog{display:flex;gap:6px;justify-content:center;margin:4px 0 8px}
.kprog i{width:24px;height:24px;border-radius:50%;background:var(--card2);display:grid;place-items:center;font-style:normal;font-size:15px}
.kprog i.on{background:none;animation:kstar .4s}
.kask{display:flex;align-items:center;gap:10px;margin:6px 0 12px}
.kask .kmas{font-size:46px}
.kbub{flex:1;background:var(--card);border-radius:20px;padding:12px 14px;box-shadow:var(--shadow);font-size:17px;font-weight:700;position:relative}
.kbub:before{content:"";position:absolute;left:-8px;top:50%;margin-top:-8px;border:8px solid transparent;border-right-color:var(--card);border-left:0}
.kbub b{color:var(--pri);font-size:20px}
.kspk{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#f472b6,#fb923c);color:#fff;font-size:26px;display:grid;place-items:center;box-shadow:0 6px 16px rgba(244,114,182,.4);flex:none}
.kspk:active{transform:scale(.9)}
.kopts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kopts.k3{grid-template-columns:1fr 1fr 1fr}
.kpic{background:var(--card);border-radius:26px;box-shadow:var(--shadow);aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;border:4px solid transparent;transition:transform .12s;position:relative}
.kpic:active{transform:scale(.93)}
.kpic.ok{border-color:#22c55e;background:#dcfce7;animation:kjump .5s}
.kpic.no{animation:kwob .45s}
.kpic em{font-style:normal;font-weight:800;color:#15803d;font-size:16px;margin-top:2px}
.kpic .lbl{font-weight:800;font-size:16px;color:var(--pri);margin-top:4px}
.kpic .lbl small{display:block;font-size:12px;color:var(--muted);font-weight:600}
.kemo{font-size:68px;line-height:1.05}
.kopts.k3 .kemo{font-size:52px}
.kcol{width:64%;aspect-ratio:1;border-radius:50%;box-shadow:inset -8px -10px 0 rgba(0,0,0,.12),0 0 0 3px rgba(0,0,0,.06)}
.knum{font-size:72px;font-weight:900;background:linear-gradient(135deg,#6366f1,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1}
@keyframes kjump{40%{transform:scale(1.12) translateY(-8px)}}
@keyframes kwob{20%{transform:rotate(-7deg)}40%{transform:rotate(7deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}
@keyframes kstar{0%{transform:scale(0)}70%{transform:scale(1.4)}}
.kfloat{position:fixed;left:50%;top:38%;transform:translate(-50%,0);font-size:34px;font-weight:900;color:#f59e0b;text-shadow:0 3px 0 #fff,0 0 18px rgba(255,255,255,.9);z-index:97;pointer-events:none;animation:kfl 1.3s ease-out forwards;white-space:nowrap;font-family:ui-rounded,system-ui,sans-serif}
@keyframes kfl{0%{opacity:0;transform:translate(-50%,20px) scale(.5)}20%{opacity:1;transform:translate(-50%,0) scale(1.15)}100%{opacity:0;transform:translate(-50%,-90px) scale(1)}}
.sky{position:relative;height:56vh;min-height:320px;border-radius:26px;overflow:hidden;background:linear-gradient(180deg,#7dd3fc,#bae6fd 60%,#dcfce7)}
.sky:before{content:"☁️      ☁️";position:absolute;top:10%;left:6%;font-size:40px;opacity:.8;white-space:pre}
.sky:after{content:"🌳     🌷   🌳";position:absolute;bottom:-4px;left:4%;font-size:34px;white-space:pre}
.bw{position:absolute;bottom:-150px;width:25%;display:flex;justify-content:center;animation:krise linear infinite;z-index:2}
@keyframes krise{from{transform:translateY(0)}to{transform:translateY(calc(-56vh - 170px))}}
.bal{width:78px;height:94px;border-radius:50% 50% 48% 52%/56% 56% 44% 44%;background:var(--b);display:grid;place-items:center;font-size:40px;position:relative;box-shadow:inset -9px -11px 0 rgba(0,0,0,.13),inset 7px 7px 0 rgba(255,255,255,.35)}
.bal:after{content:"";position:absolute;bottom:-36px;left:50%;width:2px;height:36px;background:rgba(0,0,0,.25)}
.bal:before{content:"";position:absolute;bottom:-6px;left:50%;margin-left:-6px;border:6px solid transparent;border-bottom-color:var(--b)}
.bal .knum{font-size:46px;background:none;color:#fff;-webkit-text-fill-color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.3)}
.bal.pop{animation:kpop .3s forwards}
.bal.no{animation:kwob .45s}
@keyframes kpop{to{transform:scale(1.7);opacity:0}}
.mem{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;perspective:900px}
.mc2{aspect-ratio:3/4;position:relative}
.mc2 .mi{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .4s}
.mc2.on .mi,.mc2.done .mi{transform:rotateY(180deg)}
.mf{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:var(--shadow)}
.mf.front{background:linear-gradient(135deg,#a78bfa,#f472b6);font-size:40px;color:#fff}
.mf.back{background:var(--card);transform:rotateY(180deg)}
.mf.back .kemo{font-size:46px}.mf.back .knum{font-size:50px}.mf.back .kcol{width:58%}
.mf.back em{font-style:normal;font-weight:800;font-size:13px;color:var(--pri);opacity:0}
.mc2.done .mf.back{background:#dcfce7}.mc2.done .mf.back em{opacity:1;color:#15803d}
.cnt{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;background:var(--card);border-radius:26px;padding:16px;box-shadow:var(--shadow);min-height:150px;align-items:center;margin-bottom:12px}
.cnt span{font-size:44px;animation:kstar .35s backwards}
.knb{background:var(--card);border-radius:22px;box-shadow:var(--shadow);padding:12px 4px;border:4px solid transparent}
.knb b{display:block;font-size:44px;font-weight:900;color:var(--pri);line-height:1.1}
.knb small{font-weight:800;font-size:14px;color:var(--muted)}
.knb.ok{border-color:#22c55e;background:#dcfce7;animation:kjump .5s}.knb.no{animation:kwob .45s}
.klet{font-size:110px;font-weight:900;text-align:center;line-height:1;background:linear-gradient(135deg,#f97316,#ec4899,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent;margin:4px 0 10px}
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
`; document.head.appendChild(st); })();

/* ---------- Yordamchilar ---------- */
const K = () => (S.kids = S.kids || { stars:0, games:0, newSticker:false });
let kidRun = 0;
const kAlive = id => !!document.querySelector(`.kz[data-run="${id}"]`);
const pic = it => it.col ? `<span class="kcol" style="background:${it.col}"></span>` : it.num ? `<span class="knum">${it.num}</span>` : `<span class="kemo">${it.e}</span>`;
const kprog = (r, n) => `<div class="kprog">${Array.from({ length:n }, (_, i) => `<i class="${i < r ? "on" : ""}">${i < r ? "⭐" : ""}</i>`).join("")}</div>`;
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
    else if (type === "win") [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .13, .25, "triangle", .17));
  } catch(e) {}
}
function kfloat(txt){ const d = document.createElement("div"); d.className = "kfloat"; d.textContent = txt; document.body.appendChild(d); setTimeout(() => d.remove(), 1300); }
// Toʻgʻri javob: yulduz, maqtov, ovoz
function kidCorrect(sayFirst, silent){
  const k = K(); k.stars++; if (k.stars % 10 === 0 && k.stars / 10 <= KID_STICKERS.length) k.newSticker = true;
  addXp(1);
  ksnd("ok");
  const p = rnd(KPRAISE);
  kfloat(`⭐ ${p[1]}`);
  if (!silent) speakSeq((sayFirst ? [{ text:sayFirst }] : []).concat([{ text:p[0], pitch:1.2 }]));
}
function kidWrong(el, say){ ksnd("no"); if (navigator.vibrate) navigator.vibrate(60); if (el) { el.classList.remove("no"); void el.offsetWidth; el.classList.add("no"); } if (say) speak(say); }

/* ---------- Bosh sahifa ---------- */
const KGAMES = [
  ["📖","Rasmli lugʻat","Bos va eshit","linear-gradient(135deg,#60a5fa,#8b5cf6)", () => kidChoose("📖 Rasmli lugʻat", kidDict)],
  ["🖼️","Rasmni top","Eshit va top","linear-gradient(135deg,#f472b6,#fb7185)", () => kidChoose("🖼️ Rasmni top", kidPick)],
  ["🎈","Sharlar","Toʻgʻri sharni yor","linear-gradient(135deg,#38bdf8,#22d3ee)", () => kidChoose("🎈 Sharlar", kidBalloons)],
  ["🧠","Xotira","Juftini top","linear-gradient(135deg,#a78bfa,#ec4899)", () => kidChoose("🧠 Xotira", kidMemory)],
  ["🔢","Sanash","Nechta?","linear-gradient(135deg,#34d399,#10b981)", () => kidCount()],
  ["🔤","Harflar","Harf va rasm","linear-gradient(135deg,#fb923c,#f43f5e)", () => kidLetters()],
  ["🐾","Kim nima deydi?","Hayvon ovozlari","linear-gradient(135deg,#facc15,#f97316)", () => kidSounds()],
  ["🏆","Stikerlar","Mening albomim","linear-gradient(135deg,#6366f1,#a855f7)", () => kidAlbum()]
];
function kidsHome(){
  const k = K(), got = Math.min(KID_STICKERS.length, Math.floor(k.stars / 10));
  page("🧸 Bolalar", `<div class="kz">
  <div class="kban"><div class="kmas">🐻</div><div class="grow"><b>Привет! Я — Миша!</b><div>Keling, oʻynab rus tilini oʻrganamiz!</div></div></div>
  <div class="kstat"><div>⭐ <b>${k.stars}</b><small>yulduz</small></div><div>🎁 <b>${got}</b><small>stiker</small></div><div>🎯 <b>${10 - k.stars % 10}</b><small>yangi stikergacha</small></div></div>
  <div class="kgrid">${KGAMES.map((g, i) => `<button class="kcard" style="background:${g[3]}" data-kg="${i}"><span>${g[0]}</span><b>${g[1]}</b><small>${g[2]}</small></button>`).join("")}</div>
  <div class="tip small" style="margin-top:14px">👨‍👩‍👧 <b>Ota-onalar uchun:</b> oʻyinlarda hamma soʻz ovoz bilan aytiladi, shuning uchun oʻqishni bilmagan bola ham oʻynay oladi. Bolangiz bilan birga soʻzlarni ovoz chiqarib takrorlang — 10 ta yulduzga bitta yangi stiker beriladi!</div>
  </div>`);
  $$("[data-kg]").forEach(b => b.onclick = () => { ksnd("pop"); KGAMES[+b.dataset.kg][4](); });
}
function kidChoose(title, fn){
  page(title, `<div class="kz">
  <div class="kask"><div class="kmas">🐻</div><div class="kbub">Mavzuni tanla!</div></div>
  <div class="kgrid">${KID_CATS.map((c, i) => `<button class="kcard" style="background:${c.bg}" data-kc="${i}"><span>${c.i}</span><b>${c.n}</b><small>${c.items.length} ta soʻz</small></button>`).join("")}
  <button class="kcard" style="background:linear-gradient(135deg,#64748b,#334155)" data-kc="-1"><span>🎲</span><b>Aralash</b><small>hammasidan</small></button></div></div>`, kidsHome);
  $$("[data-kc]").forEach(b => b.onclick = () => { ksnd("pop"); const i = +b.dataset.kc; fn(i < 0 ? KID_ALL : KID_CATS[i].items, title, () => kidChoose(title, fn)); });
}

/* ---------- Natija ---------- */
function kidFinish(title, good, total, again, back){
  const k = K(); k.games++;
  const r = good / total, stars = r >= .85 ? 3 : r >= .55 ? 2 : 1;
  const sticker = k.newSticker ? KID_STICKERS[Math.min(KID_STICKERS.length, Math.floor(k.stars / 10)) - 1] : null;
  k.newSticker = false; save();
  page(title, `<div class="kz kres">
  <div class="kmas" style="font-size:80px;margin-top:10px">🐻</div>
  <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? "" : "off"}" style="animation-delay:${i * .25}s">⭐</span>`).join("")}</div>
  <h2 style="margin:0">${stars === 3 ? "Молодец! Barakalla!" : stars === 2 ? "Хорошо! Yaxshi!" : "Ещё раз! Yana bir bor!"}</h2>
  <p class="muted" style="font-weight:700">${good} / ${total} toʻgʻri · Jami ⭐ ${k.stars}</p>
  ${sticker ? `<div class="card"><b>🎁 Yangi stiker!</b><div class="kstick">${sticker}</div><small class="muted">Albomingga qoʻshildi</small></div>` : ""}
  <div class="kbig"><button id="kag">🔁 Yana</button><button class="alt" id="kbk">🎮 Oʻyinlar</button></div></div>`, back || kidsHome);
  ksnd("win"); confetti(); if (sticker) setTimeout(confetti, 900);
  speak(stars === 3 ? "Молодец! Ты настоящий чемпион!" : stars === 2 ? "Хорошо! Молодец!" : "Давай ещё раз!");
  $("#kag").onclick = again; $("#kbk").onclick = kidsHome;
}

/* ---------- 📖 Rasmli lugʻat ---------- */
function kidDict(pool, title, back){
  const id = ++kidRun;
  page(title, `<div class="kz" data-run="${id}">
  <div class="kask"><div class="kmas">🐻</div><div class="kbub">Rasmni bos — men aytib beraman!</div></div>
  <button class="btn" id="kall" style="margin-bottom:12px;background:linear-gradient(135deg,#f472b6,#fb923c)">▶ Hammasini tinglash</button>
  <div class="kopts k3" id="kd">${pool.map((o, i) => `<button class="kpic" data-i="${i}">${pic(o)}<div class="lbl" style="display:none">${esc(o.ru)}<small>${esc(o.uz)}</small></div></button>`).join("")}</div></div>`, back);
  const cards = $$("#kd .kpic");
  const reveal = (i, on) => { const l = cards[i].querySelector(".lbl"); l.style.display = "block"; cards[i].style.borderColor = on ? "var(--pri)" : "transparent"; };
  cards.forEach(b => b.onclick = () => { const i = +b.dataset.i; ksnd("pop"); reveal(i, false); b.classList.remove("ok"); void b.offsetWidth; b.classList.add("ok"); speak(pool[i].ru); });
  $("#kall").onclick = () => speakSeq(pool.map(o => ({ text:o.ru })), k => cards.forEach((c, j) => { if (j === k) { reveal(j, true); c.scrollIntoView({ behavior:"smooth", block:"center" }); } else c.style.borderColor = "transparent"; }));
}

/* ---------- 🖼️ Rasmni top ---------- */
function kidPick(pool, title, back){
  const id = ++kidRun, N = 8, targets = pick(pool, N); let r = 0, good = 0;
  const round = () => {
    if (!kAlive(id) && r) return;
    if (r >= N) return kidFinish(title, good, N, () => kidPick(pool, title, back), back);
    const t = targets[r], opts = shuffle([t, ...pick(pool.filter(x => x !== t), 3)]); let first = true;
    page(title, `<div class="kz" data-run="${id}">${kprog(r, N)}
      <div class="kask"><div class="kmas">🐻</div><div class="kbub">Qani, top-chi: <b>«${esc(t.ru)}»</b></div><button class="kspk" data-say="${esc(t.ru)}">🔊</button></div>
      <div class="kopts">${opts.map((o, i) => `<button class="kpic" data-i="${i}">${pic(o)}</button>`).join("")}</div></div>`, back);
    setTimeout(() => kAlive(id) && speak(t.ru), 350);
    $$(".kpic").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      const o = opts[+b.dataset.i];
      if (o === t) { b.classList.add("ok"); b.insertAdjacentHTML("beforeend", `<em>${esc(o.ru)}</em>`); if (first) good++; $$(".kpic").forEach(x => x.disabled = true); kidCorrect(t.ru); r++; setTimeout(() => kAlive(id) && round(), 1700); }
      else { first = false; kidWrong(b, "Это " + o.ru); }
    });
  };
  round();
}

/* ---------- 🎈 Sharlar ---------- */
function kidBalloons(pool, title, back){
  const id = ++kidRun, N = 8, targets = pick(pool, N); let r = 0, good = 0;
  const round = () => {
    if (r >= N) return kidFinish(title, good, N, () => kidBalloons(pool, title, back), back);
    const t = targets[r], opts = shuffle([t, ...pick(pool.filter(x => x !== t && (!t.col || x.col !== t.col)), 3)]); let first = true;
    const cols = shuffle(BAL_COLORS);
    page(title, `<div class="kz" data-run="${id}">${kprog(r, N)}
      <div class="kask"><div class="kmas">🐻</div><div class="kbub">Sharni yor: <b>«${esc(t.ru)}»</b></div><button class="kspk" data-say="${esc(t.ru)}">🔊</button></div>
      <div class="sky">${opts.map((o, i) => `<div class="bw" style="left:${i * 25}%;animation-duration:${7 + Math.random() * 3}s;animation-delay:-${(Math.random() * 3 + i * 1.3).toFixed(1)}s"><button class="bal" data-i="${i}" style="--b:${o.col || cols[i]}">${o.col ? "" : pic(o)}</button></div>`).join("")}</div></div>`, back);
    setTimeout(() => kAlive(id) && speak(t.ru), 350);
    $$(".bal").forEach(b => b.onclick = () => {
      if (b.classList.contains("pop")) return;
      const o = opts[+b.dataset.i];
      if (o === t) { ksnd("pop"); b.classList.add("pop"); if (first) good++; $$(".bal").forEach(x => x.disabled = true); kidCorrect(t.ru); r++; setTimeout(() => kAlive(id) && round(), 1600); }
      else { first = false; kidWrong(b, "Это " + o.ru); }
    });
  };
  round();
}

/* ---------- 🧠 Xotira ---------- */
function kidMemory(pool, title, back){
  const id = ++kidRun, items = pick(pool, 6), cards = shuffle(items.concat(items));
  let open = [], matched = 0, moves = 0, lock = false;
  page(title, `<div class="kz" data-run="${id}">
    <div class="kask"><div class="kmas">🐻</div><div class="kbub">Bir xil rasmlarni top! <span class="muted small" id="mv">Urinish: 0</span></div></div>
    <div class="mem" id="mem">${cards.map((c, i) => `<button class="mc2" data-i="${i}"><div class="mi"><div class="mf front">⭐</div><div class="mf back">${pic(c)}<em>${esc(c.ru)}</em></div></div></button>`).join("")}</div></div>`, back);
  const els = $$(".mc2");
  els.forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (lock || b.classList.contains("on") || b.classList.contains("done")) return;
    b.classList.add("on"); ksnd("flip"); speak(cards[i].ru); open.push(i);
    if (open.length < 2) return;
    moves++; $("#mv").textContent = `Urinish: ${moves}`;
    const [a, c] = open; open = [];
    if (cards[a] === cards[c]) {
      setTimeout(() => { els[a].classList.add("done"); els[c].classList.add("done"); kidCorrect(cards[a].ru); }, 400);
      matched++;
      if (matched === items.length) setTimeout(() => kAlive(id) && kidFinish(title, Math.max(1, Math.min(6, 15 - moves)), 6, () => kidMemory(pool, title, back), back), 2000);
    } else { lock = true; setTimeout(() => { els[a].classList.remove("on"); els[c].classList.remove("on"); lock = false; }, 1100); }
  });
}

/* ---------- 🔢 Sanash ---------- */
function kidCount(){
  const id = ++kidRun, N = 8, nums = KID_CATS.find(c => c.id === "numbers").items, emo = KID_CATS.filter(c => c.id === "animals" || c.id === "fruits").flatMap(c => c.items);
  let r = 0, good = 0;
  const round = () => {
    if (r >= N) return kidFinish("🔢 Sanash", good, N, kidCount);
    const n = 1 + (Math.random() * 10 | 0), e = rnd(emo), t = nums[n - 1];
    const opts = shuffle([t, ...pick(nums.filter(x => x !== t), 2)]); let first = true;
    page("🔢 Sanash", `<div class="kz" data-run="${id}">${kprog(r, N)}
      <div class="kask"><div class="kmas">🐻</div><div class="kbub">Nechta? <b>Сколько?</b></div><button class="kspk" data-say="Сколько?">🔊</button></div>
      <div class="cnt">${Array.from({ length:n }, (_, i) => `<span style="animation-delay:${i * .08}s">${e.e}</span>`).join("")}</div>
      <div class="kopts k3">${opts.map((o, i) => `<button class="knb" data-i="${i}"><b>${o.num}</b><small>${esc(o.ru)}</small></button>`).join("")}</div></div>`, kidsHome);
    setTimeout(() => kAlive(id) && speak("Сколько?"), 400);
    $$(".knb").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      const o = opts[+b.dataset.i];
      if (o === t) { b.classList.add("ok"); if (first) good++; $$(".knb").forEach(x => x.disabled = true); kidCorrect(t.ru); r++; setTimeout(() => kAlive(id) && round(), 1700); }
      else { first = false; kidWrong(b, o.ru + "? Нет!"); }
    });
  };
  round();
}

/* ---------- 🔤 Harflar ---------- */
function kidLetters(){
  const id = ++kidRun, N = 8, targets = pick(KID_LETTERS, N); let r = 0, good = 0;
  const round = () => {
    if (r >= N) return kidFinish("🔤 Harflar", good, N, kidLetters);
    const t = targets[r], opts = shuffle([t, ...pick(KID_LETTERS.filter(x => x[0] !== t[0]), 2)]); let first = true;
    page("🔤 Harflar", `<div class="kz" data-run="${id}">${kprog(r, N)}
      <div class="klet">${t[0]}${t[0].toLowerCase()}</div>
      <div class="kask"><div class="kmas">🐻</div><div class="kbub">Qaysi rasm <b>«${t[0]}»</b> harfi bilan boshlanadi?</div><button class="kspk" data-say="${t[0]}">🔊</button></div>
      <div class="kopts k3">${opts.map((o, i) => `<button class="kpic" data-i="${i}"><span class="kemo">${o[2]}</span></button>`).join("")}</div></div>`, kidsHome);
    setTimeout(() => kAlive(id) && speak(t[0]), 350);
    $$(".kpic").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      const o = opts[+b.dataset.i];
      if (o === t) { b.classList.add("ok"); b.insertAdjacentHTML("beforeend", `<em>${esc(o[1])}</em>`); if (first) good++; $$(".kpic").forEach(x => x.disabled = true); kidCorrect(`${t[0]}. ${t[1]}`); r++; setTimeout(() => kAlive(id) && round(), 1900); }
      else { first = false; kidWrong(b, `${o[1]}. ${o[0]}`); }
    });
  };
  round();
}

/* ---------- 🐾 Kim nima deydi? ---------- */
function kidSounds(){
  const id = ++kidRun, N = 8, targets = pick(KID_SOUNDS, N); let r = 0, good = 0;
  const round = () => {
    if (r >= N) return kidFinish("🐾 Kim nima deydi?", good, N, kidSounds);
    const t = targets[r], opts = shuffle([t, ...pick(KID_SOUNDS.filter(x => x !== t), 2)]); let first = true;
    page("🐾 Kim nima deydi?", `<div class="kz" data-run="${id}">${kprog(r, N)}
      <div class="cnt" style="min-height:110px"><span style="font-size:40px;font-weight:900;color:var(--pri)">«${esc(t[2])}»</span></div>
      <div class="kask"><div class="kmas">🐻</div><div class="kbub">Kim shunday deydi?</div><button class="kspk" data-say="${esc(t[2])}">🔊</button></div>
      <div class="kopts k3">${opts.map((o, i) => `<button class="kpic" data-i="${i}"><span class="kemo">${o[0]}</span></button>`).join("")}</div></div>`, kidsHome);
    setTimeout(() => kAlive(id) && speak(t[2]), 350);
    $$(".kpic").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      const o = opts[+b.dataset.i];
      if (o === t) { b.classList.add("ok"); b.insertAdjacentHTML("beforeend", `<em>${esc(o[1])}</em>`); if (first) good++; $$(".kpic").forEach(x => x.disabled = true); kidCorrect(`${t[1]} говорит: ${t[2]}`); r++; setTimeout(() => kAlive(id) && round(), 2300); }
      else { first = false; kidWrong(b, `${o[1]} говорит: ${o[2]}`); }
    });
  };
  round();
}

/* ---------- 🏆 Stikerlar albomi ---------- */
function kidAlbum(){
  const k = K(), got = Math.min(KID_STICKERS.length, Math.floor(k.stars / 10));
  page("🏆 Stikerlar", `<div class="kz">
  <div class="kask"><div class="kmas">🐻</div><div class="kbub">Sende <b>${got}</b> ta stiker bor! Har 10 ⭐ uchun yangi stiker.</div></div>
  <div class="card"><div class="row" style="justify-content:space-between"><b>Keyingi stiker</b><span class="muted">${k.stars % 10}/10 ⭐</span></div><div class="pbar" style="margin-top:8px;height:12px"><i style="width:${k.stars % 10 * 10}%;background:linear-gradient(90deg,#facc15,#f97316)"></i></div></div>
  <div class="kalb">${KID_STICKERS.map((s, i) => `<div class="${i < got ? "" : "lock"}">${i < got ? s : "🔒"}</div>`).join("")}</div></div>`, kidsHome);
}
