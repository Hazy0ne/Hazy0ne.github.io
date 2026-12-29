(() => {
  const T = {
    en: { n1: 'Page one', n2: 'Token', wal: 'Connect wallet', read: 'Read page one', lead: 'First NFT manga with weekly publication',
      p: ['The age of the shogun', 'Two nations stand against each other', 'A new generation of Yakuza', 'Neither side gives up its ground', 'Everyone here is trying to survive'],
      tH: 'One token opens every issue', t1: 'You need one token to read “Kujiro No Konton” on your account.', t2: 'A new part comes out every week, for token holders.', t3: 'The latest and all previous parts stay open to you for as long as you hold the token.',
      off: 'Wallet connection is switched off in this portfolio version.', note: 'Portfolio version. The characters are from the original project, the panels of page one are generated.' },
    ru: { n1: 'Первая страница', n2: 'Токен', wal: 'Подключить кошелёк', read: 'Читать первую страницу', lead: 'Первая NFT-манга с еженедельным выпуском',
      p: ['Эпоха сёгуна', 'Две нации стоят друг против друга', 'Якудза нового поколения', 'Ни одна сторона не сдаёт позиции', 'Каждый пытается выжить в этом мире'],
      tH: 'Один токен открывает все выпуски', t1: 'Нужен один токен, чтобы читать «Kujiro No Konton» в своём аккаунте.', t2: 'Новая часть выходит каждую неделю, для владельцев токена.', t3: 'Последняя и все прошлые части открыты, пока токен у вас.',
      off: 'В этой версии для портфолио подключение кошелька отключено.', note: 'Версия для портфолио. Герои из исходного проекта, кадры первой страницы сгенерированы.' }
  };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const IMG = ['town', 'armies', 'rain', 'blade', 'gate'];
  $('#pg').innerHTML = IMG.map((n, i) => `<figure class="f${i + 1}"><div><img src="a/${n}.webp" alt="" ${i ? 'loading="lazy"' : ''}></div><figcaption></figcaption></figure>`).join('');
  function lang(l) {
    document.documentElement.lang = l; $$('[data-t]').forEach(e => { e.textContent = T[l][e.dataset.t]; });
    $$('figcaption').forEach((e, i) => { e.textContent = T[l].p[i]; }); $$('.ln button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  }
  $$('.ln button').forEach(b => { b.onclick = () => lang(b.dataset.l); });
  lang((navigator.language || '').startsWith('ru') ? 'ru' : 'en');

  let t; $$('.w').forEach(b => { b.onclick = () => { const s = $('#say'); s.textContent = T[document.documentElement.lang].off; s.className = 'on'; clearTimeout(t); t = setTimeout(() => { s.className = ''; }, 3600); }; });

  /* кадры раскрываются, когда до них долистали */
  if (!still && 'IntersectionObserver' in window) {
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('hid'); o.unobserve(e.target); } }), { threshold: .18 });
    $$('figure').forEach(f => { f.classList.add('hid'); o.observe(f); });
  }
  /* слои обложки: мышь и прокрутка двигают кита, героев и название с разной скоростью */
  const top = $('#top'), cd = $('#cd'); let mx = 0, my = 0, x = 0, y = 0, raf = 0;
  const tick = () => { raf = 0; x += (mx - x) * .09; y += (my - y) * .09; top.style.setProperty('--x', x.toFixed(4)); top.style.setProperty('--y', y.toFixed(4)); if (Math.abs(mx - x) + Math.abs(my - y) > .002) raf = requestAnimationFrame(tick); };
  if (!still) {
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; raf ||= requestAnimationFrame(tick); });
    addEventListener('scroll', () => { if (scrollY < innerHeight) top.style.setProperty('--s', (scrollY / innerHeight).toFixed(3)); }, { passive: true });
    cd.onpointermove = e => { const r = cd.getBoundingClientRect(), a = (e.clientX - r.left) / r.width - .5, b = (e.clientY - r.top) / r.height - .5; cd.style.setProperty('--a', a * 26 + 'deg'); cd.style.setProperty('--b', b * -20 + 'deg'); cd.style.setProperty('--g', (a + .5) * 100 + '%'); };
    cd.onpointerleave = () => { cd.style.setProperty('--a', '-9deg'); cd.style.setProperty('--b', '4deg'); };
  }
})();
