/* Offline saving for the riwaq video pages.
   Saves a chapter video into this browser's Cache storage, lists what is saved,
   and lets the reader delete it again. The service worker (sw.js) serves the
   saved copy back with Range support so seeking still works with no network. */
(function () {
    'use strict';

    var MEDIA = 'riwaq-media-v1';
    var SHELL = 'riwaq-shell-v2';
    var META_KEY = 'riwaqSaved';
    var MB = 1000 * 1000;
    var listeners = [];

    var scriptEl = document.currentScript;

    function readMeta() {
        try {
            return JSON.parse(localStorage.getItem(META_KEY) || '{}') || {};
        } catch (err) {
            return {};
        }
    }

    function writeMeta(all) {
        try {
            localStorage.setItem(META_KEY, JSON.stringify(all));
        } catch (err) {}
    }

    function setMeta(url, meta) {
        var all = readMeta();
        all[url] = meta;
        writeMeta(all);
    }

    function delMeta(url) {
        var all = readMeta();
        delete all[url];
        writeMeta(all);
    }

    function absUrl(src) {
        return new URL(src, location.href).href;
    }

    function fmtMB(bytes) {
        return (bytes / MB).toFixed(1);
    }

    function fmtSize(bytes) {
        if (!bytes) return '';
        if (bytes >= 1000 * MB) return (bytes / (1000 * MB)).toFixed(2) + ' جيجا';
        return fmtMB(bytes) + ' ميجا';
    }

    function openMedia() {
        return window.caches.open(MEDIA);
    }

    function cached(url) {
        if (!window.caches) return Promise.resolve(false);
        return openMedia().then(function (cache) {
            return cache.match(url, { ignoreVary: true });
        }).then(function (hit) {
            return !!hit;
        }).catch(function () {
            return false;
        });
    }

    function cachePoster(poster, base) {
        if (!poster) return Promise.resolve();
        var url = resolveUrl(poster, base || location.href);
        return window.caches.open(SHELL).then(function (cache) {
            return fetch(url).then(function (res) {
                if (res && res.ok) return cache.put(url, res.clone());
                return null;
            });
        }).catch(function () {
            return null;
        });
    }

    function notify() {
        listeners.forEach(function (fn) {
            try {
                fn();
            } catch (err) {}
        });
    }

    function onChange(fn) {
        listeners.push(fn);
    }

    function list() {
        var all = readMeta();
        return Object.keys(all).map(function (key) {
            var item = all[key];
            item.url = key;
            return item;
        }).sort(function (a, b) {
            return (b.savedAt || 0) - (a.savedAt || 0);
        });
    }

    function total() {
        return list().reduce(function (sum, item) {
            return sum + (item.size || 0);
        }, 0);
    }

    function save(url, meta, onProgress) {
        var key = absUrl(url);
        return fetch(key, { cache: 'no-store' }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            var length = Number(res.headers.get('content-length')) || meta.size || 0;
            if (!res.body || !res.body.getReader) {
                return res.blob().then(function (blob) {
                    return { blob: blob, length: blob.size };
                });
            }
            var reader = res.body.getReader();
            var chunks = [];
            var got = 0;
            function pump() {
                return reader.read().then(function (step) {
                    if (step.done) {
                        return { blob: new Blob(chunks, { type: 'video/mp4' }), length: got };
                    }
                    chunks.push(step.value);
                    got += step.value.length;
                    if (onProgress) onProgress(got, length);
                    return pump();
                });
            }
            return pump();
        }).then(function (result) {
            return openMedia().then(function (cache) {
                var response = new Response(result.blob, {
                    status: 200,
                    headers: {
                        'Content-Type': 'video/mp4',
                        'Content-Length': String(result.blob.size),
                        'Accept-Ranges': 'bytes'
                    }
                });
                return cache.put(key, response).then(function () {
                    var record = {
                        title: meta.title || '',
                        page: meta.page || '',
                        chapter: meta.chapter || '',
                        poster: meta.poster || '',
                        href: meta.href || '',
                        size: result.blob.size,
                        savedAt: Date.now()
                    };
                    setMeta(key, record);
                    notify();
                    return cachePoster(record.poster, record.href).then(function () {
                        return record;
                    });
                });
            });
        });
    }

    function remove(url) {
        var key = absUrl(url);
        return openMedia().then(function (cache) {
            return cache.delete(key, { ignoreVary: true });
        }).then(function () {
            delMeta(key);
            notify();
        });
    }

    function reconcile() {
        var all = readMeta();
        var keys = Object.keys(all);
        if (!keys.length || !window.caches) return Promise.resolve();
        return Promise.all(keys.map(function (key) {
            return cached(key).then(function (there) {
                if (!there) delMeta(key);
            });
        })).then(notify);
    }

    var api = {
        fmtMB: fmtMB,
        fmtSize: fmtSize,
        absUrl: absUrl,
        list: list,
        total: total,
        save: save,
        remove: remove,
        isSaved: function (url) {
            return cached(absUrl(url));
        },
        onChange: onChange,
        ready: null
    };
    window.RiwaqOffline = api;

    /* Service worker: sw.js sits at the site root so its scope is the whole site. */
    if ('serviceWorker' in navigator && window.isSecureContext) {
        var base = scriptEl ? scriptEl.src : location.href;
        var swUrl = new URL('sw.js', base);
        api.ready = navigator.serviceWorker.register(swUrl.pathname, {
            scope: new URL('./', swUrl).pathname
        }).catch(function () {
            return null;
        });
        if (navigator.storage && navigator.storage.persist) {
            navigator.storage.persist().catch(function () {});
        }
    } else {
        api.ready = Promise.resolve(null);
    }

    reconcile();

    /* ---------- player controls ---------- */

    function svgIcon(name, size) {
        var paths = {
            download: 'M12 3v10l4-4 1.4 1.4L12 16 6.6 10.4 8 9l4 4V3zM5 18h14v2H5z',
            cloud: 'M7 19a4.6 4.6 0 0 1-.7-9.1 6.3 6.3 0 0 1 12-1 4.55 4.55 0 0 1-.6 10.1H7z',
            check: 'M9.6 16.6 4.8 11.8l1.4-1.4 3.4 3.4 7.6-7.6L18.6 7.6z',
            dots: 'M12 5.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zm0 5.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zm0 5.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z',
            trash: 'M9 3h6l1 2h4v2H4V5h4l1-2zM6 8h12l-1 12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 8zm3 3v7h2v-7H9zm4 0v7h2v-7h-2z',
            list: 'M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z'
        };
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', size || 20);
        svg.setAttribute('height', size || 20);
        svg.setAttribute('fill', 'currentColor');
        svg.setAttribute('aria-hidden', 'true');
        var d = paths[name] || '';
        (Array.isArray(d) ? d : [d]).forEach(function (shape) {
            var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('d', shape);
            svg.appendChild(path);
        });
        return svg;
    }

    function resolveUrl(u, base) {
        if (!u) return '';
        try {
            return new URL(u, new URL(base || '/', location.origin)).href;
        } catch (e) {
            return u;
        }
    }

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function confirmDialog(title, body, confirmLabel) {
        return new Promise(function (resolve) {
            var back = el('div', 'dialog-back');
            var box = el('div', 'dialog');
            box.setAttribute('role', 'dialog');
            box.setAttribute('aria-modal', 'true');
            var h = el('h2', null, title);
            var p = el('p', null, body);
            var row = el('div', 'row');
            var cancel = el('button', 'cancel', 'إلغاء');
            var confirm = el('button', 'confirm', confirmLabel || 'حذف');
            cancel.type = 'button';
            confirm.type = 'button';
            row.appendChild(cancel);
            row.appendChild(confirm);
            box.appendChild(h);
            box.appendChild(p);
            box.appendChild(row);
            back.appendChild(box);
            document.body.appendChild(back);

            function close(answer) {
                document.removeEventListener('keydown', onKey);
                back.remove();
                resolve(answer);
            }
            function onKey(ev) {
                if (ev.key === 'Escape') close(false);
            }
            cancel.addEventListener('click', function () {
                close(false);
            });
            confirm.addEventListener('click', function () {
                close(true);
            });
            back.addEventListener('click', function (ev) {
                if (ev.target === back) close(false);
            });
            document.addEventListener('keydown', onKey);
            confirm.focus();
        });
    }

    function buildCard(kind, iconName, title, desc) {
        var card = el('section', 'savecard');
        card.setAttribute('data-kind', kind);
        var top = el('div', 'sc-top');
        var ico = el('span', 'sc-ico');
        ico.appendChild(svgIcon(iconName, 18));
        var txt = el('div', 'sc-txt');
        txt.appendChild(el('h3', null, title));
        txt.appendChild(el('p', 'sc-desc', desc));
        top.appendChild(ico);
        top.appendChild(txt);

        var foot = el('div', 'sc-foot');
        var btn = el('button', 'sc-btn');
        btn.type = 'button';
        var note = el('span', 'sc-note');
        foot.appendChild(btn);
        foot.appendChild(note);

        var bar = el('div', 'sc-bar');
        var fill = el('i');
        bar.appendChild(fill);

        card.appendChild(top);
        card.appendChild(foot);
        card.appendChild(bar);
        return { root: card, btn: btn, note: note, bar: bar, fill: fill };
    }

    var FILES_KEY = 'riwaqFiles';

    function readFiles() {
        try {
            return JSON.parse(localStorage.getItem(FILES_KEY) || '{}') || {};
        } catch (err) {
            return {};
        }
    }

    function markFile(key, info) {
        var all = readFiles();
        all[key] = info;
        try {
            localStorage.setItem(FILES_KEY, JSON.stringify(all));
        } catch (err) {}
    }

    function wirePlayer(detail) {
        var chapter = detail.chapter;
        var row = detail.saveRow;
        if (!row || !chapter || !chapter.src) return;

        var key = absUrl(chapter.src);
        var word = (window.PAGE && window.PAGE.tabWord) || 'الفصل';
        var name = chapter.label || (word + ' ' + chapter.n);
        var bytes = chapter.bytes || Math.round((chapter.mb || 0) * MB);
        var sizeText = bytes ? api.fmtSize(bytes) : '';
        var fileName = chapter.file || (chapter.src.split('/').pop() || ('video-' + chapter.n + '.mp4'));

        var fileCard = buildCard(
            'file',
            'download',
            'تحميل الملف على الجهاز',
            'ينزل الفيديو كملف في الموبايل، تفتحه في أي وقت من تطبيق الملفات أو مشغل الفيديو.'
        );
        var offCard = buildCard(
            'offline',
            'cloud',
            'حفظ للمشاهدة بدون إنترنت',
            'يفضل جوه المتصفح، وبيتشغل من الصفحة نفسها لما يكون مفيش نت.'
        );
        row.appendChild(fileCard.root);
        row.appendChild(offCard.root);

        var fileState = { mode: 'idle', pct: 0 };
        var offState = { mode: 'idle', pct: 0, size: 0 };

        function paintFile() {
            fileCard.btn.disabled = fileState.mode === 'busy';
            fileCard.root.classList.toggle('saved', fileState.mode === 'done');
            fileCard.note.className = 'sc-note';
            if (fileState.mode === 'busy') {
                fileCard.btn.textContent = 'جاري التحميل ' + fileState.pct + '%';
                fileCard.bar.classList.add('on');
                fileCard.fill.style.width = fileState.pct + '%';
                fileCard.note.textContent = '';
            } else if (fileState.mode === 'done') {
                fileCard.btn.textContent = 'تحميل تاني';
                fileCard.bar.classList.add('on');
                fileCard.fill.style.width = '100%';
                fileCard.note.className = 'sc-note done';
                fileCard.note.textContent = 'تم التحميل ✓';
            } else {
                fileCard.btn.textContent = sizeText ? 'تحميل · ' + sizeText : 'تحميل';
                fileCard.bar.classList.remove('on');
                fileCard.fill.style.width = '0';
                fileCard.note.textContent = fileState.error || '';
            }
        }

        function paintOff() {
            offCard.btn.disabled = offState.mode === 'busy';
            offCard.btn.classList.toggle('danger', offState.mode === 'saved');
            offCard.root.classList.toggle('saved', offState.mode === 'saved');
            offCard.note.className = 'sc-note';
            if (offState.mode === 'busy') {
                offCard.btn.textContent = 'جاري الحفظ ' + offState.pct + '%';
                offCard.bar.classList.add('on');
                offCard.fill.style.width = offState.pct + '%';
                offCard.note.textContent = '';
            } else if (offState.mode === 'saved') {
                offCard.btn.textContent = 'حذف';
                offCard.bar.classList.add('on');
                offCard.fill.style.width = '100%';
                offCard.note.className = 'sc-note done';
                offCard.note.textContent = 'محفوظ في المتصفح · ' + api.fmtSize(offState.size || bytes);
            } else {
                offCard.btn.textContent = sizeText ? 'حفظ · ' + sizeText : 'حفظ';
                offCard.bar.classList.remove('on');
                offCard.fill.style.width = '0';
                offCard.note.textContent = offState.error || '';
            }
        }

        function refresh() {
            return api.isSaved(key).then(function (there) {
                var found = null;
                api.list().forEach(function (item) {
                    if (item.url === key) found = item;
                });
                offState.mode = there ? 'saved' : 'idle';
                offState.size = found ? found.size : 0;
                paintOff();
            });
        }

        /* 1. the file itself, downloaded onto the device */
        function startDownload() {
            if (fileState.mode === 'busy') return;
            fileState.mode = 'busy';
            fileState.pct = 0;
            fileState.error = '';
            paintFile();
            fetch(key, { cache: 'no-store' }).then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                var length = Number(res.headers.get('content-length')) || bytes || 0;
                if (!res.body || !res.body.getReader) {
                    return res.blob();
                }
                var reader = res.body.getReader();
                var chunks = [];
                var got = 0;
                function pump() {
                    return reader.read().then(function (step) {
                        if (step.done) return new Blob(chunks, { type: 'video/mp4' });
                        chunks.push(step.value);
                        got += step.value.length;
                        if (length) {
                            fileState.pct = Math.min(99, Math.round((got / length) * 100));
                            paintFile();
                        }
                        return pump();
                    });
                }
                return pump();
            }).then(function (blob) {
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = fileName;
                a.rel = 'noopener';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(function () {
                    URL.revokeObjectURL(url);
                }, 60000);
                markFile(key, { size: blob.size, at: Date.now() });
                fileState.mode = 'done';
                fileState.pct = 100;
                paintFile();
            }).catch(function () {
                fileState.mode = 'idle';
                fileState.error = 'التحميل ما كمّلش. جرّب تاني.';
                paintFile();
            });
        }

        /* 2. a copy inside this browser, played by the service worker with no network */
        function startSave() {
            if (offState.mode === 'busy') return;
            offState.mode = 'busy';
            offState.pct = 0;
            offState.error = '';
            paintOff();
            var meta = {
                title: (window.PAGE && window.PAGE.source ? window.PAGE.source + ' · ' : '') + name,
                page: window.PAGE && window.PAGE.source ? window.PAGE.source : '',
                chapter: name,
                poster: chapter.poster || '',
                href: location.pathname,
                size: bytes
            };
            api.save(key, meta, function (got, length) {
                var pct = length ? Math.min(99, Math.round((got / length) * 100)) : 0;
                offState.pct = pct;
                paintOff();
            }).then(function (record) {
                offState.mode = 'saved';
                offState.size = record.size;
                paintOff();
            }).catch(function (err) {
                offState.mode = 'idle';
                offState.error = String(err && err.name === 'QuotaExceededError')
                    ? 'مساحة المتصفح مش كافية.'
                    : 'الحفظ ما كمّلش. جرّب تاني.';
                paintOff();
                confirmDialog(
                    'الحفظ ما كمّلش',
                    'مساحة المتصفح على الجهاز مش كافية للفيديو ده. امسح فيديو محفوظ من المحتوى الذي تم تنزيله وجرّب تاني.',
                    'تمام'
                );
            });
        }

        function askDelete(url, chap) {
            confirmDialog(
                'تحذف النسخة المحفوظة؟',
                'الفيديو هيتشال من المتصفح، ومش هيشتغل من غير إنترنت لحد ما تحفظه تاني. الملف اللي حمّلته على جهازك مش هيتأثر.',
                'حذف'
            ).then(function (yes) {
                if (!yes) return;
                api.remove(url).then(function () {
                    offState.mode = 'idle';
                    offState.size = 0;
                    paintOff();
                });
            });
        }

        fileCard.btn.addEventListener('click', startDownload);
        offCard.btn.addEventListener('click', function () {
            if (offState.mode === 'saved') askDelete(key, chapter);
            else if (offState.mode === 'idle') startSave();
        });

        if (readFiles()[key]) fileState.mode = 'done';
        paintFile();
        api.onChange(refresh);
        refresh();
    }

    document.addEventListener('riwaq:chapter', function (ev) {
        wirePlayer(ev.detail || {});
    });

    /* ---------- downloads page ---------- */

    function mountDownloads(root) {
        var summary = root.querySelector('[data-summary]');
        var listEl = root.querySelector('[data-list]');
        var emptyEl = root.querySelector('[data-empty]');

        var offlineNote = el('p', 'dl-offline', 'مفيش اتصال بالإنترنت · دي الفيديوهات المحفوظة في المتصفح، وبتشتغل من هنا.');
        offlineNote.hidden = navigator.onLine !== false;
        var anchor = root.querySelector('.lede') || root.querySelector('[data-summary]');
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(offlineNote, anchor.nextSibling);
        window.addEventListener('online', function () { offlineNote.hidden = true; });
        window.addEventListener('offline', function () { offlineNote.hidden = false; });

        function render() {
            var items = api.list();
            var bytes = api.total();
            if (summary) {
                summary.textContent = items.length
                    ? items.length + ' فيديو محفوظ · ' + api.fmtSize(bytes)
                    : '';
            }
            if (emptyEl) emptyEl.hidden = items.length > 0;
            if (!listEl) return;
            listEl.innerHTML = '';
            items.forEach(function (item) {
                var card = el('article', 'dl-item');
                var top = el('div', 'top');
                if (item.poster) {
                    var img = document.createElement('img');
                    img.src = resolveUrl(item.poster, item.href || '/');
                    img.alt = '';
                    img.loading = 'lazy';
                    img.className = 'thumb';
                    top.appendChild(img);
                }
                var meta = el('div', 'meta');
                var b = el('b', null, item.chapter || item.title || 'فيديو');
                var sub = el('i', null, item.page || '');
                var sizeLine = el('span', 'sz');
                var nums = el('span', 'nums', api.fmtSize(item.size));
                sizeLine.appendChild(nums);
                meta.appendChild(b);
                if (item.page) meta.appendChild(sub);
                meta.appendChild(sizeLine);
                top.appendChild(meta);

                var acts = el('div', 'acts');

                var play = el('button', 'play');
                play.type = 'button';
                play.textContent = 'تشغيل';
                acts.appendChild(play);

                var menu = el('button', 'toolbtn menu dark');
                menu.type = 'button';
                menu.setAttribute('aria-label', 'خيارات');
                menu.appendChild(svgIcon('dots', 18));
                acts.appendChild(menu);
                top.appendChild(acts);

                var pop = el('div', 'dlmenu');
                card.appendChild(pop);

                menu.addEventListener('click', function (ev) {
                    ev.stopPropagation();
                    var open = pop.classList.contains('open');
                    document.querySelectorAll('.dlmenu.open').forEach(function (m) {
                        m.classList.remove('open');
                        m.innerHTML = '';
                    });
                    if (open) return;
                    pop.innerHTML = '';
                    var del = el('button', 'danger');
                    del.type = 'button';
                    del.appendChild(svgIcon('trash', 18));
                    del.appendChild(document.createTextNode('حذف'));
                    del.addEventListener('click', function () {
                        pop.classList.remove('open');
                        pop.innerHTML = '';
                        confirmDialog(
                            'تحذف النسخة المحفوظة؟',
                            (item.title || item.chapter || 'الفيديو') + ' هيتشال من المتصفح، ومش هيشتغل من غير إنترنت لحد ما تحفظه تاني. الملف اللي حمّلته على جهازك مش هيتأثر.',
                            'حذف'
                        ).then(function (yes) {
                            if (!yes) return;
                            api.remove(item.url).then(render);
                        });
                    });
                    pop.appendChild(del);
                    if (item.href) {
                        var link = el('a');
                        link.href = item.href;
                        link.appendChild(svgIcon('list', 18));
                        link.appendChild(document.createTextNode('افتح الفصل'));
                        pop.appendChild(link);
                    }
                    pop.classList.add('open');
                });

                var stage = el('div', 'dl-stage');
                card.appendChild(top);
                card.appendChild(stage);
                listEl.appendChild(card);

                var player = null;
                play.addEventListener('click', function () {
                    if (player) {
                        if (player.paused) player.play();
                        else player.pause();
                        return;
                    }
                    player = document.createElement('video');
                    player.controls = true;
                    player.playsInline = true;
                    player.setAttribute('playsinline', '');
                    player.preload = 'metadata';
                    player.poster = item.poster ? resolveUrl(item.poster, item.href || '/') : '';
                    player.src = item.url;
                    stage.appendChild(player);
                    stage.classList.add('open');
                    play.textContent = 'إيقاف';
                    player.addEventListener('play', function () { play.textContent = 'إيقاف'; });
                    player.addEventListener('pause', function () { play.textContent = 'تشغيل'; });
                    player.play().catch(function () {});
                });

            });
        }

        document.addEventListener('click', function () {
            document.querySelectorAll('.dlmenu.open').forEach(function (m) {
                m.classList.remove('open');
                m.innerHTML = '';
            });
        });

        api.onChange(render);
        render();
    }

    window.RiwaqDownloads = mountDownloads;
})();
