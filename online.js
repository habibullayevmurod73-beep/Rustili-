"use strict";
/* ============================================================
   🌐 ONLAYN: ID, doʻstlar va jonli duel
   Ochiq bepul MQTT serverlari orqali ishlaydi (oʻz serverimiz shart emas).
   Ishonchlilik uchun ikkita serverga birdan ulanamiz, xabarlar takrorlansa — bittasi olinadi.
   Test uchun: index.html?broker=ws://localhost:8888
   ============================================================ */
const NET_BROKERS = (() => { try { const q = new URLSearchParams(location.search).get("broker"); if (q) return [q]; } catch(e) {} return ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"]; })();
const NS = "rustili-uz/v1";
const NET = { clients:[], seen:new Set(), presence:{}, game:null, pending:null, started:false, waiters:[] };
const ID_RE = /^[a-z0-9_]{3,16}$/;
const netOn = () => NET.clients.some(c => c.connected);
const mid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

function netLoad(cb){
  if (window.mqtt) return cb();
  const s = document.createElement("script"); s.src = "mqtt.min.js"; s.onload = () => cb(); s.onerror = () => console.warn("mqtt yuklanmadi");
  document.head.appendChild(s);
}
function netStart(){
  if (!S.uid || NET.started) return; NET.started = true;
  netLoad(() => NET_BROKERS.forEach(url => {
    let c;
    try {
      c = mqtt.connect(url, { clientId:"rt_" + S.uid + "_" + Math.random().toString(36).slice(2, 8), clean:true, keepalive:30, reconnectPeriod:5000, connectTimeout:9000,
        will:{ topic:`${NS}/p/${S.uid}`, payload:JSON.stringify({ id:S.uid, n:S.name || S.uid, on:0, t:Date.now() }), retain:true, qos:0 } });
    } catch(e) { return; }
    c.on("connect", () => {
      c.subscribe([`${NS}/u/${S.uid}`, ...netFriends().map(f => `${NS}/p/${f.id}`)]);
      netPresence(c); c.publish(`${NS}/id/${S.uid}`, JSON.stringify({ tok:S.tok, n:S.name || S.uid }), { retain:true }); netStatusUI();
      NET.waiters.splice(0).forEach(f => f());
    });
    ["close", "offline", "error"].forEach(ev => c.on(ev, netStatusUI));
    c.on("message", (topic, buf) => { if (!buf || !buf.length) return; let m; try { m = JSON.parse(buf.toString()); } catch(e) { return; } netRecv(topic, m); });
    NET.clients.push(c);
  }));
}
function netRestart(){ NET.clients.forEach(c => { try { c.end(true); } catch(e) {} }); NET.clients = []; NET.started = false; netStart(); }
function netReady(ms){ return new Promise(res => { if (netOn()) return res(true); const t = setTimeout(() => res(false), ms || 6000); NET.waiters.push(() => { clearTimeout(t); res(true); }); }); }
function netPresence(c){
  const p = JSON.stringify({ id:S.uid, n:S.name || S.uid, on:1, t:Date.now() });
  (c ? [c] : NET.clients).forEach(x => x.connected && x.publish(`${NS}/p/${S.uid}`, p, { retain:true }));
}
function netSend(topic, obj, retain){
  obj.mid = mid(); const p = JSON.stringify(obj);
  NET.clients.forEach(c => c.connected && c.publish(topic, p, { retain:!!retain }));
  return netOn();
}
function netSub(t){ NET.clients.forEach(c => c.connected && c.subscribe(t)); }
function netUnsub(t){ NET.clients.forEach(c => c.connected && c.unsubscribe(t)); }
function netRecv(topic, m){
  if (!m) return;
  if (m.mid) { if (NET.seen.has(m.mid)) return; NET.seen.add(m.mid); if (NET.seen.size > 500) NET.seen = new Set([...NET.seen].slice(-200)); }
  if (topic.startsWith(`${NS}/p/`)) { const id = topic.slice(NS.length + 3); NET.presence[id] = m; netFriendName(id, m.n); netStatusUI(); return; }
  if (topic.startsWith(`${NS}/id/`)) { NET.idClaim && NET.idClaim(topic.slice(NS.length + 4), m); return; }
  if (topic.startsWith(`${NS}/g/`)) { NET.game && NET.game(m); return; }
  if (topic === `${NS}/u/${S.uid}`) netInbox(m);
}
const netFriends = () => (S.friends = S.friends || []);
function netFriendName(id, n){ const f = netFriends().find(x => x.id === id); if (f && n && f.n !== n) { f.n = n; save(); } }
const isOnline = id => { const p = NET.presence[id]; return p && p.on === 1; };

/* ---------- Kirish: ism + ID ---------- */
function suggestId(){ const base = tr(S.name || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 10) || "user"; return base + (100 + Math.random() * 9900 | 0); }
// ID bandligini alohida «mehmon» ulanish orqali tekshiramiz (hech kimning nomidan ulanmaymiz)
async function idFree(id){
  await new Promise(r => netLoad(r));
  if (!window.mqtt) return null;
  return new Promise(res => {
    let done = false, conn = 0; const cs = [], t = `${NS}/id/${id}`;
    const fin = v => { if (done) return; done = true; cs.forEach(c => { try { c.end(true); } catch(e) {} }); res(v); };
    NET_BROKERS.forEach(url => {
      let c; try { c = mqtt.connect(url, { clientId:"chk_" + mid(), clean:true, connectTimeout:6000, reconnectPeriod:0 }); } catch(e) { return; }
      cs.push(c);
      c.on("connect", () => { conn++; c.subscribe(t); setTimeout(() => fin(true), 2500); });
      c.on("message", (tp, buf) => { try { const m = JSON.parse(buf.toString()); fin(!m.tok || m.tok === S.tok); } catch(e) {} });
      c.on("error", () => {});
    });
    setTimeout(() => fin(conn ? true : null), 7000);
  });
}
function loginPage(after){
  S.tok = S.tok || mid() + mid();
  $("nav.tabs").style.display = "none";
  $("#app").innerHTML = `<div class="fade" style="padding-top:calc(18px + env(safe-area-inset-top))">
    <div class="hero center" style="padding:26px 20px"><div style="font-size:60px;line-height:1.2">🆔</div><h2 style="font-size:24px">Kirish</h2><p>Ism va ID — doʻstlaringiz sizni shu ID orqali topadi va duelga chaqiradi.</p></div>
    <div class="sec-t">Ismingiz</div><input class="search" id="lgN" maxlength="20" placeholder="Masalan: Aziz" value="${esc(S.name || "")}">
    <div class="sec-t">ID (login)</div>
    <div class="row"><input class="search" id="lgI" style="margin:0" maxlength="16" placeholder="masalan: aziz2015" autocapitalize="off" autocomplete="off" spellcheck="false" value="${esc(S.uid || "")}"><button class="btn sec" id="lgR" style="width:auto;padding:12px 14px">🎲</button></div>
    <p class="small muted" id="lgM" style="margin:6px 4px">3–16 belgi: lotin harflari, raqamlar va «_». Masalan: <b>aziz2015</b></p>
    <button class="btn" id="lgGo" style="margin:18px 0 30px">Kirish ➜</button></div>`;
  const nI = $("#lgN"), iI = $("#lgI"), msg = $("#lgM");
  if (!iI.value && nI.value) iI.value = suggestId();
  nI.oninput = () => { if (!iI.dataset.touched) iI.value = suggestId(); };
  iI.oninput = () => { iI.dataset.touched = 1; iI.value = iI.value.toLowerCase().replace(/[^a-z0-9_]/g, ""); };
  $("#lgR").onclick = () => { iI.value = suggestId(); iI.dataset.touched = 1; };
  $("#lgGo").onclick = async () => {
    const n = nI.value.trim(), id = iI.value.trim();
    if (!n) { nI.classList.add("shake"); msg.innerHTML = "❗ Ismingizni yozing"; return; }
    if (!ID_RE.test(id)) { iI.classList.add("shake"); msg.innerHTML = "❗ ID 3–16 belgidan iborat boʻlsin: a–z, 0–9, _"; return; }
    $("#lgGo").disabled = true; msg.innerHTML = "⏳ ID tekshirilmoqda…";
    const prevUid = S.uid;
    const free = await idFree(id);
    if (free === false) { $("#lgGo").disabled = false; iI.classList.add("shake"); msg.innerHTML = `❌ <b>${esc(id)}</b> band. Boshqa ID tanlang yoki 🎲 ni bosing.`; return; }
    if (prevUid && prevUid !== id) NET.clients.forEach(c => { if (c.connected) { c.publish(`${NS}/id/${prevUid}`, "", { retain:true }); c.publish(`${NS}/p/${prevUid}`, "", { retain:true }); } });
    S.name = n; S.uid = id; save();
    if (prevUid !== id || !NET.started) netRestart(); else netPresence();
    $("nav.tabs").style.display = "";
    toast(free === null ? "✅ Kirdingiz (internet yoʻq — ID keyin tekshiriladi)" : `✅ Xush kelibsiz, ${n}!`);
    after ? after() : home();
  };
}

/* ---------- Doʻstlar va onlayn duel paneli (Duel markazi ichida) ---------- */
function onlineHTML(){
  const fr = netFriends();
  return `<div class="oncard">
    <div class="row"><div class="grow"><small>MENING ID</small><div class="onid">${esc(S.uid || "—")}</div></div>
      <span class="onst ${netOn() ? "on" : ""}" id="onst">${netOn() ? "🟢 Onlayn" : "🔴 Ulanmoqda…"}</span></div>
    <div class="row mt"><button class="chip" id="onCp">📋 Nusxa</button><button class="chip" id="onSh">📤 Doʻstga yuborish</button><button class="chip" id="onCh">✏️ Oʻzgartirish</button></div></div>
  <div class="card"><b>👥 Doʻst qoʻshish</b>
    <div class="row mt"><input class="search" id="fAdd" style="margin:0" maxlength="16" placeholder="Doʻstingiz ID si" autocapitalize="off" autocomplete="off" spellcheck="false"><button class="btn" id="fGo" style="width:auto;padding:12px 16px">➕</button></div></div>
  <div class="sec-t">👥 Doʻstlarim · ${fr.length}</div>
  ${fr.length ? `<div class="card" style="padding:4px 12px">${fr.map(f => `<div class="frow"><span class="fav">${isOnline(f.id) ? "🟢" : "⚪"}</span><div class="grow"><b>${esc(f.n || f.id)}</b><small>ID: ${esc(f.id)} · ${isOnline(f.id) ? "onlayn" : "oflayn"}</small></div>
     <button class="fduel" data-fd="${esc(f.id)}">⚔️ Duel</button><button class="fdel" data-fx="${esc(f.id)}">✕</button></div>`).join("")}</div>`
   : `<div class="card center muted small">Hali doʻst yoʻq. Doʻstingizdan ID sini soʻrang va yuqoriga yozing 👆</div>`}`;
}
function bindOnline(rerender){
  const C = $("#onCp"); if (!C) return;
  C.onclick = () => dCopy(S.uid);
  $("#onSh").onclick = () => dShare(`⚔️ «Rus tili» ilovasida meni doʻst qilib qoʻsh va duelga chaqir!\nMening ID: ${S.uid}\n${location.origin + location.pathname}`);
  $("#onCh").onclick = () => loginPage(rerender);
  $("#fGo").onclick = () => addFriend($("#fAdd").value, rerender);
  $$("[data-fx]").forEach(b => b.onclick = () => { if (!confirm("Doʻstlar roʻyxatidan oʻchirilsinmi?")) return; S.friends = netFriends().filter(f => f.id !== b.dataset.fx); save(); rerender(); });
  $$("[data-fd]").forEach(b => b.onclick = () => sendInvite(netFriends().find(f => f.id === b.dataset.fd), rerender));
}
async function addFriend(raw, rerender){
  const id = String(raw || "").trim().toLowerCase();
  if (!ID_RE.test(id)) { toast("❌ ID notoʻgʻri"); return; }
  if (id === S.uid) { toast("🙂 Bu sizning ID ingiz"); return; }
  if (netFriends().some(f => f.id === id)) { toast("Bu doʻst allaqachon roʻyxatda"); return; }
  toast("⏳ Qidirilmoqda…");
  const ok = await netReady(5000); let p = null;
  if (ok) { netSub(`${NS}/p/${id}`); await new Promise(r => setTimeout(r, 2000)); p = NET.presence[id]; }
  netFriends().unshift({ id, n:p ? p.n : id }); save();
  netSend(`${NS}/u/${id}`, { t:"hi", from:S.uid, n:S.name });
  toast(p ? `✅ ${p.n} doʻstlarga qoʻshildi!` : `✅ ${id} qoʻshildi (u hali ilovaga kirmagan boʻlishi mumkin)`);
  rerender();
}

/* ---------- Duel soʻrovi ---------- */
async function sendInvite(f, rerender){
  if (!f) return;
  if (!(await netReady(5000))) { toast("📡 Internetga ulanib boʻlmadi"); return; }
  const g = { t:"inv", gid:mid(), from:S.uid, n:S.name, m:duelMode || "a", c:duelCat || 0, s:1 + (Math.random() * 1679615 | 0) };
  netSend(`${NS}/u/${f.id}`, g);
  const o = kOverlay(`<div class="spin">⚔️</div><h2 style="margin:8px 0">${esc(f.n)}ga soʻrov yuborildi</h2><p class="muted">Javob kutilmoqda… <b id="iwT">45</b></p>${isOnline(f.id) ? "" : `<p class="small warn">⚪ ${esc(f.n)} hozir oflayn koʻrinadi. U ilovani ochsa, soʻrovni koʻradi.</p>`}<button class="btn sec" id="iwX">Bekor qilish</button>`);
  let left = 45; const tm = setInterval(() => { left--; const e = o.querySelector("#iwT"); if (e) e.textContent = left; if (left <= 0) end("⌛ Javob kelmadi. Keyinroq urinib koʻring."); }, 1000);
  const end = (msg) => { clearInterval(tm); NET.pending = null; o.remove(); if (msg) toast(msg); };
  o.querySelector("#iwX").onclick = () => { netSend(`${NS}/u/${f.id}`, { t:"cancel", gid:g.gid, from:S.uid }); end(); };
  NET.pending = m => {
    if (m.gid !== g.gid) return;
    if (m.t === "acc") { end(); liveDuel(Object.assign({}, g, { opp:{ id:f.id, n:m.n || f.n } }), rerender); }
    else if (m.t === "dec") end(`🙅 ${f.n} hozir oʻynay olmaydi`);
    else if (m.t === "busy") end(`⏳ ${f.n} hozir boshqa duelda`);
  };
}
function netInbox(m){
  if (!m || !m.from) return;
  if (["acc", "dec", "busy"].includes(m.t)) { NET.pending && NET.pending(m); return; }
  if (m.t === "hi") { if (!netFriends().some(f => f.id === m.from)) { netFriends().unshift({ id:m.from, n:m.n || m.from }); save(); netSub(`${NS}/p/${m.from}`); toast(`👋 ${m.n || m.from} sizni doʻst qilib qoʻshdi!`); } return; }
  if (m.t === "cancel") { const ov = document.querySelector(`.kov[data-gid="${m.gid}"]`); if (ov) { ov.remove(); toast("Soʻrov bekor qilindi"); } return; }
  if (m.t === "inv") {
    if (NET.game || NET.pending) { netSend(`${NS}/u/${m.from}`, { t:"busy", gid:m.gid, from:S.uid }); return; }
    if (!netFriends().some(f => f.id === m.from)) { netFriends().unshift({ id:m.from, n:m.n || m.from }); save(); netSub(`${NS}/p/${m.from}`); }
    ksnd("combo"); if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
    const o = kOverlay(`<div class="spin">⚔️</div><h2 style="margin:8px 0">${esc(m.n || m.from)} sizni duelga chaqiryapti!</h2>
      <p class="muted">ID: ${esc(m.from)} · ${m.m === "k" ? "🧸 Bolalar (rasmlar)" : "🎓 Kattalar (soʻzlar)"} · ${DN} savol</p>
      <div class="row"><button class="btn" id="ivA" style="background:linear-gradient(135deg,#22c55e,#16a34a)">✅ Qabul qilish</button><button class="btn sec" id="ivD">❌ Rad etish</button></div>`);
    o.dataset.gid = m.gid;
    const auto = setTimeout(() => { if (o.isConnected) { o.remove(); netSend(`${NS}/u/${m.from}`, { t:"dec", gid:m.gid, from:S.uid }); } }, 45000);
    o.querySelector("#ivD").onclick = () => { clearTimeout(auto); o.remove(); netSend(`${NS}/u/${m.from}`, { t:"dec", gid:m.gid, from:S.uid }); };
    o.querySelector("#ivA").onclick = () => { clearTimeout(auto); o.remove(); netSend(`${NS}/u/${m.from}`, { t:"acc", gid:m.gid, from:S.uid, n:S.name }); liveDuel(Object.assign({}, m, { opp:{ id:m.from, n:m.n || m.from } }), () => duelHub(home)); };
    speak("Тебя вызывают на дуэль!");
  }
}

/* ---------- ⚔️ Jonli duel ---------- */
function liveDuel(g, back){
  const qs = duelQs(g.m, g.c, g.s), kid = g.m === "k", topic = `${NS}/g/${g.gid}`, id = Date.now();
  const me = { i:0, ok:0, done:false, sec:0 }, op = { i:0, ok:0, done:false, sec:0, last:Date.now(), quit:false };
  let t0 = 0, over = false;
  duelMode = g.m;
  const alive = () => { const e = $(".kz[data-live]"); return e && +e.dataset.live === id; };
  const send = t => netSend(topic, { t, gid:g.gid, from:S.uid, i:me.i, ok:me.ok, done:me.done, sec:me.sec });
  const cleanup = () => { clearInterval(hb); NET.game = null; netUnsub(topic); };
  const leave = () => { if (!over) send("quit"); over = true; cleanup(); (back || (() => duelHub(home)))(); };
  netSub(topic);
  NET.game = m => {
    if (m.gid !== g.gid || m.from === S.uid) return;
    op.last = Date.now();
    if (m.t === "pg" || m.t === "hb") { Object.assign(op, { i:m.i, ok:m.ok, done:m.done, sec:m.sec }); bars(true); }
    if (m.t === "quit") { op.quit = true; toast(`🚪 ${g.opp.n} duelni tark etdi`); }
    if (me.done && (op.done || op.quit)) result();
  };
  const hb = setInterval(() => { if (over) return; send("hb"); if (me.done && Date.now() - op.last > 40000) { op.quit = true; result(); } }, 8000);
  const barRow = (who, o, cls) => `<div class="lr ${cls}"><span class="lav">${cls === "me" ? "🧑" : "🧒"}</span><div class="grow"><div class="lname">${esc(who)} ${o.done ? "🏁" : ""}</div><div class="lbar"><i style="width:${o.i / DN * 100}%"></i></div></div><b class="lsc">${o.ok}</b></div>`;
  const bars = flash => { const e = $("#lbars"); if (!e) return; e.innerHTML = barRow(S.name || "Men", me, "me") + barRow(g.opp.n, op, "op"); if (flash) { const r = e.querySelector(".lr.op"); r.classList.remove("ping"); void r.offsetWidth; r.classList.add("ping"); } };
  const shell = inner => page("⚔️ Jonli duel", `<div class="kz" data-live="${id}"><div class="lbars" id="lbars"></div><div id="lq">${inner}</div></div>`, leave);
  const step = () => {
    if (!alive() || over) return;
    if (me.i >= DN) { me.done = true; me.sec = Math.max(1, Math.round((Date.now() - t0) / 1000)); send("pg"); bars();
      $("#lq").innerHTML = `<div class="card center"><div class="spin">⏳</div><b>Siz tugatdingiz! ${me.ok}/${DN} · ${me.sec} s</b><p class="muted small">${esc(g.opp.n)} tugatishini kutyapmiz…</p></div>`;
      if (op.done || op.quit) result(); return; }
    const q = qs[me.i], ru = q.dir === "ru2uz";
    $("#lq").innerHTML = kid ? `${kAsk(`Top: <b>«${esc(q.t.ru)}»</b>`, q.t.ru)}<div class="kopts">${q.opts.map((o, k) => `<button class="kpic dopt" data-i="${k}">${pic(o)}</button>`).join("")}</div>`
      : `<div class="bzcard"><small>${ru ? "Maʼnosi?" : "Ruschasi?"} · ${me.i + 1}/${DN}</small><div class="bzw">${esc(ru ? q.t.ru : q.t.uz)}</div>${ru ? trHTML(q.t.ru, "center") : ""}</div><div class="bzo">${q.opts.map((o, k) => `<button class="dopt" data-i="${k}">${esc(ru ? o.uz : o.ru)}</button>`).join("")}</div>`;
    if (kid || ru) speak(q.t.ru);
    $$("#lq .dopt").forEach(b => b.onclick = () => {
      if (b.disabled) return; $$("#lq .dopt").forEach(x => x.disabled = true);
      const good = q.opts[+b.dataset.i] === q.t;
      if (good) { me.ok++; b.classList.add("ok"); burst(b); ksnd("ok"); } else { b.classList.add("no"); $$("#lq .dopt")[q.opts.indexOf(q.t)].classList.add("ok"); ksnd("no"); }
      me.i++; send("pg"); bars();
      setTimeout(step, good ? 550 : 1000);
    });
  };
  const result = () => {
    if (over) return; over = true; cleanup();
    const w = op.quit && !op.done ? 1 : dWin(me.ok, me.sec, op.ok, op.sec || 9999);
    dSave({ live:1, me:S.name, opp:g.opp.n, a:me.ok, b:op.ok, w, d:today() });
    addXp(me.ok * 2 + (w === 1 ? 10 : 0));
    page("⚔️ Natija", `<div class="kz center">
      <div class="dres"><div class="dp ${w === 1 ? "win" : ""}">${w === 1 ? `<i class="crown">👑</i>` : ""}<span>🧑</span><b>${esc(S.name || "Men")}</b><div class="dsc">${me.ok}</div><small>${me.sec} soniya</small></div>
        <div class="dvs2">VS</div>
        <div class="dp ${w === -1 ? "win" : ""}">${w === -1 ? `<i class="crown">👑</i>` : ""}<span>🧒</span><b>${esc(g.opp.n)}</b><div class="dsc">${op.ok}</div><small>${op.done ? op.sec + " soniya" : "tark etdi"}</small></div></div>
      <h2>${w === 1 ? "🏆 Siz yutdingiz!" : w === -1 ? `👏 ${esc(g.opp.n)} yutdi!` : "🤝 Durang!"}</h2>
      <button class="btn" id="lrv">🔁 Revansh</button><button class="btn sec mt" id="lbk">⚔️ Duel markazi</button></div>`, back || (() => duelHub(home)));
    if (w === 1) { confetti(); setTimeout(confetti, 800); ksnd("win"); speak("Победа! Молодец!"); } else if (w === -1) speak("Хорошая игра! Реванш?"); else speak("Ничья!");
    $("#lrv").onclick = () => sendInvite(netFriends().find(f => f.id === g.opp.id) || { id:g.opp.id, n:g.opp.n }, () => duelHub(home));
    $("#lbk").onclick = () => duelHub(home);
  };
  shell(`<div class="cdown" id="cd">3</div><p class="center muted">Raqib: <b>${esc(g.opp.n)}</b> · ${kid ? "🧸 rasmlar" : "🎓 soʻzlar"}</p>`); bars();
  let n = 3; ksnd("flip"); speak("Три");
  const cd = setInterval(() => {
    if (!alive()) return clearInterval(cd);
    n--; const e = $("#cd");
    if (n > 0) { e.textContent = n; e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); ksnd("flip"); speak(n === 2 ? "Два" : "Один"); }
    else { clearInterval(cd); e.textContent = "⚔️"; ksnd("combo"); speak("Начали!"); t0 = Date.now(); setTimeout(step, 500); }
  }, 1000);
}

function netStatusUI(){
  const e = document.getElementById("onst"); if (e) { e.textContent = netOn() ? "🟢 Onlayn" : "🔴 Ulanmoqda…"; e.classList.toggle("on", netOn()); }
  document.querySelectorAll(".frow").forEach(r => { const b = r.querySelector("[data-fd]"); if (!b) return; const on = isOnline(b.dataset.fd); r.querySelector(".fav").textContent = on ? "🟢" : "⚪"; const s = r.querySelector("small"); if (s) s.textContent = `ID: ${b.dataset.fd} · ${on ? "onlayn" : "oflayn"}`; });
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && S.uid) netPresence(); });

(() => { const st = document.createElement("style"); st.textContent = `
.oncard{background:linear-gradient(135deg,#0ea5e9,#6366f1);color:#fff;border-radius:22px;padding:14px 16px;margin:10px 0;box-shadow:0 8px 22px rgba(99,102,241,.3)}
.oncard small{font-size:11px;font-weight:900;letter-spacing:1px;opacity:.85}
.onid{font-size:26px;font-weight:900;font-family:ui-monospace,monospace;letter-spacing:1px}
.onst{font-size:13px;font-weight:800;background:rgba(255,255,255,.2);border-radius:99px;padding:6px 10px;flex:none}
.oncard .chip{background:rgba(255,255,255,.2);color:#fff;box-shadow:none}
.frow{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.frow:last-child{border-bottom:0}
.frow b{display:block}.frow small{color:var(--muted);font-size:12px}.fav{font-size:16px}
.fduel{padding:9px 12px;border-radius:14px;font-weight:900;color:#fff;background:linear-gradient(135deg,#ef4444,#f97316);flex:none}
.fdel{width:32px;height:32px;border-radius:10px;color:var(--muted);flex:none}
.spin{font-size:64px;display:inline-block;animation:kshake 1s infinite}
.lbars{background:var(--card);border-radius:20px;box-shadow:var(--shadow);padding:10px 12px;margin:6px 0 12px}
.lr{display:flex;align-items:center;gap:10px;padding:5px 0;border-radius:12px;transition:background .3s}
.lr.ping{animation:lping .6s}@keyframes lping{30%{background:var(--warnSoft)}}
.lav{font-size:26px}.lname{font-weight:800;font-size:13px}.lsc{font-size:24px;font-weight:900;min-width:30px;text-align:center}
.lbar{height:10px;border-radius:99px;background:var(--card2);overflow:hidden;margin-top:3px}
.lbar i{display:block;height:100%;border-radius:99px;transition:width .5s cubic-bezier(.3,1.3,.5,1)}
.lr.me .lbar i{background:linear-gradient(90deg,#6366f1,#a855f7)}.lr.op .lbar i{background:linear-gradient(90deg,#f97316,#ef4444)}
.cdown{font-size:120px;font-weight:900;text-align:center;line-height:1.2;background:linear-gradient(135deg,#f97316,#ef4444,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent;margin-top:30px}
.cdown.pop{animation:kstar .5s}
`; document.head.appendChild(st); })();
