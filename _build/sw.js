/* Service worker for the riwaq site.
   - keeps the downloaded videos in Cache storage and serves them back with Range
     support, so the player can seek with no network at all
   - keeps a copy of the pages the reader has visited, and falls back to
     downloads.html when a page is opened offline and is not cached */
var MEDIA = 'riwaq-media-v1';
var SHELL = 'riwaq-shell-v2';
var FALLBACK = 'downloads.html';

var PRECACHE = ['./downloads.html', './offline.js', './fonts/aref-ruqaa-400.woff2'];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(SHELL).then(function (cache) {
            return Promise.all(PRECACHE.map(function (path) {
                return cache.add(new Request(path, { cache: 'reload' })).catch(function () {});
            }));
        }).then(function () {
            return self.skipWaiting();
        })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (names) {
            return Promise.all(names.map(function (name) {
                if (name !== MEDIA && name !== SHELL && name.indexOf('dm-offline-') !== 0) return caches.delete(name);
                return null;
            }));
        }).then(function () {
            return self.clients.claim();
        })
    );
});

function isVideo(url) {
    return /\.mp4$/i.test(url.pathname);
}

function rangeResponse(blob, rangeHeader) {
    var size = blob.size;
    if (!rangeHeader) {
        return new Response(blob, {
            status: 200,
            headers: {
                'Content-Type': 'video/mp4',
                'Content-Length': String(size),
                'Accept-Ranges': 'bytes'
            }
        });
    }
    var match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    var suffix = !!(match && !match[1] && match[2]);
    var start = match && match[1] ? parseInt(match[1], 10) : (suffix ? Math.max(0, size - parseInt(match[2], 10)) : 0);
    var end = match && match[2] && !suffix ? parseInt(match[2], 10) : size - 1;
    if (!match || isNaN(start) || start >= size) {
        return new Response(null, {
            status: 416,
            headers: { 'Content-Range': 'bytes */' + size }
        });
    }
    if (isNaN(end) || end >= size) end = size - 1;
    if (end < start) end = size - 1;
    var slice = blob.slice(start, end + 1, 'video/mp4');
    return new Response(slice, {
        status: 206,
        statusText: 'Partial Content',
        headers: {
            'Content-Type': 'video/mp4',
            'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
            'Content-Length': String(end - start + 1),
            'Accept-Ranges': 'bytes'
        }
    });
}

function mediaResponse(request) {
    return caches.open(MEDIA).then(function (cache) {
        return cache.match(request.url, { ignoreVary: true }).then(function (hit) {
            if (!hit) return fetch(request);
            return hit.blob().then(function (blob) {
                return rangeResponse(blob, request.headers.get('range'));
            });
        });
    });
}

function offlinePage() {
    return caches.open(SHELL).then(function (cache) {
        return cache.match(new URL(FALLBACK, self.registration.scope).href, { ignoreSearch: true });
    }).then(function (page) {
        if (page) return page;
        return new Response(
            '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">' +
            '<title>مفيش اتصال</title>' +
            '<body style="font-family:Tahoma,Arial,sans-serif;padding:40px;text-align:center">' +
            '<h1>مفيش اتصال بالإنترنت</h1>' +
            '<p>افتح الصفحة تاني لما النت يرجع.</p></body></html>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
    });
}

function pageResponse(request) {
    /* network first; a failed or half-finished deploy falls back to the copy we
       already have, and with no connection we land on the list of saved videos */
    function fallback() {
        return caches.open(SHELL).then(function (cache) {
            return cache.match(request, { ignoreSearch: true });
        }).then(function (hit) {
            return hit || offlinePage();
        });
    }
    return fetch(request, { cache: 'no-store' }).then(function (response) {
        if (response && response.ok && response.type === 'basic') {
            var copy = response.clone();
            caches.open(SHELL).then(function (cache) {
                cache.put(request, copy).catch(function () {});
            });
            return response;
        }
        return fallback();
    }).catch(fallback);
}

function assetResponse(request) {
    return caches.open(SHELL).then(function (cache) {
        function cached() {
            return cache.match(request, { ignoreSearch: true }).then(function (hit) {
                if (hit) return hit;
                return new Response('', { status: 504, statusText: 'offline' });
            });
        }
        return fetch(request).then(function (response) {
            if (response && response.ok && response.type === 'basic') {
                var copy = response.clone();
                cache.put(request, copy).catch(function () {});
                return response;
            }
            /* a deploy in flight answers 404/503 for a moment: serve what we have */
            return cached();
        }).catch(cached);
    });
}

self.addEventListener('fetch', function (event) {
    var request = event.request;
    if (request.method !== 'GET') return;
    var url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    if (isVideo(url)) {
        event.respondWith(mediaResponse(request));
        return;
    }
    if (request.mode === 'navigate') {
        event.respondWith(pageResponse(request));
        return;
    }
    event.respondWith(assetResponse(request));
});
