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
out = out.replace('/*NOJS_SCALE*/', css);

(async () => {
  // 2. snapshot of the rendered Main screen
  const tmp = path.join(root, 'tools/.tmp.html');
  fs.writeFileSync(tmp, out.replace('<!--SNAP_SCREENS-->', '').replace('<!--SNAP_HDR-->', ''));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + tmp); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.waitForTimeout(1500);
  const snap = await p.evaluate(() => ({ s: document.querySelector('#screens').innerHTML, h: document.querySelector('#hdr').innerHTML }));
  await b.close(); fs.unlinkSync(tmp);
  if (errs.length) { console.error('Page errors:', errs); process.exit(1); }
  out = out.replace('<!--SNAP_SCREENS-->', () => snap.s).replace('<!--SNAP_HDR-->', () => snap.h);
  fs.writeFileSync(path.join(root, 'index.html'), out);
  console.log('index.html written,', (out.length / 1024).toFixed(0), 'KB');
})();
