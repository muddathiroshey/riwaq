/* Offline saving for the riwaq video pages.
   Saves a chapter video into this browser's Cache storage, lists what is saved,
   and lets the reader delete it again. The service worker (sw.js) serves the
   saved copy back with Range support so seeking still works with no network. */
(function () {
    'use strict';

    var MEDIA = 'riwaq-media-v1';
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
                    return record;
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
        var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', paths[name] || '');
        svg.appendChild(path);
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

    function wirePlayer(detail) {
        var chapter = detail.chapter;
        var stage = detail.stage;
        var controls = detail.controls;
        if (!stage || !chapter || !chapter.src) return;
        var key = absUrl(chapter.src);

        var tools = el('div', 'stagetools');
        var saveBtn = el('button', 'toolbtn save');
        saveBtn.type = 'button';
        var menuBtn = el('button', 'toolbtn menu');
        menuBtn.type = 'button';
        menuBtn.setAttribute('aria-label', 'خيارات الفيديو');
        menuBtn.appendChild(svgIcon('dots', 20));
        tools.appendChild(saveBtn);
        tools.appendChild(menuBtn);
        stage.appendChild(tools);

        var menu = el('div', 'stagemenu');
        stage.appendChild(menu);
        var state = { saved: false, busy: false };

        function closeMenu() {
            menu.classList.remove('open');
            menu.innerHTML = '';
        }

        function openMenu() {
            menu.innerHTML = '';
            if (state.saved) {
                var del = el('button', 'danger');
                del.type = 'button';
                del.appendChild(svgIcon('trash', 18));
                del.appendChild(document.createTextNode('حذف'));
                del.addEventListener('click', function () {
                    closeMenu();
                    askDelete(key, chapter);
                });
                menu.appendChild(del);
            } else {
                var saveItem = el('button');
                saveItem.type = 'button';
                saveItem.appendChild(svgIcon('download', 18));
                saveItem.appendChild(document.createTextNode('حفظ بدون إنترنت'));
                saveItem.addEventListener('click', function () {
                    closeMenu();
                    startSave();
                });
                menu.appendChild(saveItem);
            }
            var link = el('a');
            link.href = new URL('downloads.html', scriptEl ? scriptEl.src : location.href).pathname;
            link.appendChild(svgIcon('list', 18));
            link.appendChild(document.createTextNode('المحتوى الذي تم تنزيله'));
            menu.appendChild(link);
            menu.classList.add('open');
        }

        menuBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (menu.classList.contains('open')) closeMenu();
            else openMenu();
        });

        document.addEventListener('click', function (ev) {
            if (menu.classList.contains('open') && !menu.contains(ev.target)) closeMenu();
        });

        function paint() {
            saveBtn.innerHTML = '';
            saveBtn.classList.remove('saved', 'downloading');
            saveBtn.disabled = state.busy;
            if (state.busy) {
                saveBtn.classList.add('downloading');
                saveBtn.appendChild(el('span', 'pct', state.pct || '0%'));
                saveBtn.setAttribute('aria-label', 'جاري الحفظ ' + (state.pct || ''));
            } else if (state.saved) {
                saveBtn.classList.add('saved');
                saveBtn.appendChild(svgIcon('check', 22));
                saveBtn.setAttribute('aria-label', 'محفوظ على الجهاز');
            } else {
                saveBtn.appendChild(svgIcon('download', 20));
                saveBtn.setAttribute('aria-label', 'حفظ للاستخدام بدون إنترنت');
            }
        }

        function refresh() {
            return api.isSaved(key).then(function (there) {
                state.saved = there;
                paint();
            });
        }

        function startSave() {
            if (state.busy || state.saved) return;
            state.busy = true;
            state.pct = '0%';
            paint();
            var word = (window.PAGE && window.PAGE.tabWord) || 'الفصل';
            var name = word + ' ' + chapter.n;
            var meta = {
                title: (window.PAGE && window.PAGE.source ? window.PAGE.source + ' · ' : '') + name,
                page: window.PAGE && window.PAGE.source ? window.PAGE.source : '',
                chapter: name,
                poster: chapter.poster || '',
                href: location.pathname,
                size: chapter.bytes || Math.round((chapter.mb || 0) * MB)
            };
            api.save(key, meta, function (got, length) {
                var pct = length ? Math.round((got / length) * 100) : 0;
                state.pct = pct + '%';
                paint();
            }).then(function () {
                state.busy = false;
                state.saved = true;
                paint();
            }).catch(function (err) {
                state.busy = false;
                paint();
                var msg = String(err && err.name === 'QuotaExceededError' ? 'المساحة على الجهاز مش كافية.' : 'مش قادر أحفظ الفيديو دلوقتي.');
                confirmDialog('الحفظ ما كمّلش', msg + ' جرّب تاني، ولو المشكلة فضلت امسح فيديو محفوظ من المحتوى الذي تم تنزيله.', 'تمام');
            });
        }

        function askDelete(url, chap) {
            confirmDialog(
                'تحذف الفيديو المحفوظ؟',
                'الفصل ' + chap.n + ' هيتشال من الجهاز. مش هيشتغل من غير إنترنت لحد ما تنزله تاني.',
                'حذف'
            ).then(function (yes) {
                if (!yes) return;
                api.remove(url).then(function () {
                    state.saved = false;
                    paint();
                });
            });
        }

        saveBtn.addEventListener('click', function () {
            if (state.saved) {
                openMenu();
            } else {
                startSave();
            }
        });

        api.onChange(refresh);
        refresh();

        /* Fade the corner tools together with the control bar. */
        if (controls) {
            var sync = function () {
                tools.classList.toggle('hidden', controls.classList.contains('idle'));
                if (controls.classList.contains('idle')) closeMenu();
            };
            new MutationObserver(sync).observe(controls, { attributes: true, attributeFilter: ['class'] });
            sync();
        }
    }

    document.addEventListener('riwaq:chapter', function (ev) {
        wirePlayer(ev.detail || {});
    });

    /* ---------- downloads page ---------- */

    function mountDownloads(root) {
        var summary = root.querySelector('[data-summary]');
        var listEl = root.querySelector('[data-list]');
        var emptyEl = root.querySelector('[data-empty]');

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
                            'تحذف الفيديو المحفوظ؟',
                            (item.title || item.chapter || 'الفيديو') + ' هيتشال من الجهاز. مش هيشتغل من غير إنترنت لحد ما تنزله تاني.',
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
