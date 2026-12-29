(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = window.TOURS, byId = id => T.find(t => t.id === +id), verbOf = t => THEMES.find(v => v.t.includes(t.id));
  const PHONE = '33639980107', MAIL = 'bonjour@vera-morel.example';
  const img = (t, b) => `assets/img/${t.id}${b ? 'b' : ''}.webp`, ph = n => `assets/img/go_${n}.webp`;
  const price = t => t.p ? `${t.f ? 'от ' : ''}${t.p} €` : 'по запросу';
  const plural = (n, a, b, c) => { const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? a : d > 1 && d < 5 && (h < 12 || h > 14) ? b : c; };
  const people = g => `${g} ${g === 'от 1' || /[–]4$/.test(g) || /[–]3$/.test(g) ? 'человека' : 'человек'}`;
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* закрыто */ } } };

  /* ---------- моя поездка ---------- */
  let plan = (store.get('gm3-plan') || []).filter(byId), form = {};
  const has = id => plan.includes(+id);
  const word = (on, c) => c === 'drop' ? 'Убрать' : on ? 'В поездке' : 'Взять в поездку';
  const add = (t, c = '') => `<button type="button" class="add ${c}" data-add="${t.id}" data-c="${c}" aria-pressed="${has(t.id)}">${word(has(t.id), c)}<span class="vh">: ${esc(t.n)}</span></button>`;
  function sync() {
    store.set('gm3-plan', plan);
    $$('[data-add]').forEach(b => { b.setAttribute('aria-pressed', has(b.dataset.add)); b.firstChild.textContent = word(has(b.dataset.add), b.dataset.c); });
    const c = $('#count'); c.textContent = plan.length; c.hidden = !plan.length;
  }
  let tt; const toast = s => { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1900); };

  const PIC = { paris: 'paris', museum: 'musee', table: 'table', normandy: 'mont', castle: 'chateau', town: 'ville', fate: 'dame' };
  const GLASS = ['#2746e8', '#d4143c', '#ffb52e', '#12936a'];
  const roman = n => [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
  /* буквица: первая буква в цветном стекле */
  const cap = (s, i = 0) => { const m = s.match(/^[«"]?/)[0].length; return `<span class="cap" style="--g:${GLASS[i % 4]}" aria-hidden="true">${esc(s[m])}</span><span class="vh">${esc(s.slice(0, m + 1))}</span>${esc(s.slice(m + 1))}`; };

  $('#top').innerHTML = `<a class="logo" href="#/" aria-label="Вера Морель, на главную"><b>Vera Morel</b><small>гид по старой Франции</small></a>
    <nav id="nav" aria-label="Разделы"><a href="#/tours">Маршруты</a><a href="#/guide">О Вере</a><a href="#/services">Услуги</a></nav>
    <a class="trip-l" href="#/plan">Моя поездка<span id="count" hidden></span></a>`;
  $('#foot').innerHTML = `<p><b>Вера Морель</b><a href="tel:+${PHONE}">+33 6 39 98 01 07</a><a href="https://wa.me/${PHONE}">WhatsApp</a><a href="https://t.me/+${PHONE}">Telegram</a><a href="mailto:${MAIL}">${MAIL}</a></p>
    <p>Демонстрационный проект: гид, контакты, цены и отзывы выдуманы, фотографии сгенерированы.</p>`;

  const row = t => `<li><a href="#/tour/${t.id}"><img src="${img(t)}" alt="" loading="lazy"><span><b>${esc(t.n)}</b>${t.t}, ${price(t)}</span></a>${add(t)}</li>`;
  const list = a => `<ul class="list">${a.map(row).join('')}</ul>`;

  /* ---------- главная ---------- */
  let at = 2;
  const PETAL = 'M-43-192L-89-362C-89-408-46-438 0-462C46-438 89-408 89-362L43-192Q0-203-43-192Z';
  function home() {
    view(`<section class="hero" id="hero">
      <div class="h-t"><h1>Старая Франция при живом свете</h1><p class="h-l">Вера Морель водит по соборам, замкам и городам, где камень помнит имена. Поверните витраж и выберите год.</p>
        <div id="now" aria-live="polite"></div>
        <div class="h-n"><button type="button" class="arr" data-s="-1" aria-label="Раньше">‹</button><button type="button" class="arr" data-s="1" aria-label="Позже">›</button><span id="pos"></span></div></div>
      <svg class="rose" viewBox="-500 -500 1000 1000" role="group" aria-label="Витраж: двенадцать маршрутов">
        <defs><clipPath id="pt"><path d="${PETAL}"/></clipPath><clipPath id="ey"><circle r="172"/></clipPath></defs>
        <circle class="ring" r="494"/>
        <g id="wheel">${ROSE.map(([y, , id], i) => { const t = byId(id); return `<g transform="rotate(${i * 30})"><g class="pt" data-i="${i}" role="button" tabindex="0" aria-label="${y}: ${esc(t.n)}" style="--i:${i};--g:${GLASS[i % 4]}"><g clip-path="url(#pt)"><image href="${img(t)}" x="-135" y="-464" width="270" height="274" preserveAspectRatio="xMidYMid slice"/><path class="gl" d="${PETAL}"/></g><path class="ln" d="${PETAL}"/></g>
          <g class="qf" transform="rotate(15) translate(0 -449)" fill="${GLASS[(i + 2) % 4]}"><circle cx="-11" r="13"/><circle cx="11" r="13"/><circle cy="-11" r="13"/><circle cy="11" r="13"/></g></g>`; }).join('')}</g>
        <g clip-path="url(#ey)" id="eye"></g><circle class="ring" r="181"/>
      </svg></section>

    <section class="themes"><h2>Войдите в любое окно</h2><ul>${THEMES.map((v, i) => `<li><a href="#/tours/${v.k}" style="--g:${GLASS[i % 4]}"><span class="win"><img src="${ph(PIC[v.k])}" alt="" loading="lazy"></span><b>${v.n}</b><small>${v.t.length} ${plural(v.t.length, 'маршрут', 'маршрута', 'маршрутов')}</small></a></li>`).join('')}</ul></section>

    <section class="nave"><img class="bg" src="${ph('nef')}" alt="" loading="lazy"><div class="n-g"><span class="win"><img src="assets/img/guide.webp" alt="Вера Морель" loading="lazy"></span>
      <div><h2>Голос, который ведёт по камням</h2><p>Вера живёт во Франции двадцать лет. Она частный гид с французской лицензией, а маршруты придумывает сама: для пары, семьи или компании друзей.</p><a class="btn" href="#/guide">Познакомиться</a></div></div></section>

    <section class="folio"><div id="say" aria-live="polite"></div><div class="f-n"><button type="button" class="btn dark" id="next">Следующий отзыв</button></div></section>

    <section class="call"><h2>Когда вас ждать?</h2><p>Отметьте маршруты и даты, сообщение Вере сложится само.</p><a class="btn" href="#/plan">Собрать поездку</a></section>`);

    let turn = -at * 30;
    const W = $('#wheel'), P = $$('.pt');
    const paint = () => {
      const [y, what, id] = ROSE[at], t = byId(id);
      W.style.transform = `rotate(${turn}deg)`; P.forEach((p, i) => { p.classList.toggle('on', i === at); p.setAttribute('aria-pressed', i === at); });
      $('#hero').style.setProperty('--g', at % 4 === 2 ? '#a8325a' : GLASS[at % 4]);
      $('#eye').innerHTML = `<image href="${img(t)}" x="-262" y="-175" width="524" height="350" preserveAspectRatio="xMidYMid slice"/>`;
      $('#now').innerHTML = `<p class="yr"><span aria-hidden="true">${roman(y)}</span><i>${y}</i></p><p class="wh">${what}</p><h3><a href="#/tour/${id}">${esc(t.n)}</a></h3><p class="pr">${t.t}, ${price(t)}</p><div class="bt"><a class="btn" href="#/tour/${id}">Открыть маршрут</a>${add(t)}</div>`;
      $('#pos').textContent = `${at + 1} из 12`;
    };
    const go = i => { const n = (i + 12) % 12; let d = n - at; if (d > 6) d -= 12; if (d < -6) d += 12; turn -= d * 30; at = n; paint(); };
    P.forEach((p, i) => { p.onclick = () => go(i); p.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } }; });
    $$('.arr').forEach(b => { b.onclick = () => go(at + +b.dataset.s); });
    paint(); requestAnimationFrame(() => requestAnimationFrame(() => $('.rose') && $('.rose').classList.add('lit')));

    let k = 0; const say = () => { const v = REVIEWS[k]; $('#say').innerHTML = `<blockquote><p>${cap(v.q, k)}</p><footer>${v.w}. ${v.t}</footer></blockquote>`; };
    $('#next').onclick = () => { k = (k + 1) % REVIEWS.length; say(); }; say();
  }

  /* ---------- маршруты ---------- */
  function tours(k) {
    const v = THEMES.find(x => x.k === k);
    const nav = `<nav class="chips" aria-label="Темы"><a href="#/tours" ${v ? '' : 'aria-current="page"'}>Все</a>${THEMES.map(x => `<a href="#/tours/${x.k}" ${x === v ? 'aria-current="page"' : ''}>${x.n}</a>`).join('')}</nav>`;
    if (v) return view(`<section class="head" style="--g:${GLASS[THEMES.indexOf(v) % 4]}"><img src="${ph(PIC[k])}" alt="" style="object-position:50% ${{ paris: 38, museum: 32, table: 66, normandy: 42, castle: 34, town: 46, fate: 24 }[k]}%"><div><h1>${v.n}</h1><p>${v.d}</p></div></section>${nav}${list(v.t.map(byId))}`);
    view(`<section class="plain"><h1>Все маршруты</h1><p>49 прогулок и поездок. Цена за группу, а не за человека.</p></section>${nav}${THEMES.map(x => `<section class="grp"><h2>${x.n}</h2>${list(x.t.map(byId))}</section>`).join('')}`);
  }
  function tour(id) {
    const t = byId(id); if (!t) return tours();
    const v = verbOf(t), n = THEMES.indexOf(v), i = v.t.indexOf(t.id), r = ROSE.find(x => x[2] === t.id);
    const near = [1, 2, 3].map(j => v.t[(i + j) % v.t.length]).filter((x, j, a) => x !== t.id && a.indexOf(x) === j).map(byId);
    const facts = [['Дорога', t.s && t.s.length > 1 && t.s.join(', ')], ['Группа', t.g && people(t.g)], ['Включено', t.i], ['Отдельно', t.o], ['Встреча', t.m], ...dtFacts(t.id)].filter(x => x[1]);
    view(`<article class="tour" style="--g:${GLASS[n % 4]}"><div class="t-w"><span class="win"><img src="${img(t)}" alt="${esc(t.n)}"></span></div>
      <div class="t-b"><p class="cr"><a href="#/tours/${v.k}">${v.n}</a>${r ? `<span>${r[0]} год</span>` : ''}</p><h1>${esc(t.n)}</h1>
        <div class="t-p"><p><b>${price(t)}</b> ${t.p ? t.id === 105 ? 'за файл' : 'за группу' : ''}</p><p><b>${t.t}</b></p><div class="bt">${add(t, 'fill')}<a href="https://wa.me/${PHONE}?text=${encodeURIComponent(`Вера, здравствуйте! Меня интересует «${t.n}».`)}">Спросить в WhatsApp</a></div></div>
        <p class="lead">${cap(t.d, n)}</p>
        <dl>${facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
        ${t.x ? `<h2>Другие варианты</h2><table>${t.x.map(([a, p]) => `<tr><th scope="row">${a}</th><td>${p} €</td></tr>`).join('')}</table>` : ''}</div></article>
      ${dtHTML(t)}
      <section class="grp"><h2>Рядом по теме</h2>${list(near)}</section>`);
  }
  function guide() {
    view(`<article class="tour" style="--g:${GLASS[1]}"><div class="t-w"><span class="win"><img src="assets/img/guide.webp" alt="Вера Морель за столиком парижского кафе"></span></div><div class="t-b"><h1>Вера Морель</h1>
      <p class="lead">${cap('Вера показывает Францию через камень, свет и истории людей, которые здесь жили.', 1)}</p>
      <dl><div><dt>Во Франции</dt><dd>двадцать лет, работает частным гидом</dd></div><div><dt>В туризме</dt><dd>начинала в небольшом бюро путешествий</dd></div><div><dt>Образование</dt><dd>историческое и лицензия гида, выданная во Франции</dd></div><div><dt>На чём ездим</dt><dd>седан, для компаний минивэн</dd></div></dl></div></article>
      <section class="folio qs"><h2>Говорят гости</h2><div>${REVIEWS.map((v, i) => `<blockquote><p>${cap(v.q, i)}</p><footer>${v.w}. ${v.t}</footer></blockquote>`).join('')}</div></section>`);
  }
  function services() {
    view(`<section class="plain"><h1>Кроме экскурсий</h1><p>Вера договорится, забронирует и встретит. Цены зависят от дат, спросите в сообщении.</p></section><dl class="serv">${SERVICES.map(([a, b], i) => `<div style="--g:${GLASS[i % 4]}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="pad"><a class="btn" href="#/plan">Написать Вере</a></p>`);
  }
  function planPage() {
    const L = plan.map(byId), known = L.filter(t => t.p), sum = known.reduce((s, t) => s + t.p, 0), today = new Date().toLocaleDateString('sv');
    view(`<div class="trip"><section class="t-l"><h1>Моя поездка</h1>
      ${L.length ? `<ul>${L.map(t => `<li><a href="#/tour/${t.id}"><img src="${img(t)}" alt=""><span><b>${esc(t.n)}</b>${t.t}, ${price(t)}</span></a><button type="button" class="x" data-add="${t.id}" data-c="drop" aria-pressed="true">Убрать<span class="vh">: ${esc(t.n)}</span></button></li>`).join('')}</ul>
        <p class="t-s">${known.length ? `<b>от ${sum} €</b> за всю группу, без входных билетов. ` : ''}${known.length < L.length ? 'Есть маршруты с ценой по запросу. ' : ''}Точную цену назовёт Вера.</p><a href="#/tours">Добавить ещё маршрут</a>` : '<p class="t-s">Здесь появятся маршруты, которые вы отметите кнопкой «Взять в поездку». Можно и сразу написать Вере, она подскажет.</p><p><a class="btn" href="#/tours">Посмотреть маршруты</a></p>'}</section>
      <div class="ask"><form id="ask">
        <label class="w">Как вас зовут<input name="name" autocomplete="name"></label>
        <label>Приезжаете<input name="from" type="date" min="${today}"></label><label>Уезжаете<input name="to" type="date" min="${today}"></label>
        <label class="w">Сколько вас<select name="n">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option ${n === 2 ? 'selected' : ''}>${n}</option>`).join('')}<option>больше 8</option></select></label>
        <label class="w">Что ещё важно<textarea name="note" rows="4" placeholder="Например: едем с детьми 8 и 12 лет"></textarea></label></form>
      <div class="msg"><h2>Сообщение готово</h2><p id="msg"></p><a class="btn" id="wa" href="#">Отправить в WhatsApp</a><button type="button" class="ghost" id="tg">Скопировать для Telegram</button><a class="ghost" id="em" href="#">Письмом</a><p id="hint" role="status">Ничего не уйдёт, пока вы сами не нажмёте «Отправить» в мессенджере.</p></div></div></div>`);
    const f = $('#ask'); Object.entries(form).forEach(([k, v]) => { if (f.elements[k]) f.elements[k].value = v; });
    const d = s => new Date(s + 'T12:00').toLocaleDateString('ru', { day: 'numeric', month: 'long' });
    const text = () => { const v = form; return [`Вера, здравствуйте!${v.name && v.name.trim() ? ` Меня зовут ${v.name.trim()}.` : ''}`, `Мы будем во Франции${v.from && v.to ? ` с ${d(v.from)} по ${d(v.to)}` : v.from ? ` ${d(v.from)}` : ''}, нас ${v.n || 2}.`, plan.length ? `Хотим:\n${plan.map(byId).map(t => `– ${t.n}`).join('\n')}` : 'Помогите, пожалуйста, выбрать маршрут.', (v.note || '').trim(), 'Подскажите, есть ли свободные дни и какой будет цена?'].filter(Boolean).join('\n\n'); };
    const upd = () => {
      form = Object.fromEntries(new FormData(f)); f.elements.to.min = form.from || today;
      if (form.to && form.from && form.to < form.from) { f.elements.to.value = ''; form.to = ''; }
      const s = text(); $('#msg').textContent = s;
      $('#wa').href = `https://wa.me/${PHONE}?text=${encodeURIComponent(s)}`; $('#em').href = `mailto:${MAIL}?subject=${encodeURIComponent('Экскурсии во Франции')}&body=${encodeURIComponent(s)}`;
    };
    f.oninput = upd; f.onsubmit = e => e.preventDefault(); upd();
    $('#tg').onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(text()); } catch (e) { ok = false; } $('#hint').innerHTML = ok ? `Текст скопирован. <a href="https://t.me/+${PHONE}" target="_blank" rel="noopener">Открыть чат в Telegram</a> и вставить.` : 'Скопировать не вышло. Выделите текст и скопируйте вручную.'; };
  }

  /* ---------- маршрутизация ---------- */
  let first = true;
  function view(h) { $('#main').innerHTML = h; }
  function route() {
    const [, p = '', a] = location.hash.replace(/^#/, '').split('/');
    ({ tours: () => tours(a), tour: () => tour(a), guide, services, plan: planPage }[p] || home)();
    $$('#nav a').forEach(x => x.toggleAttribute('aria-current', x.getAttribute('href') === '#/' + p)); $('.trip-l').toggleAttribute('aria-current', p === 'plan');
    document.title = p && p !== 'guide' ? `${$('#main h1').textContent}. Вера Морель` : 'Вера Морель, гид по старой Франции';
    if (!first) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }); } first = false;
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; const id = +b.dataset.add, h = has(id); plan = h ? plan.filter(x => x !== id) : [...plan, id]; sync(); toast(h ? 'Убрали из поездки' : 'Добавили в поездку'); if (location.hash === '#/plan') planPage(); });
  $('.skip').onclick = e => { e.preventDefault(); $('#main').focus(); };
  addEventListener('hashchange', route); route(); sync();
})();
