/* The lecture's quiz. Data lives in quiz-data.js (generated from dm/quiz/questions.json),
   the markup is built here, so a rebuilt lecture page only needs the two script tags.
   Options are shuffled with a seed from the question id: the order is the same on every
   load, but the correct answer is no longer always the first option. */
(function () {
    var D = window.DM_QUIZ;
    if (!D || !D.questions || !D.questions.length) return;
    var lec = (location.pathname.match(/dm(\d+)\//) || [0, '0'])[1];
    if (!lec || lec === '0') return;
    var qs = D.questions.filter(function (q) { return String(q.lec) === String(lec); });
    if (!qs.length) return;

    function seedOf(id) {
        var h = 2166136261;
        for (var i = 0; i < id.length; i += 1) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); }
        return h >>> 0;
    }
    /* mulberry32, so the same id always gives the same order */
    function rng(seed) {
        return function () {
            seed = (seed + 0x6D2B79F5) >>> 0;
            var t = seed;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    /* Two-option questions are True/False: their order is the answer's own, never shuffled.
       Four-option questions: the correct option goes to a position that steps 0,1,2,3 with
       the question's place among the lecture's multiple-choice questions, so the key is
       spread evenly instead of always being the first; the distractors fill the rest in an
       order seeded from the question id, so the page looks the same on every load. */
    function order(q, mcqOrdinal) {
        var all = q.options.map(function (_, i) { return i; });
        if (q.options.length !== 4) return all;
        var rest = all.filter(function (i) { return i !== q.answer; });
        var r = rng(seedOf(String(q.id)));
        for (var i = rest.length - 1; i > 0; i -= 1) {
            var j = Math.floor(r() * (i + 1));
            var t = rest[i]; rest[i] = rest[j]; rest[j] = t;
        }
        var out = [];
        for (var k = 0, ri = 0; k < all.length; k += 1) {
            out.push(k === mcqOrdinal % all.length ? q.answer : rest[ri++]);
        }
        return out;
    }

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }

    var sec = el('section', 'dmq');
    sec.id = 'quiz';
    var h = el('h2', null, 'اختبر نفسك');
    var sub = el('p', 'dmq-sub', '١٢ سؤال على المحاضرة · اختار الإجابة وهقولك صح ولا غلط وليه');
    var score = el('p', 'dmq-score');
    var right = 0, answered = 0;
    function paint() {
        score.innerHTML = '';
        score.appendChild(document.createTextNode('جاوبت '));
        score.appendChild(el('b', null, String(answered)));
        score.appendChild(document.createTextNode(' من ' + qs.length + ' · صح '));
        score.appendChild(el('b', null, String(right)));
    }
    paint();
    sec.appendChild(h); sec.appendChild(sub); sec.appendChild(score);

    var mcqSeen = 0;
    qs.forEach(function (q, qi) {
        var card = el('div', 'q');
        var top = el('div', 'top');
        top.appendChild(el('span', 'n', 'سؤال ' + (qi + 1)));
        top.appendChild(el('span', 'tag', q.type === 'tf' ? 'صح / غلط' : 'اختيار من متعدد'));
        card.appendChild(top);
        card.appendChild(el('p', 'stem', q.stem));
        var idx = order(q, q.options.length === 4 ? mcqSeen++ : 0);
        var opts = idx.map(function (orig, pos) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'opt';
            b.appendChild(el('span', 'k', 'ABCD'[pos]));
            b.appendChild(el('span', 't', q.options[orig]));
            b.dataset.orig = String(orig);
            b.addEventListener('click', function () {
                if (card.classList.contains('done')) return;
                card.classList.add('done');
                answered += 1;
                var good = orig === q.answer;
                if (good) right += 1;
                opts.forEach(function (o) {
                    o.disabled = true;
                    if (Number(o.dataset.orig) === q.answer) { o.classList.add('ok'); o.querySelector('.k').textContent = '✓'; }
                });
                if (!good) { b.classList.add('bad'); b.querySelector('.k').textContent = '✗'; }
                var v = el('p', 'verdict ' + (good ? 'r' : 'w'), good ? 'إجابتك صح ✓' : 'إجابتك غلط ✗ — الصح ' + 'ABCD'[idx.indexOf(q.answer)] + ': ' + q.options[q.answer]);
                card.appendChild(v);
                paint();
            });
            return b;
        });
        opts.forEach(function (b) { card.appendChild(b); });
        card.appendChild(el('p', 'why', q.why || ''));
        sec.appendChild(card);
    });

    var rev = document.getElementById('revision');
    if (rev && rev.parentNode) rev.parentNode.insertBefore(sec, rev.nextSibling);
    else (document.querySelector('.wrap') || document.body).appendChild(sec);
})();
