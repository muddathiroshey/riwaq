/* Interactive DB2 lecture player: slide + masked plate + one reveal per segment.
   No build step, works from file://. */
(function () {
  var M = window.CH1_MANIFEST;
  if (!M) { document.body.innerHTML = '<p class="soon">manifest.js لم يتم تحميله</p>'; return; }
  var W = M.slideW, H = M.slideH;
  document.documentElement.style.setProperty('--slide-ar', String(W / H));
  (function () { var s = document.getElementById('stage');
    if (s) { s.style.width = W + 'px'; s.style.height = H + 'px'; } })();
  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage'), wrap = $('stagewrap'), plate = $('plate'), elems = $('elems');
  var hl = $('hl'), hlBox = hl.firstChild, dbg = $('dbg'), aud = $('aud');
  var btnPlay = $('play'), btnPrev = $('prev'), btnNext = $('next');
  var btnSlower = $('slower'), btnFaster = $('faster'), speedVal = $('speedVal');
  var capMeta = $('capMeta'), countEl = $('count'), barFill = $('barFill');
  /* one switch: true - the clock counts only the path being walked; false - the fixed total */
  var PATH_CLOCK = true;
  var TOTAL = 0, BEFORE = [];
  function recount() {
    TOTAL = 0; BEFORE = [];
    M.slides.forEach(function (s) { BEFORE.push(TOTAL); TOTAL += s.segments.length; });
  }
  recount();

  var si = 0, gi = 0, playing = false, crops = {}, masks = {}, debug = false, BR = null;
  var SPEED_MIN = 0.75, SPEED_MAX = 3, KEY_STEP = 0.1, UI_STEP = 0.25;

  /* a clip can cover several slides: while it runs, dispSi is the slide on screen */
  var dispSi = -1;
  function slide() { return BR ? BR.slide : M.slides[dispSi >= 0 ? dispSi : si]; }
  function seg() {
    if (!BR && dispSi >= 0 && dispSi !== si) {
      var a = M.slides[si] && M.slides[si].segments[gi];
      if (a && a.span > 1) return a;
    }
    return slide().segments[gi];
  }
  /* the frame under a spanning clip follows that clip's own clock */
  function spanSeg() { var g = seg(); return (g && g.span > 1) ? g : null; }
  function syncSpan() {
    var g = spanSeg();
    if (!g) { dispSi = -1; return; }
    var step = g.dur / g.span, k = 0;
    if (aud && aud.getAttribute('src') === g.audio && isFinite(aud.currentTime)) {
      k = Math.floor(aud.currentTime / step + 0.0001);
    }
    k = Math.max(0, Math.min(g.span - 1, k));
    var want = si + k;
    if (dispSi === want) return;
    if (dispSi < 0 && want === si) { dispSi = want; return; }
    var t = M.slides[want];
    if (!t) return;
    dispSi = want;
    plate.src = t.plate;
    elems.innerHTML = '';
    crops = {}; masks = {}; cellLayer = null; cellKey = '';
    applyState();
    if (side) syncSide();
  }

  /* clock: time passed in the whole lecture over the lecture's full time.
     each clip carries its start offset, so the reading is exact before any audio loads */
  function fmtClock(t) {
    t = Math.max(0, Math.floor(t + 0.001));
    var h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    if (h > 0) return h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function slideDur(s) { var d = 0; s.segments.forEach(function (g) { d += g.dur || 0; }); return d; }
  function choiceKey(s) { return 'dm7c.' + (M.version || 'v') + '.' + s.page; }
  function answered(s) { try { return localStorage.getItem(choiceKey(s)); } catch (e) { return null; } }
  function remember(s, v) { try { localStorage.setItem(choiceKey(s), v); } catch (e) {} }
  function blockSlides(s) {
    var out = [], on = false;
    for (var i = 0; i < M.slides.length; i++) {
      if (M.slides[i] === s) { on = true; continue; }
      if (on) { if (M.slides[i].page === s.choice.next) break; out.push(M.slides[i]); }
    }
    return out;
  }
  function skippedBefore(index) {
    if (!PATH_CLOCK) return 0;
    var d = 0;
    for (var i = 0; i < index; i++) {
      var s = M.slides[i];
      if (!s.choice || answered(s) !== 'skip') continue;
      blockSlides(s).forEach(function (b) { d += slideDur(b); });
    }
    return d;
  }
  function updateClock() {
    if (!slide() || !seg()) return;
    syncSpan();
    var g = seg(), t;
    if (BR) t = BR.clock || 0;
    else {
      t = (g.off || 0) - skippedBefore(si);
      if (aud && aud.getAttribute('src') === g.audio && isFinite(aud.currentTime)) t += aud.currentTime;
    }
    var total = (M.totalDur || 0) - skippedBefore(M.slides.length);
    countEl.textContent = fmtClock(Math.max(0, t)) + ' / ' + fmtClock(Math.max(0, total));
  }
  /* ---- branches: a solved example that hangs off one segment of the lecture ----------
     M.branches = { Q2: { title, afterSegment, image, plate, ask, dur, segments:[...] } }
     The offer is made once, when that segment's clip finishes on a forward play. A branch
     plays as a slide of its own: prev/next stay inside it, the clock and the progress bar
     stay on the lecture, and "back to the lecture" returns to the segment after the offer. */
  function branchFor(segId) {
    var bs = M.branches || {};
    for (var k in bs) if (bs[k] && bs[k].afterSegment === segId) return { id: k, b: bs[k] };
    return null;
  }
  function branchSlide(id, b) {
    var sl = (b.slides && b.slides.length) ? b.slides
           : [{ image: b.image, plate: b.plate || b.image, segments: b.segments }];
    var f = sl[0];
    return { page: 'b.' + id, label: 'مثال إضافي', rail: 'مثال', image: f.image,
             plate: f.plate || f.image, segments: f.segments, branch: true, bid: id,
             slides: sl, si: 0 };
  }
  /* a branch can hold several slides: move the plate and the segment list together */
  function branchTo(n) {
    if (!BR) return;
    var sl = BR.slide.slides[n];
    BR.slide.si = n;
    BR.slide.image = sl.image;
    BR.slide.plate = sl.plate || sl.image;
    BR.slide.segments = sl.segments;
    gi = 0;
    stopAudio();
    crops = {}; masks = {}; cellLayer = null; cellKey = '';
    clearOverlay();
    elems.innerHTML = '';
    plate.src = BR.slide.plate;
    applyState();
  }
  var offerEl = null, offerCur = null, extraBtn = null, backBtn = null;
  function offerOpen() { return !!(offerEl && offerEl.style.display !== 'none'); }
  function hideOffer() { if (offerEl) offerEl.style.display = 'none'; offerCur = null; }
  function fmtLen(sec) {
    sec = Math.round(sec || 0);
    var m = Math.floor(sec / 60), t = sec % 60;
    return m + ':' + (t < 10 ? '0' : '') + t;
  }
  function showOffer(id, b) {
    if (!offerEl) { offerEl = document.createElement('div'); offerEl.className = 'offer'; wrap.appendChild(offerEl); }
    offerEl.innerHTML = '';
    var ttl = document.createElement('div'); ttl.className = 'ot'; ttl.textContent = b.title || 'مثال إضافي';
    var q = document.createElement('div'); q.className = 'oq'; q.textContent = 'تحب تشوف مثال من بره السلايدز؟';
    var len = document.createElement('div'); len.className = 'olen';
    var nseg = b.count || (b.segments ? b.segments.length : 0);
    len.textContent = 'المثال حوالي ' + fmtLen(b.dur) + ' · ' + nseg + ' جزء';
    var row = document.createElement('div'); row.className = 'orow';
    var yes = document.createElement('button'); yes.type = 'button'; yes.className = 'ob yes'; yes.textContent = 'أيوه، وريني';
    var no = document.createElement('button'); no.type = 'button'; no.className = 'ob no'; no.textContent = 'لأ، كمّل';
    yes.addEventListener('click', function (e) { e.stopPropagation(); takeOffer(); });
    no.addEventListener('click', function (e) { e.stopPropagation(); skipOffer(); });
    row.appendChild(yes); row.appendChild(no);
    offerEl.appendChild(ttl); offerEl.appendChild(q); offerEl.appendChild(len); offerEl.appendChild(row);
    offerEl.style.display = 'flex';
  }
  /* the offer comes from a forward play only: it is opened when that clip ends, never on a jump */
  function openOffer(off, segIdx) {
    var s = M.slides[si];
    var at = (s.segments[segIdx] && s.segments[segIdx].off) || 0;
    offerCur = { id: off.id, b: off.b, segIdx: segIdx, si: si,
                 ret: { si: si, gi: segIdx + 1 }, clock: at + (s.segments[segIdx].dur || 0) };
    setPlaying(false);
    showOffer(off.id, off.b);
  }
  function takeOffer() {
    if (!offerCur) return;
    var o = offerCur; hideOffer();
    enterBranch(o.id, o.b, 0, true, o.ret, o.clock);
  }
  function skipOffer() {
    if (!offerCur) { hideOffer(); return; }
    var o = offerCur; hideOffer();
    continueMain(true);
  }
  function continueMain(play) {
    var s = M.slides[si];
    if (gi < s.segments.length - 1) { go(gi + 1); if (play) playSeg(); else stopAudio(); }
    else if (si < M.slides.length - 1) loadSlide(si + 1, 0, play);
    else setPlaying(false);
  }
  function enterBranch(id, b, idx, play, ret, clock) {
    if (!BR) BR = { id: id, b: b, ret: ret || { si: si, gi: gi + 1 }, clock: clock || 0 };
    BR.slide = branchSlide(id, b);
    gi = idx || 0;
    stopAudio();
    hideOffer();
    crops = {}; masks = {}; cellLayer = null; cellKey = '';
    clearOverlay();
    elems.innerHTML = '';
    plate.src = BR.slide.plate;
    buildDebug();
    document.body.classList.add('inbranch');
    applyState();
    if (side) syncSide();
    if (play) { setPlaying(true); playSeg(); } else setPlaying(false);
  }
  function exitBranch(play) {
    if (!BR) return;
    var r = BR.ret; BR = null;
    document.body.classList.remove('inbranch');
    stopAudio();
    if (r.gi >= M.slides[r.si].segments.length) {
      if (r.si < M.slides.length - 1) loadSlide(r.si + 1, 0, play);
      else { loadSlide(r.si, M.slides[r.si].segments.length - 1, false); }
      return;
    }
    loadSlide(r.si, r.gi, play);
  }
  /* the example stays one tap away on the slide it belongs to */
  function extraForSlide() {
    if (BR) return null;
    var s = M.slides[si];
    if (!s) return null;
    for (var i = 0; i < s.segments.length; i++) {
      var off = branchFor(s.segments[i].id);
      if (off) return { off: off, segIdx: i };
    }
    return null;
  }
  function updateExtra() {
    if (!extraBtn) {
      extraBtn = document.createElement('button');
      extraBtn.type = 'button'; extraBtn.className = 'exbtn'; extraBtn.textContent = 'مثال إضافي';
      extraBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var o = extraForSlide();
        if (o) openOffer(o.off, o.segIdx);
      });
      wrap.appendChild(extraBtn);
    }
    var o = extraForSlide();
    extraBtn.style.display = (o && !offerOpen()) ? 'block' : 'none';
    if (!backBtn) {
      backBtn = document.createElement('button');
      backBtn.type = 'button'; backBtn.className = 'backbtn'; backBtn.textContent = 'رجوع للمحاضرة';
      backBtn.addEventListener('click', function (e) { e.stopPropagation(); exitBranch(playing); });
      wrap.appendChild(backBtn);
    }
    backBtn.style.display = BR ? 'block' : 'none';
  }

  function clampSpeed(v) {
    v = Math.round(Number(v) * 100) / 100;
    if (!isFinite(v)) v = 1;
    return Math.min(SPEED_MAX, Math.max(SPEED_MIN, v));
  }
  var speed = clampSpeed(readSpeed());
  function readSpeed() {
    try { var r = sessionStorage.getItem('ch1Speed'); if (r !== null) return parseFloat(r); } catch (e) {}
    return 1;
  }
  function saveSpeed(v) { try { sessionStorage.setItem('ch1Speed', String(v)); } catch (e) {} }
  function setSpeed(v) {
    speed = clampSpeed(v);
    aud.playbackRate = speed;
    aud.defaultPlaybackRate = speed;
    speedVal.textContent = (Math.round(speed * 100) / 100) + '×';
    btnSlower.disabled = speed <= SPEED_MIN + 0.001;
    btnFaster.disabled = speed >= SPEED_MAX - 0.001;
    saveSpeed(speed);
  }

  function px(r) {
    var x = Math.round(r[0] / 100 * W), y = Math.round(r[1] / 100 * H);
    return { x: x, y: y, w: Math.round((r[0] + r[2]) / 100 * W) - x, h: Math.round((r[1] + r[3]) / 100 * H) - y };
  }
  function place(el, r) {
    var p = px(r);
    el.style.left = p.x + 'px'; el.style.top = p.y + 'px';
    el.style.width = p.w + 'px'; el.style.height = p.h + 'px';
    return p;
  }
  var lastFitW = -1, lastFitH = -1;
  function fit() {
    var bw = wrap.clientWidth, bh = wrap.clientHeight;
    /* nothing moved, nothing to do: a fit that changes no size cannot wake the observer below
       and come back through here */
    if (bw === lastFitW && bh === lastFitH) return;
    lastFitW = bw; lastFitH = bh;
    var s = Math.min(bw / W, bh / H);
    stage.style.transform = 'translate(' + Math.round((bw - W * s) / 2) + 'px,' +
      Math.round((bh - H * s) / 2) + 'px) scale(' + s + ')';
  }

  function makeCrop(g) {
    var d = document.createElement('div');
    d.className = 'crop';
    var p = px(g.rects ? g.rects[0] : g.rect);
    var x = Math.max(0, p.x - 1), y = Math.max(0, p.y - 1);
    var w = Math.min(W - x, p.w + (p.x - x) + 1), h = Math.min(H - y, p.h + (p.y - y) + 1);
    d.style.left = x + 'px'; d.style.top = y + 'px';
    d.style.width = w + 'px'; d.style.height = h + 'px';
    /* the revealed area is the slide image itself inside a clipping box, not a
       background crop: an <img> is rasterised the same way as the plate, so the
       two stay in register at any page zoom or scale */
    d.style.overflow = 'hidden';
    var im = document.createElement('img');
    im.alt = '';
    im.draggable = false;
    im.src = slide().image;
    im.style.position = 'absolute';
    im.style.left = (-x) + 'px';
    im.style.top = (-y) + 'px';
    im.style.width = W + 'px';
    im.style.height = H + 'px';
    im.style.maxWidth = 'none';
    im.style.display = 'block';
    d.appendChild(im);
    return d;
  }


  /* A row's working cell changes in place while its clip plays: substitution, then the
     squares, then the deck's own line. Rows already passed keep their last step. */
  var cellLayer = null, cellKey = '';
  function cellStepIndex(c) {
    var at = c.at || [0, 0.36, 0.68];
    var f = 0;
    if (aud && aud.getAttribute('src') === seg().audio && isFinite(aud.duration) && aud.duration > 0) {
      f = aud.currentTime / aud.duration;
    }
    var k = 0;
    for (var i = 0; i < at.length && i < c.steps.length; i++) if (f >= at[i]) k = i;
    return k;
  }
  function renderCells() {
    var segs = slide().segments;
    if (!cellLayer) { cellLayer = document.createElement('div'); cellLayer.className = 'celllayer'; elems.appendChild(cellLayer); }
    var state = {}, order = [];
    for (var i = 0; i <= gi && i < segs.length; i++) {
      var g = segs[i];
      if (!g.cells) continue;
      for (var j = 0; j < g.cells.length; j++) {
        var c = g.cells[j];
        var k = (i === gi) ? cellStepIndex(c) : c.steps.length - 1;
        if (!state[c.row]) order.push(c.row);
        state[c.row] = { rect: c.rect, text: c.steps[k], last: k === c.steps.length - 1, align: c.align };
      }
    }
    var key = order.map(function (r) { return r + state[r].text; }).join('|') + '#' + gi;
    if (key === cellKey) return;
    cellKey = key;
    cellLayer.innerHTML = '';
    markLayer = null;
    order.forEach(function (r) {
      var st = state[r];
      var d = document.createElement('div');
      d.className = 'celltext' + (st.last ? ' last' : '');
      place(d, st.rect);
      if (st.align === 'center') d.style.justifyContent = 'center';
      d.textContent = st.text;
      cellLayer.appendChild(d);
    });
    drawMark();
    drawCellPanel();
  }
  /* a small red pointer on the value a substitution comes from, so the link is visible
     without covering the number itself */
  var markLayer = null, cellPanel = null;
  function currentCell() {
    var g = seg();
    return (g && g.cells && g.cells[0]) ? g.cells[0] : null;
  }
  function drawMark() {
    if (!markLayer) {
      markLayer = document.createElement('div');
      markLayer.className = 'marklayer';
      cellLayer.appendChild(markLayer);
    }
    var c = currentCell();
    if (!c || !c.marks || stageScale() < 0.34) return;
    var m = c.marks[cellStepIndex(c)];
    if (!m) return;
    var t = document.createElement('div');
    t.className = 'tri';
    t.style.left = m.x + '%';
    t.style.top = (m.y + 0.18) + '%';
    markLayer.appendChild(t);
  }
  /* on a phone the table is a thumbnail: the same beat is drawn as a readable panel */
  function drawCellPanel() {
    var small = wrap.clientWidth <= 640, c = currentCell();
    if (!small || !c) { if (cellPanel) cellPanel.style.display = 'none'; return; }
    if (!cellPanel) { cellPanel = document.createElement('div'); cellPanel.className = 'cellpanel'; wrap.appendChild(cellPanel); }
    var k = cellStepIndex(c), m = c.marks ? c.marks[k] : null;
    cellPanel.innerHTML = '';
    if (m) {
      var src = document.createElement('div');
      src.className = 'src';
      var tri = document.createElement('b'); tri.textContent = '▲';
      src.appendChild(tri);
      src.appendChild(document.createTextNode(' ' + m.v + ' ← ' + m.src));
      cellPanel.appendChild(src);
    }
    var ex = document.createElement('div');
    ex.className = 'ex';
    ex.textContent = c.steps[k];
    cellPanel.appendChild(ex);
    cellPanel.style.display = 'block';
  }

  var ovlEl = null, ovlPanel = null, lastOvl = null;
  function fillOverlay(el, o) {
    el.innerHTML = '';
    (o.lines || []).forEach(function (t) {
      var d = document.createElement('div'); d.className = 'ln'; d.textContent = t; el.appendChild(d);
    });
    if (o.note) {
      var n = document.createElement('div'); n.className = 'note'; n.textContent = o.note; el.appendChild(n);
    }
  }
  /* On a phone the slide is scaled so far down that text drawn inside it would be a few
     pixels high, so below this scale the same card is drawn as a readable panel over the
     bottom of the stage instead of inside the empty strip of the slide. */
  function stageScale() {
    var r = stage.getBoundingClientRect();
    return r.width ? r.width / W : 1;
  }
  function showOverlay(o) {
    if (!o) return;
    var small = stageScale() < 0.34;
    if (small) {
      if (!ovlPanel) { ovlPanel = document.createElement('div'); ovlPanel.className = 'ovlpanel'; wrap.appendChild(ovlPanel); }
      fillOverlay(ovlPanel, o);
      ovlPanel.style.display = 'block';
      if (ovlEl) ovlEl.style.display = 'none';
    } else {
      if (!ovlEl) { ovlEl = document.createElement('div'); ovlEl.className = 'ovl'; elems.appendChild(ovlEl); }
      fillOverlay(ovlEl, o);
      var p = px(o.rect);
      ovlEl.style.left = p.x + 'px'; ovlEl.style.top = p.y + 'px'; ovlEl.style.width = p.w + 'px';
      ovlEl.style.display = 'block';
      if (ovlPanel) ovlPanel.style.display = 'none';
    }
    lastOvl = o;
  }
  function clearOverlay() {
    if (ovlEl) { ovlEl.remove(); ovlEl = null; }
    if (ovlPanel) { ovlPanel.remove(); ovlPanel = null; }
    lastOvl = null;
  }

  function buildDebug() {
    dbg.innerHTML = '';
    slide().segments.forEach(function (g, i) {
      if (!g.rect) return;
      var d = document.createElement('div');
      d.className = 'rect';
      d.dataset.i = i;
      place(d, g.rect);
      var s = document.createElement('span');
      s.textContent = i + ' · ' + g.id + (g.label ? ' · ' + g.label : '');
      d.appendChild(s);
      dbg.appendChild(d);
    });
  }

  /* the page's own frame is furniture, not a block: painted above the veil so it is whole and at
     full strength from the page's first segment, and only its strokes are painted, so the inside
     still builds block by block */
  var furnLayer = null;
  function renderFurniture() {
    var fu = (slide() && slide().furniture) || [];
    if (!fu.length) { if (furnLayer) { furnLayer.remove(); furnLayer = null; } return; }
    if (!furnLayer) {
      furnLayer = document.createElement('div');
      furnLayer.className = 'furnlayer';
      furnLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none';
      var hlEl = $('hl');
      hlEl.parentNode.insertBefore(furnLayer, hlEl.nextSibling);
    }
    furnLayer.innerHTML = '';
    fu.forEach(function (r) {
      var el = makeCrop({ rect: r });
      el.classList.add('in');
      furnLayer.appendChild(el);
    });
  }
  /* MASKS. A slide marked `mask` keeps the doctor's page whole: nothing is blanked and no crop is
     ever painted back. Every block carries a white mask over its own extent, and the reveal is the
     mask's opacity alone - unreached 1, passed .28, current 0. A mask edge that is a few pixels out
     only moves the boundary of a veil; it cannot delete a line or show the next one early. */
  function maskRect(i) {
    var segs = slide().segments;
    var g = segs[i];
    var r = g.mrbox || g.rbox || (g.rects && g.rects[0]) || g.rect;
    if (!r) return null;
    if (g.mrbox) return [r[0], r[1], r[2], r[3]];
    function rb(q) { return q.rbox || (q.rects && q.rects[0]) || q.rect || null; }
    var x0 = r[0], y0 = r[1], x1 = r[0] + r[2], y1 = r[1] + r[3];
    for (var j = i - 1; j >= 0; j--) {
      var q = rb(segs[j]);
      if (q && q[1] + q[3] <= y0) { y0 = Math.min(y0, (q[1] + q[3] + y0) / 2); break; }
    }
    for (var k = i + 1; k < segs.length; k++) {
      var q2 = rb(segs[k]);
      if (q2 && q2[1] >= y1) { y1 = Math.max(y1, (q2[1] + y1) / 2); break; }
    }
    x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2);
    return [x0, y0, Math.min(100, x1 + 2) - x0, Math.min(100, y1 + 2) - y0];
  }
  function applyState() {
    var segs = slide().segments;
    var i0 = 0;
    if (slide() && slide().mask) { try {
      for (var m = 0; m < segs.length; m++) {
        var mr = maskRect(m);
        if (!mr) continue;
        if (!masks[m] || !masks[m].isConnected) {
          var mp = { x: mr[0] / 100 * W, y: mr[1] / 100 * H, w: mr[2] / 100 * W, h: mr[3] / 100 * H };
          var d = document.createElement('div');
          d.className = 'mask';
          d.style.cssText = 'position:absolute;pointer-events:none;background:#fff;' +
            'transition:opacity .18s linear;left:' + mp.x + 'px;top:' + mp.y + 'px;' +
            'width:' + mp.w + 'px;height:' + mp.h + 'px;';
          elems.appendChild(d);
          masks[m] = d;
        }
        masks[m].style.opacity = (m > gi ? '1' : (m === gi ? '0' : '0.28'));
      }
    } catch (e) { window.__maskErr = String(e); } }
    for (var i = i0; i < segs.length; i++) {
      var g = segs[i];
      var rr = g.rbox ? [g.rbox] : (g.rects || (g.rect ? [g.rect] : []));
      if (!rr.length) continue;
      if (slide() && slide().mask) continue;
      if (i <= gi) {
        if (!crops[i]) {
          var areas = rr.concat(g.reveal || []);
          crops[i] = areas.map(function (r) {
            var el = makeCrop({ rect: r });
            elems.appendChild(el);
            requestAnimationFrame(function () { el.classList.add('in'); });
            return el;
          });
        }
      } else if (crops[i]) {
        crops[i].forEach(function (n) { n.remove(); });
        delete crops[i];
      }
    }
    var tr = slide().titleRect;
    if (tr && !crops.title) {
      var te = makeCrop({ rect: tr });
      elems.appendChild(te);
      requestAnimationFrame(function () { te.classList.add('in'); });
      crops.title = [te];
    }
    renderFurniture();
    var cur = seg();
    if (cur.overlay) showOverlay(cur.overlay);
    else clearOverlay();
    var hr = cur.noHL ? [] : (cur.rects || (cur.rect ? [cur.rect] : []));
    /* a setup beat that puts several areas on the page at once is not a spotlight:
       keep the veil, drop the outlines, or the whole page reads as outlined */
    var veilOnly = (slide() && slide().branch && hr.length > 1);
    if (veilOnly) hr = [];
    while (hl.children.length < Math.max(1, hr.length)) {
      var bx = document.createElement('div');
      /* a worked example keeps the whole page readable: no veil on a branch */
      bx.className = 'box' + ((hl.children.length || (slide() && slide().branch)) ? ' noveil' : '');
      hl.appendChild(bx);
    }
    for (var k = 0; k < hl.children.length; k++) {
      if (k < hr.length) { place(hl.children[k], hr[k]);
        var oc = cur.hlc || '', ow = cur.hlw || 0;
        hl.children[k].style.outline = oc ? (ow || 3) + 'px solid ' + oc : 'none';
        hl.children[k].style.outlineOffset = cur.hlo ? cur.hlo : (oc ? '-' + (ow || 3) + 'px' : '-3px');
        hl.children[k].style.display = 'block'; }
      else { hl.children[k].style.display = 'none'; }
    }
    /* one small arrow over the value in use, one over the slot it lands in;
       rebuilt every beat, so the previous pair clears on its own */
    var tn = $('tint'), tins = cur.tint || [];
    if (tn) {
      while (tn.children.length < tins.length) tn.appendChild(document.createElement('i'));
      for (var q = 0; q < tn.children.length; q++) {
        var te = tn.children[q];
        if (q < tins.length) {
          var tr = px(tins[q]);
          te.style.left = Math.round(tr.x) + 'px';
          te.style.top = Math.round(tr.y) + 'px';
          te.style.width = Math.round(tr.w) + 'px';
          te.style.height = Math.round(tr.h) + 'px';
          te.style.display = 'block';
        } else { te.style.display = 'none'; }
      }
    }
    var mk = $('mk'), marks = cur.marks || [];
    while (mk.children.length < marks.length) { mk.appendChild(document.createElement('i')); }
    for (var m = 0; m < mk.children.length; m++) {
      var ti = mk.children[m];
      if (m < marks.length) {
        var mr = px(marks[m]);
        ti.style.left = Math.round(mr.x + mr.w / 2 - 9) + 'px';
        ti.style.top = Math.round(mr.y - 17) + 'px';
        ti.style.display = 'block';
      } else { ti.style.display = 'none'; }
    }
    if (veilOnly) {
      var bz = hl.children[0];
      bz.className = 'box'; bz.style.outline = 'none';
      bz.style.left = '0px'; bz.style.top = '0px'; bz.style.width = '0px'; bz.style.height = '0px';
      bz.style.display = 'block'; hl.classList.add('on');
    } else if (hr.length) { hl.classList.add('on'); } else { hl.classList.remove('on'); }
    if (debug) {
      Array.prototype.forEach.call(dbg.children, function (c) {
        c.classList.toggle('cur', Number(c.dataset.i) === gi);
      });
    }
    updateClock();
    var done = BR ? ((BEFORE[BR.ret.si] || 0) + BR.ret.gi) : ((BEFORE[si] || 0) + gi + 1);
    barFill.style.width = (TOTAL ? (done / TOTAL * 100) : 0) + '%';
    renderCells();
    capMeta.textContent = capName() + ' · ' + cur.id;
    if (BR) {
      btnPrev.disabled = (gi === 0);
      btnNext.disabled = false;
    } else {
      btnPrev.disabled = (gi === 0 && si === 0);
      btnNext.disabled = (gi === segs.length - 1 && si === M.slides.length - 1);
    }
    updateExtra();
  }

  function stopAudio() {
    aud.pause();
    try { aud.currentTime = 0; } catch (e) {}
    aud.removeAttribute('src');
    aud.load();
  }
  function setPlaying(v) {
    playing = v;
    if (!v) clearSil();
    else if (seg() && !seg().audio && !silTimer) {
      silTimer = setTimeout(advance, Math.max(200, (seg().dur || 1.2) * 1000 / speed));
    }
    if (!v && playerEl) playerEl.classList.remove('idle');
    btnPlay.textContent = v ? '❚❚' : '▶';
    btnPlay.classList.toggle('on', v);
    if (playerEl) playerEl.classList.toggle('playing', v);
    wake();
  }
  /* an authored slide carries no deck number: it shows its own label instead */
  function capName() { var s = slide(); return s && s.label ? s.label : 'شريحة ' + (s ? s.page : ''); }
  function capIdle() {
    if (!slide() || !seg()) return;
    capMeta.textContent = capName() + ' · ' + seg().id;
  }
  function capLoad() {
    if (!slide() || !seg()) return;
    capMeta.textContent = capName() + ' · ' + seg().id + ' · بنحمّل الصوت…';
  }
  /* a beat with no clip (a silent substitution) holds on a timer instead */
  var silTimer = null;
  function clearSil() { if (silTimer) { clearTimeout(silTimer); silTimer = null; } }

  /* warm the next clip while this one plays */
  var preloadEl = null;
  function preloadNext() {
    var nx = null, list = (BR ? BR.slide : slide()).segments, k;
    for (k = gi + 1; k < list.length; k++) { if (list[k].audio) { nx = list[k]; break; } }
    if (!nx && !BR && si < M.slides.length - 1) nx = M.slides[si + 1].segments[0];
    if (!nx || !nx.audio) return;
    if (!preloadEl) {
      preloadEl = document.createElement('audio');
      preloadEl.preload = 'auto';
      preloadEl.setAttribute('aria-hidden', 'true');
      preloadEl.style.display = 'none';
      document.body.appendChild(preloadEl);
    }
    if (preloadEl.getAttribute('src') === nx.audio) return;
    preloadEl.src = nx.audio;
    try { preloadEl.load(); } catch (e) {}
  }

  function playSeg() {
    var g = seg();
    clearSil();
    preloadNext();
    aud.pause();
    if (!g.audio) {
      aud.removeAttribute('src');
      try { aud.load(); } catch (e) {}
      capIdle();
      updateClock();
      if (playing) silTimer = setTimeout(advance, Math.max(200, (g.dur || 1.2) * 1000 / speed));
      return;
    }
    capLoad();
    aud.src = g.audio;
    aud.playbackRate = speed;
    aud.defaultPlaybackRate = speed;
    var p = aud.play();
    if (p && p.catch) {
      p.catch(function (err) {
        if (err && err.name === 'NotAllowedError') { setPlaying(false); return; }
        setPlaying(false);
        capMeta.textContent = 'الصوت لسه مش موجود · ' + g.id;
      });
    }
  }
  aud.addEventListener('playing', function () { capIdle(); wake(); });
  aud.addEventListener('canplay', capIdle);
  aud.addEventListener('timeupdate', function () { if (cellLayer) renderCells(); updateClock(); });
  ['seeking', 'seeked', 'loadedmetadata', 'durationchange', 'emptied'].forEach(function (ev) {
    aud.addEventListener(ev, function () { updateClock(); });
  });
  aud.addEventListener('waiting', capLoad);
  aud.addEventListener('stalled', capLoad);
  function advance() {
    clearSil();
    if (!playing) return;
    if (BR) {
      if (gi < BR.slide.segments.length - 1) { go(gi + 1); playSeg(); }
      else if (BR.slide.si < BR.slide.slides.length - 1) { branchTo(BR.slide.si + 1); playSeg(); }
      else { exitBranch(true); }
      return;
    }
    var off = branchFor(seg().id);
    if (off) { openOffer(off, gi); return; }
    var sp = spanSeg();
    if (sp) { dispSi = -1; loadSlide(si + sp.span, 0, true); return; }
    if (gi < slide().segments.length - 1) { go(gi + 1); playSeg(); }
    else if (si < M.slides.length - 1) { loadSlide(si + 1, 0, true); }
    else { setPlaying(false); }
  }
  aud.addEventListener('ended', advance);
  aud.addEventListener('error', function () {
    if (!aud.getAttribute('src')) return;
    setPlaying(false);
    capMeta.textContent = 'الصوت لسه مش موجود · ' + seg().id;
  });

  function go(i) {
    gi = Math.max(0, Math.min(slide().segments.length - 1, i));
    applyState();
  }
  function loadSlide(index, segIndex, keepPlaying) {
    if (BR) { BR = null; document.body.classList.remove('inbranch'); }
    hideOffer();
    dispSi = -1;
    si = Math.max(0, Math.min(M.slides.length - 1, index));
    gi = segIndex || 0;
    stopAudio();
    if (!keepPlaying) setPlaying(false);
    crops = {};
    cellLayer = null; cellKey = '';
    clearOverlay();
    elems.innerHTML = '';
    plate.src = slide().plate;
    buildDebug();
    applyState();
    if (side) syncSide();
    if (keepPlaying) playSeg();
  }
  function nextSeg() {
    if (BR) {
      if (gi < BR.slide.segments.length - 1) { go(gi + 1); if (playing) playSeg(); else stopAudio(); }
      else if (BR.slide.si < BR.slide.slides.length - 1) { branchTo(BR.slide.si + 1); if (playing) playSeg(); else stopAudio(); }
      else exitBranch(playing);
      return;
    }
    var sp = spanSeg();
    if (sp) { dispSi = -1; loadSlide(si + sp.span, 0, playing); return; }
    if (gi < slide().segments.length - 1) { go(gi + 1); if (playing) playSeg(); else stopAudio(); }
    else if (si < M.slides.length - 1) loadSlide(si + 1, 0, playing);
  }
  function prevSeg() {
    if (BR) {
      if (gi > 0) { go(gi - 1); if (playing) playSeg(); else stopAudio(); }
      else if (BR.slide.si > 0) { branchTo(BR.slide.si - 1); go(BR.slide.segments.length - 1); if (playing) playSeg(); else stopAudio(); }
      return;
    }
    if (gi > 0) { go(gi - 1); if (playing) playSeg(); else stopAudio(); }
    else if (si > 0) {
      var k = si - 1;
      while (k > 0 && M.slides[k].hold) k--;
      loadSlide(k, M.slides[k].segments.length - 1, playing);
    }
  }
  function togglePlay() {
    if (playing) { setPlaying(false); aud.pause(); return; }
    setPlaying(true);
    playSeg();
  }
  function setDebug(v) {
    debug = v;
    document.body.classList.toggle('debug', v);
    applyState();
  }

  /* sidebar: jump straight to any slide */
  var side = $('side'), sideList = $('sidelist'), items = {};
  function secFor(page) {
    var best = null;
    (M.sections || []).forEach(function (sec) { if (sec.page <= page) best = sec.title; });
    return best;
  }
  (function buildSide() {
    M.slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.className = 'sideitem';
      b.type = 'button';
      var img = document.createElement('img');
      img.loading = 'lazy';
      img.src = s.image;
      img.alt = '';
      var num = document.createElement('span');
      num.className = 'num';
      num.textContent = s.rail || String(s.page);
      if (s.rail) num.classList.add('tag');
      b.appendChild(img); b.appendChild(num);
      b.addEventListener('click', function () { loadSlide(i, 0); closeSide(); });
      items[s.page] = b;
      sideList.appendChild(b);
    });
  })();
  /* the list starts at the top edge of the drawer and flows down. It only moves when the
     current slide is outside the view, and then just far enough to bring it back in - no
     padding above or below, nothing centred. */
  function revealCurrent() {
    var cur = items[slide().page];
    if (!cur) return;
    var lr = sideList.getBoundingClientRect(), cr = cur.getBoundingClientRect();
    if (!lr.height || !cr.height) return;
    var off = sideList.scrollTop + (cr.top - lr.top), target = null;
    if (cr.top < lr.top) target = off;
    else if (cr.bottom > lr.bottom) target = off + cr.height - lr.height;
    if (target === null) return;
    var prev = sideList.style.scrollBehavior;
    sideList.style.scrollBehavior = 'auto';
    sideList.scrollTop = Math.max(0, target);
    sideList.style.scrollBehavior = prev;
    syncBar();
  }
  function syncSide() {
    Object.keys(items).forEach(function (p) { items[p].classList.toggle('cur', Number(p) === slide().page); });
    if (side.classList.contains('open') && !side.classList.contains('preopen')) revealCurrent();
  }
  /* custom scrollbar: the native one is hidden, this one is drawn and dragged */
  var sbar = $('sbar'), sthumb = $('sthumb'), barDrag = null;
  function syncBar() {
    var vis = sideList.clientHeight, tot = sideList.scrollHeight, trackH = sbar.clientHeight;
    if (tot <= vis + 2 || trackH < 20) { sthumb.style.height = '0px'; return; }
    var h = Math.max(26, Math.round(trackH * vis / tot));
    sthumb.style.height = h + 'px';
    sthumb.style.top = Math.round((sideList.scrollTop / (tot - vis)) * (trackH - h)) + 'px';
  }
  sideList.addEventListener('scroll', syncBar);
  sthumb.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    try { sthumb.setPointerCapture(e.pointerId); } catch (err) {}
    barDrag = { y: e.clientY, top: sideList.scrollTop };
    sbar.classList.add('drag');
  });
  sthumb.addEventListener('pointermove', function (e) {
    if (!barDrag) return;
    var vis = sideList.clientHeight, tot = sideList.scrollHeight;
    var trackH = sbar.clientHeight, h = Math.max(26, Math.round(trackH * vis / tot));
    var span = tot - vis, room = trackH - h;
    if (room <= 0) return;
    sideList.scrollTop = barDrag.top + (e.clientY - barDrag.y) * (span / room);
  });
  sthumb.addEventListener('pointerup', function (e) {
    barDrag = null;
    sbar.classList.remove('drag');
    try { sthumb.releasePointerCapture(e.pointerId); } catch (err) {}
  });
  sbar.addEventListener('pointerdown', function (e) {
    if (e.target === sthumb) return;
    var r = sbar.getBoundingClientRect();
    sideList.scrollTop += (e.clientY < r.top + sthumb.offsetTop ? -1 : 1) * sideList.clientHeight * 0.85;
  });
  window.addEventListener('resize', syncBar);
  window.addEventListener('resize', function () { if (side.classList.contains('open')) revealCurrent(); });

  /* open: lay the panel out hidden, put the current slide in view - flush to the top or the
     bottom edge, whichever it is past, and not at all if it is already in view - then reveal
     it on the next frame, so nothing moves after he sees it */
  function openSide() {
    side.classList.add('preopen');
    side.setAttribute('aria-hidden', 'false');
    document.querySelector('.player').classList.add('sideopen');
    syncSide();
    revealCurrent();
    requestAnimationFrame(function () {
      side.classList.remove('preopen');
      side.classList.add('open');
      syncBar();
    });
  }
  function closeSide() { side.classList.remove('open', 'preopen'); side.setAttribute('aria-hidden', 'true');
    document.querySelector('.player').classList.remove('sideopen'); }
  $('slides').addEventListener('click', function () {
    if (side.classList.contains('open')) closeSide(); else openSide();
  });
  $('sideClose').addEventListener('click', closeSide);

  /* dock auto-hide: it sits over the slide, so it gets out of the way while playing */
  var playerEl = document.querySelector('.player'), idleTimer = null;
  function isReallyPlaying() {
    return !!aud && !aud.paused && aud.readyState >= 3 && aud.currentTime > 0;
  }
  function wake() {
    playerEl.classList.remove('idle');
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      var dockEl = document.querySelector('.dock');
      var overlays = dockEl && getComputedStyle(dockEl).position === 'absolute';
      if (playing && overlays && !side.classList.contains('open') && isReallyPlaying()) {
        playerEl.classList.add('idle');
      }
    }, 2600);
  }
  ['mousemove', 'mousedown', 'touchstart', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, wake, { passive: true });
  });
  wake();

  btnPlay.addEventListener('click', togglePlay);
  btnPrev.addEventListener('click', prevSeg);
  btnNext.addEventListener('click', nextSeg);
  btnSlower.addEventListener('click', function () { setSpeed(speed - UI_STEP); });
  btnFaster.addEventListener('click', function () { setSpeed(speed + UI_STEP); });
  $('full').addEventListener('click', toggleFull);
  var phoneViewport = function () { return window.matchMedia('(max-width: 760px)').matches; };
  wrap.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.closest && (t.closest('button') || t.closest('.side') || t.closest('.dock'))) return;
    /* phone: a tap only brings the dock up - it never stops or pauses the audio.
       stopping is the dock's stop control; stepping is a double tap. */
    if (phoneViewport()) { wake(); return; }
    if (playerEl.classList.contains('idle')) { wake(); return; }
    togglePlay();
  });

  /* ---- fullscreen ----------------------------------------------------------
     Opened on its own the page goes fullscreen itself. Inside the hub this page lives
     in an iframe with a fixed height, so fullscreening anything inside it only fills
     the iframe; the frame itself has to be the fullscreen element. So the request goes
     up to the hub, which fullscreens the frame and tells us the state back. Either way
     the layout hangs off html.fs rather than :fullscreen. */
  var embedded = window.self !== window.top;
  var rootEl = document.documentElement;
  function fsOn() { return rootEl.classList.contains('fs'); }
  function setFs(on) {
    rootEl.classList.toggle('fs', !!on);
    requestAnimationFrame(function () { fit(); });
    setTimeout(fit, 60);
    setTimeout(fit, 240);
  }
  function exitFs() {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
  function toggleFull() {
    if (fsOn()) {
      if (document.fullscreenElement || document.webkitFullscreenElement) exitFs();
      else if (embedded) { parent.postMessage({ dm: 'fs-exit' }, '*'); setFs(false); }
      else setFs(false);
      return;
    }
    /* the request comes from this document's root: when the lecture is embedded, the browser
       promotes the hub's iframe to the fullscreen element, so the frame itself fills the screen */
    var fn = rootEl.requestFullscreen || rootEl.webkitRequestFullscreen;
    if (!fn) { setFs(true); return; }
    var p = fn.call(rootEl);
    if (p && p.catch) p.catch(function () {
      if (embedded) parent.postMessage({ dm: 'fs-request' }, '*');
      else setFs(true);
    });
  }
  document.addEventListener('fullscreenchange', function () {
    var on = !!(document.fullscreenElement || document.webkitFullscreenElement);
    setFs(on);
    if (embedded) parent.postMessage({ dm: 'fs-state', on: on }, '*');
  });
  /* ---- height report ------------------------------------------------------
     The tab sizes its frame from this document. Measuring the document is a trap: the
     document is laid out inside the frame, so a measurement feeds the next frame size and
     the frame doubles on every pass. So the height is COMPUTED from the design and the
     width - the slide's aspect at the frame's width, plus the caption band - and posted as
     a number. Nothing here reads the frame's height. */
  var SLIDE_AR = 1.3333333;              /* 1600 x 1200 stage */
  var CAPTION_BAND = 48;              /* caption line plus its margins */
  var CHROME = 14;                    /* panel padding and body margin */
  /* The tab owns the space this lecture may use. It publishes it as { dm: 'avail', h: px };
     it is the window's space, never anything measured from this document, so it cannot feed a
     loop. Until it arrives we fall back to the frame's own viewport, which can only ever make
     the answer smaller, never bigger. */
  var availH = 0;
  function stageHeight() {
    if (!availH) return 0;          /* the hub has not spoken: plain CSS runs the layout */
    var w = (wrap && wrap.clientWidth) || Math.max(0, (window.innerWidth || 0) - 12);
    if (!w) return 0;
    var capEl = document.querySelector('.caption');
    var cap = (capEl && capEl.offsetHeight) ? capEl.offsetHeight : CAPTION_BAND;
    var avail = availH;
    /* exactly the geometry lectures 1 and 7 use: min(64vh, 76vw), and on a phone the
       slide's own aspect at the width. avail is the hub's window space, never our layout. */
    /* the slide is the frame's width at its own aspect - the Data Mining tab's rule. The
       height of the window never enters, so this number cannot depend on the frame the hub
       sizes from it, and the frame can follow it up and down without a loop. */
    var ar = 0;
    try { ar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--slide-ar')) || 0; } catch (err) {}
    if (!(ar > 0.5 && ar < 4)) ar = SLIDE_AR;
    return Math.round(Math.max(120, w / ar));
  }
  function reportedHeight() {
    /* The height of the CONTENT, never of the frame it is drawn in. body carries
       min-height:100vh, so documentElement.scrollHeight equals the viewport whenever the
       content is shorter than the frame - and feeding that back to the hub made the frame
       and the report chase each other: the recap note appears under the player (only from
       R1 on), the document becomes taller than the frame, the hub grows the frame, the
       document now fits it, the report drops back to the player box, the hub shrinks it
       again, and on. Zeroing the two min-heights for the measurement leaves a number that
       depends on the content alone, so the hub can follow it once and stop. */
    var body = document.body, de = document.documentElement;
    if (!body) return 0;
    var bm = body.style.minHeight, hm = de.style.minHeight;
    body.style.minHeight = '0px';
    de.style.minHeight = '0px';
    var h = Math.ceil(body.getBoundingClientRect().height);
    body.style.minHeight = bm;
    de.style.minHeight = hm;
    return h > 120 ? h : 0;
  }
  function applyAvail(h) {
    var n = Math.round(Number(h));
    if (!isFinite(n) || n <= 0) return;      /* ignore anything that is not a real height */
    availH = n;
    rootEl.style.setProperty('--avail', availH + 'px');
    postHeight();
    requestAnimationFrame(fit);
  }
  var lastSent = 0;
  function postHeight() {
    if (!embedded) return;
    var h = reportedHeight();
    if (!h || Math.abs(h - lastSent) <= 1) return;
    lastSent = h;
    /* the hub listens for the Data Mining tab's message shape; dm stays for older shells */
    parent.postMessage({ type: 'dm-height', dm: 'height', h: h, w: Math.round(window.innerWidth || 0) }, '*');
  }
  window.addEventListener('load', postHeight);
  window.addEventListener('resize', postHeight);
  if (window.ResizeObserver) {
    try { new ResizeObserver(postHeight).observe(document.body); } catch (err) {}
  }

  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.dm === 'height-query') { postHeight(); return; }
    if (d.dm === 'avail') { applyAvail(d.h); return; }
    if (d.dm === 'fs-state') { fsAcked = true; setFs(!!d.on); }
    else if (d.dm === 'fs-exit' && (document.fullscreenElement || document.webkitFullscreenElement)) exitFs();
  });
  /* html.fs must never outlive the browser's own fullscreen state. In the hub the frame is the
     fullscreen element, so this document sees no fullscreenchange when the viewer leaves; if the
     hub's reply goes missing the class stays on and the page keeps the fullscreen layout. So every
     resize (which leaving fullscreen always causes) re-checks, and clears the class if nothing
     inside this document is fullscreen and the hub has not confirmed it either. */
  var fsAcked = false;
  window.addEventListener('resize', function () {
    if (!fsOn()) return;
    if (document.fullscreenElement || document.webkitFullscreenElement) { fsAcked = true; return; }
    fsAcked = false;
    if (embedded) parent.postMessage({ dm: 'fs-query' }, '*');
    setTimeout(function () {
      if (!fsAcked && !document.fullscreenElement && !document.webkitFullscreenElement) setFs(false);
    }, 350);
  });

  document.addEventListener('keydown', function (e) {
    var t = e.target;
    /* never steal a key from a field the viewer is typing in: answer boxes, inputs, anything editable */
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' ||
              t.isContentEditable || (t.getAttribute && t.getAttribute('role') === 'textbox'))) return;
    if (offerOpen()) {
      var k = (e.key || '').toLowerCase();
      if (k === 'y' || e.key === 'Y') { e.preventDefault(); takeOffer(); return; }
      if (k === 'n' || e.key === 'N' || e.key === 'Escape') { e.preventDefault(); skipOffer(); return; }
      if (e.key === 'Escape') { e.preventDefault(); skipOffer(); return; }
    }
    if (e.key === 'Escape' && BR) { e.preventDefault(); exitBranch(playing); return; }
    if (e.key === 'Escape' && side.classList.contains('open')) { closeSide(); return; }
    if (e.code === 'KeyM' || e.key === 'm' || e.key === 'M') { e.preventDefault(); openSide(); return; }
    if (e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space') { e.preventDefault(); togglePlay(); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); nextSeg(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevSeg(); return; }
    if (e.code === 'KeyD' || e.key === 'd' || e.key === 'D') { e.preventDefault(); setSpeed(speed + KEY_STEP); return; }
    if (e.code === 'KeyS' || e.key === 's' || e.key === 'S') { e.preventDefault(); setSpeed(speed - KEY_STEP); return; }
    if (e.code === 'KeyF' || e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFull(); return; }
    if (e.code === 'KeyG' || e.key === 'g' || e.key === 'G') { e.preventDefault(); setDebug(!debug); return; }
  });

  function fromHash() {
    var m = /^#p(\d+)(?:\/(\d+))?(\/debug)?$/.exec(location.hash || '');
    if (!m) return false;
    var idx = M.slides.findIndex(function (s) { return s.page === Number(m[1]); });
    if (idx < 0) return false;
    loadSlide(idx, m[2] ? Number(m[2]) : 0);
    setDebug(!!m[3]);
    return true;
  }
  window.addEventListener('hashchange', function () { stopAudio(); fromHash(); });
  window.__ch1 = {
    go: function (page, i) {
      var idx = M.slides.findIndex(function (s) { return s.page === Number(page); });
      if (idx >= 0) loadSlide(idx, i || 0);
    },
    debug: setDebug,
    speed: setSpeed,
    offer: function (id) {
      var bs = M.branches || {};
      if (!bs[id]) return false;
      for (var i = 0; i < M.slides.length; i++)
        for (var j = 0; j < M.slides[i].segments.length; j++)
          if (M.slides[i].segments[j].id === bs[id].afterSegment) {
            si = i; gi = j; applyState(); openOffer({ id: id, b: bs[id] }, j); return true;
          }
      return false;
    },
    take: function () { takeOffer(); },
    skip: function () { skipOffer(); },
    back: function () { exitBranch(playing); },
    bgo: function (i) { if (BR) { gi = Math.max(0, Math.min(BR.slide.segments.length - 1, i)); applyState(); if (playing) playSeg(); } },
    state: function () { return { si: si, gi: gi, branch: BR ? BR.id : null, offer: offerOpen(), playing: playing }; }
  };

  fit();
  window.addEventListener('resize', function () { fit(); drawMark(); drawCellPanel(); });
  /* a phone's viewport changes without a window resize: the address bar sliding away,
     the page being zoomed, an embedded frame being resized. Refit on all of them. */
  var fitQueued = false;
  if (window.ResizeObserver) { try { new ResizeObserver(function () {
      if (fitQueued) return; fitQueued = true;
      requestAnimationFrame(function () { fitQueued = false; fit(); });
    }).observe(wrap); } catch (e) {} }
  if (window.visualViewport) { window.visualViewport.addEventListener('resize', function () { fit(); }); }
  window.addEventListener('orientationchange', function () { fit(); setTimeout(fit, 300); });
  window.addEventListener('load', fit);
  setSpeed(speed);
  if (!fromHash()) loadSlide(0, 0);
  syncSide();
})();

/* ---- phone: double-tap the right half of the slide to step forward, left half to step back ---- */
(function phoneDoubleTapStep() {
  var sw = document.querySelector('.stagewrap');
  if (!sw) return;
  var NOSTEP = '.dock, .side, .topbtn, .cbtn, .speed, button, a, input, .sbar';
  function isPhone() { return window.matchMedia('(max-width: 760px)').matches; }
  var down = null, last = null;
  function blocked(e) { return e.target.closest && e.target.closest(NOSTEP); }
  sw.addEventListener('pointerdown', function (e) {
    if (!isPhone() || blocked(e)) { down = null; return; }
    down = { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId };
  }, true);
  sw.addEventListener('pointercancel', function () { down = null; }, true);
  sw.addEventListener('pointerup', function (e) {
    var d = down; down = null;
    if (!isPhone() || !d || e.pointerId !== d.id || blocked(e)) return;
    if (Math.abs(e.clientX - d.x) > 12 || Math.abs(e.clientY - d.y) > 12) { last = null; return; }
    if (Date.now() - d.t > 600) { last = null; return; }
    var r = sw.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right) return;
    var now = Date.now();
    if (last && now - last.t <= 350 && Math.abs(e.clientX - last.x) <= 40 && Math.abs(e.clientY - last.y) <= 40) {
      last = null;
      var btn = document.getElementById(e.clientX > r.left + r.width / 2 ? 'next' : 'prev');
      if (btn && !btn.disabled) btn.click();
    } else {
      last = { t: now, x: e.clientX, y: e.clientY };
    }
  }, true);
})();
