/* Growtopia Splice Finder - app logic
   Needs: js/data.js (GS_DATA), js/i18n.js (GS_I18N), js/seeds.js (GS_SEED). */
(function () {
  'use strict';

  /* ---------- Data ---------- */
  const D = window.GS_DATA, I18N = window.GS_I18N, seed = window.GS_SEED;
  const N = D.names;
  const R = D.rec.map(([r, a, b, t, ra, o, n]) => ({ r: N[r], a: N[a], b: N[b], t, ra, o, n }));
  const key = (a, b) => [a, b].sort().join('\u0001');
  const byRes = new Map(), byPair = new Map(), uses = new Map();
  for (const x of R) {
    byRes.set(x.r, x);
    byPair.set(key(x.a, x.b), x);
    for (const s of new Set([x.a, x.b])) { if (!uses.has(s)) uses.set(s, []); uses.get(s).push(x); }
  }
  for (const list of uses.values()) list.sort((a, b) => a.r.localeCompare(b.r));
  const ingredients = [...uses.keys()].sort((a, b) => a.localeCompare(b));
  const results = [...R].sort((a, b) => a.r.localeCompare(b.r));
  const tiers = [...new Set(R.map(x => x.t))].sort((a, b) => a - b);

  /* ---------- Helpers ---------- */
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const match = (q, ...s) => !q || s.some(v => v.toLowerCase().includes(q));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
  };
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    chevron: svg('<path d="M6 9l6 6 6-6"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    cross: svg('<path d="M7 7l10 10M17 7L7 17"/>'),
    info: svg('<path d="M12 8h.01M12 11.5v5"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    from: svg('<path d="M4 6h6l4 6-4 6H4"/><path d="M14 12h6"/>'),
    into: svg('<path d="M4 12h6"/><path d="M14 6h6v12h-6l-4-6z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
    moon: svg('<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>')
  };
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Language ---------- */
  const LANGS = Object.keys(I18N);
  let lang = store.get('gsLang');
  if (!I18N[lang]) lang = /^th/i.test(navigator.language || '') && I18N.th ? 'th' : I18N.en ? 'en' : LANGS[0];
  const nextLang = () => LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
  const T = k => I18N[lang][k];

  /* ---------- Light / dark ---------- */
  let theme = store.get('gsTheme');
  if (theme !== 'light' && theme !== 'dark') theme = null;   // null = follow the device
  const darkQuery = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  const currentTheme = () => theme || (darkQuery && darkQuery.matches ? 'dark' : 'light');
  function applyTheme() {
    if (theme) document.documentElement.dataset.theme = theme;
    const dark = currentTheme() === 'dark';
    $('themeI').innerHTML = dark ? ICON.sun : ICON.moon;
    const label = T(dark ? 'toLight' : 'toDark');
    $('theme').setAttribute('aria-label', label); $('theme').title = label;
  }
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener('change', () => { if (!theme) applyTheme(); });

  /* ---------- State ---------- */
  const st = { s1: 'Purple Block', s2: 'Orange Block', r: 'Rainbow Block', act: 's2', tab: 'pick', q: '', all: false, tier: 0, lim: 80, subj: null, open: new Set(), anim: true };
  let prevPair = null;
  const history = [];
  const snap = () => ({ s1: st.s1, s2: st.s2, r: st.r, act: st.act, tab: st.tab, subj: st.subj });
  function remember() {
    const s = snap(), last = history[history.length - 1];
    if (!last || JSON.stringify(last) !== JSON.stringify(s)) { history.push(s); if (history.length > 60) history.shift(); }
  }
  const resetList = () => { st.lim = 80; st.q = ''; $('q').value = ''; st.anim = true; };
  const toTop = () => window.scrollTo({ top: 0 });

  function setSlot(slot, name) {
    remember();
    if (slot === 'r') {
      const x = byRes.get(name); if (!x) return;
      st.s1 = x.a; st.s2 = x.b; st.r = name;
    } else {
      st[slot] = name;
      const x = st.s1 && st.s2 ? byPair.get(key(st.s1, st.s2)) : null;
      st.r = x ? x.r : null;
      if (slot === 's1' && !st.s2) st.act = 's2'; else if (slot === 's2' && !st.s1) st.act = 's1';
    }
    st.all = false; st.open.clear(); resetList(); render(); toTop();
  }
  // Open any item: one with a recipe goes to the result slot, a base seed goes to slot 1
  function go(name) {
    if (byRes.has(name)) return setSlot('r', name);
    remember();
    st.s1 = name; st.s2 = null; st.r = null; st.act = 's2'; st.tab = 'pick';
    st.all = false; st.open.clear(); resetList(); render(); toTop();
  }

  /* ---------- Machine (top) ---------- */
  function drawSlot(id, name, sprout) {
    const el = $(id);
    el.classList.toggle('act', st.tab === 'pick' && st.act === id);
    el.querySelector('.box').innerHTML = name ? seed(name, sprout) : '<span class="q">?</span>';
    el.querySelector('.nm').textContent = name || T('tap');
    el.setAttribute('aria-label', (id === 'r' ? T('res') : T('slotN')(id[1])) + ': ' + (name || T('empty')));
  }
  function effect(kind) {
    const box = $('r').querySelector('.box');
    box.classList.remove('pop', 'shake'); void box.offsetWidth; box.classList.add(kind);
    setTimeout(() => box.classList.remove(kind), 600);
    if (kind !== 'pop' || reduced()) return;
    const colors = ['#ffcf33', '#52b934', '#ffffff', '#ff8fb1', '#6fd3ff'];
    for (let i = 0; i < 12; i++) {
      const p = document.createElement('span');
      p.className = 'spark';
      p.style.setProperty('--a', (i * 30 + Math.random() * 14) + 'deg');
      p.style.setProperty('--d', (38 + Math.random() * 22) + 'px');
      p.style.setProperty('--c', colors[i % colors.length]);
      box.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  }
  function renderTop() {
    drawSlot('s1', st.s1); drawSlot('s2', st.s2); drawSlot('r', st.r, true);
    const s = $('status'); s.className = 'status';
    const say = (icon, html) => { s.innerHTML = `<span class="dot">${icon}</span><span>${html}</span>`; };
    const pair = st.s1 && st.s2 ? key(st.s1, st.s2) : null;
    const x = pair ? byPair.get(pair) : null;
    if (pair && x) {
      s.classList.add('ok');
      const extra = (x.ra ? ' · Rarity ' + x.ra : '') + (x.o ? ' · ' + T('old') : '') + (x.n ? ' · ' + (T('notes')[x.n] || x.n) : '');
      say(ICON.check, `${esc(T('got'))} ${esc(x.r)} <span class="tag">T${x.t}${esc(extra)}</span>`);
    } else if (pair) {
      s.classList.add('bad'); say(ICON.cross, esc(T('cant')));
    } else if (st.s1 || st.s2) {
      const one = st.s1 || st.s2; say(ICON.info, esc(T('ways')(one, (uses.get(one) || []).length)));
    } else say(ICON.info, esc(T('start')));
    $('s1').parentElement.classList.toggle('ok', !!x);
    if (pair !== prevPair && pair) effect(x ? 'pop' : 'shake');
    prevPair = pair;
    const ti = ['pick', 'how', 'use'].indexOf(st.tab);
    $('tabpill').style.transform = `translateX(${ti * 100}%)`;
    const ph = { s1: T('ph1'), s2: T('ph2'), r: T('phR') };
    $('q').placeholder = st.tab === 'pick' ? ph[st.act] : st.tab === 'use' ? T('phU') : T('phH');
    for (const t of ['pick', 'how', 'use']) $('t-' + t).setAttribute('aria-selected', st.tab === t);
    $('back').disabled = !history.length;
  }

  /* ---------- Rows with an expand arrow ---------- */
  const chip = n => `<button class="ich" type="button" data-go="${esc(n)}">${seed(n)}${esc(n)}</button>`;
  function details(name) {
    const x = byRes.get(name), u = uses.get(name) || [];
    const from = x
      ? `<div class="chs">${chip(x.a)}<i>+</i>${chip(x.b)}</div>`
      : `<em>${esc(T('baseNote'))}</em>`;
    const into = u.length
      ? `<div class="chs">${u.slice(0, 10).map(y => chip(y.r)).join('')}${u.length > 10 ? `<button class="ich all" type="button" data-useall="${esc(name)}">${esc(T('seeAll'))} (${u.length})</button>` : ''}</div>`
      : `<em>${esc(T('noInto'))}</em>`;
    return `<div class="det"><div class="dl"><span>${ICON.from}${esc(T('madeFrom'))}</span>${from}</div><div class="dl"><span>${ICON.into}${esc(T('into'))}${u.length ? ' (' + u.length + ')' : ''}</span>${into}</div></div>`;
  }
  function row(name, sub, attrs, cur, sprout) {
    const open = st.open.has(name);
    return `<div class="it${cur ? ' cur' : ''}${open ? ' open' : ''}"><div class="top2">` +
      `<button class="main" type="button" ${attrs}>${seed(name, sprout)}<span><b>${esc(name)}</b><small>${sub}</small></span></button>` +
      `<button class="exp" type="button" data-exp="${esc(name)}" aria-expanded="${open}" aria-label="${esc(T('details')(name))}"><span>${ICON.chevron}</span></button>` +
      `</div>${open ? details(name) : ''}</div>`;
  }
  const recipeRow = (x, cur) => row(x.r,
    `${esc(x.a)} + ${esc(x.b)} · T${x.t}${x.o ? ` <span class="old">· ${esc(T('old'))}</span>` : ''}`,
    `data-pick="r" data-n="${esc(x.r)}"`, cur, true);
  const head = (title, count) => `<div class="head"><h2>${esc(title)}</h2><span>${esc(count)}</span></div>`;
  function listOut(items) {
    if (!items.length) return `<p class="empty">${esc(T('none'))}</p>`;
    return `<div class="list">${items.slice(0, st.lim).map((h, i) => h.replace('<div class="it', `<div style="--i:${i}" class="it`)).join('')}</div>` +
      (items.length > st.lim ? `<button class="more" id="more" type="button">${esc(T('more')(items.length - st.lim))}</button>` : '');
  }

  /* ---------- Tab: Pick ---------- */
  function pickView() {
    const a = st.act, q = st.q.trim().toLowerCase(), other = a === 's1' ? st.s2 : a === 's2' ? st.s1 : null;
    if (a === 'r') {
      const it = results.filter(x => (!st.tier || x.t === st.tier) && match(q, x.r, x.a, x.b)).map(x => recipeRow(x, x.r === st.r));
      const chips = [0, ...tiers].map(t => `<button class="chip" type="button" data-tier="${t}" aria-pressed="${st.tier === t}">${t ? 'Tier ' + t : esc(T('allT'))}</button>`).join('');
      return head(T('pickR'), T('recipes')(it.length)) + `<div class="chips">${chips}</div>` + listOut(it);
    }
    const toggle = other
      ? `<div class="chips"><button class="chip" type="button" data-all="0" aria-pressed="${!st.all}">${esc(T('withX')(other))}</button><button class="chip" type="button" data-all="1" aria-pressed="${st.all}">${esc(T('allSeeds'))}</button></div>`
      : '';
    let it;
    if (other && !st.all) {
      it = (uses.get(other) || []).map(x => ({ p: x.a === other ? x.b : x.a, x }))
        .filter(o => match(q, o.p, o.x.r)).sort((m, n) => m.p.localeCompare(n.p))
        .map(o => row(o.p, `→ ${esc(o.x.r)} · T${o.x.t}`, `data-pick="${a}" data-n="${esc(o.p)}"`, o.p === st[a]));
    } else {
      it = ingredients.filter(n => match(q, n)).map(n => {
        const x = other ? byPair.get(key(n, other)) : null;
        const sub = x ? `→ ${esc(x.r)}` : `${esc(T('usedIn')(uses.get(n).length))} · ${byRes.has(n) ? 'T' + byRes.get(n).t : esc(T('base'))}`;
        return row(n, sub, `data-pick="${a}" data-n="${esc(n)}"`, n === st[a]);
      });
    }
    return head(T('pickS')(a[1]), T('items')(it.length)) + toggle + listOut(it);
  }

  /* ---------- Tab: Recipe (tree) ---------- */
  function need(name, memo) {
    if (memo.has(name)) return memo.get(name);
    const x = byRes.get(name); let m;
    if (!x) m = new Map([[name, 1]]);
    else {
      memo.set(name, new Map([[name, 1]]));
      m = new Map();
      for (const s of [x.a, x.b]) for (const [k, v] of need(s, memo)) m.set(k, (m.get(k) || 0) + v);
    }
    memo.set(name, m); return m;
  }
  function tree(name, depth, path) {
    const x = byRes.get(name);
    if (!x || depth > 14 || path.has(name)) {
      return `<li><button class="leaf" type="button" data-go="${esc(name)}" title="${esc(T('baseGo')(name))}"><span class="dotbase"></span>${seed(name)}<span>${esc(name)}</span><span class="badge${x ? '' : ' base'}">${x ? '…' : esc(T('base'))}</span></button></li>`;
    }
    const p = new Set(path).add(name);
    const open = depth < 2 ? ' open' : '';
    const goBtn = depth ? `<button class="view" type="button" data-go="${esc(name)}">${esc(T('load'))}${ICON.arrow}</button>` : '';
    return `<li><details${open}><summary>${seed(name)}<b>${esc(name)}</b><span class="badge">T${x.t}</span>${goBtn}</summary>` +
      `<ul>${tree(x.a, depth + 1, p)}${tree(x.b, depth + 1, p)}</ul></details></li>`;
  }
  const wikiLinks = names => `<p class="wiki">${esc(T('wiki'))} ` +
    names.map(n => `<a target="_blank" rel="noopener" href="https://growtopiawiki.com/w/${esc(encodeURIComponent(n.replace(/ /g, '_')))}">${esc(n)}</a>`).join(' · ') + '</p>';
  function howView() {
    const q = st.q.trim().toLowerCase();
    if (q) {
      const it = results.filter(x => match(q, x.r)).map(x => recipeRow(x, false));
      return head(T('search'), T('recipes')(it.length)) + listOut(it);
    }
    if (!st.r) return `<p class="empty">${esc(T('noRes'))}</p>`;
    const req = [...need(st.r, new Map())].sort((a, b) => b[1] - a[1]);
    return head(T('how')(st.r), T('fold')) + wikiLinks([st.r, st.s1, st.s2]) +
      `<ul class="tree">${tree(st.r, 0, new Set())}</ul>` +
      `<p class="sec">${esc(T('need'))}</p><ul class="need">${req.map(([k, v]) => `<li>${seed(k)}${esc(k)} <b>×${v.toLocaleString()}</b></li>`).join('')}</ul>`;
  }

  /* ---------- Tab: Used in ---------- */
  function useView() {
    const opts = [...new Set([st.r, st.s1, st.s2, st.subj].filter(Boolean))];
    if (!opts.length) return `<p class="empty">${esc(T('noSel'))}</p>`;
    const n = st.subj && opts.includes(st.subj) ? st.subj : opts[0], q = st.q.trim().toLowerCase();
    const it = (uses.get(n) || []).filter(x => match(q, x.r, x.a, x.b)).map(x => recipeRow(x, false));
    const chips = opts.length > 1
      ? `<div class="chips">${opts.map(o => `<button class="chip" type="button" data-subj="${esc(o)}" aria-pressed="${o === n}">${esc(o)}</button>`).join('')}</div>`
      : '';
    return head(T('useT')(n), T('recipes')(it.length)) + chips + listOut(it);
  }

  /* ---------- Render ---------- */
  let more = null;
  function renderMain() {
    const main = $('main');
    main.classList.toggle('anim', st.anim);
    main.innerHTML = st.tab === 'pick' ? pickView() : st.tab === 'how' ? howView() : useView();
    st.anim = false;
    const m = $('more');
    if (more) more.disconnect();
    if (m && 'IntersectionObserver' in window) {
      more = new IntersectionObserver(e => { if (e[0].isIntersecting) { st.lim += 120; renderMain(); } }, { rootMargin: '400px' });
      more.observe(m);
    }
  }
  function applyLang() {
    document.documentElement.lang = lang;
    for (const el of document.querySelectorAll('[data-i]')) el.textContent = T(el.dataset.i);
    for (const el of document.querySelectorAll('[data-ia]')) { el.setAttribute('aria-label', T(el.dataset.ia)); el.title = T(el.dataset.ia); }
    $('langT').textContent = I18N[nextLang()].short;
    $('lang').setAttribute('aria-label', I18N[nextLang()].switchTo);
    $('foot').innerHTML = T('foot');
    $('count').textContent = T('recipes')(R.length);
    applyTheme();
  }
  function render() { renderTop(); renderMain(); }
  function toggleRow(btn) {
    const n = btn.dataset.exp, item = btn.closest('.it');
    const open = st.open.has(n);
    btn.setAttribute('aria-expanded', !open);
    if (open) {
      st.open.delete(n); item.classList.remove('open');
      const d = item.querySelector('.det');
      if (!d) return;
      if (reduced()) return d.remove();
      d.classList.add('closing'); setTimeout(() => d.remove(), 200);
    } else {
      st.open.add(n); item.classList.add('open');
      item.insertAdjacentHTML('beforeend', details(n));
    }
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', e => {
    const t = e.target;
    const goEl = t.closest('[data-go]');
    if (goEl) { e.preventDefault(); return go(goEl.dataset.go); }
    const slot = t.closest('[data-slot]');
    if (slot) { st.act = slot.dataset.slot; st.tab = 'pick'; st.all = false; resetList(); render(); toTop(); return; }
    const pick = t.closest('[data-pick]');
    if (pick) return setSlot(pick.dataset.pick, pick.dataset.n);
    const exp = t.closest('[data-exp]');
    if (exp) { toggleRow(exp); return; }
    const all = t.closest('[data-useall]');
    if (all) { remember(); st.tab = 'use'; st.subj = all.dataset.useall; resetList(); render(); toTop(); return; }
    const tab = t.closest('[data-tab]');
    if (tab) { st.tab = tab.dataset.tab; resetList(); render(); toTop(); return; }
    const tier = t.closest('[data-tier]');
    if (tier) { st.tier = +tier.dataset.tier; st.lim = 80; st.anim = true; renderMain(); return; }
    const allSeeds = t.closest('[data-all]');
    if (allSeeds) { st.all = allSeeds.dataset.all === '1'; st.lim = 80; st.anim = true; renderMain(); return; }
    const subj = t.closest('[data-subj]');
    if (subj) { st.subj = subj.dataset.subj; st.lim = 80; st.anim = true; renderMain(); return; }
    if (t.closest('#more')) { st.lim += 120; renderMain(); }
  });
  $('swap').addEventListener('click', () => {
    $('swap').classList.toggle('spin');
    [st.s1, st.s2] = [st.s2, st.s1];
    if (st.act !== 'r') st.act = st.act === 's1' ? 's2' : 's1';
    render();
  });
  $('back').addEventListener('click', () => {
    const s = history.pop(); if (!s) return;
    Object.assign(st, s); st.open.clear(); resetList(); render(); toTop();
  });
  $('clear').addEventListener('click', () => {
    remember();
    st.s1 = st.s2 = st.r = st.subj = null; st.act = 's1'; st.tab = 'pick'; st.all = false; st.tier = 0;
    st.open.clear(); resetList(); render(); toTop();
  });
  $('lang').addEventListener('click', () => { lang = nextLang(); store.set('gsLang', lang); applyLang(); render(); });
  $('theme').addEventListener('click', () => { theme = currentTheme() === 'dark' ? 'light' : 'dark'; store.set('gsTheme', theme); applyTheme(); });
  $('q').addEventListener('input', e => { st.q = e.target.value; st.lim = 80; st.anim = false; renderMain(); });

  applyLang();
  render();
})();
