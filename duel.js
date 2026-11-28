"use strict";
/* ============================================================
   ⚔️ DUEL — ikki kishi bellashuvi
   1) Kod/havola orqali: bir xil savollar (umumiy «seed»), natijalar solishtiriladi
   2) Bitta telefonda: ekran ikkiga boʻlinadi, kim tez bossa — oʻsha ball oladi
   ============================================================ */

// Bir xil «seed» — har ikki telefonda aynan bir xil savollar
function srand(seed){ let a = seed >>> 0 || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const sShuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DN = 10;
function duelPool(m, c){ const p = m === "k" ? (c ? KID_CATS[c - 1].items : KID_ALL) : (c ? VOCAB.filter(w => w.cat === CATS[c - 1]) : VOCAB); return p.length >= 6 ? p : (m === "k" ? KID_ALL : VOCAB); }
/* ---------- 🎮 Duel oʻyin turlari (hammasi «seed» bilan — ikkala telefonda bir xil) ---------- */
// [id, belgi, nomi, kod harfi, mavzu tanlanadimi]
const DG = {
 k:[["pick","🖼️","Rasmni top","P",1],["listen","🎧","Tinglab top","L",1],["tf","👍","Toʻgʻrimi?","T",1],["count","🔢","Sanash","N",0],["letters","🔤","Harflar","H",0],["sounds","🐾","Hayvon ovozi","S",0],["colors","🎨","Ranglar","C",0],["mix","🎲","Aralash","X",1]],
 a:[["tr","🔤","Tarjima","R",1],["listen","🎧","Tinglash","L",1],["sent","📝","Gap tarjimasi","S",0],["gap","🧩","Tushib qolgan soʻz","G",0],["conj","🔁","Feʼl tuslash","F",0],["cases","📐","Kelishiklar","K",0],["reply","💬","Suhbatda javob","D",0],["mix","🎲","Aralash","X",1]]
};
let duelGame = null;
const dGame = () => { const l = DG[duelMode || "a"]; if (!l.some(x => x[0] === duelGame)) duelGame = l[0][0]; return l.find(x => x[0] === duelGame); };
const gInfo = d => DG[d.m].find(x => x[0] === d.g) || DG[d.m][0];
const gLabel = d => { const x = gInfo(d); return x[1] + " " + x[2]; };
const DQ = {
 k:{
  pick:(R, pool) => { const t = R.fresh(pool), o = R.sh([t, ...R.pk(pool.filter(x => x !== t), 3)]); return { pr:`Top: <b>«${esc(t.ru)}»</b>`, say:t.ru, pics:1, opts:o.map(pic), ans:o.indexOf(t) }; },
  listen:(R, pool) => { const t = R.fresh(pool), o = R.sh([t, ...R.pk(pool.filter(x => x !== t), 3)]); return { pr:"🎧 Tinglang va toping!", say:t.ru, pics:1, opts:o.map(pic), ans:o.indexOf(t), after:t.ru }; },
  tf:(R, pool) => { const it = R.fresh(pool), oth = R.one(pool.filter(x => x !== it)), ok = R.r() < .5, sh = ok ? it : oth;
    return { pr:`«Это ${esc(it.ru)}.» — toʻgʻrimi?`, big:pic(sh), say:`Это ${it.ru}.`, opts:["👍 <b>Да</b>", "👎 <b>Нет</b>"], ans:ok ? 0 : 1, after: ok ? `Да! Это ${it.ru}.` : `Нет! Это ${sh.ru}.` }; },
  count:R => { const nums = KID_CATS.find(c => c.id === "numbers").items, emo = KID_CATS.filter(c => c.id === "animals" || c.id === "fruits").flatMap(c => c.items);
    const n = 1 + (R.r() * 9 | 0), e = R.one(emo), t = nums[n - 1], o = R.sh([t, ...R.pk(nums.filter(x => x !== t), 2)]);
    return { pr:"Nechta? <b>Сколько?</b>", big:`<span class="dcnt">${e.e.repeat(n)}</span>`, say:"Сколько?", pics:1, opts:o.map(x => `<span class="knum">${x.num}</span><em>${esc(x.ru)}</em>`), ans:o.indexOf(t), after:t.ru }; },
  letters:R => { const t = R.fresh(KID_LETTERS), o = R.sh([t, ...R.pk(KID_LETTERS.filter(x => x[0] !== t[0]), 2)]);
    return { pr:"Qaysi rasm shu harf bilan boshlanadi?", big:`<span class="dlet">${t[0]}${t[0].toLowerCase()}</span>`, say:t[0], pics:1, opts:o.map(x => `<span class="kemo">${x[2]}</span>`), ans:o.indexOf(t), after:`${t[0]}. ${t[1]}.` }; },
  sounds:R => { const t = R.fresh(KID_SOUNDS), o = R.sh([t, ...R.pk(KID_SOUNDS.filter(x => x !== t), 2)]);
    return { pr:"Kim shunday deydi?", big:`«${esc(t[2])}»`, say:t[2], pics:1, opts:o.map(x => `<span class="kemo">${x[0]}</span>`), ans:o.indexOf(t), after:`${t[1]} говорит: ${t[2]}` }; },
  colors:R => { const col = KID_CATS.find(c => c.id === "colors").items, t = R.fresh(col), o = R.sh([t, ...R.pk(col.filter(x => x !== t), 3)]);
    return { pr:`Rangni top: <b>«${esc(t.ru)}»</b>`, say:t.ru, pics:1, opts:o.map(pic), ans:o.indexOf(t) }; }
 },
 a:{
  tr:(R, pool) => { const t = R.fresh(pool), ru = R.r() < .5, k = ru ? "uz" : "ru", o = R.sh([t, ...R.pk(pool.filter(x => x !== t && x[k] !== t[k]), 3)]);
    return { pr:ru ? "Maʼnosi?" : "Ruschasi?", big:esc(ru ? t.ru : t.uz) + (ru ? trHTML(t.ru, "center") : ""), say:ru ? t.ru : "", opts:o.map(x => esc(x[k])), ans:o.indexOf(t), after:t.ru }; },
  listen:(R, pool) => { const t = R.fresh(pool), o = R.sh([t, ...R.pk(pool.filter(x => x !== t && x.uz !== t.uz), 3)]);
    return { pr:"Nimani eshitdingiz? Maʼnosini toping", big:"🎧", say:t.ru, opts:o.map(x => esc(x.uz)), ans:o.indexOf(t), after:t.ru }; },
  sent:R => { const s = R.fresh(SENTS), o = R.sh([s, ...R.pk(SENTS.filter(x => x !== s && x.uz !== s.uz), 3)]);
    return { pr:"Gap tarjimasi qaysi?", big:esc(s.ru), long:1, say:s.ru, wide:1, opts:o.map(x => esc(x.uz)), ans:o.indexOf(s) }; },
  gap:R => { const s = R.fresh(SENTS.filter(x => x.ru.split(" ").filter(w => clean(w).length >= 3).length >= 2)), ws = s.ru.split(" ");
    const [ans, i] = R.one(ws.map((w, j) => [clean(w), j]).filter(([w]) => w.length >= 3));
    const fix = w => i === 0 ? w[0].toUpperCase() + w.slice(1) : w;
    const pw = uniq(SENTS.flatMap(x => x.ru.split(" ").map(clean))).filter(w => w.length >= 3 && Math.abs(w.length - ans.length) <= 3 && w.toLowerCase() !== ans.toLowerCase() && /^[а-яё]/.test(w));
    const o = R.sh([ans, ...R.pk(pw, 3).map(fix)]);
    return { pr:esc(s.uz), big:ws.map((w, j) => j === i ? esc(w).replace(esc(ans), `<span class="gapslot2">____</span>`) : esc(w)).join(" "), long:1, opts:o.map(esc), ans:o.indexOf(ans), after:s.ru }; },
  conj:R => { const v = R.fresh(VERBS), f = v[2].split("|"), [p, k] = R.one(PRONS), o = R.sh([f[k], ...R.pk(uniq(f).filter(x => x !== f[k]), 3)]);
    return { pr:`${esc(v[0])} — ${esc(v[1])}`, big:`${p} ___`, opts:o.map(esc), ans:o.indexOf(f[k]), after:`${p} ${f[k]}` }; },
  cases:R => { const c = R.fresh(CASES), o = R.sh([c[1], c[2], c[3]]);
    return { pr:esc(c[4]), big:esc(c[0]), long:1, opts:o.map(esc), ans:o.indexOf(c[1]), after:c[0].replace(/___\s*\([^)]*\)/, c[1]) }; },
  reply:R => { const d = R.one(DIALOGS), k = R.r() * (d.l.length - 1) | 0, q = d.l[k], a = d.l[k + 1];
    const o = R.sh([a[1], ...R.pk(uniq(DIALOGS.flatMap(x => x.l.map(l => l[1]))).filter(t => t !== a[1] && t !== q[1]), 3)]);
    return { pr:`${d.i} ${esc(d.t)} · keyingi javob qaysi?`, big:esc(q[1]) + `<div class="dsub">${esc(q[2])}</div>`, long:1, say:q[1], wide:1, opts:o.map(esc), ans:o.indexOf(a[1]), after:a[1] }; }
 }
};
function duelQs(m, c, seed, g){
  const r = srand(seed), used = new Set();
  const R = { r, sh:a => sShuf(a, r), pk:(a, n) => sShuf(a, r).slice(0, n), one:a => a[r() * a.length | 0],
    fresh:a => { const f = a.filter(x => !used.has(x)); const t = (f.length ? f : a)[r() * (f.length ? f : a).length | 0]; used.add(t); return t; } };
  g = DG[m].some(x => x[0] === g) ? g : DG[m][0][0];
  const list = DG[m].filter(x => x[0] !== "mix").map(x => x[0]), pool = duelPool(m, c);
  return Array.from({ length:DN }, () => DQ[m][g === "mix" ? R.one(list) : g](R, pool));
}
// Umumiy savol koʻrinishi va javobni tekshirish
function dqHTML(q){
  return `${q.big ? `<div class="bzcard"><small>${q.pr}</small><div class="bzw ${q.long ? "dlong" : ""}">${q.big}</div>${q.say ? `<button class="chip mt" data-say="${esc(q.say)}">🔊 Tinglash</button>` : ""}</div>` : kAsk(q.pr, q.say)}
  <div class="${q.pics ? "kopts" + (q.opts.length === 3 ? " k3" : "") : "bzo" + (q.wide ? " one" : "")}" style="margin-top:12px">${q.opts.map((o, k) => `<button class="${q.pics ? "kpic " : ""}dopt" data-i="${k}">${o}</button>`).join("")}</div>`;
}
function dqBind(box, q, cb){
  const bs = [...box.querySelectorAll(".dopt")];
  bs.forEach(b => b.onclick = () => {
    if (b.disabled) return; bs.forEach(x => x.disabled = true);
    const good = +b.dataset.i === q.ans; bs[q.ans].classList.add("ok");
    if (good) { burst(b); ksnd("ok"); } else { b.classList.add("no"); ksnd("no"); }
    if (q.after) setTimeout(() => speak(q.after), 150);
    cb(good);
  });
}
const b64e = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64d = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))));
const dCode = d => `${d.m.toUpperCase()}${d.c}${d.g ? gInfo(d)[3] : ""}-${d.s.toString(36).toUpperCase()}-${d.a}-${d.t}` + (d.b !== undefined ? `-${d.b}-${d.u}` : "");
function dParse(str){
  str = String(str || "").trim();
  const h = str.indexOf("#duel="); if (h >= 0) { try { return b64d(str.slice(h + 6).split(/\s/)[0]); } catch(e) { return null; } }
  const m = str.toUpperCase().match(/([KA])(\d{1,2})([A-Z]?)-([0-9A-Z]{1,7})-(\d{1,2})-(\d{1,4})(?:-(\d{1,2})-(\d{1,4}))?/);
  if (!m) return null;
  const mm = m[1].toLowerCase(), gg = DG[mm].find(x => x[3] === m[3]);
  const d = { m:mm, c:+m[2], g:gg ? gg[0] : DG[mm][0][0], s:parseInt(m[4], 36), a:+m[5], t:+m[6], n:"Doʻstingiz" };
  if (m[7] !== undefined) { d.b = +m[7]; d.u = +m[8]; d.nb = "Doʻstingiz"; }
  return d;
}
const dLink = d => location.origin + location.pathname + "#duel=" + b64e(d);
const dWin = (a, t, b, u) => a !== b ? (a > b ? 1 : -1) : t !== u ? (t < u ? 1 : -1) : 0;
const myName = () => S.name || "Men";
let duelMode = null, duelCat = 0;
function dHist(){ return S.duels = S.duels || []; }
function dSave(e){ const h = dHist(), i = e.s ? h.findIndex(x => x.s === e.s && x.m === e.m) : -1; if (i >= 0) h[i] = Object.assign(h[i], e); else h.unshift(e); S.duels = h.slice(0, 20); save(); }

/* ---------- Duel markazi ---------- */
function duelHub(back){
  back = back || home;
  if (!duelMode) duelMode = S.mode === "kids" ? "k" : "a";
  const cats = duelMode === "k" ? KID_CATS.map(c => c.i + " " + c.n) : CATS;
  const h = dHist(), w = h.filter(x => x.w === 1).length, l = h.filter(x => x.w === -1).length;
  page("⚔️ Duel", `<div class="kz">
    <div class="dhero"><div class="dvs"><span>${S.kids && S.kids.m !== undefined ? KID_MASCOTS[S.kids.m][0] : "🦊"}</span><b>VS</b><span>🐼</span></div>
      <div><b>Doʻstingiz bilan bellashing!</b><div class="small" style="opacity:.92">Kim koʻproq va tezroq javob bersa — oʻsha gʻolib 🏆</div></div></div>
    <div class="seg" id="dm"><button class="${duelMode === "k" ? "on" : ""}" data-m="k">🧸 Bolalar (rasmlar)</button><button class="${duelMode === "a" ? "on" : ""}" data-m="a">🎓 Kattalar (soʻzlar)</button></div>
    <div class="sec-t">🎮 Oʻyin turi</div>
    <div class="dgames" id="dg">${DG[duelMode].map(x => `<button class="${dGame()[0] === x[0] ? "on" : ""}" data-g="${x[0]}"><span>${x[1]}</span>${x[2]}</button>`).join("")}</div>
    ${dGame()[4] ? `<div class="sec-t">📚 Mavzu</div><div class="chips" id="dc"><button class="chip ${!duelCat ? "on" : ""}" data-c="0">🎲 Aralash</button>${cats.map((n, i) => `<button class="chip ${duelCat === i + 1 ? "on" : ""}" data-c="${i + 1}">${esc(n)}</button>`).join("")}</div>` : ""}
    ${S.uid ? `<div class="sec-t">🌐 Onlayn duel</div>${onlineHTML()}` : `<button class="dbig" id="dLogin" style="background:linear-gradient(135deg,#0ea5e9,#6366f1)"><span>🆔</span><div><b>ID bilan kirish</b><small>Doʻstlaringizni ID orqali topib, jonli duelga chaqiring</small></div></button>`}
    <div class="sec-t">📴 Internetsiz ham ishlaydigan usullar</div>
    <button class="dbig" id="dSplit" style="background:linear-gradient(135deg,#f97316,#ef4444)"><span>📱</span><div><b>Bitta telefonda — 2 kishi</b><small>Ekran ikkiga boʻlinadi. Kim toʻgʻri javobni tez bossa — ball oʻshaniki!</small></div></button>
    <button class="dbig" id="dMake" style="background:linear-gradient(135deg,#6366f1,#a855f7)"><span>🔗</span><div><b>Doʻstga chaqiriq yuborish</b><small>Siz oʻynaysiz → kodni Telegram'da yuborasiz → doʻstingiz aynan shu savollarni oʻynaydi</small></div></button>
    <div class="card"><b>🔑 Doʻstingiz yuborgan kod</b><p class="muted small" style="margin:4px 0 8px">Kodni yoki havolani shu yerga qoʻying</p>
      <div class="row"><input class="search" id="dCode" style="margin:0" placeholder="Masalan: K0-1ZX9A-7-41" autocapitalize="characters"><button class="btn" id="dGo" style="width:auto;padding:12px 16px">▶</button></div></div>
    <div class="sec-t">📜 Duel tarixi · 🏆 ${w} · 💔 ${l}</div>
    ${h.length ? `<div class="card" style="padding:6px 14px">${h.map(x => `<div class="dh"><span>${x.pend ? "⏳" : x.w === 1 ? "🏆" : x.w === -1 ? "💔" : "🤝"}</span><div class="grow"><b>${esc(x.me || myName())} ${x.a ?? "?"} : ${x.b ?? "?"} ${esc(x.opp || "Doʻstingiz")}</b><small>${x.m ? gLabel(x) + " · " : ""}${x.live ? "🌐 Onlayn duel" : x.split ? "📱 Bitta telefonda" : x.pend ? `🔗 Javob kutilmoqda · kod: ${esc(x.code || "")}` : "🔗 Kod orqali"} · ${esc(x.d || "")}</small></div>${x.pend && x.link ? `<button class="chip" data-sh="${esc(x.code)}">📤</button>` : ""}</div>`).join("")}</div>` : `<div class="card center muted small">Hali duel boʻlmagan. Birinchisini boshlang! ⚔️</div>`}
  </div>`, back);
  $("#dm").onclick = e => { const b = e.target.closest("[data-m]"); if (b) { duelMode = b.dataset.m; duelCat = 0; duelGame = null; duelHub(back); } };
  $("#dg").onclick = e => { const b = e.target.closest("[data-g]"); if (b) { duelGame = b.dataset.g; ksnd("pop"); duelHub(back); } };
  if ($("#dc")) $("#dc").onclick = e => { const b = e.target.closest("[data-c]"); if (b) { duelCat = +b.dataset.c; duelHub(back); } };
  $("#dSplit").onclick = () => splitSetup(back);
  if (S.uid) bindOnline(() => duelHub(back)); else $("#dLogin").onclick = () => loginPage(() => { netStart(); duelHub(back); });
  $("#dMake").onclick = () => duelMake(back);
  $("#dGo").onclick = () => { const d = dParse($("#dCode").value); if (!d) { toast("❌ Kod notoʻgʻri"); $("#dCode").classList.add("shake"); return; } duelAccept(d, back); };
  $$("[data-sh]").forEach(b => b.onclick = () => { const x = dHist().find(y => y.code === b.dataset.sh); if (x) dShare(x.shareText, x.link); });
}

/* ---------- Bitta oʻyinchi oʻyini (kod dueli uchun) ---------- */
function duelPlay(d, title, back, onEnd){
  const qs = duelQs(d.m, d.c, d.s, d.g), id = Date.now(); let i = 0, ok = 0, t0 = 0;
  const alive = () => { const e = $(".kz[data-duel]"); return e && +e.dataset.duel === id; };
  const timer = setInterval(() => { if (!alive()) return clearInterval(timer); const e = $("#dtm"); if (e && t0) e.textContent = `⏱ ${Math.round((Date.now() - t0) / 1000)}s`; }, 300);
  const step = () => {
    if (!alive() && i) return;
    if (i >= DN) { clearInterval(timer); return onEnd(ok, Math.max(1, Math.round((Date.now() - t0) / 1000))); }
    const q = qs[i];
    page(title, `<div class="kz" data-duel="${id}"><div class="dtop"><span>${gInfo(d)[1]} ${i + 1}/${DN}</span><span id="dtm">⏱ ${t0 ? Math.round((Date.now() - t0) / 1000) : 0}s</span><span>✅ ${ok}</span></div>${kprog(i, DN)}${dqHTML(q)}</div>`, back);
    if (!t0) t0 = Date.now();
    if (q.say) setTimeout(() => alive() && speak(q.say), 250);
    dqBind($(".kz[data-duel]"), q, good => { if (good) ok++; i++; setTimeout(step, good ? 800 : 1400); });
  };
  step();
}

/* ---------- Chaqiriq yaratish ---------- */
function duelMake(back){
  const d = { v:1, m:duelMode, c:duelCat, g:dGame()[0], s:1 + (Math.random() * 1679615 | 0), n:myName() };
  const title = "⚔️ Chaqiriq";
  page(title, `<div class="kz center"><div style="font-size:70px;margin-top:20px">⚔️</div><h2>Avval siz oʻynaysiz!</h2><p class="muted"><b>${gLabel(d)}</b> · ${DN} ta savol. Tez va toʻgʻri javob bering — natijangiz doʻstingizga yuboriladi.</p><button class="btn" id="dst">▶ Boshlash</button></div>`, () => duelHub(back));
  $("#dst").onclick = () => duelPlay(d, title, () => duelHub(back), (a, t) => {
    d.a = a; d.t = t; const code = dCode(d), link = dLink(d);
    const shareText = `⚔️ ${myName()} sizni «Rus tili» duelga chaqirdi!\nNatija: ${a}/${DN} (${t} soniya). Yengib koʻring! 💪\nKod: ${code}\n${link}`;
    dSave({ s:d.s, m:d.m, c:d.c, g:d.g, a, t, me:myName(), opp:"Doʻstingiz", pend:1, code, link, shareText, d:today() });
    addXp(a * 2); confetti();
    page(title, `<div class="kz center"><div class="big">${a >= 8 ? "🏆" : "💪"}</div><h2 style="margin:0">${a} / ${DN} · ${t} soniya</h2>
      <p class="muted">Endi kodni doʻstingizga yuboring. U aynan shu savollarni oʻynaydi!</p>
      <div class="dcode" id="dcd">${code}</div>
      <div class="dshare"><button id="ds1" style="background:#229ED9">✈️ Telegram</button><button id="ds2">📤 Ulashish</button><button id="ds3">📋 Nusxa</button></div>
      <div class="tip small" style="text-align:left">💡 Doʻstingiz havolani bossa — ilova oʻzi ochiladi. Yoki u <b>⚔️ Duel → 🔑 Kod</b> joyiga kodni yozadi. Oʻynab boʻlgach, sizga <b>javob kodi</b>ni yuboradi — uni ham shu joyga kiritsangiz, kim yutganini koʻrasiz.</div>
      <button class="btn sec mt" id="dbk">⚔️ Duel markazi</button></div>`, () => duelHub(back));
    $("#ds1").onclick = () => window.open(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(shareText.replace("\n" + link, ""))}`, "_blank");
    $("#ds2").onclick = () => dShare(shareText, link);
    $("#ds3").onclick = () => dCopy(shareText);
    $("#dbk").onclick = () => duelHub(back);
  });
}
function dShare(text, link){ if (navigator.share) navigator.share({ title:"Rus tili — Duel", text }).catch(() => {}); else dCopy(text); }
function dCopy(text){ (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast("📋 Nusxalandi — endi Telegram'ga joylang")).catch(() => { prompt("Nusxa oling:", text); }); }

/* ---------- Kodni qabul qilish ---------- */
function duelAccept(d, back){
  back = back || (() => duelHub(home));
  if (d.b !== undefined) { // bu — javob kodi: men (A) natijani koʻraman
    const mine = dHist().find(x => x.s === d.s && x.m === d.m);
    const w = dWin(d.a, d.t, d.b, d.u);
    dSave({ s:d.s, m:d.m, g:d.g, a:d.a, t:d.t, b:d.b, u:d.u, me:myName(), opp:d.nb || "Doʻstingiz", w, pend:0, d:today() });
    return duelResult(myName(), d.a, d.t, d.nb || "Doʻstingiz", d.b, d.u, back, mine ? null : "Bu chaqiriq boshqa telefonda yaratilgan boʻlishi mumkin.");
  }
  const title = "⚔️ Duel";
  page(title, `<div class="kz center"><div class="dvs big2"><span>🧑</span><b>VS</b><span>🧒</span></div>
    <h2 style="margin:6px 0">${esc(d.n || "Doʻstingiz")} sizni chaqirdi!</h2>
    <p class="muted">${d.m === "k" ? "🧸 Bolalar" : "🎓 Kattalar"} · <b>${gLabel(d)}</b> · ${DN} ta savol</p>
    <div class="card"><b>Uning natijasi: ${d.a} / ${DN} · ${d.t} soniya</b><div class="small muted">Koʻproq toʻgʻri javob bering yoki tengsa — tezroq boʻling!</div></div>
    <button class="btn" id="dst">⚔️ Qabul qilaman!</button></div>`, back);
  $("#dst").onclick = () => duelPlay(d, title, back, (b, u) => {
    const w = dWin(b, u, d.a, d.t), rep = Object.assign({}, d, { b, u, nb:myName() }), code = dCode(rep), link = dLink(rep);
    dSave({ s:d.s, m:d.m, g:d.g, a:b, t:u, b:d.a, u:d.t, me:myName(), opp:d.n || "Doʻstingiz", w, pend:0, d:today() });
    addXp(b * 2);
    const shareText = `⚔️ Duel natijasi: ${myName()} ${b}/${DN} (${u}s) — ${d.n || "Siz"} ${d.a}/${DN} (${d.t}s). ${w === 1 ? "Men yutdim! 😎" : w === -1 ? "Siz yutdingiz! 👏" : "Durang! 🤝"}\nJavob kodi: ${code}\n${link}`;
    duelResult(myName(), b, u, d.n || "Doʻstingiz", d.a, d.t, back, null, { code, link, shareText });
  });
}

/* ---------- Natija sahnasi ---------- */
function duelResult(n1, a, t, n2, b, u, back, note, rep){
  const w = dWin(a, t, b, u);
  page("⚔️ Natija", `<div class="kz center">
    <div class="dres"><div class="dp ${w === 1 ? "win" : ""}">${w === 1 ? `<i class="crown">👑</i>` : ""}<span>🧑</span><b>${esc(n1)}</b><div class="dsc">${a}</div><small>${t} soniya</small></div>
      <div class="dvs2">VS</div>
      <div class="dp ${w === -1 ? "win" : ""}">${w === -1 ? `<i class="crown">👑</i>` : ""}<span>🧒</span><b>${esc(n2)}</b><div class="dsc">${b}</div><small>${u} soniya</small></div></div>
    <h2>${w === 1 ? "🏆 Siz yutdingiz!" : w === -1 ? `👏 ${esc(n2)} yutdi!` : "🤝 Durang!"}</h2>
    ${note ? `<p class="muted small">${note}</p>` : ""}
    ${rep ? `<p class="muted">Natijani ${esc(n2)}ga yuboring — u ham koʻrsin:</p><div class="dcode">${rep.code}</div>
      <div class="dshare"><button id="ds1" style="background:#229ED9">✈️ Telegram</button><button id="ds2">📤 Ulashish</button><button id="ds3">📋 Nusxa</button></div>` : ""}
    <button class="btn mt" id="drv">🔁 Revansh</button><button class="btn sec mt" id="dbk">⚔️ Duel markazi</button></div>`, back);
  if (w === 1) { confetti(); setTimeout(confetti, 800); ksnd("win"); speak("Победа! Молодец!"); } else if (w === -1) { ksnd("no"); speak("Хорошая игра! Попробуй ещё раз!"); } else speak("Ничья!");
  if (rep) { $("#ds1").onclick = () => window.open(`https://t.me/share/url?url=${encodeURIComponent(rep.link)}&text=${encodeURIComponent(rep.shareText.replace("\n" + rep.link, ""))}`, "_blank"); $("#ds2").onclick = () => dShare(rep.shareText, rep.link); $("#ds3").onclick = () => dCopy(rep.shareText); }
  $("#drv").onclick = () => duelMake(back);
  $("#dbk").onclick = () => duelHub(home);
}

/* ---------- 📱 Bitta telefonda ---------- */
function splitSetup(back){
  const o = kOverlay(`<h2 style="margin:0 0 10px">📱 Ikki oʻyinchi</h2>
    <div class="row"><span style="font-size:34px">🦊</span><input class="search" id="sp1" placeholder="1-oʻyinchi" maxlength="12" value="${esc(S.name || "")}"></div>
    <div class="row"><span style="font-size:34px">🐼</span><input class="search" id="sp2" placeholder="2-oʻyinchi" maxlength="12"></div>
    <p class="muted small">Telefonni stolga qoʻying, ikkovingiz qarama-qarshi oʻtiring. Oʻyin: <b>${dGame()[1]} ${dGame()[2]}</b>. Kim toʻgʻri javobni tez bossa, ball oʻshaniki! Xato bosgan — shu savolda «muzlaydi» 🧊</p>
    <button class="btn" id="spg">⚔️ Boshlash!</button><button class="kskip" id="spx">Bekor qilish</button>`);
  o.querySelector("#spx").onclick = () => o.remove();
  o.querySelector("#spg").onclick = () => { const p1 = o.querySelector("#sp1").value.trim() || "1-oʻyinchi", p2 = o.querySelector("#sp2").value.trim() || "2-oʻyinchi"; o.remove(); duelSplit({ m:duelMode, c:duelCat, g:dGame()[0], p1, p2 }, back); };
}
function duelSplit(cfg, back){
  const qs = duelQs(cfg.m, cfg.c, 1 + (Math.random() * 1e6 | 0), cfg.g), sc = [0, 0], nm = [cfg.p1, cfg.p2], av = ["🦊","🐼"];
  let i = 0, over = false, lock = [false, false];
  const el = document.createElement("div"); el.className = "dsplit"; document.body.appendChild(el);
  const close = () => { stopSpeak(); el.remove(); duelHub(back); };
  const half = (p, q) => `<div class="dhalf p${p + 1}" data-p="${p}">
      <div class="dhead"><span>${av[p]} ${esc(nm[p])}</span><span class="dscore">${sc[p]}</span></div>
      <div class="dpr">${q.pr}</div>${q.big ? `<div class="dq ${q.long ? "dlong" : ""}">${q.big}</div>` : ""}
      <div class="dgrid ${q.wide ? "one" : ""}">${q.opts.map((o, k) => `<button data-p="${p}" data-i="${k}">${o}</button>`).join("")}</div>
      <div class="dlock">🧊</div></div>`;
  const round = () => {
    if (i >= DN) return finish();
    const q = qs[i]; over = false; lock = [false, false];
    el.innerHTML = half(1, q) + `<div class="dmid"><button id="dx">✕</button><b>⚔️ ${i + 1} / ${DN}</b><button id="dsay">🔊</button></div>` + half(0, q);
    el.querySelector("#dx").onclick = () => { if (confirm("Duelni toʻxtatasizmi?")) close(); };
    const sayQ = q.say || q.after || "";
    el.querySelector("#dsay").onclick = () => sayQ && speak(sayQ);
    if (q.say) setTimeout(() => el.isConnected && speak(q.say), 300);
    el.querySelectorAll(".dgrid button").forEach(b => b.onclick = () => {
      const p = +b.dataset.p; if (over || lock[p]) return;
      if (+b.dataset.i === q.ans) {
        over = true; sc[p]++; b.classList.add("ok"); burst(b); ksnd("ok"); if (navigator.vibrate) navigator.vibrate(30);
        const hh = el.querySelector(`.dhalf[data-p="${p}"]`); hh.classList.add("won"); hh.querySelector(".dscore").textContent = sc[p];
        el.querySelectorAll(`.dhalf[data-p="${1 - p}"] .dgrid button`)[q.ans].classList.add("ok");
        if (sayQ) speak(q.after || sayQ);
        i++; setTimeout(round, 1300);
      } else {
        lock[p] = true; b.classList.add("no"); ksnd("no"); el.querySelector(`.dhalf[data-p="${p}"]`).classList.add("locked");
        if (lock[0] && lock[1]) { over = true; el.querySelectorAll(".dgrid").forEach(g => g.children[q.ans].classList.add("ok")); if (sayQ) speak(q.after || sayQ); i++; setTimeout(round, 1600); }
      }
    });
  };
  const finish = () => {
    const w = sc[0] === sc[1] ? -1 : sc[0] > sc[1] ? 0 : 1;
    el.innerHTML = `<div class="dend"><div style="font-size:84px" class="kstick">${w < 0 ? "🤝" : "👑"}</div>
      <h1 style="margin:6px 0">${w < 0 ? "Durang!" : `${av[w]} ${esc(nm[w])} yutdi!`}</h1>
      <div class="dres"><div class="dp ${w === 0 ? "win" : ""}"><span>${av[0]}</span><b>${esc(nm[0])}</b><div class="dsc">${sc[0]}</div></div><div class="dvs2">VS</div><div class="dp ${w === 1 ? "win" : ""}"><span>${av[1]}</span><b>${esc(nm[1])}</b><div class="dsc">${sc[1]}</div></div></div>
      <button class="btn mt" id="drv">🔁 Revansh</button><button class="btn sec mt" id="dex">Chiqish</button></div>`;
    confetti(); setTimeout(confetti, 700); ksnd("win"); speak(w < 0 ? "Ничья! Отличная игра!" : `Победа! Молодец, ${nm[w]}!`);
    dSave({ split:1, m:cfg.m, g:cfg.g, me:nm[0], opp:nm[1], a:sc[0], b:sc[1], w: w < 0 ? 0 : w === 0 ? 1 : -1, d:today() });
    addXp(Math.max(sc[0], sc[1]));
    el.querySelector("#drv").onclick = () => { el.remove(); duelSplit(cfg, back); };
    el.querySelector("#dex").onclick = close;
  };
  round();
}

/* ---------- Havola orqali ochilganda ---------- */
function duelCheckHash(){
  if (!location.hash.startsWith("#duel=")) return;
  let d = null; try { d = b64d(location.hash.slice(6)); } catch(e) {}
  try { history.replaceState(null, "", location.pathname); } catch(e) {}
  if (!d || d.s === undefined) { toast("❌ Duel havolasi buzilgan"); return; }
  if (!S.onb) { S.onb = 1; save(); $("nav.tabs").style.display = ""; }
  duelMode = d.m; duelAccept(d, () => duelHub(home));
}
window.addEventListener("hashchange", duelCheckHash);

/* ---------- Bezak ---------- */
(() => { const st = document.createElement("style"); st.textContent = `
.dhero{display:flex;align-items:center;gap:14px;border-radius:24px;padding:16px;color:#fff;background:linear-gradient(135deg,#ef4444,#f97316,#facc15);box-shadow:0 10px 26px rgba(239,68,68,.3);margin:6px 0 12px}
.dvs{display:flex;align-items:center;gap:4px;font-size:34px;flex:none}
.dvs b{font-size:16px;font-weight:900;background:#fff;color:#ef4444;border-radius:99px;padding:2px 8px;animation:kpulse 1s infinite}
.dvs span:first-child{animation:kbob 1.4s infinite}.dvs span:last-child{animation:kbob 1.4s .7s infinite}
.dvs.big2{justify-content:center;font-size:64px;margin-top:14px}
.dbig{display:flex;align-items:center;gap:14px;width:100%;text-align:left;color:#fff;border-radius:24px;padding:16px;margin:10px 0;box-shadow:0 8px 20px rgba(0,0,0,.15)}
.dbig span{font-size:40px;flex:none}.dbig b{display:block;font-size:17px}.dbig small{opacity:.92;font-size:13px;font-weight:600}
.dbig:active{transform:scale(.97)}
.dh{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.dh:last-child{border-bottom:0}
.dh>span{font-size:26px}.dh b{display:block;font-size:15px}.dh small{color:var(--muted);font-size:12px;word-break:break-all}
.dtop{display:flex;justify-content:space-between;font-weight:900;margin:6px 0}
.dopt.ok,.bzo .dopt.ok{border-color:var(--ok)!important;background:var(--okSoft)!important}
.dopt.no{border-color:var(--bad)!important;background:var(--badSoft)!important;animation:kwob .45s}
.dcode{font-size:26px;font-weight:900;letter-spacing:2px;background:var(--card);border:3px dashed var(--pri);border-radius:18px;padding:14px;margin:12px 0;color:var(--pri);user-select:all;font-family:ui-monospace,monospace}
.dshare{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px}
.dshare button{padding:13px 4px;border-radius:16px;font-weight:800;color:#fff;background:linear-gradient(135deg,var(--pri),var(--pri2))}
.dres{display:flex;align-items:center;justify-content:center;gap:10px;margin:16px 0}
.dp{flex:1;max-width:150px;background:var(--card);border-radius:22px;box-shadow:var(--shadow);padding:14px 8px;position:relative;border:3px solid transparent}
.dp.win{border-color:#facc15;background:linear-gradient(180deg,#fef9c3,var(--card));animation:kjump .8s 2}
.dp span{font-size:40px;display:block}.dp b{display:block;font-size:15px}.dp small{color:var(--muted)}
.dsc{font-size:40px;font-weight:900;color:var(--pri)}
.crown{position:absolute;top:-26px;left:50%;margin-left:-18px;font-size:36px;font-style:normal;animation:kbob 1.2s infinite}
.dvs2{font-weight:900;font-size:20px;color:#ef4444}
.dgames{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.dgames button{background:var(--card);border-radius:16px;box-shadow:var(--shadow);padding:10px 2px;font-weight:800;font-size:11px;line-height:1.2;border:3px solid transparent;color:var(--text)}
.dgames button span{display:block;font-size:26px;margin-bottom:3px}
.dgames button.on{border-color:var(--pri);background:var(--priSoft);transform:scale(1.04)}
.bzo.one,.dgrid.one{grid-template-columns:1fr}
.bzw.dlong{font-size:22px;line-height:1.35}
.dsub{font-size:14px;font-weight:600;color:var(--muted);margin-top:6px}
.dcnt{font-size:34px;letter-spacing:3px;line-height:1.35;word-break:break-all}
.dlet{font-size:72px;background:linear-gradient(135deg,#f97316,#ec4899,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent}
.bzw .kemo{font-size:72px}.bzw .kcol{width:90px}
.kpic em{display:block}
.dpr{text-align:center;font-weight:800;font-size:15px}
.dq.dlong{font-size:20px;line-height:1.3}.dq .kemo{font-size:56px}.dq .dcnt{font-size:26px}.dq .dlet{font-size:50px}.dq .dsub{font-size:12px}
.dgrid em{font-style:normal;font-size:12px;display:block;color:var(--muted)}
.dsplit{position:fixed;inset:0;z-index:95;background:var(--bg);display:flex;flex-direction:column;font-family:ui-rounded,system-ui,sans-serif}
.dhalf{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:12px 14px;position:relative;transition:background .3s}
.dhalf.p1{background:linear-gradient(180deg,rgba(99,102,241,.12),transparent)}
.dhalf.p2{transform:rotate(180deg);background:linear-gradient(180deg,rgba(236,72,153,.12),transparent)}
.dhalf.won{background:rgba(34,197,94,.22)}
.dhead{display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:17px}
.dscore{font-size:30px;font-weight:900;background:var(--card);border-radius:14px;padding:0 14px;box-shadow:var(--shadow);min-width:52px;text-align:center}
.dq{font-size:28px;font-weight:900;text-align:center}
.dgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.dgrid button{min-height:56px;border-radius:16px;background:var(--card);box-shadow:var(--shadow);font-weight:800;font-size:16px;border:3px solid transparent;display:grid;place-items:center;padding:6px;color:var(--text)}
.dgrid .kemo{font-size:46px}.dgrid .kcol{width:48px}.dgrid .knum{font-size:46px}
.dgrid button.ok{border-color:#22c55e;background:#dcfce7}.dgrid button.no{border-color:#ef4444;background:#fee2e2;animation:kwob .45s}
.dlock{position:absolute;inset:0;display:none;place-items:center;font-size:70px;background:rgba(186,230,253,.45);pointer-events:none}
.dhalf.locked .dlock{display:grid}
.dmid{position:relative;z-index:3;flex:none;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;background:var(--card);box-shadow:0 0 20px rgba(0,0,0,.12);z-index:2}
.dmid b{font-size:18px}.dmid button{width:44px;height:44px;border-radius:12px;background:var(--card2);font-size:20px}
.dend{margin:auto;text-align:center;padding:20px;width:100%;max-width:420px}
.kduel{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border-radius:28px;padding:16px 18px;color:#fff;background:linear-gradient(135deg,#ef4444,#f97316);box-shadow:0 10px 26px rgba(239,68,68,.3);margin-bottom:12px}
.kduel span{font-size:48px;animation:kshake 1.6s infinite}.kduel b{font-size:19px;display:block}
`; document.head.appendChild(st); })();
