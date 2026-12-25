"use strict";
/* ============================================================
   🎬 VIDEO DARSLAR — har bir mavzu boʻyicha animatsiyali,
   ovozli va subtitrli video-darslik (internetsiz ishlaydi)
   ============================================================ */

/* ---------- Uslublar ---------- */
(() => {
  const st = document.createElement("style");
  st.textContent = `
.vp{background:#0b0d1e;border-radius:20px;overflow:hidden;box-shadow:0 10px 34px rgba(20,20,60,.35);margin-top:6px;color:#fff;position:relative}
.vp:fullscreen{border-radius:0;display:flex;flex-direction:column}
.vp:fullscreen .vstage{flex:1;height:auto}
.vstage{position:relative;height:min(64vh,520px);min-height:340px;overflow:hidden;transition:background .8s}
.vstage.b0{background:radial-gradient(circle at 20% 15%,#4f46e5 0,#1e1b4b 55%,#0b0d1e 100%)}
.vstage.b1{background:radial-gradient(circle at 80% 10%,#0ea5e9 0,#0c2a4a 55%,#06101f 100%)}
.vstage.b2{background:radial-gradient(circle at 15% 85%,#db2777 0,#3b0d2e 55%,#12060f 100%)}
.vstage.b3{background:radial-gradient(circle at 85% 80%,#059669 0,#063326 55%,#03120d 100%)}
.vstage.b4{background:radial-gradient(circle at 50% 0%,#d97706 0,#3d2304 55%,#140b01 100%)}
.vstage.b5{background:radial-gradient(circle at 50% 50%,#7c3aed 0,#2a0f52 60%,#0d0520 100%)}
.vfloat{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.vfloat span{position:absolute;bottom:-60px;font-weight:800;color:rgba(255,255,255,.07);animation:vfl linear infinite}
@keyframes vfl{to{transform:translateY(-120vh) rotate(40deg)}}
.vscene{position:absolute;inset:0;padding:44px 18px 96px;display:flex;flex-direction:column;justify-content:center;align-items:stretch;overflow:auto}
.vscene.enter{animation:vin .55s cubic-bezier(.2,.8,.2,1)}
@keyframes vin{from{opacity:0;transform:scale(.94) translateY(16px);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
.vchap{position:absolute;top:10px;left:12px;right:60px;font-size:12px;font-weight:700;letter-spacing:.3px;color:rgba(255,255,255,.75);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:3}
.vnum{position:absolute;top:8px;right:12px;font-size:11px;background:rgba(255,255,255,.14);padding:2px 8px;border-radius:99px;z-index:3}
.vi{opacity:0;transform:translateY(14px);transition:opacity .45s,transform .45s cubic-bezier(.2,.8,.2,1)}
.vi.in{opacity:1;transform:none}
.vhl{background:rgba(250,204,21,.28)!important;box-shadow:0 0 0 2px rgba(250,204,21,.7);border-radius:6px;transition:.2s}
.vcap{position:absolute;left:12px;right:12px;bottom:12px;min-height:22px;text-align:center;font-size:15px;line-height:1.35;z-index:4;pointer-events:none}
.vcap b{display:inline;background:rgba(0,0,0,.72);padding:3px 8px;border-radius:8px;-webkit-box-decoration-break:clone;box-decoration-break:clone;font-weight:600}
.vcap b.ru{color:#fde68a;font-weight:800}
.vteach{position:absolute;left:10px;bottom:52px;font-size:38px;z-index:3;filter:drop-shadow(0 4px 10px rgba(0,0,0,.5));transition:transform .3s}
.vteach.talk{animation:vtalk .38s ease-in-out infinite alternate}
@keyframes vtalk{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-5px) rotate(3deg) scale(1.05)}}
.vbig{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:rgba(5,6,20,.55);z-index:6;cursor:pointer;backdrop-filter:blur(2px)}
.vbig i{font-style:normal;width:84px;height:84px;border-radius:50%;background:linear-gradient(135deg,#818cf8,#c084fc);display:flex;align-items:center;justify-content:center;font-size:36px;box-shadow:0 0 0 0 rgba(167,139,250,.6);animation:vpulse 1.6s infinite}
@keyframes vpulse{70%{box-shadow:0 0 0 22px rgba(167,139,250,0)}100%{box-shadow:0 0 0 0 rgba(167,139,250,0)}}
.vbig small{font-size:13px;opacity:.85}
.vbar{position:relative;height:16px;cursor:pointer;background:#0b0d1e;padding:6px 12px}
.vbar .tr{position:relative;height:4px;border-radius:4px;background:rgba(255,255,255,.18)}
.vbar .fl{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:linear-gradient(90deg,#818cf8,#f472b6);transition:width .3s}
.vbar .mk{position:absolute;top:-2px;width:3px;height:8px;background:rgba(255,255,255,.55);border-radius:2px}
.vctl{display:flex;align-items:center;gap:4px;padding:4px 8px 10px;background:#0b0d1e}
.vctl button{color:#fff;min-width:38px;height:38px;border-radius:10px;font-size:17px;display:flex;align-items:center;justify-content:center;padding:0 6px}
.vctl button:active{background:rgba(255,255,255,.12)}
.vctl .sp{font-size:13px;font-weight:700}
.vctl .on{background:rgba(255,255,255,.16)}
.vctl .gr{flex:1}
.vtime{font-size:12px;opacity:.75;font-variant-numeric:tabular-nums}
/* sahnalar */
.v-intro{text-align:center}
.v-ic{font-size:64px;animation:vbob 2.2s ease-in-out infinite}
@keyframes vbob{50%{transform:translateY(-8px) rotate(4deg)}}
.v-lv{display:inline-block;margin:6px auto;font-size:12px;font-weight:700;background:rgba(255,255,255,.15);padding:3px 10px;border-radius:99px}
.v-t{font-size:26px;margin:8px 0 4px;line-height:1.2;background:linear-gradient(90deg,#fff,#c7d2fe);-webkit-background-clip:text;background-clip:text;color:transparent}
.v-s{font-size:15px;opacity:.85}
.v-plan{list-style:none;padding:0;margin:14px auto 0;max-width:340px;text-align:left}
.v-plan li{background:rgba(255,255,255,.09);margin:5px 0;padding:7px 12px;border-radius:10px;font-size:14px}
.v-h{text-align:center}
.v-h .n{font-size:13px;opacity:.7;font-weight:700;letter-spacing:2px}
.v-h .t{font-size:28px;font-weight:800;margin-top:6px;line-height:1.2}
.v-h .ln{height:4px;width:0;margin:14px auto 0;border-radius:4px;background:linear-gradient(90deg,#818cf8,#f472b6);transition:width .8s}
.v-h .ln.in{width:120px}
.v-card{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:16px;font-size:18px;line-height:1.55}
.v-card .ru,.v-tb .ru,.v-box .ru{color:#fde68a;font-weight:800}
.v-card b{color:#c7d2fe}
.v-sm{font-size:15px!important}
.v-tb{width:100%;border-collapse:separate;border-spacing:0 6px;font-size:16px}
.v-tb td,.v-tb th{padding:8px 10px;background:rgba(255,255,255,.08);text-align:left}
.v-tb th{background:rgba(129,140,248,.35);font-size:13px}
.v-tb tr td:first-child,.v-tb tr th:first-child{border-radius:10px 0 0 10px}
.v-tb tr td:last-child,.v-tb tr th:last-child{border-radius:0 10px 10px 0}
.v-tb tr.vi{transform:translateX(-24px)}
.v-tb tr.vi.in{transform:none}
.v-box{border-radius:16px;padding:16px;font-size:17px;line-height:1.5;border-left:5px solid}
.v-box.tip{background:rgba(16,185,129,.16);border-color:#34d399}
.v-box.warn{background:rgba(245,158,11,.16);border-color:#fbbf24}
.v-box.rule{background:rgba(129,140,248,.16);border-color:#a5b4fc}
.v-box .bi{font-size:30px;margin-bottom:4px}
.v-box .ln{margin:6px 0}
.v-ex{text-align:center}
.v-gl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0 4px}.v-gl>div{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:10px;padding:5px 9px;display:flex;flex-direction:column;align-items:center;min-width:54px}.v-gl b{font-size:15px;color:#fff}.v-gl small{font-size:11px;color:#fde68a;margin-top:2px}
.v-ru{font-size:27px;font-weight:800;line-height:1.35}
.vw{display:inline-block;opacity:0;transform:translateY(18px) scale(.8);transition:opacity .35s,transform .35s cubic-bezier(.2,1.4,.4,1),color .15s}
.vw.in{opacity:1;transform:none}
.vw.on{color:#fde68a;transform:scale(1.12)}
.v-tr2{margin-top:8px;font-size:15px;opacity:.75;font-style:italic}
.v-uz{margin-top:12px;font-size:18px;background:rgba(255,255,255,.1);display:inline-block;padding:8px 14px;border-radius:12px}
.v-rep{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(5,6,20,.86);z-index:5;animation:vin .3s}
.v-rep .mic{font-size:54px;animation:vbob 1s infinite}
.v-rep .rt{font-size:20px;font-weight:800;margin:6px 0}
.v-rep .rs{font-size:22px;color:#fde68a;font-weight:800;text-align:center;padding:0 16px}
.v-rep .cd{margin-top:14px;width:160px;height:6px;border-radius:6px;background:rgba(255,255,255,.2);overflow:hidden}
.v-rep .cd i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#34d399,#818cf8);transform-origin:left;animation:vcd linear forwards}
@keyframes vcd{to{transform:scaleX(0)}}
.v-q .qq{font-size:19px;font-weight:700;text-align:center;margin-bottom:14px}
.v-q .qo{display:block;width:100%;margin:7px 0;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);color:#fff;font-size:17px;text-align:left;transition:.2s}
.v-q .qo.ok{background:rgba(16,185,129,.45);border-color:#34d399}
.v-q .qo.bad{background:rgba(239,68,68,.45);border-color:#f87171;animation:vshake .4s}
@keyframes vshake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.v-q .qbadge{display:inline-block;font-size:12px;background:rgba(255,255,255,.15);padding:2px 10px;border-radius:99px;margin-bottom:8px}
.v-end{text-align:center}
.v-end .st{font-size:40px;letter-spacing:4px}
.v-end .bt{display:block;width:100%;margin:8px 0;padding:12px;border-radius:14px;font-weight:700;font-size:16px;background:rgba(255,255,255,.12);color:#fff}
.v-end .bt.pri{background:linear-gradient(135deg,#818cf8,#c084fc)}
.v-end ul{list-style:none;padding:0;margin:10px 0;text-align:left;font-size:14px}
.v-end li{padding:4px 0}
.v-dl{display:flex;flex-direction:column;gap:10px}
.v-bub{max-width:86%;padding:10px 14px;border-radius:18px;font-size:18px;line-height:1.4}
.v-bub.you{align-self:flex-start;background:rgba(255,255,255,.13);border-bottom-left-radius:4px}
.v-bub.me{align-self:flex-end;background:linear-gradient(135deg,rgba(129,140,248,.75),rgba(192,132,252,.75));border-bottom-right-radius:4px}
.v-bub .who{font-size:11px;opacity:.7;font-weight:700}
.v-bub .r{font-weight:700}
.v-bub .u{font-size:14px;opacity:.85;margin-top:3px}
.v-bub.old{opacity:.4;transform:scale(.95)}
.v-bub.vi{transform:translateY(20px) scale(.9)}
.v-bub.vi.in{transform:none}
.v-avs{display:flex;justify-content:center;gap:40px;margin-top:14px}
.v-avs div{text-align:center;font-size:44px}
.v-avs small{display:block;font-size:13px}
.v-let{text-align:center}
.v-let .L{font-size:110px;font-weight:900;line-height:1;background:linear-gradient(135deg,#fff,#a5b4fc);-webkit-background-clip:text;background-clip:text;color:transparent;animation:vzoom .7s cubic-bezier(.2,1.5,.4,1)}
@keyframes vzoom{from{transform:scale(.2) rotate(-20deg);opacity:0}}
.v-let .tag{display:inline-block;font-size:13px;padding:3px 12px;border-radius:99px;margin:8px 0;font-weight:700}
.v-let .tag.same{background:rgba(16,185,129,.35)}.v-let .tag.new{background:rgba(129,140,248,.4)}.v-let .tag.false{background:rgba(245,158,11,.45)}
.v-let .w{font-size:30px;font-weight:800;color:#fde68a}
.vlist .item .t small{font-weight:400}
.vhero{background:linear-gradient(135deg,#312e81,#7c3aed 60%,#db2777);color:#fff;border-radius:20px;padding:18px;margin:8px 0 14px;position:relative;overflow:hidden}
.vhero h2{margin:0 0 4px;font-size:21px}
.vhero p{margin:0;opacity:.9;font-size:14px}
.vhero .pb{height:8px;border-radius:8px;background:rgba(255,255,255,.25);margin-top:12px;overflow:hidden}
.vhero .pb i{display:block;height:100%;background:#fde68a;border-radius:8px}
.vhero .big{position:absolute;right:-6px;top:-8px;font-size:80px;opacity:.25}
.vbtn{display:flex;align-items:center;gap:12px;width:100%;padding:14px 16px;border-radius:18px;margin:6px 0 4px;background:linear-gradient(135deg,#4338ca,#7c3aed 55%,#db2777);color:#fff;text-align:left;box-shadow:0 8px 22px rgba(124,58,237,.35)}
.vbtn .pl{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;font-size:20px;flex:none}
.vbtn b{display:block;font-size:16px}
.vbtn small{opacity:.85}
.vchips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
/* toʻliq ekran (har qanday telefonda ishlaydi) */
.vp.vfull{position:fixed;inset:0;z-index:9999;margin:0;border-radius:0;display:flex;flex-direction:column;height:100vh;height:100dvh;box-shadow:none;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}
.vp.vfull .vstage{flex:1;height:auto;min-height:0}
.vp.vfull .vscene{padding:56px 22px 110px;max-width:760px;margin:0 auto}
.vp.vfull .v-ru{font-size:32px}.vp.vfull .v-card{font-size:20px}.vp.vfull .vcap{font-size:17px}
body.vfull-on{overflow:hidden}
/* sahna oʻtishlari */
.vscene.enter{animation:vinF .6s cubic-bezier(.2,.8,.2,1)}
.vscene.enterb{animation:vinB .6s cubic-bezier(.2,.8,.2,1)}
@keyframes vinF{from{opacity:0;transform:translateX(46px) scale(.97);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
@keyframes vinB{from{opacity:0;transform:translateX(-46px) scale(.97);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
.vghost{pointer-events:none;z-index:1;animation:voutF .5s cubic-bezier(.4,0,.6,1) forwards}
.vghost.back{animation-name:voutB}
@keyframes voutF{to{opacity:0;transform:translateX(-50px) scale(.95);filter:blur(5px)}}
@keyframes voutB{to{opacity:0;transform:translateX(50px) scale(.95);filter:blur(5px)}}
.vscene{z-index:2}
.vflash{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.16),transparent 70%);animation:vflash .7s ease-out forwards}
@keyframes vflash{from{opacity:1}to{opacity:0}}
/* jonli fon */
.vglow{position:absolute;inset:-20%;pointer-events:none;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.10),transparent 40%),radial-gradient(circle at 70% 70%,rgba(255,255,255,.07),transparent 45%);animation:vdrift 18s ease-in-out infinite alternate}
@keyframes vdrift{from{transform:translate(-4%,-3%) rotate(0)}to{transform:translate(4%,3%) rotate(8deg)}}
/* gapirayotganda toʻlqin */
.vwave{position:absolute;left:54px;bottom:64px;display:flex;gap:3px;align-items:flex-end;height:22px;z-index:3;opacity:0;transition:opacity .25s}
.vwave.on{opacity:1}
.vwave i{display:block;width:4px;height:5px;border-radius:3px;background:#fde68a}
.vwave.on i{animation:vwv .5s ease-in-out infinite alternate}
.vwave i:nth-child(2){animation-delay:.12s}.vwave i:nth-child(3){animation-delay:.24s}.vwave i:nth-child(4){animation-delay:.08s}.vwave i:nth-child(5){animation-delay:.18s}
@keyframes vwv{to{height:20px}}
/* subtitr silliq chiqishi */
.vcap b{animation:vcapin .25s ease-out}
@keyframes vcapin{from{opacity:0;transform:translateY(6px)}}
.vw{transition:opacity .35s,transform .35s cubic-bezier(.2,1.4,.4,1),color .12s,text-shadow .12s}
.vw.on{text-shadow:0 0 14px rgba(253,230,138,.65)}
/* ikki marta bosish belgisi */
.vseek{position:absolute;top:50%;z-index:7;width:76px;height:76px;margin-top:-38px;border-radius:50%;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:30px;pointer-events:none;animation:vseek .6s ease-out forwards}
.vseek.l{left:8%}.vseek.r{right:8%}.vseek.c{left:50%;margin-left:-38px}
@keyframes vseek{from{opacity:0;transform:scale(.6)}30%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(1.15)}}
/* boshqaruv */
.vbar{height:24px;padding:9px 12px}
.vbar .tr{height:5px}
.vbar .th{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(129,140,248,.35);transition:left .3s;pointer-events:none}
.vtime{white-space:nowrap;font-size:11.5px}
.vctl{gap:2px;padding:4px 6px 10px}
.vctl button{min-width:36px;height:42px;font-size:19px;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.vctl #vfs{font-size:22px;background:rgba(255,255,255,.1)}
.vctl .uz{font-size:12px;font-weight:800}
.vbig{touch-action:manipulation}
.v-set{position:absolute;inset:0;z-index:8;background:rgba(8,9,24,.96);padding:14px 14px 20px;overflow:auto;animation:vin .3s;font-size:14px}
.v-set .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:17px}
.v-set .hd button{color:#fff;font-size:20px;width:38px;height:38px;border-radius:10px;background:rgba(255,255,255,.1)}
.v-set .lb{margin:14px 0 6px;font-weight:700;opacity:.9}
.v-set .vv{display:flex;align-items:center;gap:8px;padding:9px 10px;margin:5px 0;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);cursor:pointer}
.v-set .vv.on{background:rgba(129,140,248,.35);border-color:#a5b4fc}
.v-set .vv .nm{flex:1}
.v-set .vv button{color:#fff;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.15);flex:none}
.v-set input[type=range]{width:100%;accent-color:#a78bfa}
.v-set .nt{font-size:12.5px;opacity:.8;line-height:1.5;margin-top:12px;background:rgba(255,255,255,.06);padding:10px;border-radius:10px}
`;
  document.head.appendChild(st);
})();

/* ---------- Ovozlar ---------- */
/* Oʻzbekcha ovoz: haqiqiy uz ovozi boʻlmasa — turkcha ovoz (lotin yozuvini yaxshi oʻqiydi) */
let uzVoice = null, uzIsTr = false, uzMode = "off", vUzList = [], vRuVoice = null, vRuList = [];
/* Ovoz sifati reytingi: Natural/Neural/Enhanced ovozlar odamga eng oʻxshash */
function vRank(v){
  const n = v.name || ""; let s = 0;
  if (/natural|neural|online|premium|enhanced|wavenet|studio|siri/i.test(n)) s += 60;
  if (/google/i.test(n)) s += 25;
  if (/milena|katya|yuri|svetlana|dariya|dmitry|pavel|irina|alyona|ekaterina/i.test(n)) s += 12;
  if (/compact|espeak|eloquence|robot/i.test(n)) s -= 50;
  if (v.localService) s += 4;
  return s;
}
const vUzOn = () => uzMode !== "off" && !!uzVoice;
const vRate = () => S.vRate || 0.95;
/* Matndan ovozga xalaqit beradigan belgilarni tozalash */
const vClean = t => String(t).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F\u200D]/gu, " ").replace(/[→⇒←↔]/g, ", ").replace(/[=+]/g, " ").replace(/\s\/\s|\//g, ", ").replace(/[·•|_*#]/g, " ").replace(/\b([A-Z]{4,})\b/g, w => w[0] + w.slice(1).toLowerCase()).replace(/\s+/g, " ").trim();
/* Rollar uchun ovoz: pitch oʻzgartirish oʻrniga boshqa (haqiqiy) ovoz, pitch esa juda yengil */
function vVoiceFor(p){
  const main = vRuVoice;
  if (!p || Math.abs(p - 1) < 0.03) return { v:main, p:1 };
  const alt = vRuList.find(v => v !== main && v.name !== (main && main.name) && vRank(v) >= vRank(main || {}) - 30);
  const soft = Math.max(0.92, Math.min(1.08, 1 + (p - 1) * 0.35));
  if (p < 1 && alt) return { v:alt, p:1 };
  return { v:main, p: alt ? 1 : soft };
}
function vLoadUz(){
  try {
    const vs = speechSynthesis.getVoices();
    vRuList = vs.filter(v => /^ru/i.test(v.lang)).sort((a, b) => vRank(b) - vRank(a));
    const SS = typeof S !== "undefined" ? S : {};
    vRuVoice = (SS.voice && vRuList.find(v => v.name === SS.voice)) || vRuList[0] || null;
    /* Oʻzbekcha uchun: haqiqiy uz ovozi → turkiy (tr/az/kk) ovoz → rus ovozi (kirill yozuvida) */
    vUzList = vs.filter(v => /^(uz|tr|az|kk)/i.test(v.lang)).sort((a, b) => (/^uz/i.test(b.lang) - /^uz/i.test(a.lang)) * 100 + (/^tr/i.test(b.lang) - /^tr/i.test(a.lang)) * 10 + vRank(b) - vRank(a));
    const pref = SS.vUzV;
    if (pref === "off") { uzVoice = null; uzMode = "off"; }
    else if (pref === "ru" && vRuVoice) { uzVoice = vRuVoice; uzMode = "ru"; }
    else {
      const v = (pref && vUzList.find(x => x.name === pref)) || vUzList[0];
      if (v) { uzVoice = v; uzMode = /^uz/i.test(v.lang) ? "uz" : "tr"; }
      else if (vRuVoice) { uzVoice = vRuVoice; uzMode = "ru"; }
      else { uzVoice = null; uzMode = "off"; }
    }
    uzIsTr = uzMode === "tr";
  } catch(e) {}
}
if ("speechSynthesis" in window) { vLoadUz(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", vLoadUz); }
/* ---------- Oʻzbekcha matnni ovozga tayyorlash ---------- */
const UZ1 = ["nol","bir","ikki","uch","toʻrt","besh","olti","yetti","sakkiz","toʻqqiz"], UZ10 = ["","oʻn","yigirma","oʻttiz","qirq","ellik","oltmish","yetmish","sakson","toʻqson"];
function uzNum(n){
  n = +n; if (!isFinite(n)) return String(n);
  if (n < 10) return UZ1[n];
  if (n < 100) return UZ10[Math.floor(n / 10)] + (n % 10 ? " " + UZ1[n % 10] : "");
  if (n < 1000) return (n >= 200 ? UZ1[Math.floor(n / 100)] + " " : "") + "yuz" + (n % 100 ? " " + uzNum(n % 100) : "");
  if (n < 1e6) return (n >= 2000 ? uzNum(Math.floor(n / 1000)) + " " : "") + "ming" + (n % 1000 ? " " + uzNum(n % 1000) : "");
  return String(n);
}
const uzOrd = n => { const w = uzNum(n); return w + (/[aeiouʻ]$/.test(w) ? "nchi" : "inchi"); };
const uzNumText = s => s.replace(/\b([ABC])([12])\b/g, (m, a, b) => a + " " + uzNum(b))
  .replace(/(\d+)\s*-\s*(?=[A-Za-zʻ])/g, (m, n) => uzOrd(n) + " ")
  .replace(/(\d+)\s*%/g, (m, n) => uzNum(n) + " foiz")
  .replace(/\d+/g, n => n.length > 6 ? n : uzNum(n));
/* Turkcha ovoz oʻzbekchaga yaqin oʻqishi uchun imlo moslash */
const uzForTr = s => s.replace(/([oO])[ʻ'‘`ʼ’]/g, (m, o) => o === "o" ? "ö" : "Ö").replace(/([gG])[ʻ'‘`ʼ’]/g, "$1").replace(/[ʻʼ’'`]/g, "")
  .replace(/I/g, "İ").replace(/j/g, "c").replace(/J/g, "C").replace(/sh/g, "ş").replace(/S[hH]/g, "Ş").replace(/ch/g, "ç").replace(/C[hH]/g, "Ç")
  .replace(/q/g, "k").replace(/Q/g, "K").replace(/x/g, "h").replace(/X/g, "H");
/* Rus ovozi uchun: oʻzbek lotin → kirill */
const UZC = [["oʻ","о"],["gʻ","г"],["sh","ш"],["ch","ч"],["ya","я"],["yo","ё"],["yu","ю"],["ye","е"],["ʻ",""],["a","а"],["b","б"],["c","с"],["d","д"],["e","е"],["f","ф"],["g","г"],["h","ҳ"],["i","и"],["j","дж"],["k","к"],["l","л"],["m","м"],["n","н"],["o","о"],["p","п"],["q","к"],["r","р"],["s","с"],["t","т"],["u","у"],["v","в"],["w","в"],["x","х"],["y","й"],["z","з"]];
function uzToCyr(s){
  return s.replace(/[ʻ'‘`ʼ’]/g, "ʻ").replace(/[A-Za-zʻ]+/g, w => {
    const cap = /^[A-Z]/.test(w); let x = w.toLowerCase(), out = "";
    if (x[0] === "e") { out = "э"; x = x.slice(1); }
    for (let i = 0; i < x.length;) { const m = UZC.find(([a]) => x.startsWith(a, i)); if (m) { out += m[1]; i += m[0].length; } else { out += x[i]; i++; } }
    out = out.replace(/ҳ/g, "х");
    return cap ? out[0].toUpperCase() + out.slice(1) : out;
  });
}
function vUzUtter(text, mode, voice){
  let t = uzNumText(vClean(text));
  if (mode === "tr") t = uzForTr(t); else if (mode === "ru") t = uzToCyr(t);
  const u = new SpeechSynthesisUtterance(t); if (voice) { u.voice = voice; u.lang = voice.lang; }
  u.rate = Math.min(2, vRate() * (mode === "tr" ? 0.97 : 1) * VP.speed);
  return u;
}

const CYR = /[А-Яа-яЁё]/, LAT = /[A-Za-zʻʼ']/;
/* Matnni rus va oʻzbek boʻlaklarga ajratish */
function vSplit(text){
  const out = [];
  String(text).replace(/\s+/g, " ").trim().split(" ").forEach(tok => {
    if (!tok) return;
    const l = CYR.test(tok) ? "ru" : LAT.test(tok) ? "uz" : null;
    const last = out[out.length - 1];
    if (last && (l === null || last.l === l)) last.x += " " + tok;
    else if (l === null && !last) out.push({ l:"uz", x:tok });
    else out.push({ l:l || "uz", x:tok });
  });
  return out.filter(s => /[A-Za-zА-Яа-яЁё0-9]/.test(s.x));
}
/* Uzun matnni gap/boʻlaklarga boʻlish (Chrome uzun matnni yarim yoʻlda uzib qoʻyadi) */
function vChunks(text){
  const out = [];
  String(text).split(/(?<=[.!?;:…])\s+/).forEach(p => {
    while (p.length > 170) { let k = p.lastIndexOf(", ", 150); if (k < 40) k = p.lastIndexOf(" ", 150); if (k < 40) k = 150; out.push(p.slice(0, k + 1)); p = p.slice(k + 1).trim(); }
    if (p.trim()) out.push(p);
  });
  return out.length ? out : [String(text)];
}

/* ---------- Pleyer holati ---------- */
const VP = { sc:[], idx:0, step:0, tok:0, playing:false, speed:1, subs:true, rendered:false, key:"", title:"", next:null, back:null, score:0, total:0, done:false };

function vWait(ms){ const tok = VP.tok; return new Promise(r => setTimeout(() => r(tok === VP.tok), ms / VP.speed)); }
function vCap(segs){
  const c = $("#vcap"); if (!c) return;
  c.innerHTML = VP.subs && segs ? segs.map(s => `<b class="${s.l === "ru" ? "ru" : ""}">${esc(s.x)}</b>`).join(" ") : "";
}
function vTalk(on){ const t = $("#vtc"); if (t) t.classList.toggle("talk", !!on); const w = $("#vwv"); if (w) w.classList.toggle("on", !!on); if (typeof vMusicDuck === "function") vMusicDuck(!!on); }

/* ---------- Ishonchli nutq dvigateli ---------- */
const vUtts = [];          /* havolalarni saqlaymiz — aks holda Chrome onend chaqirmay qoʻyadi */
let vLastCancel = 0, vUnlocked = false, vDead = 0;
function vCancel(){
  if (!("speechSynthesis" in window)) return;
  try { if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); vLastCancel = Date.now(); } } catch(e) {}
}
/* Foydalanuvchi bosganda darhol (gesture ichida) ovoz dvigatelini “uygʻotish” */
function vUnlock(){
  if (!("speechSynthesis" in window)) return;
  try { speechSynthesis.resume(); } catch(e) {}
  if (vUnlocked) return; vUnlocked = true;
  try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; u.lang = "ru-RU"; vUtts.push(u); speechSynthesis.speak(u); } catch(e) {}
}
function vVoicesReady(){
  if (!("speechSynthesis" in window) || speechSynthesis.getVoices().length) { vLoadUz(); return Promise.resolve(); }
  return new Promise(r => { let n = 0; const t = setInterval(() => { if (speechSynthesis.getVoices().length || ++n > 15) { clearInterval(t); vLoadUz(); r(); } }, 100); });
}
/* Bitta boʻlakni gapirish. Natija: "ok" | "fail" | "stop" */
function vUtter(text, lang, o, onB){
  return new Promise(res => {
    const tok = VP.tok;
    let u;
    try {
      if (lang === "ru") { const pv = vVoiceFor(o.pitch); u = utter(vClean(text), o.slow); if (pv.v) { u.voice = pv.v; u.lang = pv.v.lang; } u.pitch = pv.p; u.rate = Math.min(2, (o.slow ? 0.65 : vRate()) * VP.speed); }
      else u = vUzUtter(text, uzMode, uzVoice);
    } catch(e) { return res("fail"); }
    const est = Math.max(700, text.length * 72 / (u.rate || 1));
    let started = false, ended = false, sw = null, ew = null;
    const end = r => { if (ended) return; ended = true; clearTimeout(sw); clearTimeout(ew); res(tok !== VP.tok ? "stop" : r); };
    u.onstart = () => { started = true; clearTimeout(sw); o.onStart && o.onStart(est); ew = setTimeout(() => end("ok"), est * 2.2 + 2500); };
    u.onend = () => end(started ? "ok" : "fail");
    u.onerror = e => end(e && (e.error === "interrupted" || e.error === "canceled") ? "stop" : "fail");
    if (onB) u.onboundary = onB;
    const go = () => {
      if (tok !== VP.tok) return end("stop");
      vUtts.push(u); if (vUtts.length > 30) vUtts.splice(0, 10);
      try { speechSynthesis.speak(u); speechSynthesis.resume(); } catch(e) { return end("fail"); }
      /* Boshlanmasa — qayta urinamiz (Android ba'zan birinchi gapni yutib yuboradi) */
      sw = setTimeout(() => { if (!started) end("fail"); }, o.retry ? 4000 : 2200);
    };
    const gap = Date.now() - vLastCancel;
    gap < 150 ? setTimeout(go, 150 - gap) : go();
  });
}
/* Bitta boʻlakni aytish (ovoz boʻlmasa — oʻqish vaqti kutiladi) */
async function vSayOne(text, lang, o){
  o = o || {};
  const tok = VP.tok;
  const hit = lang === "uz" && uzMode === "off" && S.vUzV === "off" ? null : vaFind(text, lang, o.pitch);
  if (!hit && !/[a-zа-яёʻ0-9]/i.test(text.replace(/\[[^\]]*\]?/g, ""))) return vWait(250);   /* faqat belgi/transkripsiya — oʻqilmaydi */
  const voiced = !!hit || "speechSynthesis" in window && vDead < 3 && (lang === "ru" || (lang === "uz" && vUzOn()));
  const estAll = Math.max(650, text.length * (lang === "ru" ? 80 : 58) / (o.slow ? 0.6 : 1));
  /* Karaoke: soʻzlarni ovoz bilan sinxron yoritish */
  const ws = o.words || null; let cur = -1, timer = null;
  const mark = k => { if (!ws || k === cur) return; cur = k; ws.forEach((w, j) => w.classList.toggle("on", j === k)); };
  const total = ws ? ws.reduce((a, w) => a + w.textContent.length + 1, 0) : 0;
  const runTimer = (from, to, dur) => { if (!ws) return; clearInterval(timer); const t0 = Date.now(); timer = setInterval(() => { if (tok !== VP.tok) return clearInterval(timer); const el = from + Math.min(1, (Date.now() - t0) / dur) * (to - from); let acc = 0, k = 0; for (; k < ws.length; k++) { acc += (ws[k].textContent.length + 1) / total; if (acc >= el) break; } mark(Math.min(k, ws.length - 1)); }, 80); };
  const stopAll = r => { clearInterval(timer); mark(-1); return r; };
  vTalk(voiced);
  if (!voiced) { runTimer(0, 1, estAll / VP.speed); const ok = await vWait(estAll); return stopAll(ok && tok === VP.tok); }
  if (hit) { const ok = await vaPlay(hit, Math.max(.5, Math.min(1.6, vRate() / 0.95 * VP.speed * (o.slow ? 0.75 : 1))), ms => runTimer(0, 1, ms)); return stopAll(ok && tok === VP.tok) && vWait(90); }
  const chunks = vChunks(text); let off = 0, gotB = false;
  for (const ch of chunks) {
    const base = off, frac0 = text.length ? base / text.length : 0, fracN = text.length ? Math.min(1, (base + ch.length) / text.length) : 1;
    const onB = ws ? e => { if (e.name && e.name !== "word") return; if (!gotB) { gotB = true; clearInterval(timer); } let acc = 0, k = 0; const ci = base + e.charIndex; for (; k < ws.length; k++) { acc += ws[k].textContent.length + 1; if (acc > ci) break; } mark(Math.min(k, ws.length - 1)); } : null;
    const oo = Object.assign({}, o, { onStart: est => { if (!gotB) runTimer(frac0, fracN, est * 0.92); } });
    let r = await vUtter(ch, lang, oo, onB);
    if (r === "fail" && tok === VP.tok) { vCancel(); await new Promise(z => setTimeout(z, 200)); r = await vUtter(ch, lang, Object.assign(oo, { retry:1 }), onB); }
    if (r === "stop" || tok !== VP.tok) return stopAll(false);
    if (r === "fail") { vDead++; const ok = await vWait(Math.max(600, ch.length * 75)); if (!ok) return stopAll(false); }
    else vDead = 0;
    off += ch.length + 1;
  }
  stopAll(true);
  return vWait(90);
}

/* ---------- Qadamlarni bajarish ---------- */
const vq = s => s ? $("#vsc").querySelector(s) : null;
async function vExec(st){
  if (!$("#vsc")) { VP.tok++; VP.playing = false; return false; }
  if (st.t === "show") { const els = $("#vsc").querySelectorAll(st.s); els.forEach(e => e.classList.add("in")); return vWait(st.ms ?? 420); }
  if (st.t === "wait") return vWait(st.ms);
  if (st.t === "say") {
    const segs = st.l === "mix" ? vSplit(st.x) : [{ l:st.l, x:st.x }];
    const hl = vq(st.hl); if (hl) hl.classList.add("vhl");
    vTalk(true); vCap(st.cap ? [{ l:"uz", x:st.cap }] : segs);
    let ok = true;
    for (const s of segs) {
      const o = { slow:st.slow, pitch:st.pitch };
      if (st.kar) o.words = [...$("#vsc").querySelectorAll(".vw")];
      ok = await vSayOne(s.x, s.l, o); if (!ok) break;
    }
    if (hl) hl.classList.remove("vhl"); vTalk(false);
    return ok;
  }
  if (st.t === "words") {
    const ws = [...$("#vsc").querySelectorAll(".vw")];
    for (const w of ws) { w.classList.add("in"); if (!(await vWait(110))) return false; }
    return vWait(250);
  }
  if (st.t === "rep") {
    const n = st.x.split(" ").length, ms = (2200 + n * 520) / VP.speed;
    const d = document.createElement("div"); d.className = "v-rep";
    d.innerHTML = `<div class="mic">🎙</div><div class="rt">Endi siz takrorlang!</div><div class="rs">${esc(st.x)}</div><div class="cd"><i style="animation-duration:${ms}ms"></i></div>`;
    $("#vst").appendChild(d); vCap([{ l:"uz", x:"Ovoz chiqarib ayting 👄" }]);
    const ok = await vWait(ms * VP.speed); d.remove(); return ok;
  }
  if (st.t === "quiz") {
    const tok = VP.tok; vCap([{ l:"uz", x:"Javobni tanlang 👆" }]);
    const ans = await new Promise(res => {
      $$("#vsc .qo").forEach(b => b.onclick = () => res(b));
      VP._quizCancel = () => res(null);
    });
    VP._quizCancel = null;
    if (!ans || tok !== VP.tok) return false;
    const right = ans.dataset.a === "1"; VP.total++; if (right) VP.score++;
    $$("#vsc .qo").forEach(b => { b.onclick = null; if (b.dataset.a === "1") b.classList.add("ok"); });
    if (!right) ans.classList.add("bad");
    beep(right); if (right) burst(ans, ["⭐","✨","🎉"]);
    vCap([{ l:"uz", x:right ? "✅ Toʻgʻri! Barakalla!" : "❌ Afsus. Toʻgʻri javob yashil rangda." }]);
    const a = st.a; if (CYR.test(a)) await vSayOne(a.replace(/[«»]/g, ""), "ru"); else await vWait(900);
    return vWait(900);
  }
  if (st.t === "fx") { if (st.f === "confetti") { try { confetti(); } catch(e) {} } return vWait(300); }
  if (st.t === "done") { vFinish(); return true; }
  return true;
}

/* ---------- Pleyer ---------- */
function vRender(){
  const s = VP.sc[VP.idx], sc = $("#vsc"); if (!s || !sc) return;
  const st = $("#vst"), last = VP._last, back = last != null && VP.idx < last;
  $$("#vst .vghost, #vst .vflash").forEach(e => e.remove());
  if (last != null && last !== VP.idx && sc.innerHTML) {
    const g = document.createElement("div"); g.className = "vscene vghost" + (back ? " back" : ""); g.innerHTML = sc.innerHTML; g.removeAttribute("id");
    g.querySelectorAll("[id]").forEach(e => e.removeAttribute("id"));
    st.insertBefore(g, sc); g.scrollTop = sc.scrollTop; setTimeout(() => g.remove(), 560);
    if ((VP.sc[last] || {}).bg !== s.bg) { const f = document.createElement("div"); f.className = "vflash"; st.insertBefore(f, sc); setTimeout(() => f.remove(), 750); }
  }
  VP._last = VP.idx;
  sc.className = "vscene"; void sc.offsetWidth; sc.classList.add(back ? "enterb" : "enter");
  sc.innerHTML = s.html; sc.scrollTop = 0;
  st.className = "vstage b" + (s.bg ?? 0);
  $("#vchap").textContent = s.ch || VP.title;
  $("#vnum").textContent = `${VP.idx + 1}/${VP.sc.length}`;
  $$(".v-rep").forEach(e => e.remove());
  vCap(null); VP.rendered = true;
  $$("#vsc [data-goto]").forEach(b => b.onclick = e => { e.stopPropagation(); vGo(+b.dataset.goto); });
  if (s.bind) s.bind(sc);
  vProg(); vChapList();
}
function vProg(){
  const f = $("#vbar .fl"); if (!f) return;
  const s = VP.sc[VP.idx], frac = (VP.idx + (s && s.steps.length ? Math.min(1, VP.step / s.steps.length) : 0)) / VP.sc.length;
  f.style.width = (frac * 100).toFixed(1) + "%";
  const th = $("#vbar .th"); if (th) th.style.left = (frac * 100).toFixed(1) + "%";
  const tm = $("#vtime"); if (tm) { const tot = VP.dur, cur = Math.round(tot * frac); tm.textContent = `${fmtT(cur)} / ${fmtT(tot)}`; }
}
const fmtT = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
function vUI(){
  const p = $("#vpp"); if (p) p.textContent = VP.playing ? "⏸" : "▶";
  const b = $("#vbig"); if (b) b.style.display = VP.playing || VP.ended ? "none" : "flex";
}
async function vRun(){
  if (VP.playing) return;
  const tok = ++VP.tok; VP.playing = true; vUI();
  vUnlock(); vDead = 0; vaCtx(); vMusicStart();   /* bosish (gesture) ichida — darhol */
  if (vaOn() && !(VA.packs[VP.key] || {}).buf) { vCap([{ l:"uz", x:"🎙 Diktor ovozi yuklanmoqda…" }]); await vaReady(VP.key, 15000); if (tok !== VP.tok) return; vCap(null); }
  if (!(vaOn() && (VA.packs[VP.key] || {}).buf)) await vVoicesReady();   /* yozuv boʻlsa telefon ovozlarini kutmaymiz */
  if (tok !== VP.tok) return;
  while (VP.idx < VP.sc.length) {
    if (!VP.rendered) vRender();
    const s = VP.sc[VP.idx];
    while (VP.step < s.steps.length) {
      await vExec(s.steps[VP.step]);
      if (tok !== VP.tok) return;
      VP.step++; vProg();
    }
    if (VP.idx >= VP.sc.length - 1) break;
    if (!(await vWait(450)) || tok !== VP.tok) return;
    VP.idx++; VP.step = 0; VP.rendered = false;
  }
  VP.playing = false; VP.ended = true; vMusicStop(); vUI(); vFinish();
}
function vPause(){
  VP.tok++; VP.playing = false; seqToken++; vCancel(); vaStop(); vTalk(false); vMusicStop();
  if (VP._quizCancel) VP._quizCancel();
  $$(".v-rep").forEach(e => e.remove());
  $$("#vsc .vw.on").forEach(w => w.classList.remove("on"));
  vUI();
}
function vGo(k){
  const was = VP.playing; vPause(); VP.ended = false;
  VP.idx = Math.max(0, Math.min(VP.sc.length - 1, k)); VP.step = 0; VP.rendered = false; vRender();
  if (was || k > 0) vRun();
}
function vFinish(){
  if (VP.done) return; VP.done = true;
  S.vid = S.vid || {}; const first = !S.vid[VP.key]; S.vid[VP.key] = 1;
  markToday("lesson"); addXp(first ? 15 : 3); save(); checkAch();
  toast(first ? "🎬 Video dars koʻrildi! +15 XP" : "🎬 Takrorlash +3 XP");
}
function vChapList(){
  const box = $("#vch"); if (!box) return;
  const seen = new Set(); let html = "";
  VP.sc.forEach((s, k) => { if (!s.ch || seen.has(s.ch)) return; seen.add(s.ch); const cur = VP.sc[VP.idx] && VP.sc[VP.idx].ch === s.ch;
    html += `<button class="item" data-vk="${k}" style="${cur ? "border:2px solid var(--pri)" : ""}"><div class="ico">${cur ? "▶" : seen.size}</div><div class="grow"><div class="t">${esc(s.ch)}</div></div></button>`; });
  box.innerHTML = html;
  $$("#vch [data-vk]").forEach(b => b.onclick = () => { vGo(+b.dataset.vk); window.scrollTo({ top:0, behavior:"smooth" }); });
}
function vDur(sc){
  let t = 0;
  sc.forEach(s => s.steps.forEach(st => {
    if (st.t === "say") { const segs = st.l === "mix" ? vSplit(st.x) : [{ l:st.l, x:st.x }]; segs.forEach(g => t += Math.max(0.65, g.x.length * (g.l === "ru" ? 0.08 : 0.062) / (st.slow ? 0.6 : 1)) + 0.22); }
    else if (st.t === "rep") t += 2.2 + st.x.split(" ").length * 0.52;
    else if (st.t === "quiz") t += 6;
    else if (st.t === "wait") t += st.ms / 1000;
    else if (st.t === "show") t += (st.ms ?? 420) / 1000;
    else if (st.t === "words") t += 0.4 + 0.11 * 6;
  }) + 0.45);
  return Math.round(t);
}

function videoPlayer(scenes, o){
  seqToken++; vCancel();
  Object.assign(VP, { sc:scenes, idx:0, step:0, playing:false, rendered:false, key:o.key, title:o.title, next:o.next || null, back:o.back, score:0, total:0, done:false, ended:false });
  VP.tok++; VP.dur = vDur(scenes); VP._last = null; vaLoad(o.key);
  const letters = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЭЮЯ";
  const fl = Array.from({ length:14 }, (_, k) => `<span style="left:${(k * 7.3) % 100}%;font-size:${28 + (k * 13) % 50}px;animation-duration:${14 + (k * 5) % 16}s;animation-delay:-${(k * 3.1) % 14}s">${letters[(k * 7) % letters.length]}</span>`).join("");
  page(`🎬 ${esc(o.title)}`, `
  <div class="vp" id="vp">
    <div class="vstage b0" id="vst"><div class="vglow"></div><div class="vfloat">${fl}</div>
      <div class="vchap" id="vchap"></div><div class="vnum" id="vnum"></div>
      <div class="vscene" id="vsc"></div>
      <div class="vteach" id="vtc">${o.teacher || "👩‍🏫"}</div><div class="vwave" id="vwv"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="vcap" id="vcap"></div>
      <div class="vbig" id="vbig"><i>▶</i><small>Video darsni boshlash · ${fmtT(VP.dur)}</small></div>
    </div>
    <div class="vbar" id="vbar"><div class="tr"><div class="fl"></div><div class="th"></div>${(() => { const seen = new Set(); return scenes.map((s, k) => { if (!s.ch || seen.has(s.ch) || !k) { seen.add(s.ch); return ""; } seen.add(s.ch); return `<span class="mk" style="left:${k / scenes.length * 100}%"></span>`; }).join(""); })()}</div></div>
    <div class="vctl">
      <button id="vpv" title="Oldingi">⏮</button><button id="vpp" title="Ijro / pauza">▶</button><button id="vnx" title="Keyingi">⏭</button>
      <span class="vtime" id="vtime"></span><span class="gr"></span>
      <button class="sp" id="vsp">${VP.speed}×</button><button id="vset" title="Ovoz sozlamalari">⚙️</button><button id="vcc" class="${VP.subs ? "on" : ""}" title="Subtitr">CC</button><button id="vfs" title="Toʻliq ekran">⛶</button>
    </div>
  </div>
  <div class="card small muted" style="margin-top:10px">🎧 Quloqchin bilan koʻring. Ruscha gaplarni rus diktor, tushuntirishni oʻzbek diktor oʻqiydi — telefonga ovoz yuklash shart emas. Bir marta koʻrilgan video internetsiz ham gapiradi. ⚙️ — tezlik va musiqa.<br>👆 Bir marta bosish — pauza · ⏪⏩ chap/oʻng chetni ikki marta bosish yoki surish — oldingi/keyingi sahna · ⛶ — toʻliq ekran.</div>
  <div class="sec-t">📑 Video boblari</div>
  <div id="vch"></div>`, () => { vPause(); vFull(false); (o.back || home)(); });
  vRender();
  $("#vbig").onclick = () => vRun();
  $("#vpp").onclick = () => VP.playing ? vPause() : vRun();
  $("#vnx").onclick = () => vGo(VP.idx + 1);
  $("#vpv").onclick = () => vGo(VP.step > 1 || !VP.idx ? VP.idx : VP.idx - 1);
  $("#vsp").onclick = e => { const sp = [1, 1.25, 0.75], k = (sp.indexOf(VP.speed) + 1) % sp.length; VP.speed = sp[k]; e.target.textContent = VP.speed + "×"; };
  $("#vcc").onclick = e => { VP.subs = !VP.subs; e.target.classList.toggle("on", VP.subs); if (!VP.subs) vCap(null); };
  $("#vfs").onclick = e => { e.stopPropagation(); vFull(); };
  $("#vset").onclick = e => { e.stopPropagation(); vSettings(); };
  $("#vbar").onclick = e => { const r = $("#vbar .tr").getBoundingClientRect(); vGo(Math.floor(Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)) * VP.sc.length)); };
  /* Bosish: 1 marta — pauza/ijro; 2 marta chap/oʻng — oldingi/keyingi sahna, oʻrtasi — toʻliq ekran; surish — sahna almashtirish */
  let tapT = null, tapX = 0, sx = null, sy = 0;
  const stg = $("#vst");
  const seekFx = (cls, ic) => { const d = document.createElement("div"); d.className = "vseek " + cls; d.textContent = ic; stg.appendChild(d); setTimeout(() => d.remove(), 650); };
  stg.addEventListener("touchstart", e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive:true });
  stg.addEventListener("touchend", e => {
    if (sx == null) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) { VP._swiped = Date.now(); if (dx < 0) { seekFx("r", "⏩"); vGo(VP.idx + 1); } else { seekFx("l", "⏪"); vGo(VP.idx - 1); } }
  }, { passive:true });
  stg.addEventListener("click", e => {
    if (e.target.closest("button, .qo, .vbig, a")) return;
    if (VP._swiped && Date.now() - VP._swiped < 400) return;
    const r = stg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (tapT) { clearTimeout(tapT); tapT = null;
      if (x < .33 && tapX < .33) { seekFx("l", "⏪"); return vGo(VP.idx - 1); }
      if (x > .67 && tapX > .67) { seekFx("r", "⏩"); return vGo(VP.idx + 1); }
      seekFx("c", "⛶"); return vFull();
    }
    tapX = x;
    tapT = setTimeout(() => { tapT = null; if (VP.playing && !VP.sc[VP.idx].steps.some(s => s.t === "quiz")) { vPause(); seekFx("c", "⏸"); } else if (!VP.playing) { vRun(); seekFx("c", "▶"); } }, 260);
  });
}
/* ---------- 🎵 Yengil fon musiqasi (WebAudio, internetsiz) — diktor gapirganda pasayadi ---------- */
const VM = { ctx:null, out:null, on:false, timer:null, k:0 };
const vMusicOn = () => S.vMusic !== false;
function vMusicStart(){
  if (!vMusicOn() || VM.on) return;
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    VM.ctx = VM.ctx || new C(); if (VM.ctx.state === "suspended") VM.ctx.resume();
    const c = VM.ctx;
    if (!VM.out) {
      VM.out = c.createGain(); VM.out.gain.value = 0;
      const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1400;
      const dl = c.createDelay(); dl.delayTime.value = 0.33; const fb = c.createGain(); fb.gain.value = 0.28;
      VM.out.connect(lp); lp.connect(c.destination); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(c.destination);
    }
    VM.on = true; VM.out.gain.cancelScheduledValues(c.currentTime); VM.out.gain.setTargetAtTime(vDuckLevel(), c.currentTime, 0.8);
    /* Cmaj7 – Am7 – Fmaj7 – G6: yumshoq, tinch akkordlar */
    const CH = [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 220, 261.6, 329.6], [196, 246.9, 293.7, 329.6]];
    const play = () => {
      if (!VM.on) return; const t = c.currentTime + 0.05, ch = CH[VM.k++ % CH.length];
      ch.forEach((f, j) => {
        const o = c.createOscillator(), g = c.createGain(); o.type = j ? "sine" : "triangle"; o.frequency.value = f / (j ? 1 : 2);
        o.detune.value = (j - 1.5) * 4; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(j ? 0.16 : 0.22, t + 1.4); g.gain.linearRampToValueAtTime(0, t + 4.6);
        o.connect(g); g.connect(VM.out); o.start(t); o.stop(t + 4.8);
      });
      /* yengil “qoʻngʻiroqcha” ohangi */
      const b = c.createOscillator(), bg = c.createGain(); b.type = "sine"; b.frequency.value = ch[(VM.k * 3) % 4] * 2;
      bg.gain.setValueAtTime(0, t + 1); bg.gain.linearRampToValueAtTime(0.05, t + 1.05); bg.gain.exponentialRampToValueAtTime(0.0001, t + 3);
      b.connect(bg); bg.connect(VM.out); b.start(t + 1); b.stop(t + 3.1);
    };
    play(); VM.timer = setInterval(play, 4000);
  } catch(e) {}
}
function vDuckLevel(){ return VP.talking ? 0.05 : 0.16; }
function vMusicDuck(talk){ VP.talking = talk; if (!VM.on || !VM.ctx) return; try { VM.out.gain.setTargetAtTime(vDuckLevel(), VM.ctx.currentTime, talk ? 0.12 : 0.6); } catch(e) {} }
function vMusicStop(){ if (!VM.on) return; VM.on = false; clearInterval(VM.timer); try { VM.out.gain.setTargetAtTime(0, VM.ctx.currentTime, 0.25); } catch(e) {} }

/* ---------- ⚙️ Ovoz sozlamalari (pleyer ichida, toʻliq ekranda ham) ---------- */
function vSettings(){
  vPause(); vLoadUz();
  const st = $("#vst"); if (!st) return; $$(".v-set").forEach(e => e.remove());
  const d = document.createElement("div"); d.className = "v-set";
  const sample = "Здравствуйте! Давайте вместе учить русский язык. Это очень интересно!";
  const uzSample = "Assalomu alaykum! Bugun 3-darsda oʻqish qoidalarini oʻrganamiz. Diqqat bilan tinglang va takrorlang.";
  const draw = () => {
    const lv = vRuList;
    d.innerHTML = `<div class="hd"><b>⚙️ Ovoz sozlamalari</b><button data-x="close">✕</button></div>
    <div class="lb">🎙 Yozib olingan diktor</div>
    <div class="vv ${vaOn() ? "on" : ""}" data-x="rec"><span class="nm">${vaOn() ? "✅ Yoqilgan — quyidagi telefon ovozlari faqat yozuv yoʻq joyda ishlaydi" : "⬜ Oʻchirilgan — telefon ovozi oʻqiydi"}</span></div>
    <div class="lb">🇷🇺 Ruscha ovoz — tinglab, eng yoqqanini tanlang</div>
    ${lv.length ? lv.map((v, k) => `<div class="vv ${vRuVoice && v.name === vRuVoice.name ? "on" : ""}" data-v="${k}"><span class="nm">${vRank(v) >= 60 ? "⭐ " : ""}${esc(v.name.replace(/^(Microsoft|Google)\s*/i, "$1 "))}${v.localService ? "" : " ☁️"}</span><button data-p="${k}">▶</button></div>`).join("") : `<div class="nt">Telefonda rus ovozi topilmadi.</div>`}
    <div class="lb">🐢 Tezlik: <b id="vrv">${vRate().toFixed(2)}×</b></div>
    <input type="range" id="vrr" min="0.7" max="1.2" step="0.05" value="${vRate()}">
    <div class="lb">🎵 Fon musiqasi (diktor gapirganda pasayadi)</div>
    <div class="vv ${vMusicOn() ? "on" : ""}" data-x="mu"><span class="nm">${vMusicOn() ? "✅ Yoqilgan" : "⬜ Oʻchirilgan"}</span></div>
    <div class="lb">🇺🇿 Oʻzbekcha tushuntirishni qaysi ovoz oʻqisin?</div>
    <div class="nt" style="margin-top:0">Telefonlarda (iPhone va Android) oʻzbek tilidagi ovoz yoʻq. Shuning uchun tushuntirish oʻzbekchaga eng yaqin ovoz bilan, imlosi moslangan holda oʻqiladi. ▶ bosib tinglab, eng tushunarlisini tanlang.</div>
    ${vUzList.map((v, k) => `<div class="vv ${uzMode !== "off" && uzMode !== "ru" && uzVoice && uzVoice.name === v.name ? "on" : ""}" data-u="${k}"><span class="nm">${/^uz/i.test(v.lang) ? "🇺🇿 " : /^tr/i.test(v.lang) ? "🇹🇷 " : "🌐 "}${esc(v.name)}${/^uz/i.test(v.lang) ? " — oʻzbekcha" : /^tr/i.test(v.lang) ? " — turkcha ovoz, oʻzbekchaga moslangan" : ""}</span><button data-up="${k}">▶</button></div>`).join("")}
    ${vRuVoice ? `<div class="vv ${uzMode === "ru" ? "on" : ""}" data-u="ru"><span class="nm">🇷🇺 Rus ovozida (diktor bitta boʻladi)</span><button data-up="ru">▶</button></div>` : ""}
    <div class="vv ${uzMode === "off" ? "on" : ""}" data-u="off"><span class="nm">🔇 Oʻqimasin — faqat subtitr</span></div>
    <div class="nt">💡 <b>Ovozni yanada chiroyli qilish:</b> Android: Sozlamalar → Maxsus imkoniyatlar → Matnni nutqqa aylantirish → <b>Google</b> → ⚙️ → Ovoz maʼlumotlarini oʻrnatish → <b>Русский</b> → yuqori sifatli ovozni yuklab oling. <b>iPhone:</b> Settings (Sozlamalar) → Accessibility → <b>Read &amp; Speak</b> (eski iOS’da: Spoken Content) → <b>Voices</b> → Russian → <b>Milena (Enhanced)</b> ni yuklab oling; oʻzbekcha uchun shu yerda Turkish → <b>Yelda (Enhanced)</b> ni ham yuklang. (Dictionary boʻlimi — lugʻat, ovoz emas.) Kompyuterda Edge brauzerining «Natural» ovozlari eng tabiiy.</div>`;
  };
  draw(); st.appendChild(d);
  const test = v => { vCancel(); setTimeout(() => { const u = utter(sample); if (v) { u.voice = v; u.lang = v.lang; } u.rate = vRate(); vUtts.push(u); try { speechSynthesis.speak(u); } catch(e) {} }, 160); };
  d.addEventListener("click", e => {
    e.stopPropagation();
    const p = e.target.closest("[data-p]"); if (p) return test(vRuList[+p.dataset.p]);
    const v = e.target.closest("[data-v]"); if (v) { const vo = vRuList[+v.dataset.v]; S.voice = vo.name; save(); try { loadVoices(); } catch(er) {} vLoadUz(); draw(); test(vo); return; }
    const up = e.target.closest("[data-up]"); if (up) { const k = up.dataset.up, v = k === "ru" ? vRuVoice : vUzList[+k], m = k === "ru" ? "ru" : /^uz/i.test(v.lang) ? "uz" : "tr"; vCancel(); setTimeout(() => { const u = vUzUtter(uzSample, m, v); vUtts.push(u); try { speechSynthesis.speak(u); } catch(er) {} }, 160); return; }
    const uu = e.target.closest("[data-u]"); if (uu) { const k = uu.dataset.u; S.vUzV = k === "ru" || k === "off" ? k : vUzList[+k].name; save(); vLoadUz(); draw(); if (k !== "off") { vCancel(); setTimeout(() => { const u = vUzUtter(uzSample, uzMode, uzVoice); vUtts.push(u); try { speechSynthesis.speak(u); } catch(er) {} }, 160); } return; }
    const x = e.target.closest("[data-x]"); if (!x) return;
    if (x.dataset.x === "close") { vCancel(); d.remove(); return; }
    if (x.dataset.x === "rec") { S.vRec = !vaOn(); save(); vaLoad(VP.key); draw(); }
    if (x.dataset.x === "mu") { S.vMusic = !vMusicOn(); save(); draw(); }
  });
  d.addEventListener("input", e => { if (e.target.id === "vrr") { S.vRate = +e.target.value; $("#vrv").textContent = S.vRate.toFixed(2) + "×"; } });
  d.addEventListener("change", e => { if (e.target.id === "vrr") { save(); test(vRuVoice); } });
  ["touchstart", "touchend"].forEach(ev => d.addEventListener(ev, e => e.stopPropagation(), { passive:true }));
}
/* Toʻliq ekran: CSS orqali (har qanday telefonda, ilova rejimida ham) + imkon boʻlsa tizim toʻliq ekrani */
function vFull(force){
  const v = $("#vp"); if (!v) return;
  const on = force != null ? force : !v.classList.contains("vfull");
  v.classList.toggle("vfull", on); document.body.classList.toggle("vfull-on", on);
  const b = $("#vfs"); if (b) b.textContent = on ? "🗗" : "⛶";
  try {
    if (on && !document.fullscreenElement) { const r = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen; if (r) { const pr = r.call(document.documentElement); if (pr && pr.catch) pr.catch(() => {}); } }
    if (!on && (document.fullscreenElement || document.webkitFullscreenElement)) { const x = document.exitFullscreen || document.webkitExitFullscreen; const pr = x && x.call(document); if (pr && pr.catch) pr.catch(() => {}); }
  } catch(e) {}
}
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) { const v = $("#vp"); if (v && v.classList.contains("vfull")) vFull(false); } });
document.addEventListener("keydown", e => { if (!$("#vp")) return; if (e.key === "Escape") vFull(false); else if (e.key === " " && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); VP.playing ? vPause() : vRun(); } else if (e.key === "ArrowRight") vGo(VP.idx + 1); else if (e.key === "ArrowLeft") vGo(VP.idx - 1); else if (e.key === "f") vFull(); });
/* Sahifadan chiqilganda ovozni toʻxtatish */
window.addEventListener("popstate", () => { if (VP.playing) vPause(); if (document.body.classList.contains("vfull-on")) { document.body.classList.remove("vfull-on"); try { document.fullscreenElement && document.exitFullscreen().catch(() => {}); } catch(e) {} } });
document.addEventListener("visibilitychange", () => { if (document.hidden && VP.playing) vPause(); });

/* ============================================================
   SAHNA YASOVCHILAR
   ============================================================ */
const vTxt = el => el.textContent.replace(/\s+/g, " ").trim();
/* Elementni oʻqish qadamlari: oʻzbekcha matn + ruscha boʻlaklar (yoritib) */
function vNarr(root, steps){
  let buf = "";
  const flush = () => { const x = buf.replace(/\s+/g, " ").trim(); buf = ""; if (/[A-Za-zА-Яа-яЁё0-9]/.test(x)) steps.push({ t:"say", l:"mix", x }); };
  const walk = n => {
    if (n.nodeType === 3) { buf += n.textContent; return; }
    if (n.nodeType !== 1) return;
    if (n.tagName === "BR") { buf += ". "; return; }
    if (n.classList.contains("ru") && n.dataset.n) { flush(); const x = vTxt(n); if (x) steps.push({ t:"say", l:CYR.test(x) ? "ru" : "mix", x, hl:`[data-n="${n.dataset.n}"]` }); return; }
    n.childNodes.forEach(walk);
  };
  root.childNodes.forEach(walk); flush();
  return steps;
}
let vN = 0;
function vTag(root){ root.querySelectorAll(".ru, td, th").forEach(e => { if (!e.dataset.n) e.dataset.n = "n" + (++vN); }); }
const vEnd = (o) => ({ ch:"🏁 Yakun", bg:5, html:`<div class="v-end">
  <div class="st vi" data-k="s">⭐⭐⭐</div><h2 class="v-t vi" data-k="t" style="font-size:24px">Barakalla!</h2>
  <div class="vi" data-k="m" style="opacity:.9">${o.msg}</div>
  ${o.list && o.list.length ? `<ul class="vi" data-k="l">${o.list.map(x => `<li>✅ ${esc(x)}</li>`).join("")}</ul>` : ""}
  <div class="vi" data-k="b">${o.btns}</div></div>`,
  steps:[{ t:"show", s:'[data-k="s"]' }, { t:"fx", f:"confetti" }, { t:"show", s:'[data-k="t"]' }, { t:"say", l:"mix", x:o.say }, { t:"show", s:'[data-k="m"], [data-k="l"]' }, { t:"show", s:'[data-k="b"]' }, { t:"done" }],
  bind:o.bind });

/* ---------- Dars videosi ---------- */
function vHead(ch, bg, n, t, say){
  return { ch, bg, html:`<div class="v-h"><div class="n vi" data-k="n">${n}</div><div class="t vi" data-k="t">${esc(t)}</div><div class="ln" data-k="l"></div></div>`,
    steps:[{ t:"show", s:'[data-k="n"]' }, { t:"show", s:'[data-k="t"], [data-k="l"]', ms:600 }, { t:"say", l:"uz", x:say }] };
}
function vQuizScene(q, a, o, k, n, ch, sayQ){
  const opts = shuffle([a, ...o]);
  return { ch: ch || "✅ Mini-test", bg:4, html:`<div class="v-q"><div class="center"><span class="qbadge">Savol ${k + 1}/${n}</span></div><div class="qq vi" data-k="q">${esc(q)}</div>
      ${opts.map((x, j) => `<button class="qo vi" data-k="o${j}" data-a="${x === a ? 1 : 0}">${esc(x)}</button>`).join("")}</div>`,
    steps:[{ t:"show", s:'[data-k="q"]' }, sayQ ? { t:"say", l:"ru", x:sayQ } : { t:"say", l:"mix", x:q.replace(/[«»_]/g, "") }, ...opts.map((_, j) => ({ t:"show", s:`[data-k="o${j}"]`, ms:180 })), { t:"quiz", a }] };
}
/* Soʻzning maʼnosi: lugʻatdan yoki feʼl jadvalidan */
let vGlossMap = null;
function vGloss(w){
  if (!vGlossMap) { vGlossMap = new Map();
    VOCAB.forEach(v => { const k = v.ru.toLowerCase().replace(/\u0301/g, ""); if (!k.includes(" ") && !vGlossMap.has(k)) vGlossMap.set(k, v.uz); });
    (typeof VERBS !== "undefined" ? VERBS : []).forEach(v => { try { const inf = String(v[0]).toLowerCase(), uz = String(v[1]); vGlossMap.set(inf, uz); String(v[2] || "").split("|").forEach(f => f && !vGlossMap.has(f.toLowerCase()) && vGlossMap.set(f.toLowerCase(), uz)); } catch(e) {} });
    Object.entries(VGL).forEach(([k, v]) => vGlossMap.set(k, v));
  }
  const c = clean(w).toLowerCase(); if (!c) return "";
  if (vGlossMap.has(c)) return vGlossMap.get(c);
  for (const cut of [1, 2, 3]) { if (c.length - cut < 3) break; const st = c.slice(0, -cut); for (const end of ["", "а", "ь", "ть", "й", "я", "о"]) if (vGlossMap.has(st + end)) return vGlossMap.get(st + end) + " (shakl)"; }
  return "";
}
const VGL = { "я":"men","ты":"sen","он":"u (erkak)","она":"u (ayol)","оно":"u (narsa)","мы":"biz","вы":"siz","они":"ular","меня":"meni / menda","тебя":"seni","его":"uni / uning","её":"uni / uning (ayol)","нас":"bizni","вас":"sizni","их":"ularni / ularning","мне":"menga","тебе":"senga","ему":"unga","ей":"unga (ayol)","нам":"bizga","вам":"sizga","им":"ularga",
 "в":"…da / …ga","на":"ustida / …ga","с":"bilan / …dan","к":"…ga (tomon)","у":"…da (yonida)","о":"haqida","об":"haqida","из":"…dan (ichidan)","от":"…dan","до":"…gacha","для":"uchun","без":"…siz","по":"boʻylab / boʻyicha","за":"orqasida / uchun","под":"tagida","над":"ustida","перед":"oldida","через":"orqali / …dan keyin","после":"keyin","при":"…da (huzurida)",
 "и":"va","а":"esa / va","но":"lekin","или":"yoki","что":"nima / …ki","как":"qanday / kabi","где":"qayerda","куда":"qayerga","когда":"qachon","почему":"nega","кто":"kim","это":"bu","этот":"bu","эта":"bu","эти":"bular","тот":"u / oʻsha","не":"emas / -ma","ни":"hech","да":"ha","нет":"yoʻq","уже":"allaqachon","ещё":"yana / hali","очень":"juda","тоже":"ham","только":"faqat","даже":"hatto","бы":"…ar edi (shart)","ли":"…mi (savol)","же":"axir / -ku","вот":"mana","всё":"hammasi","все":"hamma","мой":"mening","моя":"mening","моё":"mening","мои":"mening","твой":"sening","твоя":"sening","наш":"bizning","ваш":"sizning","свой":"oʻzining","свою":"oʻzining","своей":"oʻzining","чтобы":"…ish uchun","потому":"shuning","если":"agar","хотя":"…sa ham","который":"…gan (qaysiki)","которая":"…gan (qaysiki)","которое":"…gan (qaysiki)","которые":"…gan (qaysiki)","есть":"bor","был":"edi","была":"edi","было":"edi","были":"edi","буду":"boʻlaman","будет":"boʻladi","будем":"boʻlamiz","можно":"mumkin","нельзя":"mumkin emas","нужно":"kerak","надо":"kerak","сегодня":"bugun","завтра":"ertaga","вчера":"kecha","здесь":"bu yerda","там":"u yerda","сейчас":"hozir","потом":"keyin","всегда":"doim","никогда":"hech qachon","пожалуйста":"iltimos","спасибо":"rahmat" };
function lessonScenes(i){
  const l = LESSONS[i], lv = LESSON_LV[i], sc = [];
  const tmp = document.createElement("div"); tmp.innerHTML = l.body; vTag(tmp);
  const heads = [...tmp.querySelectorAll("h3")].map(vTxt);
  const plan = (heads.length ? heads : ["Qoida", "Misollar"]).slice(0, 5);
  sc.push({ ch:"🎬 Kirish", bg:0, html:`<div class="v-intro"><div class="v-ic vi" data-k="i">${l.i}</div><div class="v-lv vi" data-k="v">${lv} · ${ORDER.indexOf(i) + 1}-dars</div>
    <h2 class="v-t vi" data-k="t">${esc(l.t)}</h2><div class="v-s vi" data-k="s">${esc(l.s)}</div>
    <ul class="v-plan">${plan.map((h, k) => `<li class="vi" data-k="p${k}">${k + 1}. ${esc(h)}</li>`).join("")}<li class="vi" data-k="px">${plan.length + 1}. Misollar · tahlil · tarjima mashqi · test</li></ul></div>`,
    steps:[{ t:"show", s:'[data-k="i"], [data-k="v"]' }, { t:"show", s:'[data-k="t"]' }, { t:"say", l:"ru", x:"Здравствуйте! Начинаем урок." }, { t:"say", l:"mix", x:`Assalomu alaykum! Bugungi video darsimiz mavzusi: ${l.t}.` }, { t:"show", s:'[data-k="s"]' }, { t:"say", l:"mix", x:l.s },
      ...plan.map((_, k) => ({ t:"show", s:`[data-k="p${k}"]`, ms:260 })), { t:"show", s:'[data-k="px"]' }, { t:"say", l:"uz", x:"Darsni diqqat bilan koʻring, keyin oʻzingizni sinab koʻrasiz. Boshladik!" }] });
  let ch = "📘 Qoida", bg = 1, sec = 0, pbuf = [];
  const pushCard = nodes => {
    const box = document.createElement("div"); nodes.forEach(n => box.appendChild(n.cloneNode(true)));
    const len = vTxt(box).length; if (!len) return;
    const steps = [{ t:"show", s:'[data-k="c"]' }]; vNarr(box, steps);
    sc.push({ ch, bg, html:`<div class="v-card vi ${len > 260 ? "v-sm" : ""}" data-k="c">${box.innerHTML}</div>`, steps });
  };
  const flushP = () => { if (pbuf.length) { pushCard(pbuf); pbuf = []; } };
  [...tmp.childNodes].forEach(n => {
    if (n.nodeType === 3) { if (n.textContent.trim()) pbuf.push(n); return; }
    if (n.nodeType !== 1) return;
    const tag = n.tagName;
    if (tag === "H3") { flushP(); sec++; ch = `${sec}. ${vTxt(n)}`; bg = 1 + sec % 4;
      sc.push({ ch, bg, html:`<div class="v-h"><div class="n vi" data-k="n">${sec}-QISM</div><div class="t vi" data-k="t">${n.innerHTML}</div><div class="ln" data-k="l"></div></div>`,
        steps:[{ t:"show", s:'[data-k="n"]' }, { t:"show", s:'[data-k="t"], [data-k="l"]', ms:600 }, { t:"say", l:"mix", x:vTxt(n) }] }); return; }
    if (tag === "P") { flushP(); pushCard([n]); return; }
    if (tag === "TABLE") { flushP();
      const rows = [...n.querySelectorAll("tr")], head = rows[0] && rows[0].querySelector("th") ? rows.shift() : null;
      for (let s = 0; s < rows.length; s += 4) {
        const chunk = rows.slice(s, s + 4), steps = [];
        const html = `<table class="v-tb">${head ? head.outerHTML : ""}${chunk.map((r, k) => `<tr class="vi" data-k="r${k}">${r.innerHTML}</tr>`).join("")}</table>`;
        if (head && !s) steps.push({ t:"say", l:"mix", x:[...head.children].map(vTxt).join(", ") });
        chunk.forEach((r, k) => { steps.push({ t:"show", s:`[data-k="r${k}"]`, ms:300 });
          [...r.children].forEach(c => { const x = vTxt(c); if (!x || !/[A-Za-zА-Яа-яЁё0-9]/.test(x)) return; steps.push({ t:"say", l:CYR.test(x) && !LAT.test(x) ? "ru" : "mix", x, hl:`[data-n="${c.dataset.n}"]` }); }); });
        sc.push({ ch, bg, html, steps });
      }
      return; }
    if (tag === "DIV" || tag === "UL" || tag === "OL") { flushP();
      const kind = n.classList.contains("warn") ? "warn" : n.classList.contains("tip") ? "tip" : "rule";
      const icon = kind === "warn" ? "⚠️" : kind === "tip" ? "💡" : "📌";
      const parts = tag === "DIV" ? n.innerHTML.split(/<br\s*\/?>/i) : [...n.children].map(li => li.innerHTML);
      const steps = [{ t:"show", s:'[data-k="b"]' }];
      const html = `<div class="v-box ${kind} vi" data-k="b"><div class="bi">${icon}</div>${parts.map((p, k) => `<div class="ln vi" data-k="l${k}">${p}</div>`).join("")}</div>`;
      parts.forEach((p, k) => { const d = document.createElement("div"); d.innerHTML = p; steps.push({ t:"show", s:`[data-k="l${k}"]`, ms:250 }); vNarr(d, steps); });
      sc.push({ ch, bg, html, steps }); return; }
    pbuf.push(n);
  });
  flushP();
  /* Misollar — barchasi */
  const exs = l.ex;
  sc.push(vHead("🗣 Misollar", 3, "AMALIYOT", "Misollar bilan mustahkamlaymiz", "Endi qoidani misollarda koʻramiz. Har bir gapni tinglang, tarjimasini koʻring va takrorlang."));
  exs.forEach(([r, u], k) => {
    const ws = r.split(" ");
    const steps = [{ t:"words" }, { t:"say", l:"ru", x:r, kar:1 }, { t:"show", s:'[data-k="tr"]', ms:200 }, { t:"show", s:'[data-k="u"]' }, { t:"say", l:"uz", x:u, cap:u }, { t:"say", l:"ru", x:r, slow:1, kar:1 }, { t:"rep", x:r }];
    sc.push({ ch:"🗣 Misollar", bg:3, html:`<div class="v-ex"><div class="muted small" style="color:rgba(255,255,255,.6);margin-bottom:8px">Misol ${k + 1}/${exs.length}</div>
      <div class="v-ru">${ws.map(w => `<span class="vw">${esc(w)}</span>`).join(" ")}</div>
      <div class="v-tr2 vi" data-k="tr">[${esc(tr(r))}]</div><div class="v-uz vi" data-k="u">${esc(u)}</div></div>`, steps });
  });
  /* Soʻzma-soʻz tahlil */
  const an = exs.filter(e => { const n = e[0].split(" ").length; return n >= 3 && n <= 9; }).slice(0, 5);
  if (an.length) {
    sc.push(vHead("🔍 Soʻzma-soʻz tahlil", 2, "TAHLIL", "Gapni soʻzma-soʻz koʻramiz", "Endi gaplarni soʻzma-soʻz tahlil qilamiz. Har bir soʻzning maʼnosi va shakliga eʼtibor bering."));
    an.forEach(([r, u], k) => {
      const ws = r.split(" ");
      const gl = ws.map(w => vGloss(w));
      sc.push({ ch:"🔍 Soʻzma-soʻz tahlil", bg:2, html:`<div class="v-ex"><div class="muted small" style="color:rgba(255,255,255,.6);margin-bottom:8px">Tahlil ${k + 1}/${an.length}</div>
        <div class="v-ru">${ws.map(w => `<span class="vw">${esc(w)}</span>`).join(" ")}</div>
        <div class="v-gl">${ws.map((w, j) => `<div class="vi" data-k="g${j}"><b>${esc(clean(w))}</b><small>${esc(gl[j] || "—")}</small></div>`).join("")}</div>
        <div class="v-uz vi" data-k="u">${esc(u)}</div></div>`,
        steps:[{ t:"words" }, { t:"say", l:"ru", x:r, kar:1 }, ...ws.flatMap((w, j) => [{ t:"show", s:`[data-k="g${j}"]`, ms:150 }, { t:"say", l:"ru", x:clean(w), slow:1, hl:`.vw:nth-child(${j + 1})` }, ...(gl[j] ? [{ t:"say", l:"uz", x:gl[j], cap:`${clean(w)} — ${gl[j]}` }] : [])]),
          { t:"show", s:'[data-k="u"]' }, { t:"say", l:"uz", x:"Butun gap: " + u, cap:u }, { t:"say", l:"ru", x:r, kar:1 }] });
    });
  }
  /* Tarjima mashqi: oʻzbekchadan ruschaga */
  const trx = shuffle(exs.filter(e => e[0].split(" ").length <= 9)).slice(0, 6);
  if (trx.length) {
    sc.push(vHead("🧩 Tarjima mashqi", 5, "OʻZINGIZ AYTING", "Oʻzbekchadan ruschaga", "Endi oʻzbekcha gapni koʻrasiz. Pauza paytida uni ruschaga tarjima qilib, ovoz chiqarib ayting. Soʻng toʻgʻri javobni eshitasiz."));
    trx.forEach(([r, u], k) => sc.push({ ch:"🧩 Tarjima mashqi", bg:5, html:`<div class="v-ex"><div class="muted small" style="color:rgba(255,255,255,.6);margin-bottom:8px">Mashq ${k + 1}/${trx.length}</div>
      <div class="v-uz" style="font-size:22px;opacity:1">🇺🇿 ${esc(u)}</div><div class="v-ru vi" data-k="r" style="margin-top:14px">${esc(r)}</div><div class="v-tr2 vi" data-k="tr">[${esc(tr(r))}]</div></div>`,
      steps:[{ t:"say", l:"uz", x:u, cap:u }, { t:"rep", x:"🇺🇿 " + u }, { t:"show", s:'[data-k="r"]' }, { t:"show", s:'[data-k="tr"]', ms:150 }, { t:"say", l:"ru", x:r }, { t:"say", l:"ru", x:r, slow:1 }, { t:"wait", ms:400 }] }));
  }
  /* Tezkor takrorlash */
  const rv = exs.slice(0, 12);
  sc.push({ ch:"🎧 Tezkor takrorlash", bg:4, html:`<div class="v-card v-sm vi" data-k="c" style="font-size:15px;text-align:left">${rv.map(([r, u], k) => `<div style="margin:5px 0"><span class="ru" data-n="rv${k}" style="color:#fff;font-weight:700">${esc(r)}</span> <span style="opacity:.6;font-size:13px">— ${esc(u)}</span></div>`).join("")}</div>`,
    steps:[{ t:"show", s:'[data-k="c"]' }, { t:"say", l:"uz", x:"Endi barcha misollarni ketma-ket tinglaymiz. Diktor bilan birga pichirlab takrorlang." }, ...rv.map(([r], k) => ({ t:"say", l:"ru", x:r, hl:`[data-n="rv${k}"]` }))] });
  /* Xulosa */
  sc.push({ ch:"📝 Xulosa", bg:0, html:`<div class="v-intro"><div class="v-ic vi" data-k="i">📝</div><h2 class="v-t vi" data-k="t">Xulosa</h2>
    <ul class="v-plan">${plan.map((h, k) => `<li class="vi" data-k="p${k}">✓ ${esc(h)}</li>`).join("")}<li class="vi" data-k="px">✓ ${exs.length} ta misol, ${an.length} ta tahlil, ${trx.length} ta tarjima mashqi</li></ul></div>`,
    steps:[{ t:"show", s:'[data-k="i"], [data-k="t"]' }, { t:"say", l:"uz", x:"Keling, bugungi darsni xulosa qilamiz. Biz quyidagilarni oʻrgandik:" },
      ...plan.flatMap((h, k) => [{ t:"show", s:`[data-k="p${k}"]`, ms:200 }, { t:"say", l:"mix", x:h }]), { t:"show", s:'[data-k="px"]' }, { t:"say", l:"uz", x:"Endi bilimingizni testda sinab koʻramiz." }] });
  /* Mini-test — barcha savollar */
  const qs = l.q.slice(0, 10);
  qs.forEach(([q, a, ...o], k) => sc.push(vQuizScene(q, a, o, k, qs.length)));
  const pos = ORDER.indexOf(i), nx = ORDER[pos + 1];
  sc.push(vEnd({ msg:`<b>${esc(l.t)}</b> mavzusini koʻrib chiqdingiz.`, list:plan, say:"Barakalla! Video dars tugadi. Endi mustahkamlash testini ishlang yoki keyingi videoga oʻting.",
    btns:`<button class="bt pri" data-x="test">✍️ Mustahkamlash testi</button>${nx !== undefined ? `<button class="bt" data-x="next">▶ Keyingi video: ${esc(LESSONS[nx].t)}</button>` : ""}<button class="bt" data-x="again">🔁 Qayta koʻrish</button>`,
    bind: el => el.querySelectorAll("[data-x]").forEach(b => b.onclick = e => { e.stopPropagation(); const x = b.dataset.x; vPause();
      if (x === "again") return vGo(0);
      if (x === "next") return videoLesson(nx, VP.back);
      openLesson(i, VP.back); setTimeout(() => { const q = $("#lq"); if (q) q.click(); }, 50); }) }));
  return sc;
}
function videoLesson(i, back){
  const l = LESSONS[i];
  videoPlayer(lessonScenes(i), { key:"l" + i, title:l.t, back: back || videoHub });
}

/* ---------- Suhbat videosi ---------- */
function dialogScenes(i){
  const d = DIALOGS[i], sc = [], av = ["🧑‍💼", "🙋"];
  sc.push({ ch:"🎬 Kirish", bg:2, html:`<div class="v-intro"><div class="v-ic vi" data-k="i">${d.i}</div><div class="v-lv vi" data-k="v">${d.lv} · Video suhbat</div>
    <h2 class="v-t vi" data-k="t">${esc(d.t)}</h2><div class="v-avs vi" data-k="a"><div>${av[0]}<small>${esc(d.roles[0])}</small></div><div>${av[1]}<small>${esc(d.roles[1])}</small></div></div></div>`,
    steps:[{ t:"show", s:'[data-k="i"], [data-k="v"]' }, { t:"show", s:'[data-k="t"]' }, { t:"say", l:"mix", x:`Video suhbat: ${d.t}.` }, { t:"show", s:'[data-k="a"]' }, { t:"say", l:"uz", x:"Avval suhbatni tinglaymiz, soʻng oʻzingiz gapirasiz." }] });
  d.l.forEach(([w, r, u], k) => {
    const prev = d.l.slice(Math.max(0, k - 2), k);
    sc.push({ ch:"👂 Tinglash", bg:2, html:`<div class="v-dl">${prev.map(([pw, pr]) => `<div class="v-bub ${pw === 1 ? "me" : "you"} old"><div class="who">${esc(d.roles[pw])}</div><div class="r">${esc(pr)}</div></div>`).join("")}
      <div class="v-bub ${w === 1 ? "me" : "you"} vi" data-k="b"><div class="who">${av[w]} ${esc(d.roles[w])}</div><div class="r v-ru" style="font-size:20px">${r.split(" ").map(x => `<span class="vw in">${esc(x)}</span>`).join(" ")}</div><div class="u vi" data-k="u">${esc(u)}</div></div></div>`,
      steps:[{ t:"show", s:'[data-k="b"]' }, { t:"say", l:"ru", x:r, pitch:w ? 1.12 : 0.88, kar:1 }, { t:"show", s:'[data-k="u"]' }, { t:"say", l:"uz", x:u, cap:u }] });
  });
  const me = d.l.map((x, k) => [x, k]).filter(([x]) => x[0] === 1);
  sc.push({ ch:"🎭 Endi siz gapirasiz", bg:5, html:`<div class="v-h"><div class="n vi" data-k="n">SIZNING NAVBATINGIZ</div><div class="t vi" data-k="t">🎭 Siz — ${esc(d.roles[1])}</div><div class="ln" data-k="l"></div></div>`,
    steps:[{ t:"show", s:'[data-k="n"]' }, { t:"show", s:'[data-k="t"], [data-k="l"]', ms:600 }, { t:"say", l:"uz", x:"Endi siz gapirasiz. Oʻzbekcha maʼnoni koʻrib, ruschasini ovoz chiqarib ayting." }] });
  me.forEach(([[, r, u], k]) => {
    const p = d.l[k - 1];
    sc.push({ ch:"🎭 Endi siz gapirasiz", bg:5, html:`<div class="v-dl">${p ? `<div class="v-bub you vi" data-k="p"><div class="who">${av[0]} ${esc(d.roles[0])}</div><div class="r">${esc(p[1])}</div></div>` : ""}
      <div class="v-bub me vi" data-k="b"><div class="who">${av[1]} Siz</div><div class="u" style="font-size:17px;opacity:1">🇺🇿 ${esc(u)}</div><div class="r vi" data-k="r" style="margin-top:6px">${esc(r)}</div></div></div>`,
      steps:[...(p ? [{ t:"show", s:'[data-k="p"]' }, { t:"say", l:"ru", x:p[1], pitch:0.88 }] : []), { t:"show", s:'[data-k="b"]' }, { t:"rep", x:"🇺🇿 " + u }, { t:"show", s:'[data-k="r"]' }, { t:"say", l:"ru", x:r, pitch:1.12 }, { t:"wait", ms:500 }] });
  });
  /* Muhim iboralar: har bir replika sekin + takrorlash */
  sc.push(vHead("🔑 Muhim iboralar", 3, "IBORALAR", "Har bir replikani sekin takrorlaymiz", "Endi suhbatdagi har bir iborani sekin tinglab, ortimdan takrorlang."));
  d.l.forEach(([w, r, u], k) => sc.push({ ch:"🔑 Muhim iboralar", bg:3, html:`<div class="v-ex"><div class="muted small" style="color:rgba(255,255,255,.6);margin-bottom:8px">${esc(d.roles[w])} · ${k + 1}/${d.l.length}</div>
    <div class="v-ru">${r.split(" ").map(x => `<span class="vw">${esc(x)}</span>`).join(" ")}</div><div class="v-tr2 vi" data-k="tr">[${esc(tr(r))}]</div><div class="v-uz vi" data-k="u">${esc(u)}</div></div>`,
    steps:[{ t:"words" }, { t:"show", s:'[data-k="u"]' }, { t:"say", l:"ru", x:r, slow:1, kar:1 }, { t:"show", s:'[data-k="tr"]', ms:150 }, { t:"rep", x:r }, { t:"say", l:"ru", x:r, kar:1 }] }));
  /* Tarjimasiz toʻliq tinglash */
  sc.push({ ch:"🎧 Tarjimasiz tinglash", bg:5, html:`<div class="v-dl">${d.l.map(([w, r], k) => `<div class="v-bub ${w === 1 ? "me" : "you"}"><div class="who">${av[w]} ${esc(d.roles[w])}</div><div class="r" data-n="dl${k}">${esc(r)}</div></div>`).join("")}</div>`,
    steps:[{ t:"say", l:"uz", x:"Endi suhbatni tarjimasiz, tabiiy tezlikda tinglang. Hammasini tushunyapsizmi?" }, ...d.l.map(([w, r], k) => ({ t:"say", l:"ru", x:r, pitch:w ? 1.12 : 0.88, hl:`[data-n="dl${k}"]` }))] });
  /* Video-test: keyingi replikani toping */
  const dq = shuffle(d.l.slice(0, -1).map((x, k) => k)).slice(0, 5);
  dq.forEach((k, n) => { const q = d.l[k], a = d.l[k + 1][1]; const o = pick(uniq(d.l.filter((_, j) => j !== k + 1 && j !== k).map(x => x[1])).filter(x => x !== a), 2);
    sc.push(vQuizScene(`${d.roles[q[0]]}: «${q[1]}» — javob qaysi?`, a, o, n, dq.length, "✅ Suhbat testi", q[1])); });
  sc.push(vEnd({ msg:`«${esc(d.t)}» suhbatini oʻzlashtirdingiz.`, say:"Ajoyib! Endi bu suhbatni rolda oʻynab mustahkamlang.",
    btns:`<button class="bt pri" data-x="role">🎤 Rolda gapirish</button><button class="bt" data-x="again">🔁 Qayta koʻrish</button>`,
    bind: el => el.querySelectorAll("[data-x]").forEach(b => b.onclick = e => { e.stopPropagation(); vPause(); if (b.dataset.x === "again") return vGo(0); openDialog(i, { hideTr:false, role:1, said:{} }); }) }));
  return sc;
}
function videoDialog(i, back){ videoPlayer(dialogScenes(i), { key:"d" + i, title:DIALOGS[i].t, back: back || videoHub, teacher:"🎭" }); }

/* ---------- Matn videosi ---------- */
function textScenes(i){
  const t = TEXTS[i], sc = [];
  sc.push({ ch:"🎬 Kirish", bg:1, html:`<div class="v-intro"><div class="v-ic vi" data-k="i">${t.i}</div><div class="v-lv vi" data-k="v">${t.lv} · Video oʻqish</div><h2 class="v-t vi" data-k="t">${esc(t.t)}</h2></div>`,
    steps:[{ t:"show", s:'[data-k="i"], [data-k="v"]' }, { t:"show", s:'[data-k="t"]' }, { t:"say", l:"ru", x:t.t }, { t:"say", l:"uz", x:"Matnni gapma-gap oʻqiymiz. Har bir gapni tinglang va tarjimasiga qarang." }] });
  t.s.forEach(([r, u], k) => {
    sc.push({ ch:"📖 Oʻqish", bg:1 + k % 4, html:`<div class="v-ex">${k ? `<div style="opacity:.35;font-size:15px;margin-bottom:14px">${esc(t.s[k - 1][0])}</div>` : ""}<div class="v-ru" style="font-size:23px">${r.split(" ").map(x => `<span class="vw">${esc(x)}</span>`).join(" ")}</div>
      <div class="v-tr2 vi" data-k="tr">[${esc(tr(r))}]</div><div class="v-uz vi" data-k="u">${esc(u)}</div><div style="margin-top:10px;font-size:12px;opacity:.6">${k + 1}/${t.s.length}</div></div>`,
      steps:[{ t:"words" }, { t:"say", l:"ru", x:r, kar:1 }, { t:"show", s:'[data-k="tr"]', ms:200 }, { t:"show", s:'[data-k="u"]' }, { t:"say", l:"uz", x:u, cap:u }] });
  });
  sc.push({ ch:"🎧 Toʻliq tinglash", bg:5, html:`<div class="v-card v-sm vi" data-k="c" style="font-size:16px">${t.s.map(([r], k) => `<span class="ru" data-n="t${k}" style="color:#fff;font-weight:600">${esc(r)}</span> `).join("")}</div>`,
    steps:[{ t:"show", s:'[data-k="c"]' }, { t:"say", l:"uz", x:"Endi matnni toʻliq, tarjimasiz tinglang." }, ...t.s.map(([r], k) => ({ t:"say", l:"ru", x:r, hl:`[data-n="t${k}"]` }))] });
  /* Diktor bilan takrorlash */
  const tsh = t.s.filter(e => e[0].split(" ").length <= 12);
  sc.push(vHead("🎤 Takrorlash", 3, "SHADOWING", "Diktor ortidan takrorlang", "Endi har bir gapni sekin tinglab, pauzada ovoz chiqarib takrorlang. Bu talaffuz va ravonlik uchun eng samarali mashq."));
  tsh.forEach(([r, u], k) => sc.push({ ch:"🎤 Takrorlash", bg:3, html:`<div class="v-ex"><div class="muted small" style="color:rgba(255,255,255,.6);margin-bottom:8px">${k + 1}/${tsh.length}</div><div class="v-ru">${r.split(" ").map(x => `<span class="vw">${esc(x)}</span>`).join(" ")}</div><div class="v-uz vi" data-k="u">${esc(u)}</div></div>`,
    steps:[{ t:"words" }, { t:"show", s:'[data-k="u"]' }, { t:"say", l:"ru", x:r, slow:1, kar:1 }, { t:"rep", x:r }] }));
  /* Tushunish testi */
  const tq = (t.q || []).slice(0, 8);
  tq.forEach(([q, a, ...o], k) => sc.push(vQuizScene(q, a, o, k, tq.length, "✅ Tushunish testi")));
  sc.push(vEnd({ msg:`«${esc(t.t)}» matnini oʻqidingiz.`, say:"Zoʻr! Endi matn boʻyicha savollarga javob bering.",
    btns:`<button class="bt pri" data-x="q">❓ Savollarga javob berish</button><button class="bt" data-x="again">🔁 Qayta koʻrish</button>`,
    bind: el => el.querySelectorAll("[data-x]").forEach(b => b.onclick = e => { e.stopPropagation(); vPause(); if (b.dataset.x === "again") return vGo(0); openText(i); setTimeout(() => { const q = $("#tq"); if (q) q.click(); }, 50); }) }));
  return sc;
}
function videoText(i, back){ videoPlayer(textScenes(i), { key:"t" + i, title:TEXTS[i].t, back: back || videoHub, teacher:"📖" }); }

/* ---------- Alifbo videosi ---------- */
function abcScenes(){
  const sc = [], tag = { same:"✅ Lotin harfi bilan bir xil", new:"🆕 Yangi harf", false:"⚠️ Aldamchi harf!" };
  sc.push({ ch:"🎬 Kirish", bg:0, html:`<div class="v-intro"><div class="v-ic vi" data-k="i">🔤</div><h2 class="v-t vi" data-k="t">Rus alifbosi — 33 harf</h2><div class="v-s vi" data-k="s">Har bir harf: talaffuzi, misol soʻz va tarjimasi</div></div>`,
    steps:[{ t:"show", s:'[data-k="i"]' }, { t:"show", s:'[data-k="t"]' }, { t:"say", l:"uz", x:"Rus alifbosida 33 ta harf bor. Ularning bir qismi lotin harflariga oʻxshaydi, bir qismi yangi, ayrimlari esa aldamchi. Keling, birma-bir koʻrib chiqamiz." }, { t:"show", s:'[data-k="s"]' }] });
  ABC.forEach(([L, snd, w, uz, ty], k) => {
    const ch = k < 11 ? "🔤 А — Ж" : k < 22 ? "🔤 З — Т" : "🔤 У — Я";
    sc.push({ ch, bg:k % 6, html:`<div class="v-let"><div class="L">${L}</div><div class="tag ${ty} vi" data-k="g">${tag[ty] || ""}</div>
      <div class="vi" data-k="s" style="font-size:18px">Talaffuzi: <b>[${esc(snd)}]</b></div><div class="w vi" data-k="w" style="margin-top:12px">${esc(w)}</div><div class="v-uz vi" data-k="u">${esc(uz)}</div></div>`,
      steps:[{ t:"wait", ms:500 }, { t:"say", l:"ru", x:L.split(" ")[1] }, { t:"show", s:'[data-k="g"]' }, { t:"show", s:'[data-k="s"]' }, { t:"say", l:"uz", x:`Talaffuzi: ${snd}`, cap:`Talaffuzi: [${snd}]` }, { t:"show", s:'[data-k="w"]' }, { t:"say", l:"ru", x:w }, { t:"show", s:'[data-k="u"]' }, { t:"say", l:"ru", x:w, slow:1 }] });
  });
  /* Alifbo testi */
  const aq = shuffle(ABC.filter(x => x[2] && x[2].length < 14)).slice(0, 10);
  sc.push(vHead("✅ Alifbo testi", 4, "TEST", "Harfni taniysizmi?", "Endi oʻzingizni sinab koʻring. Soʻzni eshiting va uning maʼnosini tanlang."));
  aq.forEach((x, k) => { const o = pick(ABC.filter(y => y !== x && y[3] !== x[3]).map(y => y[3]), 2); sc.push(vQuizScene(`🔊 ${x[2]} — maʼnosi?`, x[3], o, k, aq.length, "✅ Alifbo testi", x[2])); });
  /* Aldamchi harflar takrori */
  const fl = ABC.filter(x => x[4] === "false");
  if (fl.length) sc.push({ ch:"⚠️ Aldamchi harflar", bg:2, html:`<div class="v-card vi" data-k="c" style="font-size:20px;text-align:center">${fl.map((x, k) => `<div class="vi" data-k="f${k}" style="margin:6px 0"><b style="font-size:28px">${esc(x[0])}</b> — [${esc(x[1])}] · <span class="ru">${esc(x[2])}</span></div>`).join("")}</div>`,
    steps:[{ t:"show", s:'[data-k="c"]' }, { t:"say", l:"uz", x:"Eslab qoling: bu harflar lotin harflariga oʻxshaydi, lekin boshqacha oʻqiladi." }, ...fl.flatMap((x, k) => [{ t:"show", s:`[data-k="f${k}"]` }, { t:"say", l:"uz", x:`Talaffuzi: ${x[1]}`, cap:`${x[0]} — [${x[1]}]` }, { t:"say", l:"ru", x:x[2] }])] });
  sc.push(vEnd({ msg:"Rus alifbosining barcha 33 harfini koʻrdingiz!", say:"Barakalla! Endi harflarni mashqda mustahkamlang.",
    btns:`<button class="bt pri" data-x="abc">🔤 Harflar jadvali</button><button class="bt" data-x="again">🔁 Qayta koʻrish</button>`,
    bind: el => el.querySelectorAll("[data-x]").forEach(b => b.onclick = e => { e.stopPropagation(); vPause(); if (b.dataset.x === "again") return vGo(0); abcView(videoHub); }) }));
  return sc;
}
function videoAbc(back){ videoPlayer(abcScenes(), { key:"abc", title:"Rus alifbosi", back: back || videoHub, teacher:"🔤" }); }

/* ============================================================
   🎬 VIDEO KUTUBXONA
   ============================================================ */
let vTab = "l";
const vDurCache = {};
function vDurOf(key, mk){ if (vDurCache[key] == null) { try { vDurCache[key] = vDur(mk()); } catch(e) { vDurCache[key] = 0; } } return vDurCache[key]; }
function videoHub(back){
  back = typeof back === "function" ? back : home;
  S.vid = S.vid || {};
  const all = LESSONS.length + DIALOGS.length + TEXTS.length + LISTEN.length + 1, seen = Object.keys(S.vid).length;
  const nextL = ORDER.find(i => !S.vid["l" + i]);
  const item = (key, ic, t, sub, dur) => `<button class="item" data-v="${key}"><div class="ico">${S.vid[key] ? "✅" : ic}</div><div class="grow"><div class="t">${esc(t)}</div><div class="s">${sub}${dur ? ` · ⏱ ${fmtT(dur)}` : ""}</div></div><span style="font-size:20px">▶</span></button>`;
  let list = "";
  if (vTab === "l") list = ["A1","A2","B1","B2","C1"].map(lv => { const ids = ORDER.filter(i => LESSON_LV[i] === lv); if (!ids.length) return ""; const [ic, nm] = LEVEL_INFO[lv];
    return `<div class="sec-t">${ic} ${esc(nm)} · ${ids.filter(i => S.vid["l" + i]).length}/${ids.length}</div>` + ids.map(i => item("l" + i, LESSONS[i].i, LESSONS[i].t, esc(LESSONS[i].s), vDurOf("l" + i, () => lessonScenes(i)))).join(""); }).join("");
  if (vTab === "d") list = DIALOGS.map((d, i) => item("d" + i, d.i, d.t, `${d.lv} · ${d.l.length} replika`, vDurOf("d" + i, () => dialogScenes(i)))).join("");
  if (vTab === "t") list = TEXTS.map((t, i) => item("t" + i, t.i, t.t, `${t.lv} · ${t.s.length} gap`, vDurOf("t" + i, () => textScenes(i)))).join("");
  if (vTab === "s") list = LISTEN.map((x, i) => item("s" + i, x.i, x.t, `${x.lv} · ${esc(x.kind)} · ${x.sp.length} ovoz`, vDurOf("s" + i, () => listenScenes(i)))).join("");
  if (vTab === "a") list = item("abc", "🔤", "Rus alifbosi — 33 harf", "Har bir harf alohida: talaffuz, soʻz, tarjima", vDurOf("abc", abcScenes));
  page("🎬 Video darslar", `
  <div class="vhero"><div class="big">🎬</div><h2>Video darsliklar</h2><p>Har bir mavzu — animatsiya, ovoz, subtitr, misollar va mini-test bilan. Internetsiz ishlaydi.</p>
    <div class="pb"><i style="width:${seen / all * 100}%"></i></div><div class="small" style="margin-top:6px">Koʻrildi: ${seen} / ${all}</div></div>
  ${nextL !== undefined ? `<button class="vbtn" id="vgo"><div class="pl">▶</div><div class="grow"><small>Keyingi video dars</small><b>${esc(LESSONS[nextL].i + " " + LESSONS[nextL].t)}</b></div></button>` : ""}
  <div class="seg" id="vtab"><button class="${vTab === "l" ? "on" : ""}" data-t="l">📘 Darslar</button><button class="${vTab === "d" ? "on" : ""}" data-t="d">🎭 Suhbat</button><button class="${vTab === "t" ? "on" : ""}" data-t="t">📖 Matn</button><button class="${vTab === "s" ? "on" : ""}" data-t="s">🎧 Jonli</button><button class="${vTab === "a" ? "on" : ""}" data-t="a">🔤 Alifbo</button></div>
  <div class="vlist">${list}</div>`, back);
  const g = $("#vgo"); if (g) g.onclick = () => videoLesson(nextL, () => videoHub(back));
  $("#vtab").onclick = e => { const b = e.target.closest("[data-t]"); if (!b) return; vTab = b.dataset.t; videoHub(back); };
  $$("[data-v]").forEach(b => b.onclick = () => { const k = b.dataset.v, n = +k.slice(1), bk = () => videoHub(back);
    if (k === "abc") return videoAbc(bk);
    if (k[0] === "l") return videoLesson(n, bk);
    if (k[0] === "d") return videoDialog(n, bk);
    if (k[0] === "s") return videoListen(n, bk);
    videoText(n, bk); });
}
const vBtn = (id, sub) => `<button class="vbtn" id="${id}"><div class="pl">▶</div><div class="grow"><b>🎬 Video darsni koʻrish</b><small>${sub}</small></div></button>`;

ACH.push(["vid10","🎬","Kinoman","10 ta video dars koʻrildi", s => Object.keys(s.vid || {}).length >= 10]);
ACH.push(["vid50","🎞","Video ustasi","50 ta video dars koʻrildi", s => Object.keys(s.vid || {}).length >= 50]);
