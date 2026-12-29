(() => {
  /* всегда открываемся сверху, а не там, где страницу закрыли */
  history.scrollRestoration = 'manual'; if (!location.hash) scrollTo({ top: 0, behavior: 'instant' });
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, hover = matchMedia('(hover:hover)').matches;
  const DEV = /^(localhost|127\.)/.test(location.hostname), Q = new URLSearchParams(location.search);
  const store = { get() { try { return localStorage.getItem('berdakov-lang'); } catch { return null; } }, set(v) { try { localStorage.setItem('berdakov-lang', v); } catch { /* память недоступна */ } } };
  let G = Q.get('l') || store.get() || (navigator.language || 'en').slice(0, 2); if (!TXT[G]) G = 'en'; store.set(G);
  const pause = t => new Promise(r => setTimeout(r, t)), SQ = '<i class="q"></i>';
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21 21 3M7 3h14v14"/></svg>', PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18l15-9z" style="fill:currentColor"/></svg>';

  /* ---------- галерея ---------- */
  const work = $('#work'), ring = $('#ring'), stage = $('#stage'), dlg = $('#dlg');
  ring.innerHTML = WORK.map(([id, k], i) => `<div class="pn ${k}" data-i="${i}"><div class="rf" aria-hidden="true"><img src="assets/media/${id}.webp" alt=""></div><button type="button"><div class="md"><img src="assets/media/${id}.webp" alt=""><video muted loop playsinline preload="none" src="assets/media/${id}.mp4"></video></div><span class="go">${k === 'web' ? ARROW : PLAY}</span></button></div>`).join('');
  const pn = $$('.pn'), P = 1500; let F = 'all', V = 'gal', L = WORK.map((_, i) => i), N = L.length, vid = false;
  let pos = 0, goal = 0, raf = 0, cur = -1, size = [0, 0], fx = 0, fy = 0, mx = 0, my = 0;
  const mod = i => ((i % N) + N) % N, near = d => { d = mod(d); return d > N / 2 ? d - N : d; }, now = () => L[cur];
  function measure() {
    const H = ring.clientHeight, W = stage.clientWidth; if (!H) return;
    const h = vid ? Math.min(H, W * (W < 700 ? .6 : .3) * 16 / 9) : Math.min(H, W * (W < 700 ? .9 : .7) / 1.662), w = vid ? h * 9 / 16 : h * 1.662; size = [w, h];
    pn.forEach(e => { e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.marginLeft = -w / 2 + 'px'; }); place();
  }
  const ease = t => t * t * (3 - 2 * t);
  function place() {
    const [w] = size, A = vid ? 30 : 56, z0 = vid ? -260 : -600, gap = vid ? w * .16 : 14, lim = Math.min(2.3, N / 2);
    pn.forEach((e, i) => {
      const k = L.indexOf(i), d = k < 0 ? 9 : near(k - pos), n = Math.abs(d), s = Math.sign(d);
      e.hidden = n >= lim + .1; if (e.hidden) return;
      const t = ease(Math.min(1, n)), far = Math.max(0, n - 1), edge = (w / 2 + gap) * (P - z0) / P, run = w / 2 + far * (w + 60), a = A * Math.PI / 180;
      e.style.transform = `translate3d(${(s * (edge + run * Math.cos(a)) * t).toFixed(1)}px,0,${((z0 + run * Math.sin(a)) * t).toFixed(1)}px) rotateY(${(-s * A * t).toFixed(2)}deg)`;
      e.style.opacity = Math.max(0, Math.min(1, (lim - n) / (N < 5 ? .4 : 1))); e.style.zIndex = n < .5 ? 2 : 1;
    });
    const c = mod(Math.round(pos)); if (c !== cur) { cur = c; label(); }
  }
  function tick() {
    raf = 0; pos += (goal - pos) * (still ? 1 : .11); if (Math.abs(goal - pos) < .0008) pos = goal;
    fx += (mx - fx) * .07; fy += (my - fy) * .07; if (Math.abs(mx - fx) + Math.abs(my - fy) < .002) { fx = mx; fy = my; }
    work.style.setProperty('--mx', fx.toFixed(4)); work.style.setProperty('--my', fy.toFixed(4));
    place(); cursor(); if (pos !== goal || fx !== mx || fy !== my) go();
  }
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const step = n => { goal = Math.round(goal) + n; go(); }, to = k => step(near(k - Math.round(goal)));
  function label() {
    const w = WORK[now()], t = TXT[G];
    pn.forEach((e, i) => { const on = i === now(), b = e.querySelector('button'); e.classList.toggle('on', on); b.tabIndex = on ? 0 : -1; b.setAttribute('aria-label', `${on ? (w[1] === 'web' ? t.open : t.play) : t.show}: ${WORK[i][3]}`); if (!on) stop(e); });
    $('#n1').textContent = String(cur + 1).padStart(2, '0'); $('#n2').textContent = String(N).padStart(2, '0'); $('#cap').innerHTML = `<b>${w[3]}</b>${w[4][G]}`;
    const l = $('#line'); l.max = N; l.value = cur + 1; l.style.setProperty('--f', ((cur + 1) / N * 100) + '%'); l.setAttribute('aria-valuetext', w[3]);
    if (!hover || pn[now()].matches(':hover')) play(pn[now()]);
  }

  /* видеопревью: мышью при наведении, на телефоне у центральной карточки */
  let vis = true;
  function play(e) { if (still || !vis || dlg.open || (e.matches('.pn') && !e.classList.contains('on'))) return; const v = e.querySelector('video'); clearTimeout(e.t); e.on = true; e.t = setTimeout(() => v.play().then(() => { if (e.on && !v.paused) e.classList.add('play'); }).catch(() => 0), hover ? 90 : 700); }
  function stop(e) { clearTimeout(e.t); e.on = false; e.classList.remove('play'); const v = e.querySelector('video'); if (!v.paused) v.pause(); }
  if (hover) pn.forEach(e => { e.addEventListener('pointerenter', () => play(e)); e.addEventListener('pointerleave', () => stop(e)); });
  new IntersectionObserver(([x]) => { vis = x.isIntersecting; if (cur < 0) return; if (!vis) stop(pn[now()]); else if (!hover && V === 'gal') play(pn[now()]); }, { threshold: .15 }).observe(work);
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1); $('#line').oninput = e => to(Math.max(0, e.target.value - 1));

  /* фильтр и вид */
  function filter(f, id) {
    const keep = id ?? (cur < 0 ? 0 : now()); F = f; vid = f === 'video'; L = WORK.map((_, i) => i).filter(i => f === 'all' || WORK[i][1] === f); N = L.length;
    pn.forEach((e, i) => { if (WORK[i][1] !== 'video') return; const s = `assets/media/${WORK[i][0]}${vid ? '-v' : ''}`; stop(e); e.querySelectorAll('img').forEach(m => { m.src = s + '.webp'; }); e.querySelector('video').src = s + '.mp4'; });
    work.classList.toggle('vid', vid); pos = goal = Math.max(0, L.indexOf(keep)); cur = -1; bars(); measure(); if (V === 'grid') list();
  }
  function view(v) { V = v; work.classList.toggle('grid', v === 'grid'); stage.hidden = v === 'grid'; $('#list').hidden = v !== 'grid'; if (v === 'grid') { stop(pn[now()]); list(); } else measure(); bars(); }
  function list() {
    $('#list').innerHTML = L.map(i => { const [id, k, , n, d, l] = WORK[i], s = `assets/media/${id}${vid ? '-v' : ''}`; return `<button type="button" class="it" data-i="${i}" aria-label="${k === 'web' ? TXT[G].open : TXT[G].play}: ${n}"><div class="md"><img src="${s}.webp" alt="" loading="lazy"><video muted loop playsinline preload="none" src="${s}.mp4"></video><em class="lg">${lng(l)}</em></div><b>${n}</b><span>${d[G]}</span></button>`; }).join('');
    if (hover) $$('.it').forEach(e => { e.onpointerenter = () => play(e); e.onpointerleave = () => stop(e); });
  }
  const seg = (box, items, on, name) => { const b = $(box); b.setAttribute('aria-label', name); b.innerHTML = items.map(([k, t]) => `<button type="button" data-v="${k}" aria-pressed="${k === on}">${t}</button>`).join(''); };
  function bars() { const t = TXT[G]; seg('#flt', [['all', t.all], ['web', t.web], ['video', t.video]], F, t.show2); const b = $('#vw'), I = { gal: '<path d="M7 4h10v16H7zM3 7v10M21 7v10"/>', grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>' }; b.setAttribute('aria-label', t.view); b.innerHTML = Object.keys(I).map(k => `<button type="button" class="ic" data-v="${k}" aria-pressed="${k === V}" aria-label="${t[k]}" title="${t[k]}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg></button>`).join(''); $('#share').title = t.share; $('#share').setAttribute('aria-label', t.share); }
  const lng = s => s.split(' ').map(c => LANG[G][c]).join(', ');
  const pick = (box, f) => { $(box).onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v) { f(v); $(box).querySelector(`[data-v=${v}]`).focus({ preventScroll: true }); } }; };
  pick('#flt', filter); pick('#vw', view);
  $('#list').onclick = e => { const b = e.target.closest('.it'); if (b) show(+b.dataset.i, e); };

  /* перетаскивание */
  let dn = null, moved = false;
  stage.addEventListener('pointerdown', e => { if (e.button) return; dn = { x: e.clientX, g: goal, id: e.pointerId }; moved = false; });
  addEventListener('pointermove', e => {
    if (dn && dn.id === e.pointerId) { const d = e.clientX - dn.x; if (Math.abs(d) > 7) { moved = true; stage.classList.add('drag'); } if (moved) { goal = dn.g - d / (size[0] * .75); go(); } }
    if (!still && e.pointerType === 'mouse' && scrollY < innerHeight) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; go(); }
  });
  const up = e => { if (!dn) return; const d = e.clientX - dn.x, g = dn.g; dn = null; stage.classList.remove('drag'); if (moved) { goal = Math.abs(goal - g) < .5 && Math.abs(d) > 45 ? g - Math.sign(d) : Math.round(goal); go(); setTimeout(() => { moved = false; }); } };
  addEventListener('pointerup', up); addEventListener('pointercancel', up); stage.addEventListener('dragstart', e => e.preventDefault());
  let wl = 0; stage.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (Date.now() - wl > 380 && Math.abs(e.deltaX) > 12) { wl = Date.now(); step(Math.sign(e.deltaX)); } }, { passive: false });
  ring.addEventListener('click', e => { const p = e.target.closest('.pn'); if (!p || moved) return; const i = +p.dataset.i; i === now() ? show(i, e) : to(L.indexOf(i)); });
  stage.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); });

  /* ---------- просмотр: квадрат раскрывается на весь экран и ждёт загрузки ---------- */
  const fr = $('#fr'), ex = $('#ex'); let run = 0, shown = -1;
  const phone = p => { fr.classList.toggle('ph', p); $('#zp').setAttribute('aria-pressed', p); $('#zd').setAttribute('aria-pressed', !p); };
  const show = (i, e) => { const w = WORK[i]; shown = i; history.replaceState(null, '', link(i)); view3(w[3], w[2], w[1], e, w[5]); };
  async function view3(name, url, kind, ev, l) {
    const id = ++run, web = kind === 'web', el = document.createElement(web ? 'iframe' : 'video'), ok = new Promise(r => { el.addEventListener(web ? 'load' : 'loadeddata', r, { once: true }); el.addEventListener('error', r, { once: true }); setTimeout(r, 12000); });
    $('#dt').textContent = name; $('#dl').innerHTML = `<i>${LANG[G].in}: </i>${lng(l)}`; $('#out').href = url; $('#zd').hidden = $('#zp').hidden = !web; $('#sh2').hidden = shown < 0; phone(false);
    if (web) el.title = name; else { el.controls = true; el.playsInline = true; }
    el.src = url; fr.replaceChildren(el); pn.forEach(stop); $$('.it').forEach(stop); dlg.className = still ? 'in' : ''; ex.className = ''; dlg.showModal(); cursor();
    if (!still) {
      const x = ev?.clientX || innerWidth / 2, y = ev?.clientY || innerHeight / 2, big = `scale(${Math.max(innerWidth, innerHeight) / 64 * 1.06})`;
      ex.animate([{ transform: `translate(${x - innerWidth / 2}px,${y - innerHeight / 2}px)` }, { transform: big }], { duration: 440, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
      await pause(450); if (id !== run) return; dlg.classList.add('in');
      ex.getAnimations().forEach(a => a.cancel()); ex.animate([{ transform: big }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,0,.1,1)' });
      await pause(420); if (id !== run) return;
    }
    ex.classList.add('pulse'); await ok; if (web) await pause(250); if (id !== run) return;
    ex.className = 'off'; el.classList.add('ok'); if (!web) el.play().catch(() => 0);
  }
  $('#zd').onclick = () => phone(false); $('#zp').onclick = () => phone(true); $('#x').onclick = () => dlg.close();
  dlg.addEventListener('close', () => { run++; ex.getAnimations().forEach(a => a.cancel()); fr.replaceChildren(); if (shown >= 0) history.replaceState(null, '', location.pathname); shown = -1; cx = -1; cu.classList.remove('on'); });
  $('#grid').onclick = e => { const b = e.target.closest('button'); if (b) { const d = DEMO.find(x => x[0] === b.dataset.k); shown = -1; view3(d[2][G], `work/${d[0]}.html`, 'web', e, d[3]); } };
  $('#sl').oninput = e => $('#ba').style.setProperty('--x', e.target.value + '%');

  /* ссылка на проект */
  const link = i => `${location.origin}${location.pathname}?p=${WORK[i][0]}&l=${G}`;
  let tt = 0; const toast = s => { const t = $('#toast'); (dlg.open ? dlg : document.body).append(t); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); };
  async function share(i) { const url = link(i); if (!hover && navigator.share) { try { await navigator.share({ title: `${WORK[i][3]}. BERDAKOFF`, url }); } catch { /* человек передумал */ } return; } try { await navigator.clipboard.writeText(url); toast(TXT[G].shared); } catch { prompt(TXT[G].share, url); } }
  $('#share').onclick = () => share(now()); $('#sh2').onclick = () => share(shown);

  /* ---------- калькулятор ---------- */
  const C = { site: 1, page: 0, lang: 0, calc: 0, video: 0 }, MANY = { page: 20, lang: 6, video: 20 }, eur = n => n.toLocaleString(G === 'en' ? 'en-GB' : G === 'ru' ? 'ru-RU' : G + '-' + G.toUpperCase()) + ' €';
  const used = () => Object.keys(C).filter(k => C[k] && (k === 'site' || k === 'video' || C.site)), total = () => used().reduce((s, k) => s + C[k] * PRICE[k], 0);
  const lines = () => used().map(k => `${TXT[G].pr[k][0]}${MANY[k] ? ' × ' + C[k] : ''}: ${eur(C[k] * PRICE[k])}`);
  function price() {
    const t = TXT[G];
    $('#rows').innerHTML = Object.keys(C).map(k => { const [n, d] = t.pr[k], off = !C.site && k !== 'site' && k !== 'video'; return `<div class="rw${off ? ' no' : ''}"><div><b>${n}</b><span>${d}</span></div><span class="pp">${k === 'site' ? '' : '+'}${eur(PRICE[k])}</span>${MANY[k] ? `<div class="stp"><button type="button" data-k="${k}" data-d="-1" aria-label="${n}: ${t.less}" ${off || !C[k] ? 'disabled' : ''}>−</button><output>${off ? 0 : C[k]}</output><button type="button" data-k="${k}" data-d="1" aria-label="${n}: ${t.more}" ${off || C[k] >= MANY[k] ? 'disabled' : ''}>+</button></div>` : `<button type="button" class="tg" role="switch" data-k="${k}" aria-checked="${!!C[k] && !off}" aria-label="${n}" ${off ? 'disabled' : ''}><i></i></button>`}</div>`; }).join('');
    $('#tot').textContent = eur(total()); $('#tl').innerHTML = lines().join('<br>') || t.pNone; $('#toform').disabled = !total(); if (withEst) est();
  }
  $('#rows').onclick = e => { const b = e.target.closest('button'); if (!b) return; const { k, d } = b.dataset; C[k] = d ? Math.max(0, Math.min(MANY[k], C[k] + +d)) : +!C[k]; price(); const q = $(`#rows [data-k=${k}]${d ? `[data-d="${d}"]` : ''}`); (q.disabled ? $(`#rows [data-k=${k}]:not(:disabled)`) : q)?.focus(); };
  let withEst = false; const est = () => { const x = $('#est'); x.hidden = !withEst || !total(); x.textContent = `${TXT[G].est}: ${eur(total())}`; };
  $('#toform').onclick = () => { withEst = true; if (K === 'old' || !C.site) K = C.site ? 'neu' : 'video'; kinds(); est(); $('#talk').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); $('#nm').focus({ preventScroll: true }); };

  /* ---------- заявка ---------- */
  let K = 'old';
  function kinds() { const t = TXT[G]; seg('#kd', Object.entries(t.kinds), K, t.fK); $('#ls').hidden = K !== 'old'; $('#f3').textContent = t.q[K]; }
  pick('#kd', v => { K = v; kinds(); });
  const say = s => { $('#st').textContent = s; };
  const text = () => { const t = TXT[G], v = s => $(s).value.trim(); return [t.hi, `${t.fK} ${t.kinds[K]}`, K === 'old' && v('#site') && `${t.f1}: ${v('#site')}`, v('#ms'), withEst && total() && `${t.est}: ${eur(total())}\n${lines().join('\n')}`, [v('#nm'), v('#ct')].filter(Boolean).join(', ')].filter(Boolean).join('\n\n'); };
  const HREF = { telegram: () => `https://t.me/${ME.telegram}?text=${encodeURIComponent(text())}`, whatsapp: () => `https://wa.me/${ME.whatsapp}?text=${encodeURIComponent(text())}`, email: () => `mailto:${ME.email}?subject=${encodeURIComponent(TXT[G].subj)}&body=${encodeURIComponent(text())}` };
  const reach = k => { if (!ME[k]) return say(`Контакт «${k}» ещё не указан в assets/data.js. Посетители этой кнопки не увидят.`); if (k === 'email') location.href = HREF.email(); else open(HREF[k](), '_blank', 'noopener'); };
  $('#f').onsubmit = async e => {
    e.preventDefault(); if (!ME.form) return reach('email');
    const b = $('#send button'); b.disabled = true;
    try { const r = await fetch(ME.form, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: $('#nm').value, contact: $('#ct').value, message: text() }) }); if (!r.ok) throw 0; say(TXT[G].sent); e.target.reset(); } catch { say(TXT[G].bad); }
    b.disabled = false;
  };
  $('#send').onclick = async e => { const k = e.target.closest('[data-s]')?.dataset.s; if (!k) return; if (k !== 'copy') return reach(k); try { await navigator.clipboard.writeText(text()); say(TXT[G].done); } catch { say(TXT[G].fail); } };
  $('#links').onclick = e => { const b = e.target.closest('[data-s]'); if (b) reach(b.dataset.s); };

  /* ---------- язык ---------- */
  function draw() {
    const t = TXT[G], has = k => ME[k] || DEV, no = k => ME[k] ? '' : ' miss'; document.documentElement.lang = G; $('#lang').value = G; $$('[data-t]').forEach(e => { e.textContent = t[e.dataset.t]; });
    $('#prev').setAttribute('aria-label', t.prev); $('#next').setAttribute('aria-label', t.next); $('#line').setAttribute('aria-label', t.line); $('#sl').setAttribute('aria-label', t.baL);
    $('#grid').innerHTML = DEMO.map(([k, d, n, l]) => `<button type="button" data-k="${k}"><div><img src="assets/demo/${k}.webp" alt="" loading="lazy"><em class="lg">${lng(l)}</em></div><b>${n[G]}</b><span>${d[G]}</span></button>`).join('');
    $('#sv').innerHTML = t.sv.map(([h, a]) => `<div><h3>${h}</h3><ul>${a.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('');
    $('#how').innerHTML = t.how.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');
    const names = { whatsapp: 'WhatsApp', telegram: 'Telegram', email: ME.email || 'Email' };
    $('#links').innerHTML = Object.keys(names).filter(has).map(k => `<button type="button" class="btn${no(k)}" data-s="${k}">${names[k]}${SQ}</button>`).join('');
    const viaMail = ME.form || has('email');
    $('#send').innerHTML = (viaMail ? `<button class="btn" type="submit">${t.send}${SQ}</button>` : '') + (has('whatsapp') ? `<button class="btn${viaMail ? ' ln' : ''}" type="button" data-s="whatsapp">WhatsApp</button>` : '') + `<button class="tx" type="button" data-s="copy">${t.copy}</button>`;
    bars(); kinds(); price(); est(); if (V === 'grid') list(); if (cur >= 0) label();
  }
  $('#lang').onchange = e => { G = e.target.value; store.set(G); draw(); measure(); };
  $('#burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#top').classList.toggle('open'));
  $('#nav').onclick = () => { $('#top').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); };
  /* пока файла assets/me.jpg нет, места под фото на странице тоже нет */
  const nop = () => $('.me').classList.add('solo'), me = $('#ph img'); me.onerror = nop; if (me.complete && !me.naturalWidth) nop();
  const secs = ['work', 'services', 'price', 'about'].map(i => $('#' + i)), rail = $('#rail');
  const spy = () => {
    $('#top').classList.toggle('on', scrollY > 30); let k = 'work'; secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) k = s.id; }); $$('#nav a:not(.btn)').forEach(a => a.hash === '#' + k || (k === 'about' && a.pathname.endsWith('about.html')) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    const y = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);  rail.style.setProperty('--y', y);
  };
  addEventListener('scroll', spy, { passive: true }); addEventListener('resize', () => { measure(); spy(); });

  /* линия справа работает как полоса прокрутки: можно тянуть квадрат и щёлкать по линии */
  const slide = e => { const r = rail.getBoundingClientRect(); scrollTo({ top: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' }); };
  rail.onpointerdown = e => { if (e.button) return; e.preventDefault(); rail.setPointerCapture(e.pointerId); rail.classList.add('drag'); slide(e); };
  rail.onpointermove = e => { if (rail.classList.contains('drag')) slide(e); };
  rail.onlostpointercapture = () => rail.classList.remove('drag');

  /* ---------- логотип: квадрат заливает экран, под ним страница возвращается к началу, квадрат сжимается обратно в точку ---------- */
  const wipe = $('#wipe'), dot = $('.logo .lq'); let wiping = false;
  function home() { $('#top').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); view('gal'); filter('all', 0); scrollTo({ top: 0, behavior: 'instant' }); }
  $('.logo').onclick = async e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); if (wiping) return; if (still) return home(); wiping = true;
    const at = () => { const r = dot.getBoundingClientRect(); return `translate(${r.left + r.width / 2 - innerWidth / 2}px,${r.top + r.height / 2 - innerHeight / 2}px) scale(${r.width / 64})`; };
    const full = () => `translate(0px,0px) scale(${Math.max(innerWidth, innerHeight) / 64 * 1.06})`;
    const run = (a, b, ms, ez) => Promise.race([wipe.animate([{ transform: a }, { transform: b }], { duration: ms, easing: ez, fill: 'forwards' }).finished, pause(ms + 200)]);
    try {
      wipe.hidden = false; dot.style.opacity = 0;
      await run(at(), full(), 480, 'cubic-bezier(.7,0,.2,1)');
      home(); await pause(130);
      await run(full(), at(), 620, 'cubic-bezier(.7,0,.15,1)');
    } finally { dot.style.opacity = ''; wipe.hidden = true; wipe.getAnimations().forEach(x => x.cancel()); wiping = false; }
  };

  /* переход на страницу «Обо мне»: квадрат растёт из места щелчка и заливает экран */
  addEventListener('click', e => {
    const a = e.target.closest('a[href="about.html"]'); if (!a || still || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault(); if (wiping) return; wiping = true; wipe.hidden = false;
    wipe.animate([{ transform: `translate(${e.clientX - innerWidth / 2}px,${e.clientY - innerHeight / 2}px) scale(.1)` }, { transform: `scale(${Math.max(innerWidth, innerHeight) / 64 * 1.06})` }], { duration: 460, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
    setTimeout(() => { location.href = a.href; }, 470);
  });
  addEventListener('pageshow', e => { if (e.persisted) { wipe.hidden = true; wipe.getAnimations().forEach(x => x.cancel()); wiping = false; } });

  /* ---------- квадратный курсор ---------- */
  const cu = $('#cur'), LEFT = '<svg viewBox="0 0 28 20"><path d="M27 10H2M10 2l-8 8 8 8"/></svg>', RIGHT = '<svg viewBox="0 0 28 20"><path d="M1 10h25M18 2l8 8-8 8"/></svg>'; let cuK = '', cx = -1, cy = -1;
  function cursor() {
    if (cx < 0 && !cuK) return;
    const e = cx < 0 || dlg.open ? null : document.elementFromPoint(cx, cy), p = e?.closest('.pn'), g = e?.closest('#grid button,.it'); let k = '';
    if (p) { const i = +p.dataset.i; k = i === now() ? (WORK[i][1] === 'web' ? ARROW : PLAY) : near(L.indexOf(i) - cur) < 0 ? LEFT : RIGHT; } else if (g) k = g.dataset.i && WORK[g.dataset.i][1] === 'video' ? PLAY : ARROW;
    if (k && k !== cuK) cu.innerHTML = cuK = k; cu.classList.toggle('on', !!k); cu.style.translate = `${cx}px ${cy}px`;
  }
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.documentElement.classList.add('sqc');
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { cx = e.clientX; cy = e.clientY; cursor(); } });
    addEventListener('scroll', cursor, { passive: true }); addEventListener('pointerdown', () => cu.classList.add('dn')); addEventListener('pointerup', () => cu.classList.remove('dn')); addEventListener('pointercancel', () => cu.classList.remove('dn'));
    document.documentElement.addEventListener('pointerleave', () => { cx = -1; cu.classList.remove('on'); });
  }

  /* ---------- загрузка ---------- */
  const want = WORK.findIndex(w => w[0] === Q.get('p')), after = () => { if (want >= 0) show(want); };
  function intro() {
    const O = $('#load'), root = document.documentElement; if (still) { O.remove(); after(); return; }
    root.classList.add('wait');
    const ready = Promise.all([document.fonts?.ready, ...[0, 1, N - 1].map(i => pn[mod(cur + i)].querySelector('.md img').decode().catch(() => 0))]);
    Promise.all([Promise.race([ready, pause(3000)]), pause(620)]).then(() => {
      const q = O.firstElementChild, t = $('#h1 .sq').getBoundingClientRect(), end = () => { root.classList.remove('wait'); O.remove(); after(); };
      if (want >= 0 || scrollY > 40 || !t.width) return end();
      q.style.animation = 'none'; O.classList.add('out');
      q.animate([{ transform: 'none' }, { transform: `translate(${t.left + t.width / 2 - innerWidth / 2}px,${t.top + t.height / 2 - innerHeight / 2}px) rotate(180deg) scale(${t.width / 64})` }], { duration: 720, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' });
      setTimeout(end, 740);
    });
  }
  draw(); filter('all', Math.max(0, want)); spy(); intro(); document.fonts?.ready.then(measure);
})();
