const fs=require('fs'),{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file:///home/user/Rustili-/index.html');
const src=fs.readdirSync('/home/user/Rustili-').filter(f=>/\.(js|html)$/.test(f)).map(f=>fs.readFileSync('/home/user/Rustili-/'+f,'utf8')).join('\n');
const lit=[...src.matchAll(/speak\(([^\n;]*)/g)].flatMap(m=>[...m[1].matchAll(/"([^"]*[а-яё][^"]*)"/gi)].map(x=>x[1])).concat([...src.matchAll(/\bru:\s*"([^"]+)"/g)].map(m=>m[1]),[...src.matchAll(/data-say="([^"$]+)"/g)].map(m=>m[1]));
const r=await p.evaluate(lit=>{const s=new Set(lit);
 const w=x=>{if(typeof x==='string'){if(/^[а-яё]/i.test(x)&&!/[a-zʻ<>{}\/→…]/i.test(x)&&x.length<90)s.add(x)}else if(Array.isArray(x))x.forEach(w);else if(x&&typeof x==='object')Object.values(x).forEach(w)};
 VOCAB.forEach(w);return [...s].map(x=>vaKey(x,'ru'))},lit);
const P=JSON.parse(fs.readFileSync('packs.json'));const all=[...new Set([...r,...Object.values(P).flat().filter(k=>k[0]!=='u'&&k.length>2)])];fs.writeFileSync('words.json',JSON.stringify(all));
const S=new Set(Object.values(P).flat());console.log(all.length,'yangi',all.filter(k=>!S.has(k)).length,all.filter(k=>!S.has(k)).slice(0,25));await b.close()})()
