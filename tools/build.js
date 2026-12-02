// Builds index.html from src/index.src.html so it opens everywhere:
//  1. transpiles the inline script down to ES2017 (old Android WebView / old iOS Safari / Telegram in-app viewers)
//  2. embeds a pre-rendered snapshot of the Main screen, so viewers that do not run JavaScript
//     (e.g. iOS Quick Look / Telegram file preview) still show the full interface
//  3. adds CSS-only scaling for those viewers
// Usage:  npm install && node tools/build.js
const fs = require('fs'), path = require('path');
const esbuild = require('esbuild');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'src/index.src.html'), 'utf8');

// 1. transpile
const m = src.match(/<script>([\s\S]*)<\/script>/);
const js = esbuild.transformSync(m[1], { loader: 'js', target: ['es2017', 'chrome58', 'safari11'], charset: 'utf8' }).code;
let out = src.replace(m[0], () => '<script>\n' + js + '</script>');

// 3. CSS scaling without JavaScript (only while <html class="nojs">; the script removes the class)
//    landscape: uniform scale to fit; portrait: rotate 90° and stretch to fill, like the JS version
let css = '.nojs #app{left:0;top:0;transform-origin:0 0}\n';
for (let w = 240; w <= 3840; w += 20) css += `@media (orientation:landscape) and (min-width:${w}px){.nojs #app{transform:scale(${(w / 1600).toFixed(4)})}}\n`;
for (let h = 140; h <= 2160; h += 12) css += `@media (orientation:landscape) and (min-aspect-ratio:16/9) and (min-height:${h}px){.nojs #app{transform:scale(${(h / 900).toFixed(4)})}}\n`;
css += '@media (orientation:portrait){.nojs #rot{position:fixed;left:0;top:0;transform:translateX(100vw) rotate(90deg)}}\n';
for (let h = 200; h <= 3000; h += 10) css += `@media (orientation:portrait) and (min-height:${h}px){.nojs #sx{transform:scale(${(h / 1600).toFixed(4)},1)}}\n`;
for (let w = 200; w <= 2000; w += 6) css += `@media (orientation:portrait) and (min-width:${w}px){.nojs #app{transform:scale(1,${(w / 900).toFixed(4)})}}\n`;
// CSS-only interactivity for the no-JS snapshot (see tools/nojs.js)
const SCREENS = ['main','ctrl','sens','hist','rep','info','flow','steam','vac','lsx'];
css += `#hdrG{display:none}.njl,.njcb{display:none}.njbg{position:absolute;left:0;top:0;right:0;bottom:0;display:none}.njt{position:relative}
.nojs .njl{display:block;position:absolute;left:0;top:0;right:0;bottom:0;z-index:5;cursor:pointer;margin:0}
.nojs .njf{display:flex;align-items:center;justify-content:center}
.nojs .njorig{display:none}
.nojs .njcb:checked~.njoff,.nojs .njcb:not(:checked)~.njon{display:none}
.nojs .njcb:checked+.njbg{display:block}
.nojs .njpl{display:none}
${[1,2,3,4].map(k=>`.nojs .njk${k}:checked~.njpl${k}`).join(',')}{display:flex}
.nojs .lev .k{bottom:2px;top:auto;background:radial-gradient(circle at 35% 30%,#fff 0,#ff9a9a 15%,#e00000 50%,#6a0000)}
.nojs .lev .njcb:checked~.k{top:2px;bottom:auto;background:radial-gradient(circle at 35% 35%,#d8ffd8,#22c822 55%,#086008)}
.nojs .lev.lv2 .k{bottom:18%;top:auto}.nojs .lev.lv2 .njcb:checked~.k{top:18%;bottom:auto}
.nojs .njov{display:block;left:auto;top:auto;right:auto;bottom:auto}
.njdot{display:none;width:100%;height:100%;align-items:center;justify-content:center;font:bold 11px Arial;color:#111;border:1.4px solid #111;box-sizing:border-box}
.nojs .njov .njcb:checked~.njdot{display:flex}
.nojs .screen:target{display:block}
.nojs #screens:has(.screen:target) .screen.on:not(:target){display:none}
.nojs #rot:has(#s-vac:target,#s-lsx:target) #hdr{display:none}
.nojs #rot:has(#s-vac:target,#s-lsx:target) #hdrG{display:block}
.nojs #rot:not(:has(.screen:target)) #nav-main{background:#5edce2}
${SCREENS.slice(0,8).map(k=>`.nojs #rot:has(#s-${k}:target) #nav-${k}{background:#5edce2}`).join('\n')}
${['vac','lsx'].map(k=>`.nojs #rot:has(#s-${k}:target) #gnav-${k}{background:linear-gradient(90deg,#4ccfe0 0,#7fdbe8 45%,#b9e6ec 85%,#cfe6ea 100%)}`).join('\n')}
.nojs #s-lsx:has(.njrunon:checked) .pipe{stroke-dasharray:9 5;animation:fl .8s linear infinite}
`;
out = out.replace('/*NOJS_SCALE*/', css);

(async () => {
  // 2. snapshot of the rendered Main screen
  const tmp = path.join(root, 'tools/.tmp.html');
  fs.writeFileSync(tmp, out.replace('<!--SNAP_SCREENS-->', '').replace('<!--SNAP_HDR-->', '').replace('<!--SNAP_HDRG-->', ''));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + tmp); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.waitForTimeout(1500);
  const snap = await p.evaluate(require('./nojs.js'));
  await b.close(); fs.unlinkSync(tmp);
  if (errs.length) { console.error('Page errors:', errs); process.exit(1); }
  out = out.replace('<!--SNAP_SCREENS-->', () => snap.screens).replace('<!--SNAP_HDR-->', () => snap.hdr).replace('<!--SNAP_HDRG-->', () => snap.hdrG);
  fs.writeFileSync(path.join(root, 'index.html'), out);
  console.log('index.html written,', (out.length / 1024).toFixed(0), 'KB');
})();
