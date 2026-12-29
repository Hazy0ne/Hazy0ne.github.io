(() => {
  const T = {
    ru: { skip: 'К тексту', hi: 'Привет', ld: 'Я Виктор Бердаков. Создаю сайты и видео для бизнеса в Европе.', w0: 'Сервис', d0: 'У меня был свой сервисный центр, и я знаю, как важно быстро увидеть цену, найти нужную услугу и оставить заявку.', b0: 'Посчитать цену', w1: 'Сайты', d1: 'Делаю сайты с нуля и переделываю старые. С телефона на них легко забронировать, заказать или спросить.', b1: 'Открыть сайт', w2: 'Видео', d2: 'Делаю короткие вертикальные ролики с 3D-персонажами, озвучкой, музыкой, графиками и картами.', b2: 'Включить ролик', w3: 'Белград', d3: 'Здесь я живу, а работаю с бизнесом по всей Европе. Начать просто: пришлите пару слов о бизнесе и адрес сайта, если он есть.', b3: 'Как это проходит', s: 'Лично веду каждый проект от первой идеи до запуска. Вы пишете мне, и отвечаю тоже я', eh: 'Расскажите о проекте', ep: 'Посмотрю ваш сайт или начнём с нуля.', title: 'Виктор Бердаков' },
    en: { skip: 'Skip to text', hi: 'Hello', ld: 'I’m Viktor Berdakov. I make websites and video for businesses in Europe.', w0: 'Service', d0: 'I used to own a service centre, so I know how much it matters to see the price quickly, find the right service and send a request.', b0: 'Work out a price', w1: 'Websites', d1: 'I build websites from scratch and redo old ones. People can easily book, order or ask from their phone.', b1: 'Open a site', w2: 'Video', d2: 'I make short vertical reels with 3D characters, voice-over, music, charts and maps.', b2: 'Play a reel', w3: 'Belgrade', d3: 'This is where I live, and I work with businesses across Europe. To start, send a few words about your business, and your site’s address if you have one.', b3: 'How it goes', s: 'I run every project myself, from the first idea to launch. You write to me, and I am the one who answers', eh: 'Tell me about your project', ep: 'I will look at your site, or we start from scratch.', title: 'Viktor Berdakov' },
    it: { skip: 'Vai al testo', hi: 'Ciao', ld: 'Sono Viktor Berdakov. Creo siti web e video per aziende in Europa.', w0: 'Officina', d0: 'Avevo un centro assistenza tutto mio e so quanto conta vedere subito il prezzo, trovare il servizio giusto e inviare una richiesta.', b0: 'Calcola il prezzo', w1: 'Siti', d1: 'Creo siti da zero e rifaccio quelli vecchi. Dal telefono è facile prenotare, ordinare o chiedere.', b1: 'Apri un sito', w2: 'Video', d2: 'Faccio brevi video verticali con personaggi 3D, voce, musica, grafici e mappe.', b2: 'Guarda un video', w3: 'Belgrado', d3: 'Vivo qui e lavoro con aziende in tutta Europa. Per iniziare bastano due parole sulla vostra attività e l’indirizzo del sito, se ne avete uno.', b3: 'Come si lavora', s: 'Seguo di persona ogni progetto, dalla prima idea alla pubblicazione. Scrivete a me, e a rispondere sono io', eh: 'Parlatemi del progetto', ep: 'Guardo il vostro sito, oppure partiamo da zero.', title: 'Viktor Berdakov' },
    de: { skip: 'Zum Text', hi: 'Hallo', ld: 'Ich bin Viktor Berdakov. Ich mache Websites und Videos für Unternehmen in Europa.', w0: 'Service', d0: 'Ich hatte ein eigenes Servicecenter und weiß, wie wichtig es ist, schnell den Preis zu sehen, die passende Leistung zu finden und anzufragen.', b0: 'Preis berechnen', w1: 'Websites', d1: 'Ich baue neue Websites und überarbeite alte. Am Handy kann man damit leicht buchen, bestellen oder anfragen.', b1: 'Website öffnen', w2: 'Video', d2: 'Ich mache kurze Hochkant-Videos mit 3D-Figuren, Sprecher, Musik, Diagrammen und Karten.', b2: 'Video abspielen', w3: 'Belgrad', d3: 'Hier lebe ich, und ich arbeite mit Unternehmen in ganz Europa. Für den Anfang reichen ein paar Worte über Ihr Unternehmen und die Adresse Ihrer Website, falls es eine gibt.', b3: 'So läuft es ab', s: 'Ich betreue jedes Projekt selbst, von der ersten Idee bis zum Start. Sie schreiben mir, und ich antworte Ihnen', eh: 'Erzählen Sie mir von Ihrem Projekt', ep: 'Ich sehe mir Ihre Website an, oder wir fangen neu an.', title: 'Viktor Berdakov' }
  };
  history.scrollRestoration = 'manual';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ez = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
  let G = new URLSearchParams(location.search).get('l'); try { G = G || localStorage.getItem('berdakov-lang'); } catch { /* память недоступна */ }
  G = G || (navigator.language || 'en').slice(0, 2); if (!T[G]) G = 'en'; try { localStorage.setItem('berdakov-lang', G); } catch { /* память недоступна */ }

  /* ---------- тексты ---------- */
  let words = [], anchors = [];
  function draw() {
    const t = { ...TXT[G], ...T[G] }; root.lang = G; $('#lang').value = G; document.title = `${t.title}. BERDAKOFF`;
    $$('[data-t]').forEach(e => { e.textContent = t[e.dataset.t]; });
    $$('.wd').forEach(e => { const s = t[e.dataset.w]; e.setAttribute('aria-label', s); e.innerHTML = [...s].map((c, i) => `<span class="c" aria-hidden="true" style="--i:${i}"><b>${c}</b></span>`).join('') + '<i class="a"></i>'; });
    const w = t.s.split(' ');
    $('#say2').innerHTML = w.map((x, i) => i === w.length - 1 ? `<span style="white-space:nowrap">${x}<i class="a"></i></span>` : `<span>${x}</span>`).join(' ');
    words = $$('#say2 span'); anchors = $$('.a');
    $('[data-c=whatsapp]').href = `https://wa.me/${ME.whatsapp}?text=${encodeURIComponent(t.hi)}`; $('[data-c=telegram]').href = `https://t.me/${ME.telegram}`; const m = $('[data-c=email]'); m.href = `mailto:${ME.email}`; m.textContent = ME.email;
    measure();
  }

  /* ---------- прокрутка: страница едет сама, а слои догоняют её мягко ---------- */
  const P = $$('.p'), hero = $('#hero'), line = $('#line2'), end = $('#end'), fly = $('#fly'), man = $('.man'), B = $('.B:not(.b0)'), B0 = $('.b0'), bg = $('.bg'), say = $('.say'), rail = $('#rail'), gl = $$('.grid-l i');
  let H = innerHeight, W = innerWidth, box = [], stops = [], s = scrollY, raf = 0, px = 0, py = 0, tx = 0, ty = 0;
  const top = e => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; };
  function measure() {
    H = innerHeight; W = innerWidth; box = P.map(e => [top(e), e.offsetHeight]);
    stops = [0, ...box.map(([y, h]) => y + h / 2 - H / 2), top(line) + line.offsetHeight - H, top(end) - H * .45]; go();
  }
  function frame() {
    raf = 0; s += (scrollY - s) * .14; if (Math.abs(scrollY - s) < .3) s = scrollY; const lag = scrollY - s;
    px += (tx - px) * .08; py += (ty - py) * .08; if (Math.abs(tx - px) + Math.abs(ty - py) < .002) { px = tx; py = ty; }
    /* первый экран */
    const h = clamp(s / (hero.offsetHeight - H * .2)), small = W <= 820;
    if (h < 1) {
      man.style.transform = `translate3d(${px * 14}px,${h * 6 * H / 100 + py * 6}px,0) scale(${1 + h * .3})`;
      B.style.transform = `translate3d(${px * -28 - h * W * .2}px,${py * -12}px,0) scale(${1 + h * .18})`;
      B0.style.transform = B.style.transform;
      bg.style.transform = `translate3d(${px * -10}px,${h * -5 * H / 100}px,0)`;
      say.style.transform = `translate3d(${px * 6}px,${-h * H * (small ? .3 : .62)}px,0)`;
    }
    /* разделы */
    P.forEach((e, i) => {
      const [y, n] = box[i], q = (s + H / 2 - y - n / 2) / H; if (Math.abs(q) > 1.35) return;
      const [ph, wd, tx2] = [e.children[0], e.children[1], e.children[2]], d = e.matches('.l') ? 1 : -1, k = small ? .45 : 1;
      if (scrollY + H * .82 > top(wd)) wd.classList.add('in');
      const open = ez(clamp((q + 1.05) / .75)); ph.style.clipPath = `inset(${(1 - open) * 62}% 0 0 0)`; ph.style.transform = `translate3d(0,${lag + q * -H * .05 * k}px,0)`;
      const im = `translate3d(0,${(q * 10).toFixed(2)}%,0)`; ph.children[0].style.transform = ph.children[1].style.transform = im;
      wd.style.transform = `translate3d(${(-d * q * W * (small ? .03 : .13)).toFixed(1)}px,${(lag - q * H * .1 * k).toFixed(1)}px,0)`;
      tx2.style.transform = `translate3d(0,${(lag - q * H * (small ? .04 : .22)).toFixed(1)}px,0)`;
      if (!fine) lens(ph, .5 + Math.sin(q * 5) * .28, .5 + q * .55, .46);
    });
    gl.forEach((e, i) => e.style.setProperty('--k', (((s / H) * (.16 + i * .07) + i * .27) % 1).toFixed(4)));
    /* мысль */
    const l = clamp((s - top(line) + H * .35) / (line.offsetHeight - H * .85)), on = Math.ceil(l * words.length); words.forEach((e, i) => e.classList.toggle('on', i < on));
    square(); rail.style.setProperty('--y', scrollY / Math.max(1, root.scrollHeight - H)); $('#top').classList.toggle('on', scrollY > 30 && !root.classList.contains('full'));
    if (s !== scrollY || px !== tx || py !== ty) go();
  }
  const go = () => { if (!still && !raf) raf = requestAnimationFrame(frame); };

  /* ---------- квадрат: точка каждого слова перелетает к следующему, а в конце заполняет экран ---------- */
  const at = i => { if (i >= anchors.length) return { x: W / 2, y: H / 2, w: W < 821 ? 26 : 44 }; const r = anchors[i].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; };
  function square() {
    let i = 0; while (i < stops.length - 2 && s >= stops[i + 1]) i++;
    const t = ez(clamp(((s - stops[i]) / Math.max(1, stops[i + 1] - stops[i]) - .22) / .56)), a = at(i), b = at(i + 1), g = ez(clamp((s - stops.at(-1) - H * .1) / (H * .85)));
    const w = mix(mix(a.w, b.w, t), Math.max(W, H) * 1.12, g * g), x = mix(mix(a.x, b.x, t), W / 2, g), y = mix(mix(a.y, b.y, t), H / 2, g) - Math.sin(t * Math.PI) * H * .07;
    fly.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${((i + t) * 90 + g * 90).toFixed(1)}deg) scale(${(w / 64).toFixed(4)})`;
    const f = g > .97; end.classList.toggle('full', f); root.classList.toggle('full', f); fly.style.zIndex = g > .02 ? 5 : 4;
  }

  /* ---------- лупа ---------- */
  function lens(ph, x, y, k) { const w = ph.offsetWidth, z = w * k, im = ph.children[1], q = ph.style; ph.children[2].classList.add('on'); const off = im.getBoundingClientRect().top - ph.getBoundingClientRect().top; q.setProperty('--ls', z + 'px'); q.setProperty('--mx', x * w - z / 2 + 'px'); q.setProperty('--fy', y * ph.offsetHeight - z / 2 + 'px'); q.setProperty('--my', y * ph.offsetHeight - z / 2 - off + 'px'); }
  if (fine) P.forEach(e => { const ph = e.children[0]; ph.onpointermove = v => { const r = ph.getBoundingClientRect(); lens(ph, (v.clientX - r.left) / r.width, (v.clientY - r.top) / r.height, .56); }; ph.onpointerleave = () => { ph.style.setProperty('--ls', '0px'); ph.children[2].classList.remove('on'); }; });
  if (fine) addEventListener('pointermove', e => { tx = e.clientX / W * 2 - 1; ty = e.clientY / H * 2 - 1; go(); });

  /* ---------- шапка, язык, линия прокрутки ---------- */
  $('#lang').onchange = e => { G = e.target.value; try { localStorage.setItem('berdakov-lang', G); } catch { /* память недоступна */ } draw(); requestAnimationFrame(() => $('#hero .wd').classList.add('in')); };
  $('#burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#top').classList.toggle('open'));
  const slide = e => { const r = rail.getBoundingClientRect(); scrollTo({ top: clamp((e.clientY - r.top) / r.height) * (root.scrollHeight - innerHeight), behavior: 'instant' }); };
  rail.onpointerdown = e => { if (e.button) return; e.preventDefault(); rail.setPointerCapture(e.pointerId); rail.classList.add('drag'); slide(e); }; rail.onpointermove = e => { if (rail.classList.contains('drag')) slide(e); }; rail.onlostpointercapture = () => rail.classList.remove('drag');
  /* уход на другую страницу: квадрат заливает экран */
  addEventListener('click', e => { const a = e.target.closest('a[href^="index.html"]'); if (!a || still || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); const c = document.createElement('i'); c.className = 'cv'; document.body.append(c); c.animate([{ transform: `translate(${e.clientX - W / 2}px,${e.clientY - H / 2}px) scale(.1)` }, { transform: `scale(${Math.max(W, H) / 64 * 1.06})` }], { duration: 460, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }); setTimeout(() => { location.href = a.href; }, 470); });
  addEventListener('pageshow', () => $$('.cv').forEach(x => x.remove()));
  addEventListener('scroll', go, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure);
  draw(); if (still) $$('.wd').forEach(e => e.classList.add('in'));
  (document.fonts?.ready || Promise.resolve()).then(() => { measure(); $('#hero .wd').classList.add('in'); });
})();
