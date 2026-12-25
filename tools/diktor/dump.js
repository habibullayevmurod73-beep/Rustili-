// Har bir video uchun kerakli yozuvlar roʻyxati
const { chromium } = require('playwright'), fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.addInitScript(()=>localStorage.setItem('rustili_v1',JSON.stringify({onb:1,uid:'t',name:'A',xp:5,pathV:3,path:{}})));
await p.goto('file:///home/user/Rustili-/index.html');
const r=await p.evaluate(()=>{const o={};const add=(key,sc)=>{const k=o[key]=new Set();sc.forEach(s=>s.steps.forEach(st=>{const g=st.t==='say'?(st.l==='mix'?vSplit(st.x):[{l:st.l,x:st.x}]):st.t==='quiz'&&CYR.test(st.a)?[{l:'ru',x:st.a.replace(/[«»]/g,'')}]:[];g.forEach(q=>k.add(vaKey(q.x,q.l,st.t==='say'?st.pitch:0)))}))};
LESSONS.forEach((_,i)=>add('l'+i,lessonScenes(i)));DIALOGS.forEach((_,i)=>add('d'+i,dialogScenes(i)));TEXTS.forEach((_,i)=>add('t'+i,textScenes(i)));LISTEN.forEach((_,i)=>add('s'+i,listenScenes(i)));add('abc',abcScenes());
return Object.fromEntries(Object.entries(o).map(([k,v])=>[k,[...v]]))});
fs.writeFileSync('packs.json',JSON.stringify(r));const all=new Set(Object.values(r).flat());const c={};all.forEach(k=>{const t=k[0];c[t]=c[t]||[0,0];c[t][0]++;c[t][1]+=k.length-2});
console.log(Object.keys(r).length,'packs',all.size,'clips',JSON.stringify(c),'per-pack chars',Object.values(r).flat().reduce((a,x)=>a+x.length-2,0));await b.close()})();
