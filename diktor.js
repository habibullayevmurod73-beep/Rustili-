"use strict";
/* ============================================================
   🎙 DIKTOR — oldindan yozilgan neyron ovoz (audio/*.mp3)
   Har bir video uchun bitta fayl: ichida barcha gaplar ketma-ket,
   audio/<kalit>.json esa har gapning boshlanishi va uzunligini beradi.
   Yozuv topilmasa — telefon ovozi (speechSynthesis) ishlaydi.
   ============================================================ */
const VA = { v:1, packs:{}, src:null, fail:{} };
const vaOn = () => S.vRec !== false;
/* Kalit: ovoz + matn. r — rus ayol, m — rus erkak, u — oʻzbek */
const vaKey = (text, lang, pitch) => (lang === "uz" ? "u" : pitch && pitch < 0.97 ? "m" : "r") + "|" + String(text).replace(/\u0301/g, "").replace(/\s+/g, " ").trim();

function vaCtx(){
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
  VM.ctx = VM.ctx || new C();
  /* iPhone: ovozsiz rejim tugmasi yoqiq boʻlsa ham dars eshitilsin */
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch(e) {}
  if (VM.ctx.state !== "running") VM.ctx.resume().catch(() => {});
  return VM.ctx;
}
/* Paketni yuklash (faqat bitta — joriy video xotirada turadi) */
function vaLoad(key){
  if (!vaOn() || !window.fetch || location.protocol === "file:") return Promise.resolve(null);
  if (VA.packs[key]) return VA.packs[key].p;
  const e = VA.packs[key] = { map:null, raw:null, buf:null };
  Object.keys(VA.packs).forEach(k => { if (k !== key) delete VA.packs[k]; });
  const get = x => fetch(`audio/${key}.${x}?v=${VA.v}`).then(r => { if (!r.ok) throw 0; return x === "json" ? r.json() : r.arrayBuffer(); });
  e.p = Promise.all([get("json"), get("mp3")]).then(([m, raw]) => { e.raw = raw; e.map = m; return e; }).catch(() => { delete VA.packs[key]; return null; });
  return e.p;
}
/* Dekodlash: AudioContext bosish (gesture)dan keyin ochiladi */
async function vaReady(key, ms){
  const c = vaCtx(); if (!c) return null;
  const job = vaLoad(key).then(async e => {
    if (!e) return null;
    if (!e.buf) { e.dec = e.dec || new Promise((ok, no) => { const p = c.decodeAudioData(e.raw, ok, no); if (p && p.catch) p.catch(no); }); try { e.buf = await e.dec; e.raw = null; } catch(x) { delete VA.packs[key]; return null; } }
    return e;
  });
  return Promise.race([job, new Promise(r => setTimeout(() => r(null), ms))]);
}
/* Tezlikni ohangni oʻzgartirmasdan sozlash (WSOLA) */
function vaStretch(x, sr, rate){
  const N = Math.round(sr * 0.03) & ~1, H = N / 2, R = Math.round(sr * 0.008), n = Math.max(N, Math.floor(x.length / rate)), out = new Float32Array(n + N);
  const w = new Float32Array(N); for (let i = 0; i < N; i++) w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
  let prev = 0;
  for (let k = 0; k * H < n; k++) {
    let a = Math.round(k * H * rate);
    if (k) {
      const want = prev + H; let best = -Infinity, at = a;
      for (let d = -R; d <= R; d += 4) { const s = a + d; if (s < 0) continue; let c = 0; for (let i = 0; i < H; i += 4) c += (x[s + i] || 0) * (x[want + i] || 0); if (c > best) { best = c; at = s; } }
      a = at;
    }
    for (let i = 0; i < N; i++) out[k * H + i] += (x[a + i] || 0) * (k === 0 && i < H ? 1 : w[i]);
    prev = a;
  }
  return out.subarray(0, n);
}
function vaStop(){ const s = VA.src; VA.src = null; if (s) { try { s.onended = null; s.stop(); } catch(e) {} s.done(false); } }
/* Joriy videodagi yozuv: {e, at} yoki null */
function vaFind(text, lang, pitch){
  const e = VA.packs[VP.key]; if (!vaOn() || !e || !e.buf) return null;
  const at = e.map[vaKey(text, lang, pitch)] || (pitch && pitch < 0.97 ? e.map[vaKey(text, lang)] : null);
  return at ? { e, at } : null;
}
/* Yozuvni ijro etish → true (tugadi) | false (toʻxtatildi) */
function vaPlay(hit, rate, onStart){
  return new Promise(res => {
    const c = vaCtx(), b = hit.e.buf, sr = b.sampleRate, s0 = Math.floor(hit.at[0] * sr);
    let x = b.getChannelData(0).subarray(s0, Math.min(b.length, s0 + Math.ceil(hit.at[1] * sr)));
    if (Math.abs(rate - 1) > 0.02) x = vaStretch(x, sr, rate);
    const nb = c.createBuffer(1, x.length, sr); nb.getChannelData(0).set(x);
    vaStop();
    const src = c.createBufferSource(); src.buffer = nb; src.connect(c.destination);
    let over = false, t = null;
    src.done = r => { if (over) return; over = true; clearTimeout(t); if (VA.src === src) VA.src = null; res(r); };
    src.onended = () => src.done(true); VA.src = src;
    /* onended kelmasa (iOS uzilishi) — qotib qolmaslik uchun */
    t = setTimeout(() => src.done(true), x.length / sr * 1000 + 1500);
    src.start(); onStart && onStart(x.length / sr * 1000);
  });
}

/* ---------- 🔊 tugmalari: har soʻz/gap uchun alohida kichik fayl (audio/w) ---------- */
const VW = { set:null, buf:new Map(), tok:0 };
function vaHash(s){   /* FNV-1a ×2 → 11 belgi; tools/diktor/pack.py bilan bir xil boʻlishi shart */
  let a = 0x811c9dc5, b = 0x1234567;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193) >>> 0; b = Math.imul(b ^ c, 0x01000193) >>> 0; b = (b ^ (b >>> 13)) >>> 0; }
  return (a.toString(36).padStart(7, "0") + b.toString(36).padStart(7, "0")).slice(0, 11);
}
if (window.fetch && location.protocol !== "file:") fetch(`audio/w/index.json?v=${VA.v}`).then(r => r.ok ? r.json() : null).then(l => { if (l) VW.set = new Set(l); }).catch(() => {});
/* Yozuv bormi? → fayl nomi yoki null */
function vaWord(text, pitch){
  if (!VW.set || !vaOn()) return null;
  for (const k of [vaKey(text, "ru", pitch), vaKey(text, "ru")]) { const h = vaHash(k); if (VW.set.has(h)) return h; }
  return null;
}
async function vaWordBuf(h){
  if (VW.buf.has(h)) return VW.buf.get(h);
  const c = vaCtx(), r = await fetch(`audio/w/${h}.mp3?v=${VA.v}`); if (!r.ok) throw 0;
  const raw = await r.arrayBuffer(), b = await new Promise((ok, no) => { const p = c.decodeAudioData(raw, ok, no); if (p && p.catch) p.catch(no); });
  VW.buf.set(h, b); if (VW.buf.size > 60) VW.buf.delete(VW.buf.keys().next().value);
  return b;
}
/* → true (tugadi) | false (toʻxtatildi) | null (yozuv ochilmadi — telefon ovozi oʻqisin) */
async function vaWordPlay(h, rate){
  const tok = ++VW.tok; vaCtx(); vaStop();
  try { speechSynthesis.cancel(); } catch(e) {}
  let b; try { b = await vaWordBuf(h); } catch(e) { return tok === VW.tok ? null : false; }
  if (tok !== VW.tok) return false;
  return vaPlay({ e:{ buf:b }, at:[0, b.duration] }, rate || 1);
}
function vaWordStop(){ VW.tok++; vaStop(); }
