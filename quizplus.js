"use strict";
/* ============================================================
   🧪 KENGAYTIRILGAN TESTLAR: dars, matn, suhbat va imtihon
   uchun koʻp turdagi savollar (tanlash, tinglash, boʻsh joy,
   gap tuzish, tarjima, gapirish)
   ============================================================ */
const okSent = e => { const n = e[0].split(" ").length; return n >= 2 && n <= 9 && !/[—…]/.test(e[0]); };
/* Gapdan bitta soʻzni olib tashlab, 4 variantli savol */
function exGap(e, pool){
  const ws = e[0].split(" "), cand = ws.map((w, j) => [clean(w), j]).filter(([w]) => w.length >= 3 && /^[А-Яа-яЁё-]+$/.test(w));
  if (!cand.length) return null;
  const [ans, i] = rnd(cand);
  const near = w => w.length >= 3 && w.toLowerCase() !== ans.toLowerCase() && /^[а-яё-]+$/.test(w);
  let src = uniq(pool.flatMap(x => x[0].split(" ").map(clean))).filter(near);
  /* oʻxshash oxirli soʻzlar avval — savol qiyinroq va foydaliroq */
  const end = ans.slice(-2).toLowerCase(); src = shuffle(src).sort((a, b) => (b.endsWith(end) ? 1 : 0) - (a.endsWith(end) ? 1 : 0));
  if (src.length < 3) src = src.concat(uniq(SENTS.flatMap(x => x.ru.split(" ").map(clean))).filter(near));
  const opts = uniq(src).slice(0, 3); if (opts.length < 2) return null;
  const fix = w => i === 0 ? w[0].toUpperCase() + w.slice(1) : w;
  return { kind:"choice", gap:true, q:ws.map((w, j) => j === i ? w.replace(ans, "____") : w).join(" "), sub:e[1], a:ans, opts:shuffle([ans, ...opts.map(fix)]), note:e[0], sayAfter:e[0] };
}
function exTr(e, pool, listen){
  const others = uniq(pool.filter(x => x !== e).map(x => x[1]).concat(SENTS.map(s => s.uz))).filter(u => u !== e[1]);
  const o = pick(uniq(pool.filter(x => x !== e).map(x => x[1])), 3); while (o.length < 3) { const r = rnd(others); if (!o.includes(r)) o.push(r); }
  return listen ? { kind:"choice", q:"Tinglang va tarjimasini toping", say:e[0], a:e[1], opts:shuffle([e[1], ...o]), note:e[0] }
                : { kind:"choice", q:e[0], sayQ:e[0], sub:"Tarjimasi qaysi?", a:e[1], opts:shuffle([e[1], ...o]) };
}
function exRu(e, pool){
  const o = pick(uniq(pool.filter(x => x !== e && x[0] !== e[0]).map(x => x[0])), 3);
  while (o.length < 3) { const s = rnd(SENTS).ru; if (!o.includes(s) && s !== e[0]) o.push(s); }
  return { kind:"choice", q:e[1], sub:"Ruschasi qaysi?", a:e[0], opts:shuffle([e[0], ...o]), sayAfter:e[0] };
}
const qItem = ([q, ...o]) => ({ kind:"choice", q, a:o[0], opts:shuffle(o) });

/* ---------- Dars testi: ~20 savol ---------- */
function lessonItems(i){
  const l = LESSONS[i], ex = l.ex, good = ex.filter(okSent), items = l.q.map(qItem);
  const used = new Set(), take = (arr, n) => { const r = pick(arr.filter(e => !used.has(e)), n); r.forEach(e => used.add(e)); return r; };
  take(good.filter(e => e[0].split(" ").length >= 3 && e[0].split(" ").length <= 8), 2).forEach(e => items.push({ kind:"build", ru:e[0], uz:e[1] }));
  take(ex, 3).forEach(e => items.push(exTr(e, ex, true)));
  take(good, 3).forEach(e => { const g = exGap(e, ex); if (g) items.push(g); });
  take(ex, 2).forEach(e => items.push(exRu(e, ex)));
  const sp = good.filter(e => e[0].split(" ").length <= 6);
  if (SR && sp.length) { const e = rnd(sp); items.push({ kind:"speak", ru:e[0], uz:e[1] }); }
  return shuffle(items);
}
/* ---------- Matn testi ---------- */
function textItems(t){
  const s = t.s, items = (t.q || []).map(qItem);
  pick(s, 3).forEach(e => items.push(exTr(e, s, false)));
  pick(s, 2).forEach(e => items.push(exTr(e, s, true)));
  pick(s.filter(okSent), 3).forEach(e => { const g = exGap(e, s); if (g) items.push(g); });
  pick(s.filter(e => e[0].split(" ").length <= 8 && !/[—…]/.test(e[0])), 2).forEach(e => items.push({ kind:"build", ru:e[0], uz:e[1] }));
  return shuffle(items);
}
/* ---------- Suhbat testi ---------- */
function dialogItems(d){
  const items = [], lines = d.l.map(x => [x[1], x[2]]);
  for (let k = 0; k < d.l.length - 1; k++) {
    const q = d.l[k], a = d.l[k + 1];
    const o = pick(uniq(d.l.filter((_, j) => j !== k + 1 && j !== k).map(x => x[1])), 2).concat(pick(uniq(DIALOGS.filter(x => x !== d).flatMap(x => x.l.map(l => l[1]))), 1));
    items.push({ kind:"choice", chat:{ who:d.roles[q[0]], icon:d.i, t:d.t }, q:q[1], sub2:q[2], sub:"Keyingi replika qaysi?", sayQ:q[1], a:a[1], opts:shuffle([a[1], ...o]), note:a[2], sayAfter:a[1] });
  }
  pick(lines, 2).forEach(e => items.push(exTr(e, lines, true)));
  pick(lines.filter(okSent), 2).forEach(e => { const g = exGap(e, lines); if (g) items.push(g); });
  const b = lines.filter(e => okSent(e) && e[0].split(" ").length >= 3 && e[0].split(" ").length <= 8);
  if (b.length) { const e = rnd(b); items.push({ kind:"build", ru:e[0], uz:e[1] }); }
  return shuffle(items);
}
/* ---------- Bosqich imtihoni: ~25 savol ---------- */
function examItems(st){
  const items = [], les = st.s.filter(x => x.t === "lesson").map(x => LESSONS[x.i]);
  pick(les.flatMap(l => l.q), 12).forEach(q => items.push(qItem(q)));
  const cats = st.s.filter(x => x.t === "cards").map(x => catKey(x.c)), ws = cats.length ? VOCAB.filter(w => cats.includes(w.cat)) : VOCAB;
  pick(ws, 5).forEach(w => items.push(wordItem(rnd(["ru2uz","uz2ru","listen"]), w, ws)));
  const ex = les.flatMap(l => l.ex);
  pick(ex.filter(e => okSent(e) && e[0].split(" ").length >= 3 && e[0].split(" ").length <= 7), 2).forEach(e => items.push({ kind:"build", ru:e[0], uz:e[1] }));
  pick(ex.filter(okSent), 2).forEach(e => { const g = exGap(e, ex); if (g) items.push(g); });
  pick(ex, 2).forEach(e => items.push(exTr(e, ex, true)));
  const dl = st.s.filter(x => x.t === "dialog");
  if (dl.length) pick(dl, 2).forEach(x => items.push(replyItem(DIALOGS[x.i])));
  const tx = st.s.filter(x => x.t === "text").map(x => TEXTS[x.i]);
  if (!les.length && tx.length) {
    pick(tx.flatMap(t => t.q || []), 8).forEach(q => items.push(qItem(q)));
    const ts = tx.flatMap(t => t.s);
    pick(ts.filter(okSent), 3).forEach(e => { const g = exGap(e, ts); if (g) items.push(g); });
    const gl = tx.filter(t => t.g).flatMap(t => t.g);
    pick(gl, 3).forEach(([r, u]) => items.push({ kind:"choice", q:r, sayQ:r, sub:"Maʼnosi qaysi?", a:u, opts:shuffle([u, ...pick(uniq(gl.map(z => z[1])).filter(z => z !== u), 3)]) }));
  }
  const ls = st.s.filter(x => x.t === "listen").map(x => LISTEN[x.i]);
  if (ls.length) {
    pick(ls.flatMap(x => x.q), 5).forEach(q => items.push(Object.assign(qItem(q), { sub:"🎧 Tinglangan materiallar asosida" })));
    const ll = ls.flatMap(x => x.l.map(z => [z[1], z[2]])).filter(e => e[0].split(" ").length <= 14);
    pick(ll, 3).forEach(e => items.push(exTr(e, ll, true)));
  }
  const lv = st.lv;
  if (/^A2/.test(lv)) items.push(caseItem(), caseItem());
  if (/^(B2|C1)/.test(lv) && typeof PARTIC !== "undefined") { const c = rnd(PARTIC); items.push(Object.assign(caseItem(c), { note:"💡 " + c[5] })); }
  if (/^(B1|B2|C1)/.test(lv)) [rnd(MOTION), rnd(ASPECT)].forEach(c => items.push(Object.assign(caseItem(c), { note:"💡 " + c[5] })));
  return shuffle(items);
}

/* ---------- Trenajyorlar uchun qoʻshimcha savollar ---------- */
CASES.push(
 ["Я думаю о ___ (семья).","семье","семья","семью","Oilam haqida oʻylayman.","Предложный"],
 ["Мы гуляем в ___ (парк).","парке","парк","парка","Parkda sayr qilamiz.","Предложный"],
 ["Я помогаю ___ (сестра).","сестре","сестру","сестры","Opamga yordam beraman.","Дательный"],
 ["Он пишет ___ (письмо).","письмо","письма","письмом","U xat yozyapti.","Винительный"],
 ["Я живу без ___ (машина).","машины","машина","машиной","Mashinasiz yashayman.","Родительный"],
 ["Она работает ___ (врач).","врачом","врача","врачу","U shifokor boʻlib ishlaydi.","Творительный"],
 ["Мы идём к ___ (бабушка).","бабушке","бабушку","бабушки","Buvimnikiga ketyapmiz.","Дательный"],
 ["Это книга ___ (учитель).","учителя","учитель","учителю","Bu oʻqituvchining kitobi.","Родительный"],
 ["Я горжусь ___ (сын).","сыном","сына","сыну","Oʻgʻlim bilan faxrlanaman.","Творительный"],
 ["Я жду ___ (подруга).","подругу","подруга","подруге","Dugonamni kutyapman.","Винительный"],
 ["Мы были на ___ (концерт).","концерте","концерт","концерта","Biz konsertda boʻldik.","Предложный"],
 ["Нам нужно пять ___ (минута).","минут","минуты","минута","Bizga besh daqiqa kerak.","Родительный"],
 ["Я пишу ___ (друг) письмо.","другу","друга","другом","Doʻstimga xat yozyapman.","Дательный"],
 ["Он интересуется ___ (история).","историей","историю","истории","U tarixga qiziqadi.","Творительный"],
 ["Я приехал из ___ (Бухара).","Бухары","Бухара","Бухару","Buxorodan keldim.","Родительный"]
);
MOTION.push(
 ["Раньше мы часто ___ в горы. (transportda)","ездили","ехали","поехали","Ilgari togʻlarga tez-tez borardik.","Takroriy oʻtgan → ездить"],
 ["Когда мы ___ в горы, началась гроза.","ехали","ездили","приехали","Togʻlarga ketayotganimizda momaqaldiroq boshlandi.","Jarayon → ехать"],
 ["Не ___ на красный свет!","переходите","проходите","заходите","Qizil chiroqda kesib oʻtmang!","Kesib oʻtish → переходить"],
 ["Он ___ из дома и сел в машину.","вышел","ушёл в","вошёл","U uydan chiqib, mashinaga oʻtirdi.","Chiqish → выйти"],
 ["Завтра я ___ к тебе в гости.","приду","прихожу","пришёл","Ertaga senikiga mehmonga kelaman.","Kelish (kelasi) → прийти"],
 ["Мама ___ сумку с продуктами.","несёт","носит","возит","Onam oziq-ovqat solingan sumkani koʻtarib kelyapti.","Hozir, qoʻlda → нести"],
 ["Грузовик ___ товары в магазин.","везёт","несёт","ведёт","Yuk mashinasi doʻkonga mol olib ketyapti.","Transportda → везти"],
 ["Учитель ___ детей в музей.","ведёт","везёт","несёт","Oʻqituvchi bolalarni muzeyga olib boryapti (piyoda).","Yetaklab → вести"],
 ["Самолёт ___ над городом.","летит","летает","лететь","Samolyot shahar ustidan uchib ketyapti.","Bir yoʻnalish → лететь"],
 ["Я ___ мимо магазина и не заметил его.","прошёл","перешёл","дошёл","Doʻkon yonidan oʻtib ketdim va payqamadim.","Yonidan oʻtish → пройти мимо"]
);
ASPECT.push(
 ["Я ___ этот фильм три раза.","смотрел","посмотрел","посмотрю","Bu filmni uch marta koʻrganman.","Takroriy → несов."],
 ["Вчера я наконец ___ этот фильм.","посмотрел","смотрел","смотрю","Kecha nihoyat bu filmni koʻrdim.","Natija (наконец) → сов."],
 ["Не надо ___ мне, я сам приду.","звонить","позвонить","позвонил","Menga qoʻngʻiroq qilish shart emas, oʻzim kelaman.","Не надо + несов."],
 ["Он ___ и ушёл.","встал","вставал","встаёт","U turdi-da, ketdi.","Ketma-ketlik → сов."],
 ["Всю дорогу дети ___.","пели","спели","споют","Butun yoʻl davomida bolalar qoʻshiq aytdi.","Davomiylik → несов."],
 ["___ мне, пожалуйста, завтра.","Позвоните","Звоните","Звонили","Iltimos, ertaga menga qoʻngʻiroq qiling.","Bir martalik iltimos → сов."],
 ["Он часто ___ ключи.","теряет","потеряет","потерял","U kalitlarini tez-tez yoʻqotadi.","Takroriy → несов."],
 ["Ой, я ___ ключи!","потерял","терял","теряю","Voy, kalitlarimni yoʻqotib qoʻydim!","Natija → сов."],
 ["Обычно я ___ завтрак сам.","готовлю","приготовлю","приготовил","Odatda nonushtani oʻzim tayyorlayman.","Odat → несов."],
 ["Когда закончишь, ___ свет.","выключи","выключай","выключал","Tugatganingda chiroqni oʻchir.","Bir martalik → сов."]
);
