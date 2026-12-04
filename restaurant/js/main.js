/* =========================================================
   炭火割烹 燈 AKARI — main.js
   ライブラリ不使用 / 100 motions
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const vh = () => window.innerHeight;
  const vw = () => window.innerWidth;

  /* -------------------------------------------------------
     DISH ART — 写真差し替え前提のSVGプレースホルダー
     ------------------------------------------------------- */
  let uid = 0;
  function dishSVG(type) {
    const id = 'd' + (++uid);
    const defs = `<defs>
      <radialGradient id="${id}p" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#2e2924"/><stop offset=".75" stop-color="#191512"/><stop offset="1" stop-color="#0b0908"/></radialGradient>
      <radialGradient id="${id}l" cx="32%" cy="28%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e46a53"/><stop offset="1" stop-color="#9c1f2c"/></linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c165"/><stop offset="1" stop-color="#b9741f"/></linearGradient>
      <filter id="${id}s"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".5"/></filter>
    </defs>`;
    const plate = `<circle cx="200" cy="205" r="172" fill="#000" opacity=".45"/><circle cx="200" cy="200" r="170" fill="url(#${id}p)" stroke="#3b332b" stroke-width="2"/><circle cx="200" cy="200" r="132" fill="none" stroke="#c9a96e" stroke-opacity=".22"/>`;
    let f = '';
    switch (type) {
      case 'sushi': {
        const fish = ['#e8774f', '#b3263a', '#f3e6d6'];
        f = fish.map((c, i) => `<g transform="translate(${130 + i * 70} ${200 + (i - 1) * 10}) rotate(-28)" filter="url(#${id}s)">
          <rect x="-30" y="-16" width="60" height="34" rx="16" fill="#f4efe4"/>
          <rect x="-36" y="-26" width="72" height="30" rx="14" fill="${c}"/>
          ${c === '#e8774f' ? '<path d="M-26 -24 l10 26 M-10 -26 l10 28 M6 -26 l10 28 M22 -24 l8 22" stroke="#fbd6c3" stroke-width="2.4" opacity=".8"/>' : ''}
          ${c === '#b3263a' ? '<path d="M-30 -14 q30 -10 60 0" stroke="#e15b6b" stroke-width="3" fill="none" opacity=".6"/>' : ''}
        </g>`).join('') + `<path d="M268 270 c10 -10 30 -6 30 6 c0 12 -26 14 -30 -6z" fill="#86a845"/>`;
        break;
      }
      case 'sashimi':
        f = [0, 1, 2, 3, 4].map(i => `<g transform="translate(${150 + i * 20} ${175 + i * 8}) rotate(${-40 + i * 12})" filter="url(#${id}s)"><rect x="-22" y="-46" width="44" height="92" rx="10" fill="url(#${id}r)"/><path d="M-14 -36 q14 30 0 70" stroke="#f6a6a6" stroke-width="2" fill="none" opacity=".5"/></g>`).join('')
          + `<path d="M240 140 c40 -10 70 20 60 60 c-30 0 -60 -20 -60 -60z" fill="#4f7a2c"/><path d="M243 143 l52 52" stroke="#365a1c" stroke-width="2"/>
             <circle cx="150" cy="270" r="16" fill="#9bbf4b"/><circle cx="270" cy="265" r="10" fill="#f2d35b"/>`;
        break;
      case 'wagyu':
        f = [0, 1, 2, 3].map(i => `<g transform="translate(${140 + i * 40} ${200 + Math.sin(i) * 14}) rotate(${-12 + i * 6})" filter="url(#${id}s)">
          <rect x="-26" y="-62" width="52" height="124" rx="8" fill="#5a2a1c"/>
          <rect x="-20" y="-56" width="40" height="112" rx="6" fill="#c45a5a"/>
          <path d="M-18 -40 q10 6 20 -2 t18 4 M-18 -10 q12 8 22 0 t14 4 M-16 20 q10 -6 22 2 t12 -2 M-18 44 q14 6 24 -2" stroke="#f4d5cc" stroke-width="2.4" fill="none" opacity=".75"/>
          <path d="M-26 -30 l52 -14 M-26 0 l52 -14 M-26 30 l52 -14" stroke="#2a120a" stroke-width="5" opacity=".55"/>
        </g>`).join('') + `<circle cx="285" cy="285" r="14" fill="#93b54c"/><ellipse cx="120" cy="290" rx="18" ry="8" fill="#eae3d3"/>`;
        break;
      case 'fish':
        f = `<g transform="rotate(-18 200 200)" filter="url(#${id}s)">
          <path d="M80 200 C140 130 260 130 300 200 C260 270 140 270 80 200Z" fill="#c7a27a"/>
          <path d="M300 200 L350 160 L340 200 L350 240Z" fill="#8c6a48"/>
          <path d="M90 200 C150 150 250 150 296 200" fill="none" stroke="#7a4b2a" stroke-width="3" opacity=".6"/>
          <path d="M130 170 l20 60 M170 160 l20 80 M210 160 l20 80 M250 168 l16 64" stroke="#3a2010" stroke-width="5" opacity=".45"/>
          <circle cx="112" cy="192" r="7" fill="#f2eee6"/><circle cx="112" cy="192" r="3" fill="#111"/>
          <path d="M120 230 q-10 6 -24 0" stroke="#f2eee6" stroke-width="3" fill="none" opacity=".7"/>
        </g><path d="M140 290 q20 -24 40 0z" fill="#f2d35b"/><path d="M250 110 c20 -8 40 4 40 20 c-20 4 -36 -6 -40 -20z" fill="#5d8a30"/>`;
        break;
      case 'tempura':
        f = [0, 1, 2].map(i => `<g transform="translate(${150 + i * 50} ${190 + i * 12}) rotate(${-50 + i * 14})" filter="url(#${id}s)">
          <path d="M-20 -70 C10 -80 24 -40 18 0 C14 40 26 60 6 80 C-10 60 -26 40 -24 0 C-26 -30 -34 -60 -20 -70Z" fill="url(#${id}g)"/>
          <circle cx="-6" cy="-40" r="6" fill="#f6d88d" opacity=".7"/><circle cx="6" cy="10" r="7" fill="#f6d88d" opacity=".6"/><circle cx="-8" cy="40" r="5" fill="#f6d88d" opacity=".7"/>
          <path d="M6 80 l10 26 l-18 -10z" fill="#d6402e"/></g>`).join('')
          + `<path d="M250 260 a32 32 0 0 1 56 20 l-56 -20z" fill="#f4d64a"/><path d="M90 230 c30 -20 60 0 40 40 c-30 0 -50 -14 -40 -40z" fill="#eae3d3" opacity=".9"/>`;
        break;
      case 'soup':
        f = `<circle cx="200" cy="200" r="118" fill="#2a0c0c" filter="url(#${id}s)"/><circle cx="200" cy="200" r="104" fill="#5b1414"/>
          <circle cx="200" cy="200" r="92" fill="#c98c3c"/><circle cx="200" cy="200" r="92" fill="url(#${id}l)"/>
          <path d="M160 180 c10 -30 40 -30 46 0 l-6 40 h-30z" fill="#a77b52"/><path d="M152 182 c14 -36 58 -36 62 0z" fill="#6b4524"/>
          <path d="M220 210 c20 -10 40 0 40 16 c-14 8 -34 6 -40 -16z" fill="#f3ede2"/>
          <path d="M175 240 c20 -6 30 6 40 0" stroke="#5d8a30" stroke-width="5" fill="none" stroke-linecap="round"/>
          <circle cx="240" cy="168" r="8" fill="#7dae3a"/>`;
        break;
      case 'rice':
        f = `<circle cx="200" cy="200" r="122" fill="#2b231d" filter="url(#${id}s)"/><circle cx="200" cy="200" r="108" fill="#f3eee3"/>`
          + Array.from({ length: 70 }, (_, i) => { const a = i * 2.4, r = 10 + (i * 37 % 92); return `<ellipse cx="${(200 + Math.cos(a) * r).toFixed(1)}" cy="${(200 + Math.sin(a) * r).toFixed(1)}" rx="5" ry="2.4" transform="rotate(${(i * 47) % 180} ${(200 + Math.cos(a) * r).toFixed(1)} ${(200 + Math.sin(a) * r).toFixed(1)})" fill="#ddd5c4"/>`; }).join('')
          + `<path d="M130 200 C170 150 250 150 280 200 C250 250 170 250 130 200Z" fill="#d97d5b" opacity=".95"/><path d="M280 200 l30 -24 l-6 24 l6 24z" fill="#c4613f"/>
             <path d="M150 190 l14 30 M190 172 l14 52 M230 175 l12 46" stroke="#8b3a22" stroke-width="5" opacity=".5"/><circle cx="150" cy="196" r="4" fill="#111"/>
             <path d="M180 270 c10 -10 20 -10 30 0" stroke="#5d8a30" stroke-width="6" stroke-linecap="round" fill="none"/>`;
        break;
      case 'dessert':
        f = `<rect x="110" y="110" width="180" height="180" rx="30" fill="#e8e0cf" filter="url(#${id}s)"/>
          <circle cx="200" cy="200" r="74" fill="#6f8f3a"/><circle cx="200" cy="200" r="74" fill="url(#${id}l)"/>
          <path d="M140 190 q30 -30 60 -10 t60 0" stroke="#d6a24a" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/>
          <circle cx="225" cy="170" r="13" fill="#b3263a"/><circle cx="240" cy="190" r="11" fill="#9c1f2c"/><path d="M222 157 l4 -10" stroke="#5d8a30" stroke-width="3"/>
          <circle cx="170" cy="230" r="4" fill="#efe8dc"/><circle cx="185" cy="240" r="3" fill="#efe8dc"/><circle cx="160" cy="215" r="3" fill="#efe8dc"/>`;
        break;
      case 'sake':
        f = `<circle cx="160" cy="200" r="70" fill="#8d8f93" filter="url(#${id}s)"/><circle cx="160" cy="200" r="58" fill="#c7cacf"/><circle cx="160" cy="200" r="50" fill="#e9eef2" opacity=".85"/><circle cx="160" cy="200" r="50" fill="url(#${id}l)"/>
          <circle cx="270" cy="150" r="42" fill="#8d8f93" filter="url(#${id}s)"/><circle cx="270" cy="150" r="34" fill="#dfe5ea" opacity=".9"/>
          <circle cx="270" cy="260" r="42" fill="#8d8f93" filter="url(#${id}s)"/><circle cx="270" cy="260" r="34" fill="#dfe5ea" opacity=".9"/>
          <circle cx="270" cy="260" r="20" fill="none" stroke="#1b3d7a" stroke-width="3" opacity=".5"/><circle cx="270" cy="150" r="20" fill="none" stroke="#1b3d7a" stroke-width="3" opacity=".5"/>`;
        break;
    }
    return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}${plate}${f}<circle cx="200" cy="200" r="170" fill="url(#${id}l)"/></svg>`;
  }
  $$('[data-dish]').forEach(el => { el.innerHTML = dishSVG(el.dataset.dish); });
  // 無限ストリップは複製してループさせる (#80)
  const strip = $('.strip__track');
  if (strip) strip.innerHTML += strip.innerHTML.replace(/id="d(\d+)/g, 'id="c$1').replace(/url\(#d(\d+)/g, 'url(#c$1');

  /* -------------------------------------------------------
     TEXT SPLITTING (#4 #29 #39 #99)
     ------------------------------------------------------- */
  function splitChars(el) {
    const nodes = [...el.childNodes];
    el.textContent = '';
    let i = 0;
    nodes.forEach(n => {
      if (n.nodeType === 3) {
        [...n.textContent].forEach(ch => {
          const s = document.createElement('span');
          s.className = 'char';
          s.style.setProperty('--i', i++);
          s.textContent = ch === ' ' ? ' ' : ch;
          el.appendChild(s);
        });
      } else el.appendChild(n);
    });
  }
  function splitWords(el) {
    const nodes = [...el.childNodes];
    el.textContent = '';
    let i = 0;
    nodes.forEach(n => {
      if (n.nodeType === 3) {
        // 日本語は読点・句点・助詞の区切りで分割、英語はスペースで
        const parts = n.textContent.match(/[^、。\s]+[、。]?|\s+/g) || [];
        parts.forEach(p => {
          if (/^\s+$/.test(p)) { el.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'word';
          const inner = document.createElement('span');
          inner.textContent = p;
          inner.style.setProperty('--i', i++);
          w.appendChild(inner);
          el.appendChild(w);
        });
      } else el.appendChild(n);
    });
  }
  $$('.split-chars, .wave-hover, .footer__logo').forEach(splitChars);
  // ナビ テキストロール用に二重化 (#18)
  $$('.roll').forEach(r => { const t = r.dataset.text; r.innerHTML = `<span class="roll__in"><span>${t}</span><span>${t}</span></span>`; });
  $$('.split-words').forEach(splitWords);
  $$('[data-stagger]').forEach(p => [...p.children].forEach((c, i) => c.style.setProperty('--i', i)));
  $$('.fullmenu__list li a').forEach((a, i) => a.style.setProperty('--i', i));

  /* -------------------------------------------------------
     LOADER (#1 #2 #3)
     ------------------------------------------------------- */
  const loaderCount = $('#loaderCount');
  let loadDone = false;
  window.addEventListener('load', () => { loadDone = true; });
  const tStart = performance.now();
  (function tick(now) {
    const minT = reduce ? 200 : 2200;
    let p = clamp((now - tStart) / minT, 0, 1);
    if (!loadDone) p = Math.min(p, .9);
    const eased = 1 - Math.pow(1 - p, 3);
    loaderCount.textContent = Math.round(eased * 100);
    if (p < 1) requestAnimationFrame(tick);
    else setTimeout(() => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-loaded');
      setTimeout(() => $('#loader').setAttribute('hidden', ''), 1600);
    }, 250);
  })(tStart);
  setTimeout(() => { loadDone = true; }, 4000); // 保険

  /* -------------------------------------------------------
     CURSOR (#9 #10 #11 #12)
     ------------------------------------------------------- */
  const mouse = { x: vw() / 2, y: vh() / 2 };
  const ring = { x: mouse.x, y: mouse.y };
  const dot = $('.cursor-dot'), ringEl = $('.cursor-ring'), label = $('.cursor-label');
  window.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  if (fine) {
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('a, button, .tilt, [data-cursor], label.slot');
      const lab = e.target.closest('[data-cursor]');
      ringEl.classList.toggle('is-hover', !!t);
      if (lab) { label.textContent = lab.dataset.cursor; ringEl.classList.add('has-label'); }
      else ringEl.classList.remove('has-label');
    });
  }

  /* -------------------------------------------------------
     SMOOTH ANCHOR SCROLL (#16) & MENU (#19 #20 #21)
     ------------------------------------------------------- */
  const burger = $('#burger'), fullmenu = $('#fullmenu');
  function toggleMenu(force) {
    const open = force ?? !fullmenu.classList.contains('is-open');
    fullmenu.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    fullmenu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => toggleMenu());
  const easeInOutQuart = t => t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  function smoothTo(y, dur = 1400) {
    if (reduce) { window.scrollTo(0, y); return; }
    const from = window.scrollY, d = y - from, t0 = performance.now();
    (function step(now) {
      const p = clamp((now - t0) / dur, 0, 1);
      window.scrollTo(0, from + d * easeInOutQuart(p));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id === '#top' || id === '#' ? document.body : $(id);
    if (!target) return;
    e.preventDefault();
    if (fullmenu.classList.contains('is-open')) toggleMenu(false);
    smoothTo(target === document.body ? 0 : target.getBoundingClientRect().top + window.scrollY - 40);
  });

  /* -------------------------------------------------------
     MAGNETIC (#22) & RIPPLE (#24)
     ------------------------------------------------------- */
  if (fine) $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * .3}px, ${y * .4}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  $$('.ripple').forEach(el => el.addEventListener('click', e => {
    const r = el.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2.2;
    const s = document.createElement('span');
    s.className = 'ripple-fx';
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    el.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }));

  /* -------------------------------------------------------
     REVEAL ON SCROLL (#29–#34 #37 #38 #40–#50 #53 #64 #69 #71–#77 #99 #100)
     ------------------------------------------------------- */
  $$('.draw path').forEach(p => p.style.setProperty('--len', Math.ceil(p.getTotalLength())));
  const onIn = new Map();
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('is-in');
      (onIn.get(el) || []).forEach(fn => fn(el));
      io.unobserve(el);
    });
  }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  function watch(sel, fn) {
    $$(sel).forEach(el => {
      if (fn) onIn.set(el, [...(onIn.get(el) || []), fn]);
      io.observe(el);
    });
  }
  // clip-path は IntersectionObserver の判定に影響するため、親要素で監視 (#47)
  $$('[data-reveal="clip"]').forEach(el => {
    const w = el.parentElement;
    onIn.set(w, [...(onIn.get(w) || []), () => el.classList.add('is-in')]);
    io.observe(w);
  });
  watch('[data-reveal]:not([data-reveal="clip"]), [data-stagger], .split-words, .line-mask, .draw, .marker, .chef__portrait, .quote-mark, .footer__logo, .map');

  // カウントアップ (#38 #75)
  watch('.count', el => {
    const to = +el.dataset.to, plain = el.hasAttribute('data-plain');
    const from = plain ? Math.max(0, to - 60) : 0;
    const dur = 2000, t0 = performance.now();
    (function step(now) {
      const p = clamp((now - t0) / dur, 0, 1);
      const v = Math.round(lerp(from, to, 1 - Math.pow(1 - p, 4)));
      el.textContent = plain ? v : v.toLocaleString('ja-JP');
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  });

  // タイプライター (#31)
  watch('.typewriter', el => {
    const txt = el.dataset.text; let i = 0;
    const iv = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(iv); }, 110);
  });

  // テキストスクランブル (#32)
  const glyphs = '!<>-_\\/[]{}—=+*^?#炭火燈旬';
  watch('.scramble', el => {
    const final = el.dataset.text; let frame = 0;
    const total = 28;
    (function step() {
      const out = [...final].map((ch, i) => {
        if (ch === ' ') return ' ';
        return frame > (i / final.length) * total ? ch : glyphs[(Math.random() * glyphs.length) | 0];
      }).join('');
      el.textContent = out;
      if (++frame <= total + 2) requestAnimationFrame(() => setTimeout(step, 30));
      else el.textContent = final;
    })();
  });

  /* -------------------------------------------------------
     TABS & FILTER (#59 #60)
     ------------------------------------------------------- */
  const tabs = $$('.tab'), ind = $('.tabs__ind'), items = $$('.menu-item');
  function moveInd(t) { ind.style.width = t.offsetWidth + 'px'; ind.style.transform = `translateX(${t.offsetLeft}px)`; }
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('is-active', x === t));
    moveInd(t);
    const f = t.dataset.filter;
    items.forEach(it => it.classList.add('is-out'));
    setTimeout(() => {
      let n = 0;
      items.forEach(it => {
        const show = f === 'all' || it.dataset.cat === f;
        it.classList.toggle('is-hidden', !show);
        if (show) setTimeout(() => it.classList.remove('is-out'), 70 * n++);
      });
    }, 350);
  }));
  requestAnimationFrame(() => moveInd($('.tab.is-active')));
  window.addEventListener('resize', () => moveInd($('.tab.is-active')));

  /* -------------------------------------------------------
     MENU HOVER IMAGE (#65)
     ------------------------------------------------------- */
  const mh = $('#menuHover'), mhInner = $('.menu-hover__inner');
  const mhPos = { x: 0, y: 0 };
  const mhCache = {};
  items.forEach(it => {
    it.addEventListener('pointerenter', () => {
      const k = it.dataset.dishHover;
      mhCache[k] = mhCache[k] || `<div class="ph" style="--h:${(k.length * 37) % 360}">${dishSVG(k)}</div>`;
      mhInner.innerHTML = mhCache[k];
      mh.classList.add('is-on');
    });
    it.addEventListener('pointerleave', () => mh.classList.remove('is-on'));
  });

  /* -------------------------------------------------------
     TILT (#57) & CARD GLARE (#63)
     ------------------------------------------------------- */
  if (fine) {
    $$('.tilt').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
    $$('.card').forEach(el => el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
  }

  /* -------------------------------------------------------
     ACCORDION (#66) & FLIP (#70 tap)
     ------------------------------------------------------- */
  $$('.acc').forEach(acc => $('.acc__head', acc).addEventListener('click', () => {
    const open = !acc.classList.contains('is-open');
    $$('.acc').forEach(a => a.classList.remove('is-open'));
    acc.classList.toggle('is-open', open);
  }));
  $('.acc')?.classList.add('is-open');
  $$('.flip').forEach(f => f.addEventListener('click', () => { if (!fine) f.classList.toggle('is-flipped'); }));

  /* -------------------------------------------------------
     LIGHTBOX (#78 #79)
     ------------------------------------------------------- */
  const gItems = $$('.g-item'), lb = $('#lightbox'), lbImg = $('.lightbox__img'), lbCap = $('.lightbox__cap');
  let lbIndex = 0;
  function lbShow(i, dir) {
    lbIndex = (i + gItems.length) % gItems.length;
    const it = gItems[lbIndex], ph = $('.ph', it);
    lbImg.innerHTML = `<div class="ph" data-dish="${ph.dataset.dish}" style="${ph.getAttribute('style')}">${dishSVG(ph.dataset.dish)}</div>`;
    lbCap.textContent = $('figcaption', it).textContent;
    lbImg.classList.remove('slide-next', 'slide-prev');
    if (dir) { void lbImg.offsetWidth; lbImg.classList.add(dir > 0 ? 'slide-next' : 'slide-prev'); }
  }
  gItems.forEach((it, i) => it.addEventListener('click', () => {
    lbShow(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
  }));
  const lbClose = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); };
  $('.lightbox__close').addEventListener('click', lbClose);
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  $('.lightbox__nav--next').addEventListener('click', () => lbShow(lbIndex + 1, 1));
  $('.lightbox__nav--prev').addEventListener('click', () => lbShow(lbIndex - 1, -1));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { lbClose(); toggleMenu(false); closeCal(); }
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'ArrowRight') lbShow(lbIndex + 1, 1);
    if (e.key === 'ArrowLeft') lbShow(lbIndex - 1, -1);
  });

  /* -------------------------------------------------------
     DRAG SLIDER WITH INERTIA (#81)
     ------------------------------------------------------- */
  const drag = $('#drag'), dTrack = $('.drag__track');
  const ds = { x: 0, target: 0, down: false, startX: 0, startT: 0, lastX: 0, vel: 0 };
  const dMax = () => Math.max(0, dTrack.scrollWidth - drag.clientWidth + parseFloat(getComputedStyle(drag).paddingLeft) * 2);
  drag.addEventListener('pointerdown', e => {
    ds.down = true; ds.startX = e.clientX; ds.startT = ds.target; ds.lastX = e.clientX; ds.vel = 0;
    drag.classList.add('is-grabbing'); drag.setPointerCapture(e.pointerId);
  });
  drag.addEventListener('pointermove', e => {
    if (!ds.down) return;
    ds.vel = e.clientX - ds.lastX; ds.lastX = e.clientX;
    ds.target = clamp(ds.startT + (e.clientX - ds.startX), -dMax() - 80, 80);
  });
  const dUp = () => {
    if (!ds.down) return;
    ds.down = false; drag.classList.remove('is-grabbing');
    ds.target = clamp(ds.target + ds.vel * 18, -dMax(), 0);
  };
  drag.addEventListener('pointerup', dUp);
  drag.addEventListener('pointercancel', dUp);

  /* -------------------------------------------------------
     GALLERY MOUSE PARALLAX (#83) & SPOTLIGHT (#84)
     ------------------------------------------------------- */
  const masonry = $('#masonry');
  if (fine) masonry.addEventListener('pointermove', e => {
    const r = masonry.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    gItems.forEach((it, i) => {
      const k = (i % 3 + 1) * 8;
      it.style.setProperty('--gx', (-x * k).toFixed(1) + 'px');
      it.style.setProperty('--gy', (-y * k).toFixed(1) + 'px');
    });
  });
  const spot = $('#spotlight'), spotDark = $('.spotlight__dark');
  const sp = { x: .5, y: .5, tx: .5, ty: .5, r: 160, tr: 160 };
  spot.addEventListener('pointermove', e => {
    const r = spot.getBoundingClientRect();
    sp.tx = (e.clientX - r.left) / r.width; sp.ty = (e.clientY - r.top) / r.height; sp.tr = 220;
  });
  spot.addEventListener('pointerleave', () => { sp.tr = 160; });

  /* -------------------------------------------------------
     REVIEWS STACK / SWIPE / TIMER / PRESS (#85–#89)
     ------------------------------------------------------- */
  const stack = $('#stack'), dotsWrap = $('#dots');
  let reviews = $$('.review', stack);
  const DUR = 5000;
  reviews.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot'; d.innerHTML = '<i></i>'; d.setAttribute('aria-label', `レビュー ${i + 1}`);
    d.style.setProperty('--dur', DUR + 'ms');
    d.addEventListener('click', () => goReview(i));
    dotsWrap.appendChild(d);
  });
  const dots = $$('.dot', dotsWrap);
  let order = reviews.map((_, i) => i), revTimer;
  function layoutStack(dragX = 0) {
    order.forEach((idx, pos) => {
      const r = reviews[idx];
      r.style.zIndex = reviews.length - pos;
      r.classList.toggle('is-top', pos === 0);
      if (pos === 0 && dragX) {
        r.style.transition = 'none';
        r.style.transform = `translateX(${dragX}px) rotate(${dragX / 20}deg)`;
      } else {
        r.style.transition = '';
        r.style.transform = `translateY(${pos * 18}px) scale(${1 - pos * .05})`;
        r.style.opacity = pos > 2 ? 0 : 1 - pos * .25;
      }
    });
    const cur = order[0];
    dots.forEach((d, i) => {
      d.classList.toggle('is-done', i < cur);
      d.classList.remove('is-active');
    });
    void dotsWrap.offsetWidth;
    dots[cur].classList.add('is-active');
  }
  function nextReview(dir = 1) {
    const top = reviews[order[0]];
    top.style.transform = `translateX(${dir * 120}%) rotate(${dir * 14}deg)`;
    top.style.opacity = 0;
    setTimeout(() => { order.push(order.shift()); layoutStack(); }, 450);
    restartTimer();
  }
  function goReview(i) {
    while (order[0] !== i) order.push(order.shift());
    layoutStack(); restartTimer();
  }
  function restartTimer() { clearInterval(revTimer); revTimer = setInterval(() => nextReview(-1), DUR); }
  layoutStack(); restartTimer();
  // swipe
  let sw = null;
  stack.addEventListener('pointerdown', e => { sw = { x: e.clientX, dx: 0 }; stack.setPointerCapture(e.pointerId); clearInterval(revTimer); });
  stack.addEventListener('pointermove', e => { if (!sw) return; sw.dx = e.clientX - sw.x; layoutStack(sw.dx); });
  const swEnd = () => {
    if (!sw) return;
    const dx = sw.dx; sw = null;
    if (Math.abs(dx) > 80) nextReview(Math.sign(dx)); else { layoutStack(); restartTimer(); }
  };
  stack.addEventListener('pointerup', swEnd);
  stack.addEventListener('pointercancel', swEnd);
  // press crossfade
  const pq = $$('.press__quote'); let pqi = 0;
  setInterval(() => { pq[pqi].classList.remove('is-active'); pqi = (pqi + 1) % pq.length; pq[pqi].classList.add('is-active'); }, 4200);

  /* -------------------------------------------------------
     RESERVATION FORM (#90–#96)
     ------------------------------------------------------- */
  const fDate = $('#fDate'), cal = $('#cal');
  let calMonth = new Date(); calMonth.setDate(1);
  let selDate = null;
  function renderCal() {
    const y = calMonth.getFullYear(), m = calMonth.getMonth();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    let h = `<div class="cal__head"><button type="button" data-m="-1" aria-label="前の月">‹</button><span>${y}年 ${m + 1}月</span><button type="button" data-m="1" aria-label="次の月">›</button></div><div class="cal__grid">`;
    h += ['日', '月', '火', '水', '木', '金', '土'].map(d => `<span>${d}</span>`).join('');
    h += '<i></i>'.repeat(first);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d);
      const dis = dt < today || dt.getDay() === 0;
      const sel = selDate && dt.getTime() === selDate.getTime();
      h += `<button type="button" data-d="${d}" ${dis ? 'disabled' : ''} class="${sel ? 'is-sel' : ''}">${d}</button>`;
    }
    cal.innerHTML = h + '</div>';
  }
  function openCal() { renderCal(); cal.classList.add('is-open'); cal.setAttribute('aria-hidden', 'false'); }
  function closeCal() { cal.classList.remove('is-open'); cal.setAttribute('aria-hidden', 'true'); }
  fDate.addEventListener('click', e => { e.stopPropagation(); cal.classList.contains('is-open') ? closeCal() : openCal(); });
  fDate.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCal(); } });
  cal.addEventListener('click', e => {
    e.stopPropagation();
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.m) { calMonth.setMonth(calMonth.getMonth() + +b.dataset.m); renderCal(); return; }
    selDate = new Date(calMonth.getFullYear(), calMonth.getMonth(), +b.dataset.d);
    const wd = '日月火水木金土'[selDate.getDay()];
    fDate.value = `${selDate.getFullYear()}年${selDate.getMonth() + 1}月${selDate.getDate()}日（${wd}）`;
    fDate.closest('.field').classList.remove('is-error');
    renderCal(); setTimeout(closeCal, 250);
  });
  document.addEventListener('click', closeCal);

  // guest flip counter
  let guests = 2;
  const gNum = $('#guestNum');
  $$('.guests__btn').forEach(b => b.addEventListener('click', () => {
    const d = +b.dataset.d, n = clamp(guests + d, 1, 10);
    if (n === guests) return;
    guests = n;
    const old = $('span', gNum), neu = document.createElement('span');
    neu.textContent = n;
    neu.className = d > 0 ? 'num-in-up' : 'num-in-down';
    old.className = d > 0 ? 'num-out-up' : 'num-out-down';
    gNum.appendChild(neu);
    setTimeout(() => old.remove(), 450);
  }));

  // submit
  const form = $('#form'), submit = $('#submit'), msg = $('#formMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    [['#fName', v => v.trim().length > 0], ['#fMail', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)], ['#fDate', v => v.length > 0]].forEach(([s, fn]) => {
      const f = $(s).closest('.field');
      f.classList.remove('is-error'); void f.offsetWidth;
      if (!fn($(s).value)) { f.classList.add('is-error'); ok = false; }
    });
    if (!ok) { msg.textContent = '未入力の項目があります。'; msg.classList.add('is-show'); return; }
    msg.classList.remove('is-show');
    submit.classList.add('is-loading'); submit.disabled = true;
    // ※ 実運用時はここで予約APIへ送信してください
    setTimeout(() => {
      submit.classList.remove('is-loading'); submit.classList.add('is-done');
      const r = submit.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2);
      const time = $('input[name="time"]:checked').value;
      msg.textContent = `${fDate.value} ${time}〜 ${guests}名様でリクエストを承りました。`;
      msg.classList.add('is-show');
    }, 1600);
  });

  /* -------------------------------------------------------
     CANVAS: EMBERS (#7) / PETALS (#97) / BURST (#96)
     ------------------------------------------------------- */
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  function fitCanvas(c) { c.width = c.offsetWidth * dpr; c.height = c.offsetHeight * dpr; const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); return x; }

  const emC = $('#embers'); let emX = fitCanvas(emC);
  const embers = Array.from({ length: 70 }, () => newEmber(true));
  function newEmber(init) {
    const w = emC.offsetWidth, h = emC.offsetHeight;
    return { x: w * (.35 + Math.random() * .6), y: init ? Math.random() * h : h + 10, r: Math.random() * 2.2 + .6, vy: -(Math.random() * 1.2 + .4), vx: (Math.random() - .5) * .4, life: Math.random() * Math.PI * 2, a: Math.random() * .6 + .4 };
  }
  let heroVisible = true;
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe($('.hero'));
  function drawEmbers() {
    if (!heroVisible) return;
    const w = emC.offsetWidth, h = emC.offsetHeight;
    emX.clearRect(0, 0, w, h);
    emX.globalCompositeOperation = 'lighter';
    embers.forEach((p, i) => {
      p.life += .05; p.x += p.vx + Math.sin(p.life) * .4; p.y += p.vy;
      const fade = clamp(p.y / h, 0, 1);
      const g = emX.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, `rgba(255,200,120,${p.a * fade})`); g.addColorStop(.4, `rgba(255,110,40,${p.a * fade * .6})`); g.addColorStop(1, 'rgba(255,80,20,0)');
      emX.fillStyle = g; emX.beginPath(); emX.arc(p.x, p.y, p.r * 4, 0, 7); emX.fill();
      if (p.y < -10) embers[i] = newEmber(false);
    });
  }

  const ptC = $('#petals'); let ptX = fitCanvas(ptC);
  const petals = Array.from({ length: vw() < 700 ? 12 : 22 }, () => newPetal(true));
  function newPetal(init) {
    return { x: Math.random() * vw(), y: init ? Math.random() * vh() : -20, s: Math.random() * 6 + 5, vy: Math.random() * .6 + .4, vx: Math.random() * .6 - .1, rot: Math.random() * 6, vr: (Math.random() - .5) * .04, flip: Math.random() * 6 };
  }
  function petalPath(ctx, s) {
    ctx.beginPath(); ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * .9, -s * .6, s * .7, s * .7, 0, s);
    ctx.bezierCurveTo(-s * .7, s * .7, -s * .9, -s * .6, 0, -s);
    ctx.fill();
  }
  function drawPetals() {
    ptX.clearRect(0, 0, vw(), vh());
    petals.forEach((p, i) => {
      p.y += p.vy; p.x += p.vx + Math.sin(p.y / 60) * .3; p.rot += p.vr; p.flip += .03;
      ptX.save(); ptX.translate(p.x, p.y); ptX.rotate(p.rot); ptX.scale(1, Math.abs(Math.cos(p.flip)) * .8 + .2);
      ptX.fillStyle = 'rgba(236,180,190,.55)'; petalPath(ptX, p.s); ptX.restore();
      if (p.y > vh() + 20 || p.x > vw() + 20) petals[i] = newPetal(false);
    });
  }

  const bC = $('#burst'); let bX = fitCanvas(bC);
  let parts = [];
  function burst(x, y) {
    const cols = ['#ead3a0', '#c9a96e', '#ecb4be', '#b8452f', '#fff'];
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2, sp = Math.random() * 9 + 3;
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 4, s: Math.random() * 6 + 4, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % cols.length], life: 1 });
    }
  }
  function drawBurst() {
    if (!parts.length) return;
    bX.clearRect(0, 0, vw(), vh());
    parts.forEach(p => {
      p.vy += .22; p.vx *= .98; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= .012;
      bX.save(); bX.globalAlpha = Math.max(p.life, 0); bX.translate(p.x, p.y); bX.rotate(p.rot); bX.fillStyle = p.c; petalPath(bX, p.s); bX.restore();
    });
    parts = parts.filter(p => p.life > 0);
    if (!parts.length) bX.clearRect(0, 0, vw(), vh());
  }

  window.addEventListener('resize', () => { emX = fitCanvas(emC); ptX = fitCanvas(ptC); bX = fitCanvas(bC); });

  /* -------------------------------------------------------
     SCROLL-DRIVEN LOOP (#13 #14 #15 #36 #37 #51 #52 #67 #98 …)
     ------------------------------------------------------- */
  const header = $('#header'), progress = $('.progress span'), totop = $('#totop'), floatCta = $('.float-cta');
  const marquee = $('.marquee__track');
  const outline = $('.outline-fill');
  const hs = $('.hscroll'), hsTrack = $('.hscroll__track'), hsBar = $('.hscroll__bar'), seasonNo = $('#seasonNo');
  const timeline = $('#timeline'), tlLine = $('.timeline__line'), accs = $$('.acc');
  const parallax = $$('[data-speed]');
  const navLinks = $$('.nav__link');
  const sections = navLinks.map(a => $(a.getAttribute('href')));
  let lastY = window.scrollY, mqX = 0, mqVel = 0, mqDir = 1;
  totop.addEventListener('click', () => smoothTo(0));

  function onScrollFrame() {
    const y = window.scrollY, H = document.documentElement.scrollHeight - vh();
    const p = H > 0 ? y / H : 0;
    const dy = y - lastY;

    progress.style.transform = `scaleX(${p})`;                          // #13
    header.classList.toggle('is-scrolled', y > 40);                     // #15
    if (!fullmenu.classList.contains('is-open'))
      header.classList.toggle('is-hidden', dy > 2 && y > 300);          // #14
    if (dy < -2) header.classList.remove('is-hidden');
    totop.classList.toggle('is-show', y > vh());                        // #98
    totop.style.setProperty('--tp', p.toFixed(4));
    floatCta.classList.toggle('is-show', y > vh() * .8);               // #28

    // marquee velocity / direction (#36)
    if (dy !== 0) mqDir = dy > 0 ? 1 : -1;
    mqVel = lerp(mqVel, Math.min(Math.abs(dy), 60), .1);

    // outline fill (#37)
    const or = outline.getBoundingClientRect();
    outline.style.setProperty('--p', (clamp((vh() - or.top) / (vh() + or.height) * 1.6 - .2, 0, 1) * 100).toFixed(1) + '%');

    // parallax (#51)
    parallax.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      const c = r.top + r.height / 2 - vh() / 2;
      el.style.transform = `translateY(${c * +el.dataset.speed}px)`;
    });

    // horizontal scroll (#52)
    if (!reduce) {
      const hr = hs.getBoundingClientRect();
      const hp = clamp(-hr.top / (hr.height - vh()), 0, 1);
      hsTrack.style.transform = `translateX(${-hp * (hsTrack.scrollWidth - vw())}px)`;
      hsBar.style.setProperty('--hp', hp);
      seasonNo.textContent = String(Math.min(4, Math.floor(hp * 3.999) + 1)).padStart(2, '0');
    }

    // course timeline fill (#67)
    const tr = timeline.getBoundingClientRect();
    const tp = clamp((vh() * .6 - tr.top) / tr.height, 0, 1);
    tlLine.style.setProperty('--tp', tp);
    accs.forEach(a => a.classList.toggle('is-lit', a.getBoundingClientRect().top < vh() * .6));

    // current nav
    sections.forEach((s, i) => {
      if (!s) return;
      const r = s.getBoundingClientRect();
      navLinks[i].classList.toggle('is-current', r.top < vh() * .4 && r.bottom > vh() * .4);
    });
    lastY = y;
  }

  /* -------------------------------------------------------
     MAIN RAF
     ------------------------------------------------------- */
  function raf() {
    // cursor
    dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
    ring.x = lerp(ring.x, mouse.x, .16); ring.y = lerp(ring.y, mouse.y, .16);
    ringEl.style.transform = `translate(${ring.x}px, ${ring.y}px)`;
    // menu hover image follows (#65)
    mhPos.x = lerp(mhPos.x, mouse.x, .12); mhPos.y = lerp(mhPos.y, mouse.y, .12);
    mh.style.translate = `${mhPos.x + 60}px ${mhPos.y}px`;
    // spotlight (#84)
    sp.x = lerp(sp.x, sp.tx, .1); sp.y = lerp(sp.y, sp.ty, .1); sp.r = lerp(sp.r, sp.tr, .08);
    spotDark.style.setProperty('--sx', (sp.x * 100).toFixed(2) + '%');
    spotDark.style.setProperty('--sy', (sp.y * 100).toFixed(2) + '%');
    spotDark.style.setProperty('--sr', sp.r.toFixed(1) + 'px');
    // drag inertia (#81)
    ds.x = lerp(ds.x, ds.target, .1);
    dTrack.style.transform = `translateX(${ds.x}px)`;
    // marquee (#35 #36)
    if (!reduce) {
      mqX -= (1 + mqVel * .35) * mqDir;
      const half = marquee.scrollWidth / 2;
      if (mqX <= -half) mqX += half;
      if (mqX > 0) mqX -= half;
      marquee.style.transform = `translateX(${mqX}px)`;
      mqVel *= .95;
    }
    onScrollFrame();
    if (!reduce) { drawEmbers(); drawPetals(); }
    drawBurst();
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  /* -------------------------------------------------------
     MOTION INDEX — 100 motions (デモ／商談用ツール)
     ------------------------------------------------------- */
  const MOTIONS = [
    ['ローディング', [
      [1, 'ローディング カウンター 0→100%', '.loader__count'],
      [2, 'ロゴ SVG 線描きアニメーション', '.loader__logo'],
      [3, '上下カーテン スプリット開幕', '.loader'],
    ]],
    ['ヒーロー', [
      [4, '見出し 1文字ずつ回転＆ぼかし登場', '.hero__title'],
      [5, 'サブテキスト ブラーイン', '.hero__lead'],
      [6, '背景 ケンバーンズ（スローズーム）', '.hero__bg'],
      [7, '炭火の火の粉 パーティクル（Canvas）', '.hero__embers'],
      [8, 'スクロール誘導ライン フロー', '.scroll-ind'],
    ]],
    ['カーソル・グローバル', [
      [9, 'カスタムカーソル（ドット）', 'body'],
      [10, 'カーソルリング 慣性追従', 'body'],
      [11, 'リンク上でカーソル拡大', '.nav'],
      [12, 'カーソル ラベル表示（VIEW / OPEN / DRAG）', '.cards'],
      [13, 'スクロール進捗バー', '.progress'],
      [14, '下スクロールでヘッダー格納／上で再表示', '#header'],
      [15, 'ヘッダー 背景ブラー＆縮小', '#header'],
      [16, 'イージング付き スムーススクロール', '.nav'],
    ]],
    ['ナビゲーション', [
      [17, 'ナビ 下線スライド', '.nav'],
      [18, 'ナビ テキストロール（縦入替）', '.nav'],
      [19, 'ハンバーガー → × モーフ', '#burger'],
      [20, 'フルスクリーンメニュー 円形クリップ展開', '#burger'],
      [21, 'メニュー項目 スタッガー登場', '#burger'],
      [22, 'マグネティックボタン（吸着）', '.hero__cta'],
    ]],
    ['ボタン', [
      [23, 'ボタン 塗りスイープ', '.hero__cta'],
      [24, 'クリック リップル', '.hero__cta'],
      [25, 'ボタン 光沢シャイン', '.hero__cta .shine'],
      [26, '矢印ナッジ', '.hero__cta'],
      [27, '予約ボタン パルスリング', '.float-cta'],
      [28, 'フローティング予約ボタン 浮遊', '.float-cta'],
    ]],
    ['テキスト', [
      [29, '単語ごとマスク スライドイン', '.concept .h2'],
      [30, '行マスク リビール', '.line-mask'],
      [31, 'タイプライター', '.typewriter'],
      [32, 'テキストスクランブル（シャッフル）', '.concept .eyebrow'],
      [33, 'ゴールド シマーテキスト', '.logo__text'],
      [34, '縦書きテキスト 墨入れリビール', '.hero__vertical'],
      [35, '無限マーキー', '.marquee'],
      [36, 'スクロール速度・方向連動マーキー', '.marquee'],
      [37, 'アウトライン文字 スクロール塗り', '.outline-fill'],
      [38, '数字カウントアップ', '.counters'],
      [39, 'レター ウェーブホバー', '.chef__en'],
      [40, 'マーカー線 引き', '.marker'],
    ]],
    ['スクロールリビール', [
      [41, 'フェードアップ', '.concept .body'],
      [42, 'フェード 左から', '.timeline'],
      [43, 'フェード 右から', '.menu .section__note'],
      [44, 'ズームイン', '.course__price'],
      [45, '回転イン', '.reserve__tel'],
      [46, 'ブラーイン', '.pairing .section__note'],
      [47, 'クリップパス 画像ワイプ', '.concept__visual'],
      [48, 'グリッド スタッガー', '.cards'],
      [49, '3D フリップイン', '#press'],
      [50, 'スキューイン', '.reserve .body'],
      [51, 'パララックス（多層速度差）', '.concept__para-num'],
      [52, '横スクロール ピン留めセクション', '#seasons'],
    ]],
    ['こだわり', [
      [53, 'SVG 曲線 ドローイング', '.draw--divider'],
      [54, '回転サークルテキスト バッジ', '.rotate-badge'],
      [55, '湯気 立ちのぼり', '.steam'],
      [56, '浮遊する食材', '.float-ing--1'],
      [57, '3D チルト（マウス追従）', '.tilt'],
      [58, 'モノクロ → カラー ホバー', '.masonry'],
    ]],
    ['お品書き', [
      [59, 'タブ インジケーター スライド', '.tabs'],
      [60, 'カテゴリ フィルター シャッフル', '.tabs'],
      [61, 'カード ホバー浮上＆影', '.cards'],
      [62, 'カード 画像ズーム＆回転', '.cards'],
      [63, 'カード グレア（光の反射）', '.cards'],
      [64, 'リーダー点線 伸長', '.menu-list'],
      [65, '料理画像 カーソル追従プレビュー', '.menu-list'],
      [66, 'アコーディオン 展開', '.timeline'],
      [67, 'コース タイムライン 進行ライン', '.timeline'],
      [68, '「旬」バッジ ゆらぎ', '.season-badge'],
      [69, '炭香メーター 充填', '.aroma'],
      [70, '日本酒カード 3D フリップ', '.flips'],
    ]],
    ['料理長', [
      [71, 'ポートレート 円形マスク展開', '.chef__portrait'],
      [72, 'サイン 手書きドロー', '.signature-svg'],
      [73, '引用符 バウンス', '.chef__quote'],
      [74, '受賞バッジ 回転イン', '.awards'],
      [75, '年号カウンター', '.chef__history'],
      [76, '包丁スラッシュ 光線', '.chef__portrait'],
    ]],
    ['ギャラリー', [
      [77, 'メイソンリー スタッガー', '.masonry'],
      [78, 'ライトボックス ズームオープン', '.masonry'],
      [79, 'ライトボックス スライド切替', '.masonry'],
      [80, '無限オートスライダー', '.strip'],
      [81, 'ドラッグスライダー（慣性）', '#drag'],
      [82, 'キャプション スライドアップ', '.masonry'],
      [83, 'マウス パララックス', '.masonry'],
      [84, 'スポットライト マスク', '#spotlight'],
    ]],
    ['お客様の声', [
      [85, 'スワイプでカード送り', '#stack'],
      [86, '星評価 充填', '#stack'],
      [87, 'プログレスドット タイマー', '#dots'],
      [88, 'カードスタック 奥行きシャッフル', '#stack'],
      [89, 'メディア掲載 クロスフェード', '#press'],
    ]],
    ['ご予約', [
      [90, 'フローティングラベル', '.form'],
      [91, '入力 アンダーライン伸長', '.form'],
      [92, 'カレンダー ポップ', '.field--date'],
      [93, '人数 フリップカウンター', '.guests'],
      [94, '時間枠 選択バウンス', '.slots'],
      [95, '送信 スピナー → チェック描画', '#submit'],
      [96, '予約完了 花びらバースト', '#submit'],
    ]],
    ['その他', [
      [97, '桜の花びら 舞い（Canvas）', 'body'],
      [98, 'トップへ戻る 進捗リング', '#totop'],
      [99, 'フッターロゴ ウェーブ登場', '.footer__logo'],
      [100, '地図ピン ドロップ＆パルス', '#map'],
    ]],
  ];
  const miList = $('#miList'), miPanel = $('#miPanel'), miToggle = $('#miToggle');
  let total = 0;
  MOTIONS.forEach(([cat, list]) => {
    miList.insertAdjacentHTML('beforeend', `<li class="mi-cat">${cat}</li>`);
    list.forEach(([n, name, sel]) => {
      total++;
      const li = document.createElement('li');
      li.innerHTML = `<b>${String(n).padStart(3, '0')}</b><span>${name}</span>`;
      li.addEventListener('click', () => {
        if (sel === '#burger' && getComputedStyle(burger).display !== 'none') { toggleMenu(true); return; }
        const el = $(sel); if (!el || sel === 'body') return;
        const top = el.getBoundingClientRect().top + window.scrollY - vh() * .25;
        smoothTo(Math.max(0, top), 1000);
        setTimeout(() => { el.classList.remove('mi-flash'); void el.offsetWidth; el.classList.add('mi-flash'); }, 1000);
      });
      miList.appendChild(li);
    });
  });
  $('b', miToggle).textContent = total;
  miToggle.addEventListener('click', () => {
    const o = !miPanel.classList.contains('is-open');
    miPanel.classList.toggle('is-open', o);
    miPanel.setAttribute('aria-hidden', !o);
    miToggle.setAttribute('aria-expanded', o);
  });
  window.AKARI_MOTIONS = MOTIONS;
})();
