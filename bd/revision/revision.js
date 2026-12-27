/* Revision questions section for a lecture page - the Data Mining one, unchanged.
   Needs window.REVISION_BANK = {lec, title, questions:[{id,slide,type,stem,options,answer,why}]}
   and a mount point: <section id="revision"></section> (a section is appended if missing).
   slide and why are optional: a bank without them renders the same card, without the
   slide chip and without the explanation line. */
(function () {
  'use strict';
  var B = window.REVISION_BANK;
  if (!B || !B.questions || !B.questions.length) return;
  /* the answers belong to this visit only: every load starts the questions clean, and any
     store an earlier build left behind is cleared so a returning visitor never sees it */
  var state = {};
  (function clearOld() {
    try {
      localStorage.removeItem('dm-rev-' + B.lec);
      localStorage.removeItem('dm-rev-' + B.lec + '-v2');
    } catch (e) {}
  })();
  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function save() { /* nothing is persisted any more: the state lives in memory for this visit */ }

  var wrap = el('div', 'rv-wrap');
  wrap.setAttribute('dir', 'rtl');
  var box = el('div', 'rv-in');
  wrap.appendChild(box);

  var head = el('div', 'rv-head');
  var hl = el('div');
  hl.appendChild(el('h2', null, 'أسئلة المراجعة'));
  /* the count is the score's job; saying it twice on one screen reads as a mistake */
  hl.appendChild(el('p', 'rv-sub', 'محاضرة ' + B.lec + (B.title ? ' · ' + B.title : '') +
    ' · اختار الإجابة وهقولك صح ولا غلط'));
  head.appendChild(hl);
  var sc = el('div', 'rv-score');
  sc.setAttribute('dir', 'ltr');
  var scN = el('b', null, '0');
  sc.appendChild(scN);
  sc.appendChild(document.createTextNode(' / ' + B.questions.length));
  head.appendChild(sc);
  box.appendChild(head);

  var bar = el('div', 'rv-bar');
  var fill = el('i');
  bar.appendChild(fill);
  box.appendChild(bar);

  var list = el('div', 'rv-list');
  box.appendChild(list);

  var foot = el('div', 'rv-foot');
  var tot = el('div', 'rv-total');
  foot.appendChild(tot);
  var again = el('button', 'rv-again', 'أعد الأسئلة');
  again.type = 'button';
  foot.appendChild(again);
  box.appendChild(foot);

  function card(q, n) {
    var c = el('div', 'rv-q');
    c.id = 'rv-' + q.id;
    var top = el('div', 'rv-top');
    top.appendChild(el('span', 'rv-n', 'سؤال ' + n));
    top.appendChild(el('span', 'rv-tag', q.type === 'tf' ? 'صح / غلط · True/False' : 'اختيار من متعدد · MCQ'));
    c.appendChild(top);
    var stem = el('p', 'rv-stem', q.stem);
    stem.setAttribute('dir', 'ltr');
    c.appendChild(stem);
    var opts = el('div', 'rv-opts');
    q.options.forEach(function (o, i) {
      var b = el('button', 'rv-opt');
      b.type = 'button';
      b.dataset.i = String(i);
      b.appendChild(el('span', 'rv-k', LETTERS[i]));
      var t = el('span', 'rv-t', o);
      t.setAttribute('dir', 'ltr');
      b.appendChild(t);
      b.addEventListener('click', function () { pick(q, c, i); });
      opts.appendChild(b);
    });
    c.appendChild(opts);
    var ex = el('div', 'rv-expl');
    var verdict = el('p', 'rv-verdict');
    ex.appendChild(verdict);
    /* a bank that carries no slide number or no explanation simply has none to show:
       the card, the options and the verdict are the same, the extras are only there
       when the data has them (the Data Mining banks always do) */
    if (q.slide != null) ex.appendChild(el('div', 'rv-chip', 'شريحة ' + q.slide));
    if (q.why) {
      var p = el('p', null, q.why);
      p.setAttribute('dir', 'rtl');
      ex.appendChild(p);
    }
    c.appendChild(ex);
    if (state[q.id] != null) paint(c, q, state[q.id]);
    return c;
  }

  function paint(c, q, chosen) {
    c.classList.add('rv-done');
    var right = chosen === q.answer;
    var tag = c.querySelector('.rv-tag');
    tag.className = 'rv-tag ' + (right ? 'rv-ok' : 'rv-bad');
    tag.textContent = right ? 'صح ✓' : 'غلط ✗';
    Array.prototype.forEach.call(c.querySelectorAll('.rv-opt'), function (b) {
      var i = +b.dataset.i;
      b.disabled = true;
      if (i === q.answer) { b.classList.add('rv-ok'); b.querySelector('.rv-k').textContent = '✓'; }
      else if (i === chosen) { b.classList.add('rv-bad'); b.querySelector('.rv-k').textContent = '✗'; }
    });
    var v = c.querySelector('.rv-verdict');
    if (v) {
      v.className = 'rv-verdict ' + (right ? 'rv-v-ok' : 'rv-v-bad');
      v.textContent = right
        ? 'إجابتك صح ✓'
        : 'إجابتك غلط ✗ — الصح ' + (LETTERS[q.answer] || '') + ': ' + (q.options[q.answer] || '');
      v.setAttribute('dir', 'rtl');
    }
  }

  function score() {
    var done = 0, right = 0;
    B.questions.forEach(function (q) {
      if (state[q.id] != null) { done++; if (state[q.id] === q.answer) right++; }
    });
    scN.textContent = String(right);
    fill.style.width = (done ? Math.round(done / B.questions.length * 100) : 0) + '%';
    tot.innerHTML = '';
    tot.appendChild(document.createTextNode('جاوبت ' + done + ' من ' + B.questions.length + ' · '));
    var b = el('b', null, String(right));
    tot.appendChild(b);
    tot.appendChild(document.createTextNode(' صح'));
  }

  function pick(q, c, i) {
    if (state[q.id] != null) return;
    state[q.id] = i;
    save();
    paint(c, q, i);
    score();
  }

  function render() {
    list.innerHTML = '';
    B.questions.forEach(function (q, i) { list.appendChild(card(q, i + 1)); });
    score();
  }

  again.addEventListener('click', function () {
    B.questions.forEach(function (q) { delete state[q.id]; });
    save();
    render();
  });

  function mount() {
    var host = document.getElementById('revision');
    if (!host) {
      host = document.createElement('section');
      host.id = 'revision';
      (document.querySelector('main') || document.body).appendChild(host);
    }
    host.innerHTML = '';
    host.appendChild(wrap);
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
