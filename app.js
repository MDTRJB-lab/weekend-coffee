{
const $ = (s) => document.querySelector(s);
const view = $('#view');
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('wc.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('wc.' + k, JSON.stringify(v)); } catch (e) {} }
};
const ICON = {
  back: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  go: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/></svg>',
  reset: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/></svg>',
  skip: '<svg viewBox="0 0 24 24"><path d="M6 5l9 7-9 7z"/><path d="M18 5v14"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24"><path d="M4 7h11l-3-3M20 17H9l3 3"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
  press: '<svg class="art" viewBox="0 0 70 96" fill="none" stroke="#c8894f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="22" y="4" width="26" height="8" rx="2"/><line x1="35" y1="12" x2="35" y2="26"/><rect x="18" y="24" width="34" height="50" rx="3"/><line x1="18" y1="36" x2="52" y2="36"/><path d="M18 74h34l-3 6H21z"/><path d="M10 80h50"/><path d="M14 80v8a6 6 0 0 0 6 6h30a6 6 0 0 0 6-6v-8"/><path d="M22 56h26"/><path d="M22 62h26" opacity=".6"/><path d="M22 68h26" opacity=".35"/></svg>',
  drip: '<svg class="art" viewBox="0 0 70 96" fill="none" stroke="#c8894f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10h46L40 46v8H30v-8z"/><path d="M26 30h18"/><path d="M30 54c-10 4-16 12-16 22 0 8 6 14 14 14h14c8 0 14-6 14-14 0-10-6-18-16-22"/><path d="M22 74h26" opacity=".6"/></svg>'
};
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const stars = (n) => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);

// Current recipe = this week's card, or the last on-demand one the user chose.
const current = () => store.get('current', null) || CARDS[0];
const setCurrent = (r) => store.set('current', r);

const back = (h, label) => `<a class="round" href="${h}" aria-label="${label}">${ICON.back}</a>`;
const art = (r) => (r.brewer.startsWith('AeroPress') ? ICON.press : ICON.drip);
const statLabels = ['Coffee', 'Brew water', 'Temp', 'Ode Gen 2', 'Brew time', 'mL in cup'];

function home() {
  const c = CARDS[0], d = new Date(), logs = store.get('logs', []), last = logs[0];
  return `
  <div class="row"><div><p class="small">${DAY[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]}</p><h1>Good ${d.getHours() < 12 ? 'morning' : d.getHours() < 17 ? 'afternoon' : 'evening'}, M</h1></div></div>
  <section class="hero">${art(c)}
    <p class="k">This week · Card ${esc(c.no)} · ${esc(c.date)}</p>
    <h2>${esc(c.title)}</h2>
    <p class="q">${esc(c.question)}</p>
    <div class="mini"><div><b>${esc(c.stats.dose)}</b><span>Coffee</span></div><div><b>${esc(c.stats.temp.replace('C', ''))}</b><span>Water</span></div><div><b>${esc(c.stats.grind)}</b><span>Ode</span></div><div><b>${esc(c.stats.cup.replace('~', ''))}</b><span>mL cup</span></div></div>
    <div style="margin-top:16px"><a class="btn light" href="#recipe" data-card="${esc(c.id)}">Start brew ${ICON.go}</a></div>
  </section>
  <a class="tile l" href="#now" style="padding:12px 16px;display:flex;align-items:center;gap:12px"><span class="round" style="background:#fff">${ICON.spark}</span><span style="flex:1"><b style="display:block">Coffee now?</b><span class="small">Get a new recipe on demand</span></span>${ICON.next.replace('<svg', '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"')}</a>
  ${c.look.length ? `<div><p class="small" style="margin-bottom:8px">Look for</p><div class="chips">${c.look.map((l) => `<span class="chip">${esc(l)}</span>`).join('')}</div></div>` : ''}
  <div class="grid2">
    ${last ? `<a class="tile" href="#history"><p class="small">Last brew · ${esc(last.day)}</p><p class="t">${esc(last.brewer)}${last.bean ? ', ' + esc(last.bean) : ''}</p><p style="margin-top:6px;color:var(--crema-ink);font-weight:600;font-size:14px">${stars(last.stars)} · ${esc(last.verdictLabel)}</p></a>`
      : `<a class="tile" href="#history"><p class="small">Brew history</p><p class="t">No brews logged yet</p><p class="small" style="margin-top:6px">Your first one lands here</p></a>`}
    <a class="tile l" href="#now"><p class="small">Off-schedule</p><p class="t">Brew any time</p><p class="small" style="margin-top:6px">Pick brewer and mood</p></a>
  </div>`;
}

function recipe() {
  const r = current(), L = r.statLabels || statLabels, s = r.stats;
  const vals = [s.dose, s.water, s.temp, s.grind, s.time, s.cup];
  return `
  <div class="row">${back('#home', 'Back to home')}<span class="small">${r.no === '★' ? 'Coffee now' : 'Card ' + esc(r.no) + ' · ' + esc(r.date)}</span><span class="badge">${esc(r.no)}</span></div>
  <div><h1>${esc(r.title)}</h1><p class="small" style="margin-top:6px;font-weight:400">${esc(r.source)}</p></div>
  <div class="grid3">${vals.map((v, i) => `<div class="stat${i === 5 ? ' dark' : ''}"><b>${esc(v)}</b><span>${esc(L[i])}</span></div>`).join('')}</div>
  <div class="note">${r.note}</div>
  ${r.question ? `<p class="serif" style="font-style:italic;font-size:17px;color:var(--bean)">${esc(r.question)}</p>` : ''}
  ${r.steps.length ? `<div><h2>${esc(r.stepsTitle || 'Brew steps')}</h2><div class="steps">${r.steps.map((st) => `<div class="step${st.stop ? ' stop' : ''}"><span class="tm">${esc(st.t)}</span><span class="x">${esc(st.text)}</span><span class="w">${esc(st.w)}</span></div>`).join('')}</div></div>` : ''}
  ${r.dilute ? `<div><h2>${esc(r.diluteTitle)}</h2><div class="grid3">${r.dilute.map((d) => `<div class="stat cup"><span>${esc(d[0])}</span><b>${esc(d[1])}</b><i>${esc(d[2])}</i></div>`).join('')}</div><p class="small" style="margin-top:8px;font-weight:400">Taste after each step. Stop at your favourite.</p></div>` : ''}
  <div class="grid2">${r.fixes.map((f) => `<div class="fix"><b>${esc(f[0])}</b>${esc(f[1])}</div>`).join('')}</div>
  <div class="cta">${r.steps.length ? `<a class="btn" href="#timer">${ICON.clock}Start timer</a>` : `<a class="btn" href="#log">Brewed it · log the tasting</a>`}</div>`;
}

// ---------- timer ----------
let T = { start: 0, acc: 0, run: false, iv: 0, last: -1, lock: null };
function timerState() { return T.acc + (T.run ? (Date.now() - T.start) / 1000 : 0); }
function timer() {
  const r = current();
  return `
  <div class="row" style="width:100%">${back('#recipe', 'Back to recipe')}<span class="small" style="color:var(--soft)">${esc(r.brewer)} · ${esc(r.stats.dose)} · ${esc(r.stats.temp)}</span><span style="width:44px"></span></div>
  <p class="small" id="tStep" style="color:var(--gold);margin-top:14px"></p>
  <h1 id="tTitle" aria-live="polite"></h1>
  <div class="ring"><svg viewBox="0 0 290 290" aria-hidden="true"><circle cx="145" cy="145" r="130" fill="none" stroke="rgba(251,246,238,.1)" stroke-width="14"/><circle id="tArc" cx="145" cy="145" r="130" fill="none" stroke="#c8894f" stroke-width="14" stroke-linecap="round" stroke-dasharray="816.8"/></svg>
    <div class="c"><div class="clk" id="tClk">0:00</div><div class="nx" id="tNext"></div></div></div>
  <div class="row" style="width:100%"><div class="tbox"><b id="tTarget"></b><span>Scale target</span></div><div class="tbox"><b>${esc(r.stats.time)}</b><span>Aim to finish</span></div></div>
  <div class="dots" id="tDots">${r.steps.map(() => '<i></i>').join('')}</div>
  <p class="small" id="tThen" style="color:var(--soft);font-weight:400;text-align:center;min-height:20px"></p>
  <div class="ctrl"><button class="round" id="tReset" aria-label="Reset">${ICON.reset}</button><button class="play" id="tPlay">Start</button><button class="round" id="tSkip" aria-label="Next step">${ICON.skip}</button></div>
  <a class="done" href="#log">Finished · log the tasting →</a>`;
}
function beep() {
  try { const a = T.ac || (T.ac = new (window.AudioContext || window.webkitAudioContext)()); const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.2, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .35); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .35); } catch (e) {}
}
function tick() {
  const r = current(), S = r.steps, t = Math.floor(timerState());
  if (!$('#tClk')) return;
  let i = 0; S.forEach((s, k) => { if (t >= s.at) i = k; });
  const s = S[i], frac = Math.min(1, (t - s.at) / (s.end - s.at));
  if (i !== T.last) { if (T.last !== -1 && T.run) beep(); T.last = i; }
  $('#tStep').textContent = 'Step ' + (i + 1) + ' of ' + S.length;
  $('#tTitle').textContent = s.title;
  $('#tClk').textContent = fmt(t);
  $('#tArc').setAttribute('stroke-dashoffset', (816.8 * (1 - frac)).toFixed(1));
  $('#tNext').textContent = i < S.length - 1 ? 'next step in ' + fmt(Math.max(s.end - t, 0)) : (r.finish || 'Done');
  $('#tTarget').textContent = s.w || '—';
  $('#tThen').textContent = i < S.length - 1 ? 'Then: ' + S[i + 1].title.toLowerCase() : '';
  [...$('#tDots').children].forEach((d, k) => { d.className = k < i ? 'pass' : k === i ? 'cur' : ''; });
  $('#tPlay').textContent = T.run ? 'Pause' : t ? 'Resume' : 'Start';
}
async function wake(on) {
  try { if (on && 'wakeLock' in navigator) T.lock = await navigator.wakeLock.request('screen'); else if (T.lock) { T.lock.release(); T.lock = null; } } catch (e) {}
}
function bindTimer() {
  const S = current().steps;
  $('#tPlay').onclick = () => { if (T.run) { T.acc = timerState(); T.run = false; wake(false); } else { T.start = Date.now(); T.run = true; wake(true); beep(); } tick(); };
  $('#tReset').onclick = () => { T = Object.assign(T, { acc: 0, run: false, last: -1 }); wake(false); tick(); };
  $('#tSkip').onclick = () => { const t = timerState(); const n = S.find((s) => s.at > t); if (n) { T.acc = n.at; T.start = Date.now(); } tick(); };
  clearInterval(T.iv); T.iv = setInterval(tick, 250); tick();
}

// ---------- tasting log ----------
const SCALE = [['aroma', 'Aroma', ['weak', 'pleasant', 'strong']], ['sweet', 'Sweetness', ['low', 'medium', 'high']], ['acid', 'Acidity', ['flat', 'soft', 'sharp']], ['body', 'Body', ['thin', 'round', 'heavy']], ['finish', 'Finish', ['clean', 'dry', 'bitter']], ['clarity', 'Clarity', ['muddy', 'some', 'clear']]];
const VERD = [['A', 'Loved it'], ['B', 'Too strong'], ['C', 'Too weak'], ['D', 'Not for me']];
let draft = {};
function log() {
  const r = current(), d = store.get('draft', null);
  draft = d && d.rid === r.id ? d : { rid: r.id, picks: {}, stars: 0, verdict: '', bean: store.get('lastBean', ''), water: '', cup: (r.stats.cup || '').replace('~', '') + ' mL', time: '', notes: '' };
  const rows = SCALE.concat(r.bestStep ? [['step', 'Best step', ['1', '2', '3']]] : []);
  return `
  <div class="row">${back(r.steps.length ? '#timer' : '#recipe', 'Back')}<span class="small">Taste as it cools</span><span style="width:44px"></span></div>
  <div><h1>How was it?</h1><p class="small" style="margin-top:6px;font-weight:400">${esc(r.title)} · ${esc(r.stats.dose)} · ${esc(r.stats.temp)}</p></div>
  <label class="field">Beans<input id="lBean" value="${esc(draft.bean)}" placeholder="e.g. Ethiopia Chelchele" autocomplete="off"></label>
  <div class="grid3">
    <label class="field">Water in<input id="lWater" value="${esc(draft.water)}" placeholder="g" inputmode="decimal"></label>
    <label class="field">In the cup<input id="lCup" value="${esc(draft.cup)}" inputmode="decimal"></label>
    <label class="field">Brew time<input id="lTime" value="${esc(draft.time || (timerState() ? fmt(Math.floor(timerState())) : ''))}" placeholder="m:ss"></label>
  </div>
  <div class="scale">${rows.map(([k, l, os]) => `<div class="r"><span>${l}</span><div class="o">${os.map((o) => `<button class="pill" data-k="${k}" data-v="${o}" aria-pressed="${draft.picks[k] === o}">${o}</button>`).join('')}</div></div>`).join('')}</div>
  <div><p class="small" style="margin-bottom:6px">Rating</p><div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button data-star="${n}" class="${n <= draft.stars ? 'on' : ''}" aria-label="${n} stars">${ICON.star}</button>`).join('')}</div></div>
  <div><p class="small" style="margin-bottom:8px">Verdict</p><div class="verdicts">${VERD.map(([k, l]) => `<button class="pill" data-verdict="${k}" aria-pressed="${draft.verdict === k}">${k} · ${l}</button>`).join('')}</div></div>
  <label class="small">Notes I actually tasted<textarea id="lNotes" rows="3" placeholder="e.g. milk chocolate, red apple, a little dry at the end">${esc(draft.notes)}</textarea></label>
  <label class="small">Next time I'll try<input class="text" id="lNext" value="${esc(draft.next || '')}" placeholder="e.g. one step coarser"></label>
  <p class="small" id="lMsg" role="status" style="color:#8a3f12;min-height:18px"></p>
  <div class="cta"><button class="btn" id="lSave">Save to history</button></div>`;
}
function bindLog() {
  const r = current();
  const save = () => { ['bean', 'water', 'cup', 'time', 'notes', 'next'].forEach((k) => { const el = $('#l' + k[0].toUpperCase() + k.slice(1)); if (el) draft[k] = el.value; }); store.set('draft', draft); };
  view.oninput = save;
  view.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { draft.picks[b.dataset.k] = b.dataset.v; view.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach((x) => x.setAttribute('aria-pressed', x === b)); }
    if (b.dataset.star) { draft.stars = +b.dataset.star; view.querySelectorAll('[data-star]').forEach((x) => x.classList.toggle('on', +x.dataset.star <= draft.stars)); }
    if (b.dataset.verdict) { draft.verdict = b.dataset.verdict; view.querySelectorAll('[data-verdict]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }
    if (b.id === 'lSave') {
      save();
      if (!draft.stars || !draft.verdict) { $('#lMsg').textContent = 'Add a rating and a verdict first.'; return; }
      const d = new Date(), logs = store.get('logs', []);
      const s = r.stats;
      logs.unshift({ id: 'b' + d.getTime(), at: d.getTime(), d: d.getDate(), m: MON[d.getMonth()], day: DAY[d.getDay()].slice(0, 3), title: r.title, brewer: r.brewer, bean: draft.bean.trim(),
        spec: [s.dose, (draft.water || s.water), s.temp, r.brewer === 'LatteGo' ? '' : 'Ode ' + s.grind, (draft.cup || '')].filter(Boolean).join(' · '), temp: parseFloat(s.temp) || null,
        time: draft.time, picks: draft.picks, stars: draft.stars, verdict: draft.verdict, verdictLabel: VERD.find((v) => v[0] === draft.verdict)[1], notes: draft.notes, next: draft.next || '' });
      store.set('logs', logs); if (draft.bean) store.set('lastBean', draft.bean.trim());
      store.set('draft', null); T = Object.assign(T, { acc: 0, run: false, last: -1 });
      location.hash = '#history';
    }
  };
}

// ---------- history ----------
let filter = 'All';
function pattern(logs) {
  const good = logs.filter((l) => l.stars >= 4);
  if (logs.length < 3) return 'Log three brews and patterns in what you enjoy start to show here.';
  if (!good.length) return 'No 4★ cups yet. Try one change at a time from the "next time" notes.';
  const br = [...new Set(good.map((l) => l.brewer))], tp = good.map((l) => l.temp).filter(Boolean);
  return 'Every 4★+ cup so far was on ' + br.join(' or ') + (tp.length ? ', brewed at ' + Math.min(...tp) + '–' + Math.max(...tp) + '°C' : '') + '.';
}
function history() {
  const logs = store.get('logs', []);
  const count = {}; logs.forEach((l) => { count[l.brewer] = (count[l.brewer] || 0) + 1; });
  const top = Object.keys(count).sort((a, b) => count[b] - count[a])[0] || '—';
  const avg = logs.length ? (logs.reduce((a, l) => a + l.stars, 0) / logs.length).toFixed(1) : '—';
  const brewers = ['All', ...Object.keys(count)];
  if (!brewers.includes(filter)) filter = 'All';
  const shown = logs.filter((l) => filter === 'All' || l.brewer === filter);
  return `
  <div><p class="small">Saved on this iPhone</p><h1>Brew history</h1></div>
  <div class="grid3"><div class="stat dark"><b>${logs.length}</b><span>Brews</span></div><div class="stat"><b>${avg}</b><span>Avg rating</span></div><div class="stat"><b style="font-size:${top.length > 8 ? 15 : 21}px">${esc(top)}</b><span>Top brewer</span></div></div>
  <div class="note"><b>Pattern so far:</b> ${esc(pattern(logs))}</div>
  ${logs.length ? `<div class="pick">${brewers.map((b) => `<button class="pill" data-f="${esc(b)}" aria-pressed="${filter === b}">${esc(b)}</button>`).join('')}</div>` : ''}
  <div style="display:flex;flex-direction:column;gap:10px">${shown.map((l) => `
    <details class="tile"><summary class="brew" style="list-style:none;cursor:pointer"><div class="date"><b>${l.d}</b><span>${esc(l.m)}</span></div>
      <div style="flex:1"><div class="row" style="align-items:flex-start"><span class="serif" style="font-size:17px;font-weight:700;color:var(--bean);line-height:1.2">${esc(l.bean || l.title)}</span><span style="flex:none;color:var(--crema-ink);font-weight:700;font-size:14px">${stars(l.stars)}</span></div>
      <p class="small" style="font-weight:400;margin-top:3px">${esc(l.spec)}</p>
      <div class="chips" style="margin-top:7px"><span class="tag">${esc(l.brewer)}</span><span class="tag ${l.verdict === 'A' ? 'good' : 'meh'}">${esc(l.verdictLabel)}</span></div></div></summary>
      <div style="margin-top:10px;font-size:14px;display:flex;flex-direction:column;gap:4px">
        <p>${Object.entries(l.picks || {}).map(([k, v]) => esc((SCALE.find((s) => s[0] === k) || [0, 'Best step'])[1]) + ': <b>' + esc(v) + '</b>').join(' · ')}</p>
        ${l.notes ? `<p><b>Tasted:</b> ${esc(l.notes)}</p>` : ''}${l.next ? `<p><b>Next time:</b> ${esc(l.next)}</p>` : ''}
        <button class="del" data-del="${esc(l.id)}">Delete this brew</button></div></details>`).join('') || `<div class="empty">No brews yet. Brew this week's card, then tap “Save to history”.</div>`}</div>
  ${logs.length ? `<button class="btn ghost" id="hCopy">Copy log as text</button><p class="small" id="hMsg" role="status"></p>` : ''}`;
}
function bindHistory() {
  view.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.f) { filter = b.dataset.f; render(); }
    if (b.dataset.del) { if (b.dataset.sure) { store.set('logs', store.get('logs', []).filter((l) => l.id !== b.dataset.del)); render(); } else { b.dataset.sure = 1; b.textContent = 'Tap again to delete'; } }
    if (b.id === 'hCopy') {
      const txt = store.get('logs', []).map((l) => `${l.day} ${l.d} ${l.m} · ${l.title} · ${l.bean || ''}\n${l.spec}${l.time ? ' · ' + l.time : ''}\n${Object.entries(l.picks || {}).map(([k, v]) => k + ' ' + v).join(', ')}\n${stars(l.stars)} ${l.verdictLabel}${l.notes ? '\nTasted: ' + l.notes : ''}${l.next ? '\nNext: ' + l.next : ''}`).join('\n\n');
      navigator.clipboard.writeText(txt).then(() => { $('#hMsg').textContent = 'Copied. Paste it to Claude for coaching.'; }, () => { $('#hMsg').textContent = 'Copy was blocked by the browser.'; });
    }
  };
}

// ---------- coffee now ----------
let pick = store.get('nowPick', { brewer: 'V60', mood: 'Smooth & sweet', size: '500 mL', when: '', alt: 0 });
function now() {
  const h = new Date().getHours();
  if (!pick.when) pick.when = h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : 'Evening';
  const G = [['brewer', 'Brewer', ['Chemex', 'V60', 'AeroPress XL', 'LatteGo']], ['mood', 'In the cup', ['Smooth & sweet', 'Bright & clear', 'Bold', 'Iced']], ['size', 'How much', ['1 cup', '500 mL', '750 mL']], ['when', 'When', ['Morning', 'Afternoon', 'Evening']]];
  const r = buildRecipe(pick), s = r.stats, L = r.statLabels || statLabels;
  const quick = r.brewer === 'LatteGo' ? [[s.dose, L[0]], [s.water, L[1]], [s.grind, L[3]], [s.cup, L[5]]] : [[s.dose, 'Coffee'], [s.water, 'Water'], [s.temp.replace('C', ''), 'Temp'], [s.grind, 'Ode']];
  return `
  <div class="row">${back('#home', 'Back to home')}<span class="small">Off-schedule cup</span><span style="width:44px"></span></div>
  <h1>Coffee now?</h1>
  ${G.map(([k, l, os]) => `<div><p class="small" style="margin-bottom:7px">${l}</p><div class="pick">${os.map((o) => `<button class="pill" data-g="${k}" data-v="${o}" aria-pressed="${pick[k] === o}">${o}</button>`).join('')}</div></div>`).join('')}
  <section class="hero" style="padding:18px"><p class="k">Your recipe</p><h2 style="max-width:none;font-size:23px">${esc(r.title)}</h2>
    <div class="mini" style="margin-top:12px">${quick.map((q) => `<div><b>${esc(q[0])}</b><span>${esc(q[1])}</span></div>`).join('')}</div>
    <p style="margin-top:12px;font-size:14px;color:#f1dfc8">${r.note}</p></section>
  <div class="cta"><button class="round" id="nAlt" aria-label="Another version" style="width:54px;height:54px;border-radius:27px;background:#fff;border:1px solid var(--line)">${ICON.shuffle}</button><button class="btn" id="nGo">Brew this</button></div>`;
}
function bindNow() {
  view.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.g) { pick[b.dataset.g] = b.dataset.v; pick.alt = 0; }
    if (b.id === 'nAlt') pick.alt++;
    store.set('nowPick', pick);
    if (b.id === 'nGo') { setCurrent(buildRecipe(pick)); T = Object.assign(T, { acc: 0, run: false, last: -1 }); location.hash = '#recipe'; return; }
    const y = scrollY; render(); scrollTo(0, y);
  };
}

const ROUTES = { home, recipe, timer, log, history, now };
function render() {
  const name = (location.hash || '#home').slice(1);
  const r = ROUTES[name] ? name : 'home';
  if (r !== 'timer') { clearInterval(T.iv); }
  view.onclick = null; view.oninput = null;
  view.className = r === 'timer' ? 'timer' : '';
  document.body.classList.toggle('dark', r === 'timer');
  document.body.classList.toggle('full', ['recipe', 'timer', 'log', 'now'].includes(r));
  document.querySelector('meta[name=theme-color]').content = r === 'timer' ? '#2a1a12' : '#fbf6ee';
  view.innerHTML = ROUTES[r]();
  document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === r));
  if (r === 'timer') bindTimer();
  if (r === 'log') bindLog();
  if (r === 'history') bindHistory();
  if (r === 'now') bindNow();
  if (r === 'home') view.onclick = (e) => { const a = e.target.closest('[data-card]'); if (a) { const c = CARDS.find((x) => x.id === a.dataset.card); if (c) { setCurrent(c); T = Object.assign(T, { acc: 0, run: false, last: -1 }); } } };
}
let lastRoute = '';
addEventListener('hashchange', () => { const n = location.hash; if (n !== lastRoute) { lastRoute = n; render(); scrollTo(0, 0); } });
lastRoute = location.hash; render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
