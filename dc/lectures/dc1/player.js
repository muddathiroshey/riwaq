/* Data Communication lecture player: plate + cumulative reveal crops, focus veil with an accent
   outline and a moving chevron, cycling focus boxes, and a crossRef overlay drawn from another
   lecture's page. No framework, no network. */
(function () {
  var M = window.CH1_MANIFEST;
  if (!M) return;
  var $ = function (id) { return document.getElementById(id); };
  var plate = $('plate'), reveals = $('reveals'), focusEl = $('focus'), chev = $('chev');
  var vt = $('vt'), vb = $('vb'), vl = $('vl'), vr = $('vr');
  var xref = $('xref'), xrefImg = $('xrefimg'), xrefBadge = $('xrefbadge');
  var capMeta = $('capMeta'), pagesEl = $('pages');
  var playBtn = $('play'), prevBtn = $('prev'), nextBtn = $('next'), speedBtn = $('speed'), fsBtn = $('fs');
  var seek = $('seek'), tcur = $('tcur'), ttot = $('ttot'), stagewrap = $('stagewrap');

  var flat = [], offs = [], total = 0;
  M.slides.forEach(function (s, si) {
    s.segments.forEach(function (g, gi) {
      flat.push({ si: si, gi: gi, s: s, g: g });
      offs.push(total);
      total += g.dur;
    });
  });
  total = Math.round(total * 100) / 100;

  var audio = new Audio();
  audio.preload = 'auto';
  var i = 0, curSlide = -1, playing = false, speed = 1;

  function fmt(t) {
    t = Math.max(0, Math.round(t));
    var m = Math.floor(t / 60), s = t % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function cropDiv(rect, img, W, H) {
    var d = document.createElement('div');
    d.className = 'crop';
    d.style.left = rect[0] + '%'; d.style.top = rect[1] + '%';
    d.style.width = rect[2] + '%'; d.style.height = rect[3] + '%';
    var im = document.createElement('img');
    im.src = img;
    im.style.width = (10000 / rect[2]) + '%';
    im.style.height = (10000 / rect[3]) + '%';
    im.style.left = (-(rect[0] * 100) / rect[2]) + '%';
    im.style.top = (-(rect[1] * 100) / rect[3]) + '%';
    d.appendChild(im);
    return d;
  }

  function buildReveals(s, upto) {
    reveals.innerHTML = '';
    for (var k = 0; k <= upto; k++) {
      var g = s.segments[k];
      var list = g.rects || (g.rect ? [g.rect] : []);
      list.forEach(function (r) { reveals.appendChild(cropDiv(r, s.image, M.slideW, M.slideH)); });
    }
  }

  function focusList(g) {
    if (!g.focus) return [];
    return Array.isArray(g.focus[0]) ? g.focus : [g.focus];
  }

  function setFocus(r) {
    if (!r) {
      focusEl.style.opacity = '0'; chev.style.opacity = '0'; chev.classList.remove('live');
      vt.style.cssText = vb.style.cssText = vl.style.cssText = vr.style.cssText = 'opacity:0';
      return;
    }
    var x = r[0], y = r[1], w = r[2], h = r[3];
    focusEl.style.left = x + '%'; focusEl.style.top = y + '%';
    focusEl.style.width = w + '%'; focusEl.style.height = h + '%';
    focusEl.style.opacity = '1';
    vt.style.cssText = 'left:0;top:0;width:100%;height:' + y + '%;opacity:1';
    vb.style.cssText = 'left:0;top:' + (y + h) + '%;width:100%;height:' + Math.max(0, 100 - y - h) + '%;opacity:1';
    vl.style.cssText = 'left:0;top:' + y + '%;width:' + x + '%;height:' + h + '%;opacity:1';
    vr.style.cssText = 'left:' + (x + w) + '%;top:' + y + '%;width:' + Math.max(0, 100 - x - w) + '%;height:' + h + '%;opacity:1';
    chev.style.left = 'calc(' + (x + w / 2) + '% - 11px)';
    chev.style.top = Math.max(0, y) + '%';
    chev.style.marginTop = '-19px';
    chev.style.opacity = playing ? '1' : '0';
    if (playing) chev.classList.add('live'); else chev.classList.remove('live');
  }

  function currentFocus() {
    var it = flat[i], g = it.g, list = focusList(g);
    if (!list.length) return null;
    if (list.length === 1) return list[0];
    var rel = audio.currentTime || 0;
    var idx = Math.min(list.length - 1, Math.floor(rel / (g.dur / list.length)));
    return list[idx];
  }

  function setXref(g) {
    var cr = (M.crossRefs || []).filter(function (c) { return c.segment === g.id; })[0];
    if (!cr) { xref.classList.remove('on'); xrefImg.removeAttribute('src'); return; }
    xrefImg.src = cr.image; xrefBadge.textContent = cr.badge;
    xref.classList.add('on');
  }

  function show(k) {
    if (k < 0) k = 0;
    if (k >= flat.length) k = flat.length - 1;
    i = k;
    var it = flat[i], s = it.s, g = it.g;
    if (it.si !== curSlide) {
      curSlide = it.si;
      plate.src = s.plate;
      plate.onerror = function () { plate.onerror = null; plate.src = s.image; };
      document.querySelectorAll('#pages button').forEach(function (b, bi) {
        b.setAttribute('aria-current', bi === it.si ? 'true' : 'false');
      });
    }
    buildReveals(s, it.gi);
    setXref(g);
    setFocus(currentFocus());
    var pg = 'صفحة ' + (it.si + 1) + ' من ' + M.slides.length + ' · ' + g.id;
    capMeta.innerHTML = '<b>' + pg + '</b>' + (g.focusCaption ? ' — ' + g.focusCaption : '');
    audio.src = g.audio;
    audio.playbackRate = speed;
    seek.value = Math.round((offs[i] / total) * 1000);
    tcur.textContent = fmt(offs[i]); ttot.textContent = fmt(total);
    prevBtn.disabled = i === 0; nextBtn.disabled = i === flat.length - 1;
    if (playing) audio.play().catch(function () { playing = false; playBtn.textContent = '▶'; });
  }

  function next() { if (i < flat.length - 1) show(i + 1); else { playing = false; playBtn.textContent = '▶'; } }
  function prev() { if (i > 0) show(i - 1); }

  audio.addEventListener('ended', function () { if (playing) next(); });
  audio.addEventListener('timeupdate', function () {
    setFocus(currentFocus());
    var pos = offs[i] + (audio.currentTime || 0);
    seek.value = Math.round((pos / total) * 1000);
    tcur.textContent = fmt(pos);
  });

  playBtn.addEventListener('click', function () {
    if (playing) { playing = false; audio.pause(); playBtn.textContent = '▶'; setFocus(currentFocus()); }
    else { playing = true; playBtn.textContent = '❚❚'; audio.play().catch(function () {}); setFocus(currentFocus()); }
  });
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  speedBtn.addEventListener('click', function () {
    speed = speed === 1 ? 1.25 : speed === 1.25 ? 1.5 : 1;
    speedBtn.textContent = (speed === 1 ? '1' : speed) + '×';
    audio.playbackRate = speed;
  });
  fsBtn.addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (stagewrap.requestFullscreen) stagewrap.requestFullscreen();
  });
  seek.addEventListener('input', function () {
    var target = (seek.value / 1000) * total, k = 0;
    for (var j = 0; j < offs.length; j++) if (offs[j] <= target) k = j;
    if (k !== i) show(k);
    else if (audio.duration) audio.currentTime = Math.min(audio.duration - 0.05, target - offs[i]);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    else if (e.key === ' ') { e.preventDefault(); playBtn.click(); }
  });

  M.slides.forEach(function (s, si) {
    var b = document.createElement('button');
    b.textContent = (si + 1);
    b.title = s.title;
    b.addEventListener('click', function () { show(flat.findIndex(function (f) { return f.si === si; })); });
    pagesEl.appendChild(b);
  });

  var m = /^#p(\d+)(?:\/(\d+))?$/.exec(location.hash || '');
  if (m) {
    var pg = Math.max(1, Math.min(M.slides.length, parseInt(m[1], 10)));
    var si = pg - 1, k = flat.findIndex(function (f) { return f.si === si; });
    var seg = m[2] ? Math.min(M.slides[si].segments.length - 1, parseInt(m[2], 10)) : 0;
    show(k + seg);
  } else show(0);
  window.__player = { show: show, manifest: M, flat: flat };
})();
