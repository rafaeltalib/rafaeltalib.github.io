(function () {
  var S = window.SITE, W = S.trabalhos;
  var stage = document.getElementById('stage');
  // iluminação ambiente: cores da imagem (topo, meio, base) viram luz de fundo, sem usar a foto
  var AMBC = {};
  function ambColors(src) {
    return AMBC[src] = AMBC[src] || new Promise(function (res) {
      var im = new Image(); im.onload = function () {
        try {
          var cv = document.createElement('canvas'); cv.width = 8; cv.height = 24; var cx = cv.getContext('2d');
          cx.drawImage(im, 0, 0, 8, 24); var d = cx.getImageData(0, 0, 8, 24).data, out = [];
          for (var z = 0; z < 3; z++) { var r = 0, g = 0, b = 0, n = 0; for (var y = z * 8; y < z * 8 + 8; y++) for (var x = 0; x < 8; x++) { var o = (y * 8 + x) * 4; r += d[o]; g += d[o + 1]; b += d[o + 2]; n++; } var c = [r / n, g / n, b / n], mx = Math.max(c[0], c[1], c[2]) || 1, k = Math.min(2.4, 185 / mx); out.push(c.map(function (v) { return Math.min(255, Math.round(v * k)); })); }
          res(out);
        } catch (e) { res([[50, 50, 50], [50, 50, 50], [50, 50, 50]]); }
      }; im.onerror = function () { res([[50, 50, 50], [50, 50, 50], [50, 50, 50]]); }; im.src = src;
    });
  }
  function ambBg(c) {
    var q = function (v, a) { return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')'; };
    return 'radial-gradient(130% 60% at 50% 0%,' + q(c[0], .85) + ',transparent 75%),radial-gradient(140% 65% at 50% 100%,' + q(c[2], .85) + ',transparent 75%),radial-gradient(100% 70% at 0% 50%,' + q(c[1], .45) + ',transparent 70%),radial-gradient(100% 70% at 100% 50%,' + q(c[1], .45) + ',transparent 70%)';
  }
  var nav = document.getElementById('nav');
  var work = document.getElementById('work');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia('(hover: none)').matches;
  var current = null; // área exibida

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  nav.innerHTML = S.areas.map(function (a) { return '<a href="#/' + a.id + '" data-a="' + a.id + '">' + a.nome + '</a>'; }).join('');

  function papelDe(t, area) { return (t.papeis && t.papeis[area]) || t.papel; }

  /* ---------- mural ---------- */
  var ARW = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16,2C8.3,2,2,8.3,2,16s6.3,14,14,14s14-6.3,14-14S23.7,2,16,2z M21.7,16.7l-4,4C17.5,20.9,17.3,21,17,21s-0.5-0.1-0.7-0.3c-0.4-0.4-0.4-1,0-1.4l2.3-2.3H10c-0.6,0-1-0.4-1-1s0.4-1,1-1h8.6l-2.3-2.3c-0.4-0.4-0.4-1,0-1.4s1-0.4,1.4,0l4,4c0.1,0.1,0.2,0.2,0.2,0.3c0.1,0.2,0.1,0.5,0,0.8C21.9,16.5,21.8,16.6,21.7,16.7z"/></svg>';
  function renderArea(area) {
    if (current === area) return;
    current = area;
    stage.innerHTML = '';
    document.body.classList.toggle('light', area === 'sobre');
    Array.prototype.forEach.call(nav.children, function (a) {
      if (a.dataset.a === area) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var act = nav.querySelector('[aria-current]');
    if (act && window.innerWidth <= 820) {
      var go = function () { nav.scrollTo({ left: nav.scrollLeft + act.getBoundingClientRect().left - nav.getBoundingClientRect().left, behavior: 'smooth' }); };
      go(); setTimeout(go, 300);
    }
    document.title = (area === 'sobre' ? 'Sobre' : nomeArea(area)) + ' · Rafael Talib';
    if (area === 'sobre') return renderSobre();

    var slugs = S.ordem[area] || [];
    var m = el('div', 'mural');
    var single = slugs.length === 1;
    if (single) {
      m.classList.add('is-single');
      var c0 = W[slugs[0]].cover;
      if (c0 && c0.src) { var bk = el('img', 'backdrop'); bk.src = c0.src; bk.alt = ''; m.appendChild(bk); }
    }
    slugs.forEach(function (slug) {
      var t = W[slug], c = t.cover || {};
      var a = el('a', 'strip' + (t.texto_card || !c.src ? ' textcard' : '') + (c.fit === 'contain' ? ' contain' : '') + (single ? ' single' : ''));
      a.href = '#/' + area + '/' + slug;
      a.dataset.slug = slug;
      if (c.bg) a.style.setProperty('--bg', c.bg);
      if (c.pos) a.style.setProperty('--pos', c.pos);
      a.setAttribute('aria-label', t.titulo + (t.ano ? ', ' + t.ano : '') + (t.papel ? ', ' + papelDe(t, area) : ''));
      if (c.src) { var bb = el('img', 'bgb'); bb.src = c.src; bb.alt = ''; bb.loading = 'lazy'; a.appendChild(bb); var im = el('img'); im.src = c.src; im.alt = ''; im.decoding = 'async'; a.appendChild(im); }
      if (t.preview && !reduce) {
        var v = el('video'); v.muted = true; v.loop = true; v.setAttribute('playsinline', ''); v.preload = 'none'; v.dataset.src = t.preview; v.setAttribute('aria-hidden', 'true'); a.appendChild(v);
        v.addEventListener('playing', function () { a.classList.add('playing'); });
      }
      var cap = el('div', 'cap');
      cap.innerHTML = '<h2>' + esc(t.titulo) + '</h2>' + (t.ano ? '<span class="y">' + esc(t.ano) + '</span>' : '') + (!t.texto_card ? '<span class="more">' + esc(papelDe(t, area)) + '</span>' : '');
      if (el_isText(a)) cap.insertAdjacentHTML('beforeend', '<p class="exc">' + esc(resumo(t, area)) + '</p>');
      a.appendChild(cap);
      m.appendChild(a);
    });
    stage.appendChild(m);
    if (!single && slugs.length > 7) {
      m.classList.add('scroll');
      var ar = el('button', 'sarr prev', ARW), al = el('button', 'sarr next', ARW);
      ar.setAttribute('aria-label', 'Trabalhos anteriores'); al.setAttribute('aria-label', 'Mais trabalhos');
      var stepW = function () { return Math.round(window.innerWidth / 7) * 3; };
      ar.onclick = function () { m.scrollBy({ left: -stepW(), behavior: 'smooth' }); };
      al.onclick = function () { m.scrollBy({ left: stepW(), behavior: 'smooth' }); };
      var updA = function () {
        var d = !m.classList.contains('scroll') || window.innerWidth <= 820;
        ar.hidden = d || m.scrollLeft < 8; al.hidden = d || m.scrollLeft + m.clientWidth >= m.scrollWidth - 8;
      };
      m.addEventListener('scroll', updA, { passive: true }); window.addEventListener('resize', updA);
      m.addEventListener('wheel', function (e) {
        if (window.innerWidth > 820 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { m.scrollLeft += e.deltaY; e.preventDefault(); }
      }, { passive: false });
      stage.appendChild(ar); stage.appendChild(al); setTimeout(updA, 80);
    }
    function mob() { return window.innerWidth <= 820; }
    if (!single) {
      var pg = el('div', 'pager'); stage.appendChild(pg);
      var cards = m.querySelectorAll('.strip');
      var updP = function () {
        if (!mob()) return;
        var w = cards[0].offsetWidth + 10, i = Math.min(cards.length - 1, Math.round(m.scrollLeft / w));
        if (m.scrollLeft + m.clientWidth >= m.scrollWidth - 4) i = cards.length - 1;
        pg.textContent = (i + 1) + ' / ' + cards.length;
      };
      m.addEventListener('scroll', updP, { passive: true }); setTimeout(updP, 60);

      // iluminação ambiente (celular): o fundo assume as cores da capa do cartão em foco
      var amb = el('div', 'amb'), L = [el('div', 'al'), el('div', 'al')], cache = {}, curA = -1, front = 0;
      L.forEach(function (x) { amb.appendChild(x); }); stage.insertBefore(amb, m);
      var setAmb = function (i) {
        if (i === curA || !mob()) return; curA = i;
        var im0 = cards[i].querySelector('img:not(.bgb)'), src0 = im0 && im0.getAttribute('src');
        (src0 ? ambColors(src0) : Promise.resolve([[50, 50, 50], [50, 50, 50], [50, 50, 50]])).then(function (c) {
          if (i !== curA) return;
          var nx = L[1 - front];
          nx.style.background = ambBg(c);
          nx.style.opacity = 1; L[front].style.opacity = 0; front = 1 - front;
        });
      };
      var prevUpd = updP;
      updP = function () {
        prevUpd(); if (!mob()) return;
        var w = cards[0].offsetWidth + 10, i = Math.min(cards.length - 1, Math.round(m.scrollLeft / w));
        if (m.scrollLeft + m.clientWidth >= m.scrollWidth - 4) i = cards.length - 1; setAmb(i);
      };
      m.addEventListener('scroll', updP, { passive: true }); window.addEventListener('resize', function () { curA = -1; updP(); });
      setTimeout(updP, 120);
    }

    function setOn(a) {
      Array.prototype.forEach.call(m.querySelectorAll('.strip.on'), function (o) { if (o !== a) off(o); });
      a.classList.add('on'); m.classList.add('focus');
      var v = a.querySelector('video');
      if (v) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function off(a) {
      a.classList.remove('on', 'playing');
      var v = a.querySelector('video'); if (v) v.pause();
    }
    function clear() { Array.prototype.forEach.call(m.querySelectorAll('.strip.on'), off); m.classList.remove('focus'); }
    Array.prototype.forEach.call(m.querySelectorAll('.strip'), function (a) {
      a.addEventListener('mouseenter', function () { if (!touch && !mob()) setOn(a); });
      a.addEventListener('focus', function () { if (!mob()) setOn(a); });
      a.addEventListener('click', function (e) {
        if (touch && !mob() && !a.classList.contains('on') && !single) { e.preventDefault(); setOn(a); }
      });
    });
    m.addEventListener('mouseleave', function () { if (!touch) clear(); });
    m.addEventListener('focusout', function (e) { if (!m.contains(e.relatedTarget)) clear(); });
    if (single) { var s0 = m.querySelector('.strip'); s0.classList.add('on'); }
  }

  function el_isText(a) { return a.classList.contains('textcard'); }
  function resumo(t, area) {
    if (t.resumo) return t.resumo;
    var v = (t.variantes && t.variantes[area]) || {}; var x = (v.texto || t.texto)[0];
    if (x.length <= 190) return x;
    var cut = x.slice(0, 190); return cut.slice(0, cut.lastIndexOf(' ')) + '…';
  }
  function nomeArea(id) { var a = S.areas.filter(function (x) { return x.id === id; })[0]; return a ? a.nome : ''; }

  /* ---------- sobre ---------- */
  function renderSobre() {
    var s = S.sobre, c = S.contato;
    var pg = el('div', 'about');
    var h = '<div class="in"><div><p class="bio">' + esc(s.bio) + '</p><div class="bl ct"><h3>Contato</h3><a href="mailto:' + c.email + '">' + c.email + '</a><a href="' + c.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + c.imdb + '" target="_blank" rel="noopener">IMDb</a></div></div><div>' + (s.foto ? '<img class="me" src="' + s.foto + '" alt="Rafael Talib">' : '');
    s.blocos.forEach(function (b) {
      h += '<div class="bl"><h3>' + esc(b.titulo) + '</h3><ul>' + b.itens.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>';
    });
    h += '</div></div>';
    pg.innerHTML = h;
    stage.appendChild(pg);
  }

  /* ---------- trabalho ---------- */
  var openSlug = null;
  function openWork(slug, area) {
    var t = W[slug]; if (!t) return;
    openSlug = slug;
    var v = (t.variantes && t.variantes[area]) || {};
    var texto = v.texto || t.texto;
    var c = t.cover || {};
    work.innerHTML = '';
    work.style.setProperty('--bgc', c.bg || '#1a1c1f');
    var wl = el('div', 'wamb'); work.appendChild(wl);
    if (c.src) ambColors(c.src).then(function (cc) { wl.style.background = ambBg(cc); wl.style.opacity = 1; });
    var close = el('button', 'close', 'Fechar'); close.type = 'button'; close.addEventListener('click', closeWork);
    work.appendChild(close);
    var wrap = el('div', 'wrap');
    var col = el('div', 'col');
    col.innerHTML = '<h1 id="work-title">' + esc(t.titulo) + '</h1>' +
      '<p class="papel">' + esc(papelDe(t, area)) + (t.ano ? ' · ' + esc(t.ano) : '') + '</p>' +
      (t.tipo ? '<p class="tipo">' + esc(t.tipo) + '</p>' : '') +
      '<div class="txt">' + texto.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      (t.lista ? '<ul>' + t.lista.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' : '') + '</div>' +
      (t.links ? t.links.map(function (l) { return '<p class="lk"><a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.txt) + '</a></p>'; }).join('') : '') +
      (t.creditos ? '<p class="cred">' + esc(t.creditos) + '</p>' : '');
    wrap.appendChild(col);
    if (t.midia && t.midia.length) {
      var rail = el('div', 'rail' + (t.midia.length === 1 ? ' solo' : ''));
      t.midia.forEach(function (m) {
        var f = el('figure', 'item'), n;
        if (m.t === 'img') { n = el('img'); n.src = m.src; n.alt = t.titulo; n.loading = 'lazy'; n.decoding = 'async'; }
        else if (m.t === 'video') { n = el('video'); n.controls = true; n.setAttribute('playsinline', ''); n.preload = 'metadata'; n.src = m.src + '#t=0.1'; if (m.poster) n.poster = m.poster; }
        else if (m.t === 'yt') { n = el('iframe'); n.src = 'https://www.youtube-nocookie.com/embed/' + m.id; n.title = t.titulo; n.allow = 'accelerometer; encrypted-media; picture-in-picture; fullscreen'; n.allowFullscreen = true; n.loading = 'lazy'; }
        f.appendChild(n);
        if (m.cap) f.appendChild(el('figcaption', null, esc(m.cap)));
        rail.appendChild(f);
      });
      rail.addEventListener('wheel', function (e) {
        if (window.innerWidth > 820 && Math.abs(e.deltaY) > Math.abs(e.deltaX) && rail.scrollWidth > rail.clientWidth) { rail.scrollLeft += e.deltaY; e.preventDefault(); }
      }, { passive: false });
      var car = el('div', 'car');
      car.appendChild(rail);
      if (t.midia.length > 1) {
        var prev = el('button', 'cb prev', ARW), next = el('button', 'cb next', ARW), cnt = el('div', 'cnt'), th = el('div', 'thumbs');
        prev.setAttribute('aria-label', 'Anterior'); next.setAttribute('aria-label', 'Próximo');
        var items = rail.children;
        function cur() { var x = rail.scrollLeft + 4, i = 0; for (var k = 0; k < items.length; k++) { if (items[k].offsetLeft - rail.offsetLeft <= x + 40) i = k; } return i; }
        var upd = function () {
          var i = cur(), end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
          cnt.textContent = (end ? items.length : i + 1) + ' / ' + items.length;
          prev.disabled = rail.scrollLeft < 4; next.disabled = end;
        };
        function go(d) { var i = Math.max(0, Math.min(items.length - 1, cur() + d)); rail.scrollTo({ left: items[i].offsetLeft - rail.offsetLeft, behavior: 'smooth' }); }
        t.midia.forEach(function (m, k) {
          var bt = el('button', 'th'); bt.setAttribute('aria-label', 'Ir para ' + (k + 1));
          var src = m.t === 'img' ? m.src : m.poster;
          if (src) { var im = el('img'); im.src = src; im.alt = ''; im.loading = 'lazy'; bt.appendChild(im); }
          if (m.t !== 'img') bt.appendChild(el('span', 'pl', '&#9654;'));
          bt.onclick = function () { rail.scrollTo({ left: items[k].offsetLeft - rail.offsetLeft, behavior: 'smooth' }); };
          th.appendChild(bt);
        });
        var oldUpd = upd;
        upd = function () { oldUpd(); var i = cur(), end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4; if (end) i = items.length - 1; for (var k = 0; k < th.children.length; k++) th.children[k].classList.toggle('on', k === i); var a = th.children[i]; if (a) th.scrollTo({ left: a.offsetLeft - th.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' }); };
        prev.onclick = function () { go(-1); }; next.onclick = function () { go(1); };
        rail.addEventListener('scroll', upd, { passive: true });
        car.appendChild(prev); car.appendChild(next); car.appendChild(th); car.appendChild(cnt);
        setTimeout(upd, 60); window.addEventListener('resize', upd);
      }
      wrap.appendChild(car);
    } else { work.classList.add('nomedia'); }
    work.appendChild(wrap);
    work.hidden = false;
    void work.offsetWidth;
    work.classList.add('open');
    work.scrollTop = 0;
    document.title = t.titulo + ' · Rafael Talib';
    close.focus({ preventScroll: true });
  }
  function hideWork() {
    if (openSlug === null) return;
    openSlug = null;
    work.classList.remove('open', 'nomedia');
    Array.prototype.forEach.call(work.querySelectorAll('video'), function (v) { v.pause(); });
    setTimeout(function () { if (openSlug === null) { work.hidden = true; work.innerHTML = ''; } }, 480);
  }
  function closeWork() { location.hash = '#/' + (current || 'todos'); }

  /* ---------- rotas ---------- */
  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    var area = parts[0] || 'todos';
    if (!S.areas.some(function (a) { return a.id === area; })) area = 'todos';
    renderArea(area);
    var slug = parts[1];
    if (slug && W[slug] && (S.ordem[area] || []).indexOf(slug) > -1) openWork(slug, area);
    else { hideWork(); document.title = (area === 'sobre' ? 'Sobre' : nomeArea(area)) + ' · Rafael Talib'; }
  }
  /* estatísticas (GoatCounter): conta cada página/trabalho aberto e os cliques de contato */
  function gc(o) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count(o); } catch (e) {} }
  var lastPath = null;
  function countView() {
    var p = '/' + (location.hash.replace(/^#\/?/, '') || 'todos');
    if (p === lastPath) return; lastPath = p;
    var tries = 0; (function t() { if (window.goatcounter && window.goatcounter.count) gc({ path: p, title: document.title }); else if (tries++ < 20) setTimeout(t, 250); })();
  }
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href]'); if (!l) return;
    var h = l.getAttribute('href') || '', n = h.indexOf('mailto:') === 0 ? 'email' : /instagram\.com\/rafael/.test(h) ? 'instagram-rafael' : /imdb\.com/.test(h) ? 'imdb' : (l.closest('.lk') ? 'link-trabalho: ' + h : '');
    if (n) gc({ path: 'clique/' + n, title: 'Clique: ' + n, event: true });
  });
  window.addEventListener('hashchange', function () { route(); setTimeout(countView, 50); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openSlug !== null) closeWork(); });
  route(); countView();
})();
