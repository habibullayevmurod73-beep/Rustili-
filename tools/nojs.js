// Runs inside the rendered page (via Playwright) right before the snapshot is taken.
// Rewrites the live DOM so the static copy keeps working WITHOUT JavaScript
// (iOS Telegram / Quick Look): screen navigation via #anchors + :target,
// buttons/levers/motors via hidden checkboxes and radios + CSS.
// Returns { screens, hdr, hdrG } HTML strings.
module.exports = function () {
  for (let i = 1; i < 10000; i++) { clearInterval(i); clearTimeout(i); }
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let uid = 0;
  // render every screen once so the static copy has all values (render() only updates the visible screen)
  Object.keys(SCR).forEach(k => { nav(k, true); render(); });

  // ---- headers: capture the Gaoda header, then go back to the PCS 7 one
  nav('vac'); const g = document.createElement('div'); g.innerHTML = document.querySelector('#hdr').innerHTML;
  nav('main', true);
  const hdr = document.querySelector('#hdr');

  const navLinks = root => $$('[data-act^="nav:"],[data-act^="navc:"]', root).forEach(el => {
    const id = el.dataset.act.split(':')[1];
    el.insertAdjacentHTML('beforeend', `<a class="njl" href="#s-${id}" aria-label="${id}"></a>`);
  });
  [hdr, g].forEach(r => { navLinks(r); $$('.hbtn.on,.gbar.on', r).forEach(e => e.classList.remove('on')); });
  navLinks(document.querySelector('#screens'));

  // generic toggle inside a .b button
  const toggle = (el, type, name, checked, on, off, bg, extra = '') => {
    const orig = el.innerHTML;
    el.innerHTML = `<span class="njorig">${orig}</span><label class="njl njf"><input type="${type}" ${name ? `name="${name}"` : ''} class="njcb ${extra}" ${checked ? 'checked' : ''}>` +
      (bg ? `<span class="njbg" style="background:${bg}"></span>` : '') + `<span class="njt njon">${on}</span><span class="njt njoff">${off}</span></label>`;
  };

  // Auto / Manual mode buttons
  $$('#screens [data-act^="mode:"]').forEach(el => toggle(el, 'checkbox', '', el.textContent.trim() === 'Auto', 'Auto', 'Manual'));
  // polarity, Flow/Pos., Trend mode
  $$('#screens [data-act="pol"]').forEach(el => { const t = el.textContent.trim(); toggle(el, 'checkbox', '', true, t, t === 'positive' ? 'negative' : 'positive'); });
  $$('#screens [data-act="flowbtn"]').forEach(el => toggle(el, 'checkbox', '', true, 'Flow', 'Pos.'));
  $$('#screens [data-act="trendmode"]').forEach(el => toggle(el, 'checkbox', '', true, 'Real &amp; Previous', 'Real'));
  // radio pairs: Measure/Shut, 启动/停止, 自动/手动
  const pair = (sel, name, bg, isOn) => $$(sel).forEach(el => { const t = el.innerHTML; toggle(el, 'radio', name(el), isOn(el), t, t, bg); el.classList.remove('cy', 'grn'); });
  pair('#s-main [data-act^="rad:"]', () => 'njrad1', '#62e0e4', el => el.dataset.act === 'rad:1');
  pair('#s-sens [data-act^="rad:"]', () => 'njrad2', '#62e0e4', el => el.dataset.act === 'rad:1');
  pair('#s-lsx [data-act^="run:"]', () => 'njrun', '#30e030', el => el.dataset.act === 'run:0');
  $$('#s-lsx [data-act="run:1"] .njcb').forEach(i => i.classList.add('njrunon'));
  pair('#s-lsx [data-act^="am:"]', el => 'njam' + (parseFloat(el.style.top) < 500 ? 0 : 1), '#30e030', el => el.dataset.act === 'am:1');
  // paper type: 4-state cycle
  $$('#bPtype,#bType').forEach(el => {
    const n = 'njpt' + (++uid), fmt = el.id === 'bType' ? k => 'TYPE&nbsp;&nbsp;' + k : k => 'type' + k;
    let h = `<span class="njorig">${el.innerHTML}</span>`;
    for (let k = 1; k <= 4; k++) h += `<input type="radio" name="${n}" id="${n}_${k}" class="njcb njk${k}" ${k === 1 ? 'checked' : ''}>`;
    for (let k = 1; k <= 4; k++) h += `<label for="${n}_${k % 4 + 1}" class="njl njf njpl njpl${k}">${fmt(k)}</label>`;
    el.innerHTML = h;
  });
  // levers (div → label with checkbox / radio)
  $$('#screens .lev').forEach(el => {
    const k = el.dataset.lev, on = el.classList.contains('on'), radio = k === 'pAM' || k === 'pM';
    const lab = document.createElement('label');
    lab.className = el.className.replace(/\bon\b/, ''); lab.setAttribute('style', el.getAttribute('style'));
    lab.innerHTML = `<input type="${radio ? 'radio' : 'checkbox'}" ${radio ? 'name="njp4"' : ''} class="njcb" ${on ? 'checked' : ''}>` + el.innerHTML;
    el.replaceWith(lab);
  });
  // SVG motors / pumps / valve: overlay a label that shows the toggled state
  const ov = (scr, shape, act, color, text, round = true) => {
    const r = shape.getBoundingClientRect(), s = scr.getBoundingClientRect();
    scr.insertAdjacentHTML('beforeend', `<label class="njl njov" style="left:${r.left - s.left}px;top:${r.top - s.top}px;width:${r.width}px;height:${r.height}px"><input type="checkbox" class="njcb"><span class="njdot" style="background:${color};border-radius:${round ? '50%' : '0'}">${text}</span></label>`);
  };
  $$('.screen').forEach(scr => {
    const wasOn = scr.classList.contains('on'); scr.classList.add('on');   // need layout for bounding boxes
    $$('[data-act^="motor:"]', scr).forEach(g2 => ov(scr, g2.querySelector('circle'), '', g2.classList.contains('run') ? '#f4f4f4' : '#55dde6', 'M'));
    $$('[data-act="pumpT"],[data-act="pumpB"]', scr).forEach(g2 => ov(scr, g2.querySelector('circle'), '', '#20c020', '<i>as</i>'));
    const p4 = scr.querySelector('#p4c'); if (p4) ov(scr, p4, '', '#d01818', 'as', false);
    const sol = scr.querySelector('#iSol'); if (sol) ov(scr, sol, '', '#20c020', '', false);
    if (!wasOn) scr.classList.remove('on');
  });
  // freeze current field values into attributes (innerHTML serialises attributes, not live values)
  $$('#screens input:not([type=checkbox]):not([type=radio])').forEach(i => i.setAttribute('value', i.value));
  $$('#screens input[type=checkbox]:not(.njcb)').forEach(i => i.checked ? i.setAttribute('checked', '') : i.removeAttribute('checked'));
  $$('#screens select').forEach(s => [...s.options].forEach(o => o.selected ? o.setAttribute('selected', '') : o.removeAttribute('selected')));
  return { screens: document.querySelector('#screens').innerHTML, hdr: hdr.innerHTML, hdrG: g.innerHTML };
};
