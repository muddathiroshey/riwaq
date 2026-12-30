(function () {
    var STEP = 10;
    var MB = 1000 * 1000;
    var SPEED_MIN = 1;
    var SPEED_MAX = 3;
    var SPEED_KEY_STEP = 0.1;
    var SPEED_UI_STEP = 0.25;

    function clampSpeed(value) {
        var v = Math.round(Number(value) * 100) / 100;
        if (!isFinite(v)) v = SPEED_MIN;
        return Math.min(SPEED_MAX, Math.max(SPEED_MIN, v));
    }

    function speedText(value) {
        return String(Math.round(value * 100) / 100) + '\u00d7';
    }

    function readSpeed() {
        try {
            var raw = window.sessionStorage.getItem('riwaqSpeed');
            if (raw !== null) return clampSpeed(parseFloat(raw));
        } catch (err) {}
        return SPEED_MIN;
    }

    function saveSpeed(value) {
        try {
            window.sessionStorage.setItem('riwaqSpeed', String(value));
        } catch (err) {}
    }

    var speed = readSpeed();
    var page = window.PAGE;
    var tabsEl = document.getElementById('tabs');
    var panelEl = document.getElementById('panel');
    var current = page.defaultChapter;
    var tabWord = page.tabWord || 'الفصل';
    function tabName(n) {
        return tabWord + ' ' + n;
    }
    function soonText(n) {
        var t = page.soonText || 'الفصل ' + n + ' لسه مش جاهز.';
        return t.replace('{n}', n);
    }

    function clock(seconds) {
        if (!isFinite(seconds) || seconds < 0) seconds = 0;
        var total = Math.floor(seconds);
        var h = Math.floor(total / 3600);
        var m = Math.floor((total % 3600) / 60);
        var s = total % 60;
        function two(v) {
            return String(v).padStart(2, '0');
        }
        return h > 0 ? h + ':' + two(m) + ':' + two(s) : m + ':' + two(s);
    }

    function mb(bytes) {
        return (bytes / MB).toFixed(1);
    }

    function icon(name, size) {
        var paths = {
            play: 'M8 5v14l11-7z',
            pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
            back: 'M12 4V1L7 6l5 5V8a5 5 0 1 1-5 5H4a8 8 0 1 0 8-9z',
            forward: 'M12 4V1l5 5-5 5V8a5 5 0 1 0 5 5h3a8 8 0 1 1-8-9z',
            expand: 'M4 9V4h5v2H6v3H4zm11-5h5v5h-2V6h-3V4zM4 15h2v3h3v2H4v-5zm14 0h2v5h-5v-2h3v-3z',
            shrink: 'M9 4v5H4V7h3V4h2zm6 0h2v3h3v2h-5V4zM4 15h5v5H7v-3H4v-2zm11 0h5v2h-3v3h-2v-5z',
            download: 'M12 3v10l4-4 1.4 1.4L12 16 6.6 10.4 8 9l4 4V3zM5 18h14v2H5z'
,
            minus: 'M5 11h14v2H5z',
            plus: 'M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z'
        };
        var s = size || 22;
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', String(s));
        svg.setAttribute('height', String(s));
        svg.setAttribute('aria-hidden', 'true');
        var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', 'currentColor');
        path.setAttribute('d', paths[name]);
        svg.appendChild(path);
        return svg;
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    var watchdogs = [];
    var activeSavers = [];

    function saveAll() {
        activeSavers.forEach(function (fn) {
            try {
                fn();
            } catch (err) {}
        });
    }

    window.addEventListener('pagehide', saveAll);
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') saveAll();
    });

    function renderTabs() {
        tabsEl.innerHTML = '';
        var selected = null;
        page.chapters.forEach(function (chapter) {
            var button = el('button', 'tab' + (chapter.src ? ' ready' : ''), tabName(chapter.n));
            button.type = 'button';
            button.setAttribute('role', 'tab');
            button.setAttribute('aria-selected', String(chapter.n === current));
            button.addEventListener('click', function () {
                current = chapter.n;
                renderTabs();
                renderPanel();
            });
            tabsEl.appendChild(button);
            if (chapter.n === current) selected = button;
        });
        if (selected && selected.scrollIntoView) {
            selected.scrollIntoView({ inline: 'center', block: 'nearest' });
        }
    }

    function renderPanel() {
        var chapter = page.chapters.filter(function (item) {
            return item.n === current;
        })[0];
        panelEl.innerHTML = '';
        document.onkeydown = null;
        watchdogs.forEach(function (id) {
            clearInterval(id);
        });
        watchdogs = [];
        activeSavers = [];

        if (!chapter) {
            panelEl.appendChild(el('p', 'empty', soonText('')));
            return;
        }

        var blocks = (chapter.slots && chapter.slots.length) ? chapter.slots : [chapter];
        var host = panelEl;
        var built = 0;
        if (blocks.length > 1) {
            host = el('div', 'videostack');
            panelEl.appendChild(host);
        }
        blocks.forEach(function (block) {
            if (!block || !block.src) return;
            var target = host;
            if (host !== panelEl) {
                target = el('div', 'vslot');
                host.appendChild(target);
            }
            buildBlock(block, target);
            built += 1;
        });
        if (!built) {
            panelEl.appendChild(el('p', 'empty', soonText(chapter.n)));
        }
    }

    function buildBlock(chapter, panelEl) {
        var player = el('div', 'player');
        var stage = el('div', 'stage');
        var video = document.createElement('video');
        video.poster = chapter.poster || '';
        video.preload = 'none';
        video.defaultPlaybackRate = speed;
        video.playbackRate = speed;
        video.playsInline = true;
        video.setAttribute('playsinline', '');
        stage.appendChild(video);

        var bigPlay = el('button', 'bigplay');
        bigPlay.type = 'button';
        bigPlay.setAttribute('aria-label', 'تشغيل الفيديو');
        bigPlay.appendChild(icon('play', 26));
        stage.appendChild(bigPlay);

        var controls = el('div', 'controls');
        var seek = document.createElement('input');
        seek.type = 'range';
        seek.className = 'seek';
        seek.min = '0';
        seek.step = '0.1';
        seek.value = '0';
        seek.max = '100';
        seek.disabled = true;
        seek.setAttribute('aria-label', 'التقدم في الفيديو');

        var row = el('div', 'buttons');
        var toggle = el('button', 'cbtn primary');
        toggle.type = 'button';
        toggle.setAttribute('aria-label', 'تشغيل');
        toggle.appendChild(icon('play'));

        var back = el('button', 'cbtn');
        back.type = 'button';
        back.title = 'رجوع 10 ثواني';
        back.setAttribute('aria-label', 'رجوع 10 ثواني');
        back.appendChild(icon('back'));
        back.appendChild(el('span', 'stepnum', '10'));

        var forward = el('button', 'cbtn');
        forward.type = 'button';
        forward.title = 'تقدم 10 ثواني';
        forward.setAttribute('aria-label', 'تقدم 10 ثواني');
        forward.appendChild(icon('forward'));
        forward.appendChild(el('span', 'stepnum', '10'));

        var time = el('span', 'time');
        var timeNow = el('b', '', '0:00');
        time.appendChild(timeNow);
        time.appendChild(document.createTextNode(' / ' + (chapter.durText || clock(chapter.dur))));

        var spacer = el('span', 'spacer');

        var full = el('button', 'cbtn');
        full.type = 'button';
        full.title = 'شاشة كاملة (F)';
        full.setAttribute('aria-label', 'شاشة كاملة');
        full.appendChild(icon('expand'));

        var speedLabel = el('span', 'speedlabel', 'السرعة');
        var speedBox = el('div', 'speedbox');
        var slower = el('button', 'cbtn sbtn');
        slower.type = 'button';
        slower.title = 'أبطأ (S)';
        slower.setAttribute('aria-label', 'أبطأ');
        slower.appendChild(icon('minus', 18));
        var speedVal = el('span', 'speedval');
        speedVal.setAttribute('aria-live', 'polite');
        speedVal.setAttribute('dir', 'ltr');
        var faster = el('button', 'cbtn sbtn');
        faster.type = 'button';
        faster.title = 'أسرع (D)';
        faster.setAttribute('aria-label', 'أسرع');
        faster.appendChild(icon('plus', 18));
        speedBox.appendChild(slower);
        speedBox.appendChild(speedVal);
        speedBox.appendChild(faster);

        row.appendChild(toggle);
        row.appendChild(back);
        row.appendChild(forward);
        row.appendChild(spacer);
        row.appendChild(speedLabel);
        row.appendChild(speedBox);
        row.appendChild(full);

        var seekRow = el('div', 'seekrow');
        seekRow.appendChild(seek);
        seekRow.appendChild(time);
        controls.appendChild(seekRow);
        controls.appendChild(row);

        player.appendChild(stage);
        player.appendChild(controls);

        var saveRow = el('div', 'saverow');

        panelEl.appendChild(player);
        if (chapter.title) {
            var cap = el('p', 'chtitle');
            var capAr = el('span', 'cap-ar', chapter.title);
            capAr.setAttribute('dir', 'rtl');
            cap.appendChild(capAr);
            if (chapter.titleEn) {
                var capSep = el('span', 'cap-sep', '·');
                capSep.setAttribute('dir', 'ltr');
                var capEn = el('span', 'cap-en', chapter.titleEn);
                capEn.setAttribute('dir', 'ltr');
                cap.appendChild(capSep);
                cap.appendChild(capEn);
            }
            panelEl.appendChild(cap);
        }
        panelEl.appendChild(saveRow);

        var playing = false;
        var started = false;
        var wantPlay = false;
        var resumeDone = false;

        /* ---- where he stopped: kept on this device, per video, across deploys ---- */
        var posKey = 'riwaqPos:' + absSrc(chapter.src);
        var savedAt = readPos(posKey);
        var lastTime = savedAt;
        var saveTick = 0;
        var noticeEl = null;
        var recoveries = 0;
        var recoverTimer = null;
        var progressAt = Date.now();

        function absSrc(src) {
            try {
                return new URL(src, location.href).href;
            } catch (err) {
                return src;
            }
        }

        function readPos(key) {
            try {
                var raw = window.localStorage.getItem(key);
                var value = raw === null ? 0 : parseFloat(raw);
                return isFinite(value) && value > 3 ? value : 0;
            } catch (err) {
                return 0;
            }
        }

        function writePos(value) {
            try {
                if (value > 3) window.localStorage.setItem(posKey, String(Math.floor(value)));
            } catch (err) {}
        }

        function clearPos() {
            try {
                window.localStorage.removeItem(posKey);
            } catch (err) {}
            savedAt = 0;
            lastTime = 0;
        }

        function showNotice(text, actionLabel, action) {
            if (!noticeEl) {
                noticeEl = el('div', 'resume');
                var span = el('span', 'resume-t');
                var btn = el('button', 'resume-b');
                btn.type = 'button';
                noticeEl.appendChild(span);
                noticeEl.appendChild(btn);
                noticeEl._text = span;
                noticeEl._btn = btn;
                player.parentNode.insertBefore(noticeEl, player.nextSibling);
            }
            noticeEl._text.textContent = text;
            noticeEl._btn.textContent = actionLabel;
            noticeEl._btn.onclick = action;
            noticeEl.hidden = false;
        }

        function hideNotice() {
            if (noticeEl) noticeEl.hidden = true;
        }

        function startOver() {
            try {
                video.currentTime = 0;
            } catch (err) {}
            timeNow.textContent = '0:00';
            seek.value = '0';
            lastTime = 0;
            clearPos();
            hideNotice();
        }

        function offerResume() {
            if (!savedAt) return;
            showNotice('هتكمل من ' + clock(savedAt), 'ابدأ من الأول', startOver);
        }

        function applyResume() {
            if (!savedAt) return;
            var dur = video.duration || chapter.dur || 0;
            if (dur && savedAt > dur - 10) {
                clearPos();
                return;
            }
            try {
                video.currentTime = savedAt;
            } catch (err) {}
            timeNow.textContent = clock(savedAt);
        }

        function noteTime() {
            var t = video.currentTime || 0;
            if (!t) return;
            lastTime = t;
            progressAt = Date.now();
            var now = Date.now();
            if (now - saveTick > 2000) {
                saveTick = now;
                writePos(t);
            }
        }

        /* a deploy, a dropped connection or a dead request must never freeze the player.
           the retries are spaced out so they outlast a deploy window instead of
           burning themselves out inside it. */
        var RETRY_DELAYS = [1000, 2500, 5000, 10000, 20000];
        var retryPending = false;

        function recover() {
            if (recoveries >= RETRY_DELAYS.length) {
                showNotice('الفيديو وقف. جرّب تشغيله تاني.', 'جرّب تاني', function () {
                    recoveries = 0;
                    hideNotice();
                    recover();
                });
                return;
            }
            var delay = RETRY_DELAYS[recoveries];
            recoveries += 1;
            var at = lastTime || savedAt || 0;
            var shouldPlay = wantPlay;
            retryPending = true;
            clearTimeout(recoverTimer);
            recoverTimer = setTimeout(function () {
                var onReady = function () {
                    video.removeEventListener('loadedmetadata', onReady);
                    retryPending = false;
                    try {
                        if (at > 0) video.currentTime = at;
                    } catch (err) {}
                    timeNow.textContent = clock(at);
                    lastTime = at;
                };
                video.addEventListener('loadedmetadata', onReady);
                attachSource(true);
                /* preload is none, so the file is only fetched once something asks
                   for it: play() here, then the position is restored on metadata */
                try {
                    video.load();
                } catch (err) {}
                if (shouldPlay) {
                    var pr = video.play();
                    if (pr && pr.catch) pr.catch(function () {});
                } else {
                    retryPending = false;
                }
            }, delay);
        }

        video.addEventListener('error', function () {
            if (!video.error) return;
            retryPending = false;
            /* any media error is worth another try: a deploy, a dropped connection
               and a dead request all look the same from here */
            recover();
        });

        watchdogs.push(setInterval(function () {
            if (video.paused) {
                progressAt = Date.now();
                return;
            }
            if (!retryPending && video.readyState < 3 && Date.now() - progressAt > 15000) {
                progressAt = Date.now();
                recover();
            }
        }, 5000));

        activeSavers.push(function () {
            if (video.currentTime) writePos(video.currentTime);
        });

        if (savedAt) offerResume();

        function attachSource(force) {
            if (force || !video.src) video.src = chapter.src;
        }

        function setPlaying(next) {
            playing = next;
            toggle.innerHTML = '';
            toggle.appendChild(icon(playing ? 'pause' : 'play'));
            toggle.setAttribute('aria-label', playing ? 'إيقاف مؤقت' : 'تشغيل');
            bigPlay.style.display = playing ? 'none' : 'flex';
        }

        function setSpeed(next) {
            speed = clampSpeed(next);
            try {
                video.defaultPlaybackRate = speed;
                video.playbackRate = speed;
            } catch (err) {}
            speedVal.textContent = speedText(speed);
            slower.disabled = speed <= SPEED_MIN + 0.001;
            faster.disabled = speed >= SPEED_MAX - 0.001;
            saveSpeed(speed);
        }

        function quarterUp(value) {
            var steps = Math.floor((value - SPEED_MIN) / SPEED_UI_STEP + 0.0001) + 1;
            return clampSpeed(SPEED_MIN + steps * SPEED_UI_STEP);
        }

        function quarterDown(value) {
            var steps = Math.ceil((value - SPEED_MIN) / SPEED_UI_STEP - 0.0001) - 1;
            return clampSpeed(SPEED_MIN + steps * SPEED_UI_STEP);
        }

        var idleTimer = null;
        var IDLE_MS = 2400;

        function hideNow() {
            controls.classList.add('idle');
        }

        function scheduleHide() {
            clearTimeout(idleTimer);
            if (video.paused) return;
            idleTimer = setTimeout(function () {
                if (!video.paused) hideNow();
            }, IDLE_MS);
        }

        var revealedAt = 0;

        function showControls() {
            if (controls.classList.contains('idle')) revealedAt = Date.now();
            controls.classList.remove('idle');
            scheduleHide();
        }

        function isIdle() {
            return controls.classList.contains('idle');
        }

        function togglePlay() {
            if (video.paused) {
                wantPlay = true;
                attachSource();
                started = true;
                var started_ = video.play();
                if (started_ && started_.catch) started_.catch(function () {
                    if (video.error) recover();
                });
            } else {
                wantPlay = false;
                video.pause();
            }
        }

        function jump(seconds) {
            attachSource();
            var target = Math.min(Math.max(0, (video.currentTime || 0) + seconds), video.duration || Infinity);
            lastTime = target;
            try {
                video.currentTime = target;
            } catch (err) {}
            timeNow.textContent = clock(target);
        }

        function isFull() {
            return document.fullscreenElement === player || document.webkitFullscreenElement === player;
        }

        function toggleFull() {
            if (isFull()) {
                if (document.exitFullscreen) document.exitFullscreen();
                else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
                return;
            }
            if (player.requestFullscreen) {
                var result = player.requestFullscreen();
                if (result && result.catch) result.catch(function () {});
            } else if (player.webkitRequestFullscreen) {
                player.webkitRequestFullscreen();
            }
        }

        document.addEventListener('fullscreenchange', function () {
            full.innerHTML = '';
            full.appendChild(icon(isFull() ? 'shrink' : 'expand'));
        });

        player.addEventListener('pointermove', showControls);
        player.addEventListener('pointerdown', showControls);
        player.addEventListener('pointerleave', function () {
            if (!video.paused) hideNow();
        });

        bigPlay.addEventListener('click', togglePlay);
        video.addEventListener('click', function () {
            if (isIdle()) {
                showControls();
                return;
            }
            if (Date.now() - revealedAt < 500) return;
            togglePlay();
        });
        toggle.addEventListener('click', togglePlay);
        back.addEventListener('click', function () {
            jump(-STEP);
        });
        forward.addEventListener('click', function () {
            jump(STEP);
        });
        full.addEventListener('click', toggleFull);

        slower.addEventListener('click', function () {
            setSpeed(quarterDown(speed));
        });
        faster.addEventListener('click', function () {
            setSpeed(quarterUp(speed));
        });

        seek.addEventListener('input', function () {
            attachSource();
            lastTime = Number(seek.value);
            try {
                video.currentTime = Number(seek.value);
            } catch (err) {}
            timeNow.textContent = clock(Number(seek.value));
        });

        video.addEventListener('playing', function () {
            recoveries = 0;
            retryPending = false;
            progressAt = Date.now();
        });
        video.addEventListener('play', function () {
            setPlaying(true);
            scheduleHide();
        });
        video.addEventListener('pause', function () {
            setPlaying(false);
            clearTimeout(idleTimer);
            controls.classList.remove('idle');
            if (video.currentTime) writePos(video.currentTime);
        });
        video.addEventListener('ended', function () {
            setPlaying(false);
            clearTimeout(idleTimer);
            controls.classList.remove('idle');
            clearPos();
            hideNotice();
            wantPlay = false;
        });
        video.addEventListener('timeupdate', function () {
            timeNow.textContent = clock(video.currentTime);
            seek.value = String(video.currentTime);
            noteTime();
        });
        video.addEventListener('loadedmetadata', function () {
            seek.max = String(Math.max(video.duration || chapter.dur, 0.1));
            seek.disabled = false;
            try {
                video.playbackRate = speed;
            } catch (err) {}
            if (!resumeDone) {
                resumeDone = true;
                applyResume();
            }
        });

        function keyHandler(event) {
            var target = event.target;
            if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
            showControls();
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                jump(-STEP);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                jump(STEP);
            } else if (event.key === ' ' || event.key === 'Spacebar') {
                event.preventDefault();
                togglePlay();
            } else if (event.key === 'f' || event.key === 'F') {
                event.preventDefault();
                toggleFull();
            } else if (event.key === 'd' || event.key === 'D') {
                event.preventDefault();
                setSpeed(speed + SPEED_KEY_STEP);
            } else if (event.key === 's' || event.key === 'S') {
                event.preventDefault();
                setSpeed(speed - SPEED_KEY_STEP);
            }
        }

        document.onkeydown = keyHandler;

        function claimKeys() {
            document.onkeydown = keyHandler;
        }

        player.addEventListener('pointerdown', claimKeys);
        video.addEventListener('play', claimKeys);
        bigPlay.addEventListener('click', claimKeys);

        setPlaying(false);
        setSpeed(speed);

        document.dispatchEvent(new CustomEvent('riwaq:chapter', {
            detail: { chapter: chapter, stage: stage, controls: controls, player: player, saveRow: saveRow }
        }));
    }

    current = page.defaultChapter;
    renderTabs();
    renderPanel();
})();
