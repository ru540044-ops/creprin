/* 割烹 たかせ — main.js（ライブラリ不使用） */
{
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const vh = () => innerHeight, vw = () => innerWidth;
  const KD = '〇一二三四五六七八九';
  const kan = n => n < 10 ? KD[n] : n === 10 ? '十' : n < 20 ? '十' + KD[n - 10] : KD[Math.floor(n / 10)] + '十' + (n % 10 ? KD[n % 10] : '');
  const WD = '日月火水木金土';

  /* ---------- 墨絵 ---------- */
  const INK = '#1d1b18', SHU = '#c73e1d';
  let gid = 0;
  function ink(type, C = INK) {
    const W = (d, o = .25, c = C) => `<path d="${d}" fill="${c}" opacity="${o}" filter="url(#wash)"/>`;
    const L = (d, w = 2.6, o = 1, c = C) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}" filter="url(#rough)"/>`;
    const F = (d, c = C, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}" filter="url(#rough)"/>`;
    const fishBody = 'M58 214 C108 150 232 142 302 192 C318 202 330 206 342 200 L376 166 C368 196 368 216 378 244 L342 216 C330 214 318 220 302 230 C232 274 108 268 58 214 Z';
    const fish = tint => W(fishBody, .14) + W('M70 206 C120 162 230 152 300 194 C232 182 140 184 70 206Z', .5) + (tint ? W(fishBody, .3, SHU) : '') + L(fishBody)
      + `<circle cx="96" cy="204" r="7" fill="none" stroke="${C}" stroke-width="2"/><circle cx="97" cy="204" r="3" fill="${C}"/>`
      + L('M118 184 C132 200 132 224 116 240', 2) + L('M150 226 C172 242 196 246 210 240', 2) + L('M182 160 C206 130 244 132 270 170', 2) + L('M90 224 C150 246 240 246 300 224', 1.2, .5);
    let vb = '0 0 400 400', s = '';
    switch (type) {
      case 'fish': s = fish(false) + W('M70 300 C150 280 260 290 340 320 C250 330 140 330 70 300Z', .12, SHU); break;
      case 'kinme': s = fish(true); break;
      case 'ayu': s = `<g transform="translate(20 20) scale(.92)">${fish(false)}</g>` + L('M24 236 L386 170', 3) + L('M60 330 C80 300 90 270 88 240 M80 336 C110 310 116 290 120 270', 1.6, .6); break;
      case 'shirako': {
        const d = 'M120 220 C110 170 170 150 200 180 C220 140 290 150 286 200 C320 220 300 280 250 270 C230 300 160 300 150 268 C110 270 100 240 120 220Z';
        s = W(d, .1) + L(d, 2.4) + L('M160 222 C168 200 198 204 194 230 C190 250 222 252 230 232', 1.6, .7) + L('M226 192 C244 186 262 198 256 214', 1.6, .7)
          + `<circle cx="180" cy="196" r="6" fill="${C}" opacity=".55"/><circle cx="246" cy="246" r="5" fill="${C}" opacity=".5"/><circle cx="200" cy="262" r="4" fill="${C}" opacity=".5"/>` + W('M280 300 a20 12 0 1 0 40 0 a20 12 0 1 0 -40 0', .6, SHU); break;
      }
      case 'beef':
        s = [0, 1, 2, 3].map(i => {
          const sl = 'M-26 -72 Q-32 0 -24 72 L24 74 Q32 0 26 -70 Z';
          return `<g transform="translate(${126 + i * 50} ${200 + (i % 2) * 12}) rotate(${-10 + i * 6})">${W(sl, .38, SHU)}${W(sl, .18)}${L(sl, 2)}${L('M-16 -44 q10 6 18 -2 M-14 -8 q12 8 20 0 M-16 30 q10 -6 22 2', 1.2, .45)}${L('M-24 -30 L24 -44 M-24 4 L24 -10 M-24 38 L24 24', 5, .55)}</g>`;
        }).join('') + `<circle cx="300" cy="300" r="14" fill="none" stroke="${C}" stroke-width="2" filter="url(#rough)"/>`; break;
      case 'kabu': {
        const b = 'M200 330 C120 330 112 240 150 212 C175 194 225 194 250 212 C288 240 280 330 200 330 Z';
        s = W(b, .08) + L(b) + L('M200 330 C202 350 196 366 206 384', 1.8) + L('M196 206 C178 150 150 118 118 86', 2.4) + L('M204 206 C214 150 236 110 270 80', 2.4)
          + W('M118 86 C90 110 110 150 150 150 C160 120 140 96 118 86Z', .45) + W('M270 80 C300 104 290 150 246 148 C236 118 250 92 270 80Z', .45) + L('M170 250 C180 270 200 280 224 276', 1.2, .4); break;
      }
      case 'ebi':
        s = [0, 1].map(i => {
          const b = 'M120 300 C100 220 140 140 220 110 C250 100 270 122 250 140 C190 170 162 230 172 300Z';
          return `<g transform="translate(${i * 70} ${i * -16})">${W(b, .3)}${L(b, 2.2)}${F('M172 300 L150 340 L196 330Z', SHU, .75)}${L('M140 240 l10 4 M150 200 l12 2 M170 166 l12 -2', 1.5, .6)}</g>`;
        }).join('') + W('M250 300 a30 18 0 1 0 60 0 a30 18 0 1 0 -60 0', .2); break;
      case 'donabe':
        s = W('M70 240 C70 330 330 330 330 240 Z', .55) + L('M70 240 C70 330 330 330 330 240 Z') + W('M84 238 C100 160 300 160 316 238 Z', .22) + L('M84 238 C100 160 300 160 316 238 Z')
          + `<ellipse cx="200" cy="168" rx="22" ry="10" fill="${C}" opacity=".7" filter="url(#rough)"/>` + L('M66 250 C40 250 40 280 70 280 M334 250 C360 250 360 280 330 280', 3) + L('M110 290 C160 300 240 300 290 290', 1.2, .4); break;
      case 'bowl':
        s = F('M80 200 C90 300 310 300 320 200 Z', C, .88) + `<ellipse cx="200" cy="200" rx="120" ry="26" fill="${SHU}" opacity=".85" filter="url(#rough)"/>`
          + `<ellipse cx="200" cy="200" rx="100" ry="18" fill="#efe9dc" filter="url(#rough)"/>` + W('M150 196 C170 186 230 186 250 196 C230 204 170 204 150 196Z', .45) + F('M170 296 L230 296 L224 314 L176 314Z', C, .9); break;
      case 'tokkuri': {
        const d = 'M180 80 C170 90 176 110 170 130 C120 170 110 260 140 300 C160 326 240 326 260 300 C290 260 280 170 230 130 C224 110 230 90 220 80 Z';
        s = W(d, .42) + W('M150 170 C140 220 150 270 170 300', .3) + L(d) + L('M176 132 C190 138 214 138 226 132', 1.6, .7); break;
      }
      case 'charcoal': case 'grill': {
        // 備長炭：細長い炭を寝かせて並べた姿
        const g = 'g' + (++gid), wide = type === 'grill';
        vb = wide ? '0 0 600 375' : '0 0 400 330';
        const sticks = wide
          ? [[40, 330, 250, -2], [300, 326, 260, 1], [70, 300, 230, -4], [310, 298, 240, 3], [150, 272, 300, -1], [30, 352, 280, 1], [320, 352, 250, -1]]
          : [[40, 270, 170, -3], [215, 268, 160, 2], [60, 240, 150, -6], [200, 238, 170, 4], [110, 212, 190, -1], [30, 296, 190, 1], [220, 296, 150, -2]];
        const cx = wide ? 300 : 200, cy = wide ? 320 : 260;
        s = `<defs><radialGradient id="${g}"><stop offset="0" stop-color="#ff7a2e" stop-opacity=".95"/><stop offset=".5" stop-color="#c2421a" stop-opacity=".45"/><stop offset="1" stop-color="#c2421a" stop-opacity="0"/></radialGradient></defs>`
          + `<ellipse class="glow" cx="${cx}" cy="${cy}" rx="${wide ? 300 : 200}" ry="${wide ? 95 : 85}" fill="url(#${g})"/>`
          + sticks.map(([x, y, l, r]) => `<g class="stick" transform="translate(${x} ${y}) rotate(${r})">`
            + `<rect class="lump" x="0" y="-15" width="${l}" height="30" rx="15" fill="#2a2724" stroke="#4d4842" stroke-width="1.5" filter="url(#rough)"/>`
            + `<path d="M16 -8 L${l - 16} -9" stroke="#7d776d" stroke-width="2" opacity=".55" filter="url(#rough)"/>`
            + `<path class="crack" d="M${l * .18} 3 L${l * .42} 1 L${l * .5} 5 L${l * .78} 3"/>`
            + `<ellipse cx="${l - 8}" cy="0" rx="6" ry="13" fill="none" stroke="#5c564e" stroke-width="1.5"/></g>`).join('');
        if (wide) s += [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M10 ${250 + i * 3} L590 ${240 + i * 3}" stroke="${C}" stroke-width="1.1" opacity=".35" transform="translate(${i * 2} 0)"/>`).join('')
          + L('M120 236 C220 214 330 214 450 230', 2.6, .8, C);
        break;
      }
      case 'takenoko': {
        const d = 'M200 80 C170 150 140 230 150 320 L250 320 C260 230 230 150 200 80Z';
        s = W(d, .32) + L(d) + L('M200 80 C196 160 186 240 190 320', 1.6, .6) + L('M164 200 C180 230 200 240 226 236 M156 260 C182 286 214 290 244 280', 1.8, .7) + W('M140 320 C180 340 230 340 262 320', .5); break;
      }
      case 'matsutake':
        s = W('M185 330 C180 260 190 200 195 170 L215 170 C220 200 226 260 222 330 Z', .14) + L('M185 330 C180 260 190 200 195 170 M215 170 C220 200 226 260 222 330 M185 330 L222 330')
          + W('M140 180 C150 120 250 120 262 180 C230 170 170 170 140 180Z', .62) + L('M140 180 C150 120 250 120 262 180 C230 170 170 170 140 180Z', 2.2)
          + L('M120 250 C110 230 120 214 140 210', 1.8, .7) + W('M270 300 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0', .5, '#5b7a33'); break;
      case 'crab': {
        const b = 'M130 200 C130 150 270 150 270 200 C270 240 130 240 130 200Z';
        s = W(b, .5, SHU) + W(b, .15) + L(b) + [-1, 1].map(k => [0, 1, 2].map(i => L(`M${200 + k * 60} ${206 + i * 10} C${200 + k * 110} ${196 + i * 18} ${200 + k * 140} ${230 + i * 20} ${200 + k * 150} ${270 + i * 26}`, 3)).join('')
          + L(`M${200 + k * 40} 166 C${200 + k * 70} 120 ${200 + k * 110} 110 ${200 + k * 120} 120`, 3) + W(`M${200 + k * 120} 120 c${k * 14} -16 ${k * 34} -6 ${k * 26} 16z`, .6, SHU)).join(''); break;
      }
      case 'knife': {
        const c = 'kc' + (++gid), gg = 'kg' + gid, blade = 'M50 230 L300 198 L300 232 C200 244 120 248 50 230Z';
        vb = '0 0 400 500';
        s = `<defs><clipPath id="${c}"><path d="${blade}"/></clipPath><linearGradient id="${gg}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`
          + W(blade, .12) + L(blade) + L('M60 228 L296 200', 1.2, .5)
          + `<g clip-path="url(#${c})"><rect class="knife-sheen" x="0" y="150" width="80" height="140" fill="url(#${gg})" transform="translate(-300 0)"/></g>`
          + W('M300 196 L372 190 L374 228 L300 234Z', .7) + L('M300 196 L372 190 L374 228 L300 234Z', 2)
          + W('M60 330 C120 300 240 300 340 330 C250 350 140 352 60 330Z', .2) + L('M70 380 C140 360 260 360 330 384', 1.4, .5)
          + `<rect x="64" y="300" width="60" height="60" rx="4" fill="${SHU}" opacity=".85" filter="url(#rough)" transform="rotate(-6 94 330)"/>`
          + `<text x="94" y="338" text-anchor="middle" font-family="Zen Old Mincho,serif" font-size="22" fill="#f7f5f1" transform="rotate(-6 94 330)">高瀬</text>`; break;
      }
      case 'kakuzara':
        s = W('M110 110 L300 100 L310 290 L100 300Z', .1) + W('M110 110 L300 100 L310 150 L104 160Z', .32, '#4f6b3a') + L('M110 110 L300 100 L310 290 L100 300Z')
          + [0, 1, 2].map(i => `<g transform="translate(${170 + i * 30} ${220 - i * 6}) rotate(${-24 + i * 10})">${W('M-14 -40 Q-18 0 -12 40 L12 42 Q18 0 14 -38Z', .5, SHU)}${L('M-14 -40 Q-18 0 -12 40 L12 42 Q18 0 14 -38Z', 1.6)}</g>`).join(''); break;
      case 'wan':
        s = F('M90 210 C100 300 300 300 310 210 Z', C, .88) + F('M110 206 C120 140 280 140 290 206Z', SHU, .85) + L('M110 206 C120 140 280 140 290 206Z', 2)
          + `<ellipse cx="200" cy="150" rx="26" ry="8" fill="${C}" opacity=".8" filter="url(#rough)"/>` + F('M170 296 L230 296 L224 312 L176 312Z', C, .9); break;
      case 'katakuchi': {
        const d = 'M90 170 L310 170 C310 260 270 300 200 300 C130 300 90 260 90 170Z';
        s = W(d, .3) + L(d) + L('M310 178 L352 160 L330 204', 2.4) + `<ellipse cx="200" cy="170" rx="110" ry="16" fill="none" stroke="${C}" stroke-width="2" filter="url(#rough)"/>` + W('M110 200 C120 250 160 280 200 284', .35); break;
      }
      case 'mukouzuke': {
        const d = 'M130 110 L270 110 L250 300 L150 300Z';
        s = W(d, .06) + L(d) + L('M140 150 C170 130 190 170 220 150 C240 136 256 150 262 160 M146 210 C170 194 200 230 230 210 C246 198 252 206 256 214 M152 262 C180 250 210 280 246 262', 1.6, .75)
          + `<ellipse cx="200" cy="110" rx="70" ry="10" fill="none" stroke="${C}" stroke-width="2" filter="url(#rough)"/>`; break;
      }
    }
    return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${s}</svg>`;
  }
  $$('[data-ink]').forEach(el => {
    if (el.classList.contains('tz')) return;
    const tgt = el.classList.contains('vessel') ? $('.pic', el) : el;
    tgt.insertAdjacentHTML('afterbegin', ink(el.dataset.ink, el.dataset.c || INK));
  });

  /* ---------- 文字の分割 (#22) ---------- */
  $$('.ink-in').forEach(el => {
    const t = el.textContent; el.textContent = '';
    [...t].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; el.appendChild(s); });
  });
  $$('.hhead, .vhead, .hero__name').forEach(h => $$('.ch', h).forEach((c, i) => c.style.setProperty('--i', i)));
  $$('[data-stagger], .tanzaku-list, .origins, .makigami__paper, .fusuma__nav, .chef__quote, .footer__noren').forEach(p => [...p.children].forEach((c, i) => c.style.setProperty('--i', i)));

  /* ---------- 暖簾 (#1–#4) ---------- */
  const noren = $('#noren');
  requestAnimationFrame(() => noren.classList.add('is-show'));
  let loaded = false;
  addEventListener('load', () => { loaded = true; });
  setTimeout(() => { loaded = true; }, 3500);
  const t0 = performance.now();
  (function wait() {
    if (performance.now() - t0 > (reduce ? 100 : 1500) && loaded) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      setTimeout(() => noren.remove(), 2000);
    } else requestAnimationFrame(wait);
  })();

  /* ---------- 今日の情報 (#10 #28 #30) ---------- */
  const now = new Date();
  {
    const sign = $('#sign'), m = now.getHours() * 60 + now.getMinutes();
    let t = '準備中', sub = '十七時半より';
    if (now.getDay() === 0) { t = '本日休み'; sub = '日曜定休'; }
    else if (m >= 1050 && m < 1380) { t = '営業中'; sub = '二十三時まで'; sign.classList.add('is-open'); }
    else if (m >= 1380) { t = '本日終了'; sub = '明日十七時半より'; }
    $('#signText').textContent = t; $('#signSub').textContent = sub;
  }
  {
    const S = [['小寒', 'しょうかん', 1, 5], ['大寒', 'だいかん', 1, 20], ['立春', 'りっしゅん', 2, 4], ['雨水', 'うすい', 2, 19], ['啓蟄', 'けいちつ', 3, 5], ['春分', 'しゅんぶん', 3, 20], ['清明', 'せいめい', 4, 4], ['穀雨', 'こくう', 4, 20], ['立夏', 'りっか', 5, 5], ['小満', 'しょうまん', 5, 21], ['芒種', 'ぼうしゅ', 6, 5], ['夏至', 'げし', 6, 21], ['小暑', 'しょうしょ', 7, 7], ['大暑', 'たいしょ', 7, 22], ['立秋', 'りっしゅう', 8, 7], ['処暑', 'しょしょ', 8, 23], ['白露', 'はくろ', 9, 7], ['秋分', 'しゅうぶん', 9, 22], ['寒露', 'かんろ', 10, 8], ['霜降', 'そうこう', 10, 23], ['立冬', 'りっとう', 11, 7], ['小雪', 'しょうせつ', 11, 22], ['大雪', 'たいせつ', 12, 7], ['冬至', 'とうじ', 12, 21]];
    const key = (now.getMonth() + 1) * 100 + now.getDate();
    let i = S.length - 1;
    S.forEach((x, k) => { if (x[2] * 100 + x[3] <= key) i = k; });
    const cur = S[i], nx = S[(i + 1) % S.length];
    const a = $('#sekkiNow'), b = $('#sekkiNext');
    a.textContent = '暦の上では'; a.insertAdjacentHTML('beforeend', `<b></b>`); $('b', a).textContent = cur[0]; a.append(`（${cur[1]}）`);
    b.textContent = '次は'; b.insertAdjacentHTML('beforeend', `<b></b>`); $('b', b).textContent = nx[0]; b.append(`　${kan(nx[2])}月${kan(nx[3])}日ごろ`);
    if (!reduce) setInterval(() => { a.classList.toggle('is-on'); b.classList.toggle('is-on'); }, 4500);
  }
  {
    const items = [['寒鰤', '富山・氷見'], ['真鱈白子', '北海道・羅臼'], ['金目鯛', '千葉・銚子'], ['ずわい蟹', '福井・越前'], ['平目', '青森・大間'], ['墨烏賊', '長崎'], ['聖護院かぶ', '京都'], ['柚子', '高知・馬路村']];
    const line = `<span><b>${kan(now.getMonth() + 1)}月${kan(now.getDate())}日の仕入れ</b>${items.map(([n, p]) => `${n}（${p}）`).join('　')}</span>`;
    $('#ticker').innerHTML = line.repeat(4);
  }

  /* ---------- 襖メニュー・移動 (#16–#20) ---------- */
  const burger = $('#burger'), fusuma = $('#fusuma');
  function menu(open = !fusuma.classList.contains('is-open')) {
    fusuma.classList.toggle('is-open', open); burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open); fusuma.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => menu());
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function goTo(y, dur = 1200) {
    if (reduce) return scrollTo(0, y);
    const from = scrollY, d = y - from, s = performance.now();
    (function step(n) { const p = clamp((n - s) / dur, 0, 1); scrollTo(0, from + d * ease(p)); if (p < 1) requestAnimationFrame(step); })(s);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'), el = id === '#top' ? null : $(id);
    if (id !== '#top' && !el) return;
    e.preventDefault(); menu(false);
    goTo(el ? el.getBoundingClientRect().top + scrollY - 60 : 0);
  });

  /* ---------- スクロールで現れる ---------- */
  $$('.draw path, .map__route').forEach(p => p.style.setProperty('--len', Math.ceil(p.getTotalLength())));
  const hooks = new Map();
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    (hooks.get(e.target) || []).forEach(f => f(e.target));
    io.unobserve(e.target);
  }), { threshold: .15, rootMargin: '0px 0px -5% 0px' });
  const on = (el, f) => { if (f) hooks.set(el, [...(hooks.get(el) || []), f]); io.observe(el); };
  const watch = (sel, f) => $$(sel).forEach(el => on(el, f));
  // 切り抜きで隠した要素は、交差判定が取れないので親で監視する
  $$('[data-reveal=spread],[data-reveal=shoji],[data-reveal=scroll]').forEach(el => on(el.parentElement, () => el.classList.add('is-in')));
  watch('[data-reveal]:not([data-reveal=spread]):not([data-reveal=shoji]):not([data-reveal=scroll]), [data-stagger], .hhead, .vhead, .bleed, .draw, .board, .drinks__list, .sake, .makigami, .timebar, .thermo, .origins, .chef__pic, .chef__quote');

  // 数のカウント (#27 #66 #75)
  watch('.count', el => {
    const to = +el.dataset.to, year = el.hasAttribute('data-from'), from = year ? +el.dataset.from : 0, s = performance.now();
    (function step(n) {
      const p = clamp((n - s) / 1800, 0, 1), v = Math.round(lerp(from, to, 1 - Math.pow(1 - p, 4)));
      el.textContent = year ? v : v.toLocaleString('ja-JP');
      if (p < 1) requestAnimationFrame(step);
    })(s);
  });
  // 句読点で間を置く文字送り (#32)
  watch('.pause-type', el => {
    const t = el.dataset.text; let i = 0;
    (function next() { el.textContent = t.slice(0, ++i); if (i < t.length) setTimeout(next, /[、。]/.test(t[i - 1]) ? 480 : 75); })();
  });
  // 仕入れの時刻 (#72)
  {
    const g = $('.clock__ticks');
    for (let k = 0; k < 12; k++) g.insertAdjacentHTML('beforeend', `<line x1="60" y1="8" x2="60" y2="${k % 3 ? 13 : 17}" transform="rotate(${k * 30} 60 60)"/>`);
    on($('#clock'), () => { $('.clock__h').style.transform = 'rotate(165deg)'; $('.clock__m').style.transform = 'rotate(1980deg)'; });
  }

  /* ---------- 品書き (#48–#55) ---------- */
  const tabs = $$('.tab'), bar = $('.tabs__bar'), tzs = $$('.tz');
  const moveBar = t => { bar.style.width = t.offsetWidth - 28 + 'px'; bar.style.transform = `translateX(${t.offsetLeft + 14}px)`; };
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('is-on', x === t)); moveBar(t);
    const f = t.dataset.f;
    tzs.forEach(z => z.classList.add('is-fade'));
    setTimeout(() => {
      let n = 0;
      tzs.forEach(z => {
        const show = f === 'all' || z.dataset.cat.split(' ').includes(f);
        z.classList.toggle('is-hide', !show); z.classList.remove('is-flip');
        if (show) setTimeout(() => z.classList.remove('is-fade'), 60 * n++);
      });
    }, 320);
  }));
  requestAnimationFrame(() => moveBar($('.tab.is-on')));
  addEventListener('resize', () => moveBar($('.tab.is-on')));
  tzs.forEach(z => $('.tz__in', z).addEventListener('click', () => z.classList.toggle('is-flip')));
  const peek = $('#peek'), pk = { x: 0, y: 0, tx: 0, ty: 0 }, peekCache = {};
  addEventListener('pointermove', e => { pk.tx = e.clientX; pk.ty = e.clientY; }, { passive: true });
  if (fine) tzs.forEach(z => {
    z.addEventListener('pointerenter', () => { const k = z.dataset.ink; peek.innerHTML = peekCache[k] = peekCache[k] || ink(k); peek.classList.add('is-on'); });
    z.addEventListener('pointerleave', () => peek.classList.remove('is-on'));
  });

  /* ---------- 献立 (#59–#64) ---------- */
  const opts = $$('.switch__opt'), knob = $('.switch__knob'), priceEl = $('#price');
  let price = 18000;
  const moveKnob = o => { knob.style.width = o.offsetWidth + 'px'; knob.style.transform = `translateX(${o.offsetLeft - 4}px)`; };
  opts.forEach(o => o.addEventListener('click', () => {
    opts.forEach(x => x.classList.toggle('is-on', x === o)); moveKnob(o);
    const from = price, to = +o.dataset.p, s = performance.now(); price = to;
    (function step(n) { const p = clamp((n - s) / 700, 0, 1); priceEl.textContent = Math.round(lerp(from, to, ease(p))).toLocaleString('ja-JP'); if (p < 1) requestAnimationFrame(step); })(s);
  }));
  requestAnimationFrame(() => moveKnob($('.switch__opt.is-on')));
  const mk = $('#makigami'), setRoll = () => mk.style.setProperty('--rw', ($('.makigami__paper').offsetWidth) + 'px');
  setRoll(); addEventListener('resize', setRoll);
  const kd = $('#kdetail');
  $$('.makigami__paper button').forEach(b => b.addEventListener('click', () => {
    $$('.makigami__paper button').forEach(x => x.classList.toggle('is-on', x === b));
    kd.classList.add('is-swap');
    setTimeout(() => { kd.textContent = b.dataset.d; kd.classList.remove('is-swap'); }, 250);
  }));

  /* ---------- 炭と火 (#65–#69) ---------- */
  const fire = $('#fire'), uchiwa = $('#uchiwa');
  let heat = 0, fanT;
  fire.addEventListener('pointermove', () => {
    heat = Math.min(1, heat + .06); uchiwa.classList.add('is-fan');
    clearTimeout(fanT); fanT = setTimeout(() => uchiwa.classList.remove('is-fan'), 300);
  });

  /* ---------- 料理長の言葉 (#77) ---------- */
  $$('.vline').forEach((v, i) => v.style.setProperty('--i', i));

  /* ---------- 器 (#80 #81) ---------- */
  const vessels = $$('.vessel'), lb = $('#lightbox'), lbPic = $('.lightbox__pic'), lbCap = $('figcaption', lb);
  let li = 0;
  vessels.forEach(v => v.tabIndex = 0);
  function lbShow(i, d) {
    li = (i + vessels.length) % vessels.length;
    lbPic.innerHTML = `<div class="pic">${ink(vessels[li].dataset.ink)}</div>`;
    lbCap.textContent = $('figcaption', vessels[li]).textContent;
    lbPic.className = 'lightbox__pic';
    if (d) { void lbPic.offsetWidth; lbPic.classList.add(d > 0 ? 'go-next' : 'go-prev'); }
  }
  const lbOpen = i => { lbShow(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); };
  const lbClose = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); };
  vessels.forEach((v, i) => { v.addEventListener('click', () => lbOpen(i)); v.addEventListener('keydown', e => { if (e.key === 'Enter') lbOpen(i); }); });
  $('.lightbox__close').addEventListener('click', lbClose);
  $$('.lightbox__nav').forEach(b => b.addEventListener('click', () => lbShow(li + +b.dataset.d, +b.dataset.d)));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { lbClose(); menu(false); closeCal(); closeMi(); }
    if (lb.classList.contains('is-open') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const d = e.key === 'ArrowRight' ? 1 : -1; lbShow(li + d, d); }
  });

  /* ---------- これまでの献立 ドラッグ (#82) ---------- */
  const past = $('#past'), pTrack = $('.past__track');
  const pd = { x: 0, t: 0, down: false, sx: 0, st: 0, last: 0, v: 0 };
  const pMax = () => Math.max(0, pTrack.scrollWidth - past.clientWidth + parseFloat(getComputedStyle(past).paddingLeft) * 2);
  past.addEventListener('pointerdown', e => { Object.assign(pd, { down: true, sx: e.clientX, st: pd.t, last: e.clientX, v: 0 }); past.classList.add('is-drag'); past.setPointerCapture(e.pointerId); });
  past.addEventListener('pointermove', e => { if (!pd.down) return; pd.v = e.clientX - pd.last; pd.last = e.clientX; pd.t = clamp(pd.st + e.clientX - pd.sx, -pMax() - 60, 60); });
  const pUp = () => { if (!pd.down) return; pd.down = false; past.classList.remove('is-drag'); pd.t = clamp(pd.t + pd.v * 16, -pMax(), 0); };
  past.addEventListener('pointerup', pUp); past.addEventListener('pointercancel', pUp);

  /* ---------- カウンター (#85) ---------- */
  const counter = $('#counter'), cDark = $('.counter__dark'), sp = { x: .5, y: .5, tx: .3, ty: .4, r: 180, tr: 180 };
  counter.addEventListener('pointermove', e => { const r = counter.getBoundingClientRect(); sp.tx = (e.clientX - r.left) / r.width; sp.ty = (e.clientY - r.top) / r.height; sp.tr = 240; });
  counter.addEventListener('pointerleave', () => { sp.tr = 180; });

  /* ---------- 質問 (#88 #89) ---------- */
  $$('.qa').forEach(q => $('.qa__q', q).addEventListener('click', () => {
    const o = !q.classList.contains('is-open');
    $$('.qa').forEach(x => x.classList.remove('is-open')); q.classList.toggle('is-open', o);
    $('.qa__q', q).setAttribute('aria-expanded', o);
  }));

  /* ---------- 予約 (#90–#97) ---------- */
  const fDate = $('#fDate'), cal = $('#cal');
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const limit = new Date(today); limit.setMonth(limit.getMonth() + 2);
  let cm = new Date(today.getFullYear(), today.getMonth(), 1), sel = null;
  const closed = d => d.getDay() === 0 || (d.getMonth() === 11 && d.getDate() >= 30) || (d.getMonth() === 0 && d.getDate() <= 5);
  function renderCal() {
    const y = cm.getFullYear(), m = cm.getMonth(), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    let h = `<div class="cal__h"><button type="button" data-m="-1" aria-label="前の月">前</button><span>${y}年${m + 1}月</span><button type="button" data-m="1" aria-label="次の月">次</button></div><div class="cal__g">`;
    h += [...WD].map(d => `<span>${d}</span>`).join('') + '<i></i>'.repeat(first);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d), dis = dt < today || dt > limit || closed(dt);
      h += `<button type="button" data-d="${d}"${dis ? ' disabled' : ''} class="${sel && +dt === +sel ? 'is-sel' : ''}">${d}</button>`;
    }
    cal.innerHTML = h + '</div>';
  }
  function openCal() { renderCal(); cal.classList.add('is-open'); }
  function closeCal() { cal.classList.remove('is-open'); }
  fDate.addEventListener('click', e => { e.stopPropagation(); cal.classList.contains('is-open') ? closeCal() : openCal(); });
  fDate.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCal(); } });
  cal.addEventListener('click', e => {
    e.stopPropagation();
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.m) { cm.setMonth(cm.getMonth() + +b.dataset.m); renderCal(); return; }
    sel = new Date(cm.getFullYear(), cm.getMonth(), +b.dataset.d);
    fDate.value = `${sel.getMonth() + 1}月${sel.getDate()}日（${WD[sel.getDay()]}）`;
    fDate.closest('.field').classList.remove('is-err');
    renderCal(); setTimeout(closeCal, 350);
  });
  document.addEventListener('click', closeCal);
  let guests = 2;
  const gN = $('#guestN');
  $$('.guests__b').forEach(b => b.addEventListener('click', () => {
    const d = +b.dataset.d, n = clamp(guests + d, 1, 10); if (n === guests) return; guests = n;
    const old = $('span:last-child', gN), nu = document.createElement('span');
    nu.textContent = n; nu.className = d > 0 ? 'n-in-u' : 'n-in-d'; old.className = d > 0 ? 'n-out-u' : 'n-out-d';
    gN.appendChild(nu); setTimeout(() => old.remove(), 420);
  }));
  const form = $('#form'), submit = $('#submit'), msg = $('#msg'), stamp = $('#okStamp');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    [['#fName', v => v.trim() !== ''], ['#fTel', v => v.replace(/\D/g, '').length >= 10], ['#fDate', v => v !== '']].forEach(([s, f]) => {
      const fld = $(s).closest('.field'), good = f($(s).value); fld.classList.toggle('is-err', !good); if (!good) ok = false;
    });
    msg.classList.toggle('is-err', !ok);
    if (!ok) { msg.textContent = '赤い項目を入れてください。'; msg.classList.add('is-on'); return; }
    msg.classList.remove('is-on'); stamp.classList.remove('is-on');
    submit.classList.add('is-busy'); submit.disabled = true;
    setTimeout(() => {
      submit.classList.remove('is-busy'); submit.disabled = false;
      void stamp.offsetWidth; stamp.classList.add('is-on');
      msg.textContent = `${fDate.value} ${$('input[name=t]:checked').value}、${guests}名様。内容を確かめました（見本のため送信はしていません）。`;
      msg.classList.add('is-on');
    }, 1500);
  });

  /* ---------- 火の粉 (#5) と 灰 (#69) ---------- */
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const fit = c => { c.width = c.offsetWidth * dpr; c.height = c.offsetHeight * dpr; const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); return x; };
  const emC = $('#embers'), ashC = $('#ash');
  let emX = fit(emC), ashX = fit(ashC);
  addEventListener('resize', () => { emX = fit(emC); ashX = fit(ashC); });
  const spark = (c, init, lo = .1, hi = .7) => ({ x: c.offsetWidth * (lo + Math.random() * (hi - lo)), y: init ? Math.random() * c.offsetHeight : c.offsetHeight + 10, r: Math.random() * 1.8 + .5, vy: -(Math.random() * 1.1 + .35), vx: (Math.random() - .5) * .4, ph: Math.random() * 7, a: Math.random() * .6 + .4 });
  const embers = Array.from({ length: 60 }, () => spark(emC, true));
  const ashes = Array.from({ length: 50 }, () => spark(ashC, true, .45, 1));
  let heroOn = true, sumiOn = false;
  new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; }).observe($('.hero'));
  new IntersectionObserver(([e]) => { sumiOn = e.isIntersecting; }).observe($('#sumi'));
  function drawSparks(ctx, c, list, speed, lo, hi, warm) {
    const w = c.offsetWidth, h = c.offsetHeight;
    ctx.clearRect(0, 0, w, h);
    list.forEach((p, i) => {
      p.ph += .05; p.x += p.vx + Math.sin(p.ph) * .4; p.y += p.vy * speed;
      const f = clamp(p.y / h, 0, 1) * p.a;
      ctx.fillStyle = warm(f, p);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (warm === ashCol ? 1 : 1.6), 0, 7); ctx.fill();
      if (p.y < -10) list[i] = spark(c, false, lo, hi);
    });
  }
  const emCol = f => `rgba(255,${130 + Math.round(f * 80)},60,${f})`;
  const ashCol = (f, p) => p.r > 1.6 ? `rgba(255,120,50,${f * .8})` : `rgba(200,192,180,${f * .5})`;

  /* ---------- スクロール連動・毎フレーム ---------- */
  const header = $('#header'), hero = $('.hero'), vprog = $('.vprogress'), totop = $('#totop');
  const ticker = $('#ticker'), parallax = $$('[data-speed]');
  const hs = $('#shiki'), hsTrack = $('.hscroll__track'), hsBar = $('.hscroll__bar'), seasonNo = $('#seasonNo'), seasons = $$('.season');
  const navs = $$('.nav a'), navT = navs.map(a => $(a.getAttribute('href')));
  const coals = $('.coals');
  let lastY = scrollY, tx = 0, tv = 0, tdir = 1, curSeason = 0;
  totop.addEventListener('click', () => goTo(0));

  function frame() {
    const y = scrollY, dy = y - lastY, H = document.documentElement.scrollHeight - vh(), p = H > 0 ? y / H : 0;
    vprog.style.setProperty('--p', p.toFixed(4));                                    // #21
    totop.style.setProperty('--p', p.toFixed(4)); totop.classList.toggle('is-on', y > vh()); // #98
    header.classList.toggle('is-paper', y > hero.offsetHeight - 70);                 // #13
    if (!fusuma.classList.contains('is-open')) {
      if (dy > 3 && y > 400) header.classList.add('is-hide');                         // #14
      if (dy < -3) header.classList.remove('is-hide');
    }
    navs.forEach((a, i) => { const t = navT[i]; if (!t) return; const r = t.getBoundingClientRect(); a.classList.toggle('is-here', r.top < vh() * .4 && r.bottom > vh() * .4); }); // #15
    parallax.forEach(el => { const r = el.parentElement.getBoundingClientRect(); el.style.translate = `0 ${(-r.top * +el.dataset.speed).toFixed(1)}px`; }); // #12 #43

    // 仕入れの帯 (#28 #29)
    if (dy) tdir = dy > 0 ? 1 : -1;
    tv = lerp(tv, Math.min(Math.abs(dy), 50), .1);
    if (!reduce) {
      tx -= (.6 + tv * .3) * tdir;
      const half = ticker.scrollWidth / 2;
      if (tx <= -half) tx += half; if (tx > 0) tx -= half;
      ticker.style.transform = `translateX(${tx}px)`;
    }

    // 四季 (#44–#47)
    if (!reduce) {
      const r = hs.getBoundingClientRect(), hp = clamp(-r.top / (r.height - vh()), 0, 1);
      hsTrack.style.transform = `translateX(${-hp * (hsTrack.scrollWidth - vw())}px)`;
      hsBar.style.setProperty('--h', hp);
      const si = Math.min(3, Math.floor(hp * 3.999));
      if (si !== curSeason) {
        curSeason = si; seasonNo.textContent = '春夏秋冬'[si];
        seasonNo.classList.remove('is-flip'); void seasonNo.offsetWidth; seasonNo.classList.add('is-flip');
        hs.style.setProperty('--sbg', seasons[si].dataset.bg);
      }
    }

    // 灯り (#85)
    sp.x = lerp(sp.x, sp.tx, .1); sp.y = lerp(sp.y, sp.ty, .1); sp.r = lerp(sp.r, sp.tr, .08);
    cDark.style.setProperty('--x', (sp.x * 100).toFixed(2) + '%'); cDark.style.setProperty('--y', (sp.y * 100).toFixed(2) + '%'); cDark.style.setProperty('--r', sp.r.toFixed(0) + 'px');
    // 品書きの絵 (#55)
    pk.x = lerp(pk.x, pk.tx, .14); pk.y = lerp(pk.y, pk.ty, .14);
    peek.style.translate = `${pk.x + 130}px ${pk.y}px`;
    // ドラッグ慣性 (#82)
    pd.x = lerp(pd.x, pd.t, .1); pTrack.style.transform = `translateX(${pd.x}px)`;
    // 火 (#5 #68 #69)
    heat *= .985; coals.style.setProperty('--heat', heat.toFixed(3));
    if (!reduce) {
      if (heroOn) drawSparks(emX, emC, embers, 1, .1, .7, emCol);
      if (sumiOn) drawSparks(ashX, ashC, ashes, 1 + heat * 3, .45, 1, ashCol);
    }
    lastY = y;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- 動きの一覧（制作資料） ---------- */
  const MOTIONS = [
    ['入口', [[1, '暖簾が左右に割れて開く', '.hero'], [2, '暖簾が風でゆれる', '.hero'], [3, '暖簾の店名が墨で現れる', '.hero'], [4, '暖簾をくぐると店内が明るくなる', '.hero']]],
    ['ヒーロー', [[5, '炭から上がる火の粉', '.hero__embers'], [6, '熾火の明滅', '.hero__glow'], [7, '煙がたなびく', '.hero__smoke'], [8, '店名を一字ずつ墨入れ', '.hero__name'], [9, '落款を押す', '.hanko--hero'], [10, '営業中の札が時刻で切り替わり、ゆれる', '#sign'], [11, '下へ流れる一本線', '.scroll-line'], [12, '炭の絵がスクロールで沈む', '.hero__art']]],
    ['ヘッダー・移動', [[13, 'ヒーローを過ぎると紙の帯に変わる', '#header'], [14, '下へ読むと隠れ、戻すと出る', '#header'], [15, '今いる項目に朱の点', '.nav'], [16, '筆で引いたような下線', '.nav'], [17, '目次が襖のように閉まる', '#burger'], [18, '「目次」が「閉じる」に入れ替わる', '#burger'], [19, '縦書きの目次が順に出る', '#burger'], [20, 'ゆるやかなページ内移動', '.nav'], [21, '画面右端の縦線が読み進めた分だけ伸びる', '.vprogress']]],
    ['文字', [[22, '見出しが一字ずつ墨で浮かぶ', '.intro .vhead'], [23, '料理長の言葉が一行ずつ下りる', '.chef__quote'], [24, '段落が墨のにじみから定まる', '.intro__body'], [25, '傍点が打たれる', '.bouten'], [26, '朱線を引く', '.shu-line'], [27, '開店年・席数のカウント', '.facts'], [28, '本日の仕入れが流れる帯', '.ticker'], [29, '帯がスクロールの速さと向きに合わせて動く', '.ticker'], [30, '二十四節気が今日の日付で入れ替わる', '.sekki'], [31, '円相を一筆で描く', '.enso'], [32, '句読点で間を置く文字送り', '.pause-type']]],
    ['スクロールで現れる', [[33, '下からふわりと', '.sumi__p'], [34, '左から', '.news'], [35, '右から', '.faq'], [36, '引きの絵（拡大から等倍へ）', '.steam-pic'], [37, '墨が広がるように現れる', '.intro__pic'], [38, '障子が開くように現れる', '#map'], [39, '巻物のように上から開く', '.addr'], [40, 'ぼかしから定まる', '.counter__text'], [41, '傾きから水平へ', '.yoyaku__tel'], [42, '順番に並ぶ', '.facts'], [43, '奥行きのある視差', '.hero__art'], [44, '四季を横に送る', '#shiki'], [45, '季節ごとに背景の色が移る', '#shiki'], [46, '季節の字が入れ替わる', '#shiki'], [47, '四季の進み具合の線', '#shiki']]],
    ['品書き', [[48, '短冊が順に吊り下がる', '.board'], [49, '短冊が触れるとゆれる', '.board'], [50, '短冊を押すと裏返って説明', '.board'], [51, '分類の朱線が滑る', '.tabs'], [52, '分類で短冊を入れ替える', '.tabs'], [53, '売切の印を押す', '.soldout'], [54, '「旬」の印がゆれる', '.tz__shun'], [55, '短冊に触れると料理の絵がのぞく', '.board'], [56, '飲みものの点線が伸びる', '.drinks__list'], [57, '徳利が傾く', '.sake'], [58, '盃に酒が満ちる', '.sake']]],
    ['献立', [[59, '巻紙が広がる', '.makigami'], [60, '献立が右から順に現れる', '.makigami'], [61, '品名を押すと説明が入れ替わる', '.makigami'], [62, '二時間の流れを線でたどる', '.timebar'], [63, '料金がめくれるように変わる', '.price'], [64, '切り替えのつまみが滑る', '.switch'], [67, '椀から湯気', '.steam-pic']]],
    ['炭と火', [[65, '炭のひびが脈打つ', '.coals'], [66, '炭床の温度計が上がる', '.thermo'], [68, 'うちわで扇ぐと火が強まる', '#fire'], [69, '灰と火の粉が舞う', '#sumi'], [70, '炭に触れると赤く熾る', '.coals'], [71, '産地が順に灯る', '.origins'], [72, '時計の針が午前五時半へ回る', '#clock']]],
    ['料理長', [[73, '絵が円く開く', '#chefPic'], [74, '署名を筆で書く', '.sig'], [75, '経歴の年号が進む', '.career'], [76, '包丁に光が走る', '#chefPic'], [77, '言葉を縦に一行ずつ', '.chef__quote']]],
    ['器', [[78, '器が順に置かれる', '.vessels'], [79, '触れると器がゆっくり回る', '.vessels'], [80, '押すと大きく開く', '.vessels'], [81, '開いたまま前後に送る', '.vessels'], [82, 'これまでの献立を引っぱって送る（慣性つき）', '#past'], [83, '触れると産地の印が浮かぶ', '.vessels'], [84, '器の名がせり上がる', '.vessels'], [85, 'カウンターを灯りで照らす', '#counter']]],
    ['お知らせ・質問', [[86, '「新」の印がゆれる', '.new'], [87, 'お知らせに触れると朱線', '.news__list'], [88, '質問の＋が−に回る', '.faq'], [89, '答えがにじみから定まる', '.faq']]],
    ['ご予約', [[90, '入力欄の名前が上がる', '.form'], [91, '入力中の下線が伸びる', '.form'], [92, '日付の暦が開く（定休日は選べない）', '.field--date'], [93, '選んだ日に朱の丸', '.field--date'], [94, '人数の数字がめくれる', '.guests'], [95, '時間の札が押し込まれる', '.slots'], [96, '送信中、ボタンの中で炭が熾る', '#submit'], [97, '「承」の印を押す', '#submit']]],
    ['その他', [[98, '上へ戻る札の目盛り', '#totop'], [99, 'フッターの暖簾がゆれる', '.footer'], [100, '駅から店までの道順を描く', '#map']]],
  ];
  const miList = $('#miList'), mi = $('#mi');
  MOTIONS.forEach(([cat, list]) => {
    miList.insertAdjacentHTML('beforeend', `<li class="mi__cat">${cat}</li>`);
    list.sort((a, b) => a[0] - b[0]).forEach(([n, name, s]) => {
      const li = document.createElement('li');
      li.innerHTML = `<b>${String(n).padStart(3, '0')}</b><span></span>`; $('span', li).textContent = name;
      li.addEventListener('click', () => {
        if (s === '#burger' && getComputedStyle(burger).display !== 'none') { closeMi(); menu(true); return; }
        const el = $(s); if (!el) return;
        goTo(Math.max(0, el.getBoundingClientRect().top + scrollY - vh() * .25), 900);
        setTimeout(() => { el.classList.add('mi-flash'); setTimeout(() => el.classList.remove('mi-flash'), 1600); }, 900);
      });
      miList.appendChild(li);
    });
  });
  const openMi = () => { mi.classList.add('is-open'); mi.setAttribute('aria-hidden', 'false'); };
  function closeMi() { mi.classList.remove('is-open'); mi.setAttribute('aria-hidden', 'true'); }
  $('#miOpen').addEventListener('click', openMi);
  $('#miClose').addEventListener('click', closeMi);
  window.MOTIONS = MOTIONS;
}
