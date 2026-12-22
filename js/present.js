/* Kahoot! in-platform presentation engine (no framework, no external requests).
   Level 0: segment picker (no ?segment=)   Level 1: bento overview   Level 2: full-screen scenes (sections x beats)
   URL: ?segment=k12|hed|biz  +  #<seg>/<section-id>[/<beat 1..n>]  -> reload keeps your place.
   History: picker <-> segment uses pushState (browser Back works); scenes/beats use replaceState (no history spam).
   Data: window.PRESENT.index (data/index.js) + PRESENT.segments[seg] (data/<seg>.js, loaded on demand). Schema: README.md.
   Images: window.PRESENT_IMG (img/manifest.js, from tools/build-images.py) -> <picture> AVIF/WebP, srcset sized to the real slot. */
(function () {
  'use strict';
  const P = window.PRESENT = window.PRESENT || {};
  P.segments = P.segments || {};
  const IMG = () => window.PRESENT_IMG || {};
  const MEDIA = () => window.PRESENT_MEDIA || {};
  const ICON = window.PRESENT_ICONS;
  const SEGS = ['k12', 'hed', 'biz'];
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  const BIGSCREEN = window.matchMedia('(min-width: 2049px), (min-height: 1366px)');   // photo beats become a light editorial split here (see CSS)
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => Array.from(r.querySelectorAll(q));
  const app = document.getElementById('app');
  const S = { seg: null, data: null, sec: -1, beat: 0, opener: null, cols: 0 };

  /* ---------------- helpers ---------------- */
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') { for (const p in v) p.startsWith('--') ? e.style.setProperty(p, v[p]) : (e.style[p] = v[p]); }
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(3)) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
    return e;
  }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // *emphasis* -> accent span, \n -> line break, everything else escaped
  const fmt = t => esc(t || '').replace(/\*([^*]+)\*/g, '<em class="k">$1</em>').replace(/Kahoot! Assistant/g, '<span class="nb">Kahoot! Assistant</span>').replace(/\n/g, '<br>');
  const plain = t => String(t || '').replace(/\*/g, '').replace(/\n/g, ' ');
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const reduced = () => RM.matches;
  // Monochrome icons: inline the SVG markup (currentColor -> accent). CSS mask-image is only the
  // fallback: Safari draws masks from SVGs without width/height as empty, so masks alone are not safe.
  const ICO_CACHE = {};
  function inlineIco(el, src) {
    const key = src.replace(/^\.\//, '');
    const pre = window.PRESENT_SVG && window.PRESENT_SVG[key];
    if (pre) { el.innerHTML = pre.replace(/<svg\b/, '<svg width="100%" height="100%" aria-hidden="true" focusable="false"'); el.classList.add('inl'); return el; }
    const p = ICO_CACHE[src] || (ICO_CACHE[src] = fetch(src).then(r => r.ok ? r.text() : Promise.reject(r.status)));
    p.then(txt => {
      if (!/^\s*<svg[\s>]/.test(txt)) return;
      el.innerHTML = txt.replace(/<svg\b/, '<svg width="100%" height="100%" aria-hidden="true" focusable="false"');
      el.classList.add('inl');
    }).catch(() => { /* keep the mask fallback (e.g. file://) */ });
    return el;
  }
  const svgImg = (src, alt, cls) => !/\.svg$/.test(src) ? pic(src, { alt, cls, vw: 8 })
    : /\/icons\//.test(src)
    ? inlineIco(h('span', { class: 'ico' + (cls ? ' ' + cls : ''), style: { '--src': `url("${new URL(src, location.href).href}")` }, role: alt ? 'img' : null, 'aria-label': alt || null, 'aria-hidden': alt ? null : 'true' }), src)
    : h('img', { class: cls || null, src, alt: alt || '', decoding: 'async', draggable: 'false' });

  /* ---------------- images ---------------- */
  // pic(): <picture> for a manifest key. srcset is attached by hydrate() once the slot size is known,
  // so a 4K screen gets the 2048px file and a cheap laptop the 960px one - never both.
  function pic(src, o = {}) {
    const meta = IMG()[src];
    const img = h('img', { alt: o.alt || '', decoding: 'async', draggable: 'false' });
    const p = h('picture', { class: o.cls || null, style: o.style || null });
    if (o.fit) img.style.objectFit = o.fit;
    if (o.pos) img.style.objectPosition = o.pos;
    if (!meta) {   // svg, external or not-yet-built file: plain src
      img.src = /\.(svg|png|jpe?g|webp|avif|gif)$/i.test(src) ? src : 'img/' + src + '-640.png';
      p.append(img);
      return p;
    }
    p.dataset.key = src;
    p.dataset.vw = o.vw || 50;
    img.width = meta.w; img.height = meta.h;
    p.style.setProperty('--mw', meta.w + 'px'); p.style.setProperty('--mh', meta.h + 'px');   // never drawn past the master
    p.append(h('source', { type: 'image/avif' }), h('source', { type: 'image/webp' }), img);
    return p;
  }
  const url = (key, w, ext) => `img/${key}-${w}.${ext}`;
  function hydrate(root, eager) {
    const list = root.matches && root.matches('picture[data-key]') ? [root] : $$('picture[data-key]', root);
    for (const p of list) {
      if (p.dataset.done) continue;
      const meta = IMG()[p.dataset.key]; if (!meta) continue;
      const img = p.querySelector('img');
      const box = img.getBoundingClientRect();
      const ar = meta.w / meta.h;
      let slot = box.width;
      if (box.width > 4 && box.height > 4) {
        const cover = getComputedStyle(img).objectFit === 'cover';
        slot = cover ? Math.max(box.width, box.height * ar) : Math.min(box.width, box.height * ar);
      }
      let px = slot > 4 ? slot : innerWidth * (+p.dataset.vw) / 100;
      px = Math.max(200, Math.ceil(px));
      const [avif, webp] = p.querySelectorAll('source');
      avif.sizes = webp.sizes = img.sizes = px + 'px';
      avif.srcset = meta.s.map(w => `${url(p.dataset.key, w, 'avif')} ${w}w`).join(', ');
      webp.srcset = meta.s.map(w => `${url(p.dataset.key, w, 'webp')} ${w}w`).join(', ');
      img.loading = eager ? 'eager' : 'lazy';
      img.src = url(p.dataset.key, meta.fb || 640, meta.a ? 'png' : 'jpg');
      p.dataset.done = px;
    }
  }

  /* ---------------- visuals ---------------- */
  // {type:'img', src, alt, style:'left:..;top:..;width:..;height:..', fit, pos, shadow}
  // {type:'stack', layers:[img|video|svg ...]}      {type:'video', src:'k12/robot-run', style, fit, poster}
  // {type:'number', value:'97%', label, logos:'biz/customers'}      {type:'svg', src:'svg/icons/qa.svg', style}
  function visual(v, ctx = {}) {
    const box = h('div', { class: 'vis' });
    if (!v) return box;
    const vw = ctx.vw || 40;
    const add = L => {
      if (L.type === 'video') return box.append(video(L, ctx));
      const cls = 'layer' + (L.shadow ? ' shadow' : '') + (L.cls ? ' ' + L.cls : '');
      if (L.type === 'svg' || /\.svg$/.test(L.src || '')) {
        const p = h('picture', { class: cls + ' svg', style: L.style || 'inset:0' });
        p.append(svgImg(L.src, L.alt));
        return box.append(p);
      }
      const wpct = /width:\s*([\d.]+)%/.exec(L.style || '');
      box.append(pic(L.src, { alt: L.alt, style: L.style || 'inset:0', cls, fit: L.fit, pos: L.pos, vw: vw * (wpct ? wpct[1] / 100 : 1) }));
    };
    if (v.type === 'stack') v.layers.forEach(add);
    else if (v.type === 'number') {
      box.classList.add('numvis');
      const n = h('div', { class: 'bignum' }, h('b', { class: 'count' }, v.value), v.label ? h('span', { html: fmt(v.label) }) : null);
      if (v.badges) n.append(h('div', { class: 'badges' }, v.badges.map(b => h('span', { class: 'bdg' }, svgImg(b.src, b.alt)))));
      box.append(n);
      if (v.logos) box.append(h('div', { class: 'logos' }, pic(v.logos, { alt: '', vw: 30, fit: 'contain', pos: 'center' })));
      // a few large, legible marks (proof tiles): logos or certification badges, each whole in its own cell
      const grid = v.logoList || v.badgeList;
      if (grid) box.append(h('ul', { class: 'logogrid' + (v.badgeList ? ' badgegrid' : ''), style: { '--n': grid.length } },
        grid.map(L => h('li', null, pic(L.src, { alt: L.alt || '', vw: 12, fit: 'contain' })))));
    } else if (v.type === 'icon') {
      // one whole Figma glyph, centred, in the accent colour (Apple's padlock / battery tiles)
      box.classList.add('iconvis');
      box.append(h('div', { class: 'glyph' + (v.cls ? ' ' + v.cls : '') }, svgImg(v.src, v.alt)));
    } else if (v.type === 'shapes') {
      // the four Kahoot! answer shapes on their answer colours
      box.classList.add('shapesvis');
      box.append(h('div', { class: 'shapes' }, ['triangle', 'diamond', 'circle', 'square'].map((n, k) =>
        h('span', { class: 'sh sh-' + n, style: { '--i': k } }, h('span', { class: 'ico', style: { '--src': `url("${new URL('svg/icons/answer-shapes/' + n + '.svg', location.href).href}")` }, 'aria-hidden': 'true' })))));
    } else if ((!v.type || v.type === 'img') && !ctx.photo) {
      // one product image, always whole: sized by container units to the largest box that fits (no crop, no bleed)
      box.classList.add('fitbox');
      box.append(fitPic(v, vw));
    } else add(v);
    return box;
  }
  function fitPic(v, vw) {
    const meta = IMG()[v.src] || {};
    const cls = 'fit' + (meta.a === 0 || meta.r ? ' opaque' : '') + (v.frame ? ' framed' : '') + (v.cls ? ' ' + v.cls : '');
    const p = pic(v.src, { alt: v.alt, cls, vw });
    if (meta.w) { p.style.setProperty('--ar', (meta.w / meta.h).toFixed(4)); p.style.setProperty('--mw', meta.w + 'px'); }   // --mw: never drawn past the master (no upscale on 4K)
    if (v.scale) p.style.setProperty('--k', v.scale);
    return p;
  }
  // Video demo: muted loop, played only while its scene is on screen. The poster is a lazy <picture> (AVIF/WebP)
  // under the <video> (no poster attribute, which would load eagerly), so reduced motion just shows the still.
  // frame:true -> a rounded window at the clip's aspect ratio, capped near its native width (GIF-sourced clips
  // must never be stretched full-bleed on 4K).
  function video(v, ctx = {}) {
    const base = 'media/' + v.src, meta = MEDIA()[v.src] || {};
    const el = h('video', { muted: true, loop: true, playsinline: true, preload: 'none', disablepictureinpicture: true, 'aria-label': v.alt || null, 'aria-hidden': v.alt ? null : 'true' });
    el.muted = true;
    if (meta.w) { el.width = meta.w; el.height = meta.h; }
    if (meta.v1280) {
      el.append(h('source', { media: '(max-width: 1440px)', src: base + '-1280.webm', type: 'video/webm; codecs=vp9' }));
      el.append(h('source', { media: '(max-width: 1440px)', src: base + '-1280.mp4', type: 'video/mp4' }));
    }
    el.append(h('source', { src: base + '.webm', type: 'video/webm; codecs=vp9' }), h('source', { src: base + '.mp4', type: 'video/mp4' }));
    el.dataset.auto = ctx.autoplay === false ? '0' : '1';
    const poster = h('picture', { class: 'vposter' },
      h('source', { type: 'image/avif', srcset: base + (meta.v1280 && innerWidth <= 1440 ? '-1280' : '') + '-poster.avif' }),
      h('img', { src: base + '-poster.webp', alt: '', loading: 'lazy', decoding: 'async', draggable: 'false', width: meta.w || null, height: meta.h || null }));
    const fit = v.fit || 'contain';
    el.style.objectFit = fit; poster.querySelector('img').style.objectFit = fit;
    if (v.pos) { el.style.objectPosition = v.pos; poster.querySelector('img').style.objectPosition = v.pos; }
    el.addEventListener('playing', () => el.classList.add('live'));
    const cls = 'vbox layer' + (v.frame ? ' framed' : '') + (v.round ? ' round-media' : '') + (v.shadow ? ' shadow' : '');
    if (v.frame && meta.w) {
      const win = h('div', { class: 'vwin', style: { '--ar': meta.w / meta.h, '--nw': Math.round(meta.w * Math.min(v.scale || 1, 1)) + 'px' } }, poster, el);
      return h('div', { class: cls, style: v.style || 'inset:0' }, win);
    }
    return h('div', { class: cls, style: v.style || 'inset:0' }, poster, el);
  }
  function playIn(root, on, force) {
    for (const v of $$('video', root)) {
      if (on && !reduced() && (force || v.dataset.auto === '1')) { v.preload = 'auto'; const pr = v.play(); if (pr) pr.catch(() => {}); }
      else if (!v.paused) v.pause();
    }
  }

  /* count-up for big numbers: "97%", "10M+", "x2", "#1", "14K", "1,000+" */
  function countUp(root) {
    for (const el of $$('.count', root)) {
      const txt = el.dataset.v || el.textContent;
      el.dataset.v = txt;
      const m = /^(\D*?)([\d,]+(?:\.\d+)?)(.*)$/.exec(txt);
      // K–5, Q3 2027 and the like are labels, not quantities: never count them
      if (!m || reduced() || /[A-Za-z]/.test(m[1]) || /\d/.test(m[3])) { el.textContent = txt; continue; }
      const target = parseFloat(m[2].replace(/,/g, '')), comma = m[2].includes(',');
      if (target < 3) { el.textContent = txt; continue; }   // x2, #1: nothing to count
      const t0 = performance.now(), dur = 1100 + Math.min(600, target * 4);
      el.style.minWidth = el.getBoundingClientRect().width + 'px';
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        const val = Math.round(target * e);
        el.textContent = m[1] + (comma ? val.toLocaleString('en-US') : val) + m[3];
        if (k < 1 && el.isConnected) requestAnimationFrame(tick); else { el.textContent = txt; el.style.minWidth = ''; }
      };
      el.textContent = m[1] + '0' + m[3];
      requestAnimationFrame(tick);
    }
  }

  /* ---------------- data ---------------- */
  function loadSeg(seg) {
    if (P.segments[seg]) return Promise.resolve(P.segments[seg]);
    return new Promise((res, rej) => {
      const s = h('script', { src: `data/${seg}.js?v=${P.version || 1}` });
      s.onload = () => P.segments[seg] ? res(P.segments[seg]) : rej(new Error('no data for ' + seg));
      s.onerror = rej;
      document.head.append(s);
    });
  }
  const segMeta = seg => (P.index || []).find(x => x.id === seg) || {};
  // white=true also adds the mono-white lockups (shown by CSS when the scene sits on a dark photo)
  function lockup(meta, cls, white, compact) {
    const L = meta.lockup || {};
    const w = h('span', { class: 'lockup-wrap ' + (cls || '') });
    const add = (src, alt) => {
      w.append(h('img', { class: 'lockup', src, alt, decoding: 'async' }));
      if (white && /-light-bg\.svg$/.test(src)) w.append(h('img', { class: 'lockup w', src: src.replace('-light-bg.svg', '-mono-white.svg'), alt: '', 'aria-hidden': 'true', decoding: 'async', loading: 'lazy' }));
    };
    if (compact && L.src2) add(L.src2, L.alt2 || '');   // the breadcrumb carries one mark, not two
    else {
      add(L.src || 'brand/wordmark.svg', L.alt || meta.product || 'Kahoot!');
      if (L.src2) add(L.src2, L.alt2 || '');
    }
    if (L.suffix) w.append(h('span', { class: 'suffix', 'aria-hidden': 'true' }, L.suffix));
    return w;
  }

  /* reveal-on-enter (once) for tiles and cards */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 }) : null;
  const reveal = el => { if (!io || reduced()) el.classList.add('in'); else io.observe(el); };

  /* ---------------- level 0: picker ---------------- */
  function renderPicker() {
    S.seg = null; S.data = null;
    document.body.className = 'v-picker';
    document.title = 'Kahoot! - choose your audience';
    const grid = h('div', { class: 'picker-grid', role: 'list' });
    (P.index || []).forEach((m, i) => {
      const card = h('button', { class: 'pcard rv seg-' + m.id, role: 'listitem', style: { '--i': i }, 'aria-label': `${m.audience}. ${m.product}. ${plain(m.line)}`, onclick: () => { toParent('analytics', { name: 'segment-pick', segment: m.id }); go(m.id); } },
        lockup(m),
        h('h2', null, m.audience),
        h('p', { html: fmt(m.line) }),
        h('div', { class: 'pv' }, visual(m.visual, { vw: 30 })),
        h('span', { class: 'round go', html: ICON.arrow, 'aria-hidden': 'true' }));
      grid.append(card);
    });
    const page = h('main', { class: 'view on picker', id: 'picker' },
      h('header', { class: 'picker-head rv' },
        h('img', { class: 'wordmark', src: 'brand/wordmark.svg', alt: 'Kahoot!', width: 203, height: 63 }),
        h('h1', { html: fmt(P.pickerTitle || 'Choose your Kahoot!') }),
        P.pickerLine ? h('p', null, P.pickerLine) : null),
      fsButton('pfs'),
      grid);
    swap(page);
    $$('.rv', page).forEach(reveal);
    hydrate(page, true);
  }
  function swap(view) { $$('.view', app).forEach(v => v.remove()); app.prepend(view); window.scrollTo(0, 0); }

  /* ---------------- level 1: bento ---------------- */
  function colsFor() {
    const w = innerWidth / rem();
    if (w < 40) return 1;
    if (w < 58) return 2;
    return 3;
  }
  function renderBento() {
    const d = S.data, m = segMeta(S.seg);
    document.body.className = 'v-bento seg-' + S.seg;
    document.title = `${d.product || m.product} - Kahoot!`;
    const cols = S.cols = colsFor();
    const gw = cols === 3 ? '72rem' : cols === 2 ? '50rem' : '30rem';
    const head = h('header', { class: 'bhead' },
      h('button', { class: 'back', onclick: () => go(null), html: ICON.back + '<span>All audiences</span>' }),
      h('div', { class: 'title' }, lockup(m)),
      h('span', { class: 'spacer' }),
      segSwitch(), fsButton('hfs'));
    const grid = h('div', { class: 'bento', role: 'list', style: { '--cols': cols } });
    d.sections.forEach((sec, i) => {
      const t = sec.tile || {};
      const tile = h('button', {
        class: 'tile rv' + (t.size === 'l' && cols > 1 ? ' wide' : '') + (t.size === 'f' && cols > 1 ? ' full' : '') + (t.dark ? ' dark' : ''), role: 'listitem', id: 'tile-' + sec.id, 'data-i': i,
        style: { '--i': i },
        'aria-label': `${sec.eyebrow || sec.tab}. ${plain(t.title)}. Open`,
        onclick: e => { toParent('analytics', { name: 'tile-open', segment: S.seg, section: sec.id }); openScene(i, 0, e.currentTarget); }
      },
        h('div', { class: 'tt' },
          h('span', { class: 'eyebrow' }, sec.eyebrow || sec.tab),
          h('h2', { html: fmt(t.title) })),
        t.badge ? h('span', { class: 'tbadge' }, t.badge) : null,
        h('div', { class: 'tv' + (/^tiles\//.test((t.visual || {}).src || '') ? ' stage' : '') }, visual(t.visual, { vw: t.size === 'l' ? 50 : 30, autoplay: false })),
        h('span', { class: 'round plus', html: ICON.plus, 'aria-hidden': 'true' }));
      if ($('video', tile)) { tile.addEventListener('mouseenter', () => playIn(tile, true, true)); tile.addEventListener('mouseleave', () => playIn(tile, false)); }
      grid.append(tile);
    });
    const foot = d.footnote ? h('footer', { class: 'bfoot' }, h('span', { html: fmt(d.footnote) })) : null;
    const page = h('main', { class: 'view on bento-page', id: 'bento', style: { '--grid-w': gw }, 'aria-label': (d.product || m.product) + ' overview' }, head, grid, foot);
    swap(page);
    const revealTiles = () => $$('.tile', page).forEach(reveal);
    if (!signature(page, m, d, revealTiles)) revealTiles();
    // a quiet "more below" cue: shown only while the page scrolls and you are at the top; it jumps to the next row
    const cue = h('button', { class: 'scrollcue round', 'aria-label': 'More below', html: ICON.down, onclick: () => {
      const hh = $('.bhead', page).getBoundingClientRect().height;
      const next = $$('.tile', page).map(t => t.getBoundingClientRect().top).find(t => t > hh + 8 && t > innerHeight * 0.45);
      scrollTo({ top: scrollY + (next != null ? next - hh - 16 : innerHeight * 0.8), behavior: reduced() ? 'auto' : 'smooth' });
    } });
    page.append(cue);
    // sit in a column gutter of the row that peeks above the fold, so the cue never covers a tile visual
    S.placeCue = () => {
      const hh = $('.bhead', page).getBoundingClientRect().height;
      const tl = $$('.tile', page).map(t => t.getBoundingClientRect()).filter(r => r.top > hh && r.top < innerHeight - 8);
      let best = innerWidth / 2;
      for (const a of tl) for (const b of tl) if (a !== b && Math.abs(a.top - b.top) < 2 && b.left >= a.right - 1 && b.left - a.right < 60) {
        const x = (a.right + b.left) / 2;
        if (Math.abs(x - innerWidth / 2) < Math.abs(best - innerWidth / 2) || best === innerWidth / 2) best = x;
      }
      cue.style.left = best + 'px';
    };
    const onScroll = () => {
      page.classList.toggle('scrolled', scrollY > 4);
      cue.classList.toggle('on', scrollY < 40 && document.documentElement.scrollHeight > innerHeight + 40);
    };
    removeEventListener('scroll', S.onScroll || onScroll); S.onScroll = onScroll; addEventListener('scroll', onScroll, { passive: true }); onScroll();
    requestAnimationFrame(() => { hydrate(page, true); countUp(page); S.placeCue(); });
  }
  // Signature opening: once per audience and session, the product lockup and its line arrive on a clean page,
  // then dissolve into the bento while the tiles rise one by one. Any key or click skips it. Never under reduced motion.
  function signature(page, m, d, done) {
    let seen = true;
    try { seen = !!sessionStorage.getItem('kp-intro-' + S.seg); sessionStorage.setItem('kp-intro-' + S.seg, 1); } catch (e) { /* storage blocked */ }
    if (seen || reduced() || location.hash || !d.tagline || /[?&]nointro\b/.test(location.search)) return false;
    const el = h('div', { class: 'intro', 'aria-hidden': 'true' }, h('div', { class: 'intro-in' }, lockup(m, 'big'), h('p', null, d.tagline.replace(/\.$/, '') + '.')));
    page.append(el);
    document.body.classList.add('introing');
    let over = false;
    const end = ev => {
      if (over) return; over = true;
      if (ev && ev.type === 'keydown') { ev.stopImmediatePropagation(); ev.preventDefault(); }
      removeEventListener('keydown', end, true); el.removeEventListener('pointerdown', end);
      el.classList.add('out'); document.body.classList.remove('introing');
      setTimeout(done, 160); setTimeout(() => el.remove(), 900);
    };
    addEventListener('keydown', end, true); el.addEventListener('pointerdown', end);
    setTimeout(end, 2100);
    return true;
  }
  function segSwitch() {
    const nav = h('nav', { class: 'segsw', 'aria-label': 'Switch audience' });
    for (const m of P.index || []) nav.append(h('button', { 'aria-current': m.id === S.seg ? 'page' : null, onclick: () => m.id !== S.seg && go(m.id) }, m.short || m.audience));
    return nav;
  }

  /* ---------------- level 2: scenes ---------------- */
  let scene, stage, tabs, ind, crumbHere, crumbCount, live, prevBtn, nextBtn, hintEl;
  function buildScene() {
    const m = segMeta(S.seg), d = S.data;
    scene = h('div', { class: 'scene seg-' + S.seg, id: 'scene', role: 'dialog', 'aria-modal': 'true', 'aria-label': (d.product || m.product) + ' presentation', tabindex: '-1' });
    stage = h('div', { class: 'stage' });
    const top = h('div', { class: 'stop' },
      h('div', { class: 'crumb' },
        h('button', { class: 'home', onclick: closeScene, 'aria-label': 'Back to the overview', title: 'Overview' }, lockup(m, '', true, true)),
        h('span', { class: 'sep', 'aria-hidden': 'true' }, '/'),
        crumbHere = h('span', { class: 'here' })),
      h('span', { class: 'spacer' }),
      fsButton(),
      h('button', { class: 'round close', 'aria-label': 'Close and return to the overview', title: 'Close (Esc)', html: ICON.close, onclick: closeScene }));
    tabs = h('nav', { class: 'tabs', 'aria-label': 'Sections' });
    ind = h('span', { class: 'ind', 'aria-hidden': 'true' });
    tabs.append(ind);
    d.sections.forEach((sec, i) => {
      const n = sec.beats.length;
      const b = h('button', { class: 'tab', 'data-i': i, onclick: () => show(i, 0) }, h('span', { class: 'lbl' }, sec.tab || sec.eyebrow));
      if (n > 1) b.append(h('span', { class: 'pg', 'aria-hidden': 'true' }, Array.from({ length: n }, () => h('i'))));
      tabs.append(b);
    });
    prevBtn = h('button', { class: 'round', 'aria-label': 'Previous', title: 'Previous (←)', html: ICON.prev, onclick: () => step(-1) });
    nextBtn = h('button', { class: 'round', 'aria-label': 'Next', title: 'Next (→)', html: ICON.next, onclick: () => step(1) });
    live = h('div', { class: 'sr', 'aria-live': 'polite' });
    hintEl = h('div', { class: 'hint', 'aria-hidden': 'true', html: '<kbd>←</kbd> <kbd>→</kbd> to move · <kbd>F</kbd> full screen · <kbd>Esc</kbd> to close' });
    scene.append(stage, top, h('div', { class: 'dock' }, prevBtn, tabs, nextBtn), hintEl, live);
    app.append(scene);
    // Swipe between slides: touch and mouse drag (with live follow), plus trackpad two-finger swipe.
    let sx = 0, sy = 0, st = 0, drag = null;
    const curBeat = () => stage.querySelector('.beat.on');
    const endDrag = (commit, dx) => {
      const b = drag && drag.el, was = drag && drag.on; drag = null; stage.classList.remove('dragging');
      if (was) { stage.classList.add('dragged'); setTimeout(() => stage.classList.remove('dragged'), 0); }
      if (b) { b.style.transition = ''; b.style.transform = ''; }
      if (commit) step(dx < 0 ? 1 : -1);
    };
    stage.addEventListener('pointerdown', e => {
      if (e.button > 0 || e.target.closest('.gal, button, a, input, [contenteditable]')) return;
      sx = e.clientX; sy = e.clientY; st = Date.now();
      drag = { id: e.pointerId, el: curBeat(), on: false, pts: [[e.clientX, st]] };
    });
    stage.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      drag.pts.push([e.clientX, Date.now()]); if (drag.pts.length > 6) drag.pts.shift();
      if (!drag.on) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) { if (Math.abs(dy) > 18 && Math.abs(dy) > Math.abs(dx) * 1.6) drag = null; return; }
        drag.on = true; stage.classList.add('dragging');
        try { stage.setPointerCapture(e.pointerId); } catch (_) {}
        if (drag.el) drag.el.style.transition = 'none';
      }
      // follow the finger with resistance; stronger resistance at the very first / last slide
      const edge = !neighbour(S.sec, S.beat, dx < 0 ? 1 : -1);
      if (drag.el && !RM.matches) drag.el.style.transform = `translateX(${dx * (edge ? 0.12 : 0.35)}px)`;
    });
    const up = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - sx, on = drag.on, now = Date.now();
      // velocity of the last ~120 ms, so a late flick counts even after a slow start
      const rec = drag.pts.filter(p => now - p[1] < 140), p0 = rec[0] || drag.pts[0], v = Math.abs(e.clientX - p0[0]) / Math.max(1, now - p0[1]);
      const far = Math.abs(dx) > Math.min(110, stage.clientWidth * 0.09), flick = Math.abs(dx) > 24 && v > 0.3;
      try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
      endDrag(on && (far || flick) && neighbour(S.sec, S.beat, dx < 0 ? 1 : -1), dx);
    };
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', () => endDrag(false, 0));
    // swallow the click that follows a real drag so it doesn't trigger links/tiles underneath
    stage.addEventListener('click', e => { if (stage.classList.contains('dragged')) { e.stopPropagation(); e.preventDefault(); stage.classList.remove('dragged'); } }, true);
    // trackpad: one step per gesture, ignore the inertia tail
    let wx = 0, wLock = false, wT, wLast = 0, wUntil = 0;
    scene.addEventListener('wheel', e => {
      if (!scene.classList.contains('open')) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 0.7) return;
      const g = e.target.closest('.gal .gtrack, .gal [data-scroll], .gal');
      if (g) { const sc = g.querySelector('.gtrack') || g; const atStart = sc.scrollLeft <= 0, atEnd = sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 1; if (!((e.deltaX < 0 && atStart) || (e.deltaX > 0 && atEnd))) return; }
      e.preventDefault();
      const ax = Math.abs(e.deltaX);
      clearTimeout(wT); wT = setTimeout(() => { wLock = false; wx = 0; wLast = 0; }, 160);
      // a fresh swipe shows up as the delta rising again after the inertia tail decayed: unlock on it
      if (wLock && Date.now() > wUntil && ax > wLast * 2 && ax > 30) { wLock = false; wx = 0; }
      wLast = ax;
      if (wLock) return;
      wx += e.deltaX;
      if (Math.abs(wx) > 48) { wLock = true; wUntil = Date.now() + 450; step(wx > 0 ? 1 : -1); wx = 0; }
    }, { passive: false });
  }

  const beatKey = (i, b) => `${i}:${b}`;
  function ensureBeat(i, b) {
    const sec = S.data.sections[i]; if (!sec || !sec.beats[b]) return null;
    let el = stage.querySelector(`.beat[data-k="${beatKey(i, b)}"]`);
    if (!el) { el = renderBeat(sec, sec.beats[b], i, b); el.inert = true; el.setAttribute('aria-hidden', 'true'); stage.append(el); }
    hydrate(el, true);
    return el;
  }
  function renderBeat(sec, B, i, b) {
    const lay = B.layout || 'split';
    const cls = ['beat', 'l-' + lay];
    if (B.side === 'right') cls.push('vr');
    if (B.bleed) cls.push('bleed');
    if (B.wide) cls.push('wide');
    if (B.cls) cls.push(B.cls);
    const el = h('section', { class: cls.join(' '), 'data-k': beatKey(i, b), 'aria-roledescription': 'slide', 'aria-label': `${sec.tab}: ${plain(B.title)}` });
    const tx = h('div', { class: 'txt' });
    if (lay === 'proof') {
      if (B.number) tx.append(h('div', { class: 'num count' }, B.number));
      else tx.append(h('div', { class: 'eyebrow' }, B.eyebrow || sec.eyebrow || sec.tab));
      if (!B.logos && !B.visual && !B.logoList) el.classList.add('nolog');
    }
    else tx.append(h('div', { class: 'eyebrow' }, B.badge ? h('span', { class: 'badge' }, B.badge) : null, B.eyebrow || sec.eyebrow || sec.tab));
    // headline size follows the longest line it must hold (explicit \n lines, else half the title), so it stays within 2 lines
    const tl = String(B.title).replace(/\*/g, '').split('\n');
    const ml = tl.length > 1 ? Math.max(...tl.map(x => x.length)) : Math.ceil(tl[0].length / 2) * 1.12;
    tx.append(h('h2', { html: fmt(B.title), style: { '--ml': Math.max(8, ml).toFixed(1) } }));
    if (B.body) tx.append(h('p', { class: 'body', html: fmt(B.body) }));
    if (B.chips) tx.append(h('ul', { class: 'chips' }, B.chips.map((c, k) => h('li', { style: { '--i': k } }, c.svg ? h('i', null, svgImg(c.svg, '')) : null, c.t || c))));
    if (B.points && lay !== 'center' && lay !== 'proof') tx.append(points(B.points));
    if (B.quote) tx.append(h('p', { class: 'quote', html: fmt(B.quote) }));
    if (B.stats && lay !== 'proof') tx.append(h('ul', { class: 'ministats' }, B.stats.map((st, k) => h('li', { style: { '--i': k } }, h('b', { class: 'count' }, st.value), h('span', { html: fmt(st.label) })))));
    const vw = lay === 'split' ? (B.wide ? 62 : 55) : lay === 'photo' ? 100 : 80;
    if (lay === 'split' || lay === 'photo') {
      const pm = lay === 'photo' && B.visual && IMG()[B.visual.src];
      const vz = h('div', { class: 'viz', style: pm ? { '--mw': pm.w + 'px', '--mh': pm.h + 'px', '--par': (pm.w / pm.h).toFixed(4) } : null }, visual(B.visual, { vw, photo: lay === 'photo' }));
      const fp = lay === 'split' && vz.querySelector('picture.fit');   // tall frames shape the visual box to the picture's own ratio
      if (fp && fp.style.getPropertyValue('--ar')) vz.style.setProperty('--vr', fp.style.getPropertyValue('--ar'));
      el.append(tx, vz);
    } else if (lay === 'center') {
      if (B.logoRow) { el.classList.add('has-logos'); el.append(tx, h('ul', { class: 'logorow', style: { '--n': B.logoRow.length } }, B.logoRow.map((L, k) => h('li', { style: { '--i': k } }, svgImg(L.src, L.alt), L.alt ? h('span', null, L.alt) : null)))); }
      else el.append(tx, h('div', { class: 'viz' }, visual(B.visual, { vw })));
      if (B.points) { el.classList.add('has-points'); el.append(points(B.points, true)); }
    } else if (lay === 'gallery') {
      el.append(tx, gallery(B));
    } else if (lay === 'trio') {
      const n = B.items.length;
      el.append(tx, h('div', { class: 'trio', style: { '--n': n } }, B.items.map((it, k) =>
        h('figure', { style: { '--i': k } },
          h('div', { class: 'ti' + (it.photo ? ' photo' : '') + (it.pad === false ? ' bare' : '') },
            it.video ? video({ src: it.video, style: 'inset:0', frame: it.frame, fit: it.photo ? 'cover' : 'contain', pos: it.pos, alt: it.alt }, {}) : pic(it.img, { alt: it.alt || '', vw: 85 / n, fit: it.photo ? 'cover' : 'contain', pos: it.pos })),
          h('figcaption', null, h('b', null, it.title), it.text ? h('span', { html: fmt(it.text) }) : null)))));
    } else if (lay === 'proof') {
      el.append(tx);
      if (B.stats) el.append(h('ul', { class: 'stats' }, B.stats.map((s, k) => h('li', { style: { '--i': k } }, h('b', { class: 'count' + (s.value.length > 7 ? ' sm' : '') }, s.value), h('span', { html: fmt(s.label) })))));
      if (B.badges) el.append(h('div', { class: 'badgerow' }, B.badges.map(x => h('span', { class: 'bdg' }, svgImg(x.src, x.alt)))));
      if (B.logoList) { el.classList.add('has-biglogos'); el.append(h('ul', { class: 'logogrid biglogos', style: { '--n': B.logoList.length } }, B.logoList.map((L, k) => h('li', { style: { '--i': k } }, pic(L.src, { alt: L.alt || '', vw: 14, fit: 'contain' }))))); }
      else if (B.logos) el.append(h('div', { class: 'logowall' }, pic(B.logos, { alt: B.logosAlt || 'Customer logos', vw: 70 })));
      else if (B.visual) el.append(h('div', { class: 'viz' }, visual(B.visual, { vw: 70 })));
    }
    if (B.footnote) el.append(h('p', { class: 'foot', html: fmt(B.footnote) }));
    return el;
  }
  function points(list, row) {
    const ul = h('ul', { class: 'points' + (row ? ' row' : ''), style: row ? { '--n': list.length } : null });
    list.forEach((p, k) => ul.append(h('li', { style: { '--i': k } },
      p.svg ? h('span', { class: 'pi' }, svgImg(p.svg, '')) : h('span', { class: 'dot', 'aria-hidden': 'true' }),
      h('span', null, p.t ? h('b', null, p.t) : null, p.t && p.d ? ' ' : null, p.d ? h('span', { html: fmt(p.d) }) : null))));
    return ul;
  }
  function gallery(B) {
    const wrap = h('div', { class: 'gwrap' });
    const g = h('div', { class: 'gal', tabindex: '0', role: 'group', 'aria-label': plain(B.title) + ' (scroll sideways for more)' });
    // cards share one height, capped at the smallest media's native height so nothing is upscaled on 4K
    const nh = Math.min(...B.cards.map(c => { const m = c.video ? MEDIA()[c.video] : IMG()[c.img]; return m && m.h ? m.h : 9999; }));
    if (nh < 9999) g.style.setProperty('--nh', nh + 'px');
    B.cards.forEach((c, k) => {
      // the card takes its media's own ratio (cover never crops); portrait media sit whole on a tinted card instead
      const mm = c.video ? MEDIA()[c.video] : IMG()[c.img];
      const contain = c.contain || (mm && mm.w / mm.h < 0.95);
      const car = contain || !mm ? Math.max(B.ar || 0.8, 1.4) : mm.w / mm.h;
      const media = c.video ? video({ src: c.video, style: 'inset:0', fit: contain ? 'contain' : 'cover', pos: c.pos, alt: c.alt }, {}) : pic(c.img, { alt: c.alt || '', vw: 26, fit: contain ? 'contain' : 'cover', pos: c.pos });
      g.append(h('article', { class: 'gcard', style: { '--i': k, '--ar': car.toFixed ? car.toFixed(4) : car } },
        c.badge ? h('span', { class: 'new' }, c.badge) : null,
        h('div', { class: 'gimg' + (contain ? ' contain' : '') }, media),
        h('div', { class: 'gt' }, c.eyebrow ? h('div', { class: 'eyebrow' }, c.eyebrow) : null, h('h3', { html: fmt(c.title) }), c.text ? h('p', { html: fmt(c.text) }) : null,
          c.tags && c.tags.length ? h('div', { class: 'tags' }, h('span', null, c.tags[0])) : null)));
    });
    const by = d => g.scrollBy({ left: d * g.clientWidth * 0.75, behavior: reduced() ? 'auto' : 'smooth' });
    const pb = h('button', { class: 'round', 'aria-label': 'Scroll back', html: ICON.prev, onclick: () => by(-1) });
    const nb = h('button', { class: 'round', 'aria-label': 'Scroll for more', html: ICON.next, onclick: () => by(1) });
    const upd = () => { const max = g.scrollWidth - g.clientWidth - 2; pb.disabled = g.scrollLeft < 2; nb.disabled = g.scrollLeft > max; wrap.classList.toggle('fits', max <= 0); };
    g.addEventListener('scroll', upd, { passive: true });
    g.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && g.scrollWidth > g.clientWidth) { g.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    wrap.append(g, h('div', { class: 'gnav' }, pb, nb));
    wrap._upd = upd;
    return wrap;
  }

  // The scene grows out of the tile that was clicked (a clip-path reveal from the tile's rounded box) and shrinks back into it.
  const tileClip = (t, r) => `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${parseFloat(getComputedStyle(t).borderRadius) || 28}px)`;
  function zoomIn(t) {
    if (reduced() || !t || !scene.animate || !document.contains(t)) return;
    const r = t.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    scene.animate([{ clipPath: tileClip(t, r), opacity: 0.2 }, { opacity: 1, offset: 0.25 }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.2,.7,.1,1)' });
  }
  function zoomOut(t) {
    if (reduced() || !t || !scene.animate || !document.contains(t)) return;
    const r = t.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    scene.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }, { opacity: 1, offset: 0.7 }, { clipPath: tileClip(t, r), opacity: 0 }], { duration: 460, easing: 'cubic-bezier(.4,0,.2,1)' });
  }

  function openScene(i, b = 0, opener) {
    if (!scene) buildScene();
    S.opener = opener || $('#tile-' + S.data.sections[i].id);
    document.body.classList.add('scene-open');
    scene.classList.add('open');
    scene.inert = false;
    if (opener && !S.booting) zoomIn(opener);
    const bento = $('#bento'); if (bento) { bento.setAttribute('aria-hidden', 'true'); bento.inert = true; }
    show(i, b, true);
    scene.focus({ preventScroll: true });
    try { if (!sessionStorage.getItem('kp-hint')) { hintEl.classList.add('show'); setTimeout(() => hintEl.classList.remove('show'), 3800); sessionStorage.setItem('kp-hint', 1); } } catch (e) { /* storage blocked in some iframes */ }
  }
  function closeScene() {
    if (!scene || !scene.classList.contains('open')) return;
    scene.classList.remove('open');
    scene.inert = true;
    document.body.classList.remove('scene-open');
    playIn(scene, false);
    const bento = $('#bento'); if (bento) { bento.removeAttribute('aria-hidden'); bento.inert = false; }
    const cur = S.data.sections[S.sec];
    S.sec = -1;
    setHash('');
    const t = (cur && $('#tile-' + cur.id)) || (S.opener && document.contains(S.opener) ? S.opener : $('.tile'));
    if (t) { t.scrollIntoView({ block: 'nearest', behavior: 'instant' }); zoomOut(t); t.focus({ preventScroll: true }); }
  }
  function show(i, b, first) {
    const d = S.data;
    i = Math.max(0, Math.min(d.sections.length - 1, i));
    b = Math.max(0, Math.min(d.sections[i].beats.length - 1, b));
    if (i === S.sec && b === S.beat && !first) return;
    const dir = i > S.sec || (i === S.sec && b >= S.beat) ? 1 : -1;
    const sameSec = i === S.sec;
    const cur = ensureBeat(i, b);
    stage.style.setProperty('--dir', dir);
    $$('.beat.on', stage).forEach(e => { if (e !== cur) { e.classList.remove('on'); e.setAttribute('aria-hidden', 'true'); e.inert = true; playIn(e, false); } });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      cur.classList.add('on'); cur.removeAttribute('aria-hidden'); cur.inert = false;
      playIn(cur, true); countUp(cur);
      const g = cur.querySelector('.gwrap'); if (g) { g.querySelector('.gal').scrollLeft = 0; g._upd(); }
    }));
    S.sec = i; S.beat = b;
    const sec = d.sections[i];
    scene.classList.toggle('ondark', (sec.beats[b].layout || 'split') === 'photo' && !BIGSCREEN.matches);   // light crumb/close over full-bleed photos
    $$('.tab', tabs).forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-current', on ? 'true' : 'false');
      $$('.pg i', t).forEach((x, n) => x.classList.toggle('on', on && n <= b));
    });
    moveInd(first);
    crumbHere.textContent = sec.tab || sec.eyebrow;
    prevBtn.disabled = i === 0 && b === 0;
    nextBtn.disabled = i === d.sections.length - 1 && b === sec.beats.length - 1;
    live.textContent = `${sec.tab}${sec.beats.length > 1 ? `, ${b + 1} of ${sec.beats.length}` : ''}. ${plain(sec.beats[b].title)}`;
    document.title = `${sec.tab} - ${d.product}`;
    setHash(`${S.seg}/${sec.id}${b ? '/' + (b + 1) : ''}`);
    toParent('section-change', { segment: S.seg, section: sec.id, beat: b + 1, index: i, beats: sec.beats.length });
    const nb = neighbour(i, b, 1), pb = neighbour(i, b, -1);
    setTimeout(() => { if (S.sec !== i) return; nb && ensureBeat(nb[0], nb[1]); pb && ensureBeat(pb[0], pb[1]); prune(i); }, sameSec ? 120 : 450);
  }
  function moveInd(instant) {
    const at = tabs.querySelector('.tab[aria-current="true"]');
    if (!at) return;
    if (instant || reduced()) { ind.style.transition = 'none'; requestAnimationFrame(() => (ind.style.transition = '')); }
    ind.style.width = at.offsetWidth + 'px';
    ind.style.transform = `translateX(${at.offsetLeft}px)`;
    const l = at.offsetLeft - tabs.clientWidth / 2 + at.offsetWidth / 2;
    tabs.scrollTo({ left: l, behavior: instant || reduced() ? 'auto' : 'smooth' });
  }
  function neighbour(i, b, dir) {
    const secs = S.data.sections;
    if (dir > 0) return b + 1 < secs[i].beats.length ? [i, b + 1] : i + 1 < secs.length ? [i + 1, 0] : null;
    return b > 0 ? [i, b - 1] : i > 0 ? [i - 1, secs[i - 1].beats.length - 1] : null;
  }
  function prune(i) {
    for (const e of $$('.beat', stage)) { const s = +e.dataset.k.split(':')[0]; if (Math.abs(s - i) > 1 && !e.classList.contains('on')) e.remove(); }
  }
  function step(dir) {
    if (S.sec < 0) return;
    const n = neighbour(S.sec, S.beat, dir);
    if (n) show(n[0], n[1]);
  }


  /* ---------------- platform bridge (optional, guarded) ----------------
     Only talks to a parent window whose origin is on the allowlist (create.kahoot.it, other *.kahoot.it/.com, localhost).
     Outbound  {source:'kahoot-present', v:1, type, ...}:
       ready {segment}  view {level:'picker'|'bento'|'scene', segment}  section-change {segment, section, beat, index, beats}
       analytics {name, ...}  (tile-open, segment-pick)   close-request {}  (Esc / back at the top level: the platform may close the frame)
     Inbound   {type:'goto', segment, section?, beat?}  {type:'close-scene'}  - ignored from any other origin. Contract: DEPLOY.md. */
  const ORIGIN_OK = /^https:\/\/([a-z0-9-]+\.)*kahoot\.(it|com)$|^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
  const parentOrigin = (() => {
    if (window.parent === window) return null;
    try { const ao = location.ancestorOrigins && location.ancestorOrigins[0]; if (ao && ORIGIN_OK.test(ao)) return ao; } catch (e) { /* ignore */ }
    try { const o = new URL(document.referrer).origin; if (ORIGIN_OK.test(o)) return o; } catch (e) { /* ignore */ }
    return null;
  })();
  /* full screen: Fullscreen API (inside an iframe the host must allow it; if it refuses we ask the host via postMessage) */
  const fsBtns = new Set();
  function fsButton(cls) {
    if (!FS_OK) return null;
    const b = h('button', { class: 'round fs ' + (cls || ''), 'aria-label': 'Full screen', title: 'Full screen (F)', html: ICON.full, onclick: toggleFS });
    fsBtns.add(b); fsSync();
    return b;
  }
  const FS_OK = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  function toggleFS() {
    if (!FS_OK) return;
    if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
    try {
      const r = req.call(el, { navigationUI: 'hide' });
      if (r && r.catch) r.catch(() => toParent('fullscreen-request', {}));
    } catch (e) { toParent('fullscreen-request', {}); }
  }
  const fsSync = () => { const on = !!fsEl(); document.documentElement.classList.toggle('is-fs', on); fsBtns.forEach(b => { b.innerHTML = on ? ICON.exit : ICON.full; b.title = on ? 'Exit full screen (F)' : 'Full screen (F)'; b.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen'); }); };
  const fsChanged = () => { fsBtns.forEach(b => { if (!b.isConnected) fsBtns.delete(b); }); fsSync(); };
  document.addEventListener('fullscreenchange', fsChanged); document.addEventListener('webkitfullscreenchange', fsChanged);
  function toParent(type, data) {
    if (!parentOrigin) return;
    try { window.parent.postMessage(Object.assign({ source: 'kahoot-present', v: 1, type }, data), parentOrigin); } catch (e) { /* never break the page */ }
  }
  addEventListener('message', e => {
    if (!parentOrigin || e.origin !== parentOrigin || e.source !== window.parent || !e.data || typeof e.data !== 'object') return;
    const m = e.data;
    if (m.type === 'close-scene') closeScene();
    else if (m.type === 'goto' && SEGS.includes(m.segment)) {
      const q = new URLSearchParams(location.search); q.set('segment', m.segment);
      history.pushState(null, '', location.pathname + '?' + q + (m.section ? '#' + m.segment + '/' + String(m.section).replace(/[^\w-]/g, '') + (m.beat > 1 ? '/' + (+m.beat | 0) : '') : ''));
      route();
    }
  });

  /* ---------------- routing ---------------- */
  function setHash(hsh) {
    const u = location.pathname + location.search + (hsh ? '#' + hsh : '');
    if (u !== location.pathname + location.search + location.hash) history.replaceState(null, '', u);
  }
  function parseHash() {
    const m = /^#([a-z0-9]+)\/([\w-]+)(?:\/(\d+))?$/.exec(location.hash);
    if (!m || m[1] !== S.seg) return null;
    const i = S.data.sections.findIndex(s => s.id === m[2]);
    return i < 0 ? null : [i, m[3] ? +m[3] - 1 : 0];
  }
  function go(seg) {
    const q = new URLSearchParams(location.search);
    if (seg) q.set('segment', seg); else q.delete('segment');
    const qs = q.toString();
    history.pushState(null, '', location.pathname + (qs ? '?' + qs : ''));
    route();
  }
  function route() {
    const seg = new URLSearchParams(location.search).get('segment');
    if (scene) { scene.remove(); scene = null; document.body.classList.remove('scene-open'); }
    S.sec = -1;
    if (!SEGS.includes(seg)) { renderPicker(); toParent('view', { level: 'picker' }); return; }
    S.seg = seg;
    loadSeg(seg).then(d => {
      S.data = d;
      renderBento();
      toParent('view', { level: 'bento', segment: seg });
      const at = parseHash();
      if (at) openScene(at[0], at[1]);
    }).catch(err => { console.error(err); renderPicker(); });
  }

  /* ---------------- input ---------------- */
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const open = scene && scene.classList.contains('open');
    const k = e.key;
    if ((k === 'f' || k === 'F') && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); toggleFS(); return; }
    if (open) {
      if (k === 'Escape') { e.preventDefault(); closeScene(); }
      else if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !/BUTTON|A/.test(e.target.tagName))) { e.preventDefault(); step(1); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); step(-1); }
      else if (k === 'Home') { e.preventDefault(); show(S.sec, 0); }
      else if (k === 'End') { e.preventDefault(); show(S.sec, S.data.sections[S.sec].beats.length - 1); }
      else if (/^[1-9]$/.test(k) && +k <= S.data.sections.length) { e.preventDefault(); show(+k - 1, 0); }
      else if (k === 'Tab') trap(e);
    } else if (k === 'Escape') { toParent('close-request', {}); }
    else if (S.data && $('#bento')) {
      if (k === 'ArrowRight' && !(e.target.closest && e.target.closest('.segsw'))) { e.preventDefault(); const t = document.activeElement && document.activeElement.closest && document.activeElement.closest('.tile'); openScene(t ? +t.dataset.i : 0, 0, t); }
      else if (/^[1-9]$/.test(k) && +k <= S.data.sections.length) { e.preventDefault(); openScene(+k - 1, 0); }
    }
  });
  function trap(e) {
    const f = $$('button:not([disabled]), [href], [tabindex="0"]', scene).filter(x => x.offsetParent !== null && !x.closest('[inert]'));
    if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === a || document.activeElement === scene)) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
  addEventListener('popstate', route);
  addEventListener('hashchange', () => {
    if (!S.data) return;
    const at = parseHash();
    if (at) { if (!scene || !scene.classList.contains('open')) openScene(at[0], at[1]); else show(at[0], at[1]); }
    else closeScene();
  });
  let rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      const open = scene && scene.classList.contains('open');
      if (S.data && $('#bento') && colsFor() !== S.cols) {
        renderBento();
        if (open) { const b = $('#bento'); b.setAttribute('aria-hidden', 'true'); b.inert = true; }
      }
      if (open) { moveInd(true); scene.classList.toggle('ondark', (S.data.sections[S.sec].beats[S.beat].layout || 'split') === 'photo' && !BIGSCREEN.matches); }
      if (S.placeCue && $('#bento')) S.placeCue();
      // grow images on bigger frames (never shrink: the larger file is already cached)
      for (const p of $$('picture[data-done]')) { const img = p.querySelector('img'); const w = img.getBoundingClientRect().width; if (w > +p.dataset.done * 1.15) { delete p.dataset.done; hydrate(p, true); } }
    }, 220);
  });

  P.version = '20261222111538';   // bump together with ?v= in index.html (cache busting)
  P.start = route;
  route();
  toParent('ready', { segment: new URLSearchParams(location.search).get('segment'), version: P.version });
})();
