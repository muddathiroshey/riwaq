# How this site is built

Everything under `db2/`, `dc/`, `dm/`, plus `index.html`, `downloads.html`, `offline.js` and `sw.js`
at the repo root is **generated**. Do not hand-edit those files: the next build overwrites them.
Edit the generator here and rebuild.

`_build/` is inert source. Nothing links to it, and it is served only because the repo has
`.nojekyll`.

## What the site is

- `/` home, one card per subject.
- `/db2/` Database 2 hub: three video explainers (Claude, ChatGPT, Instinct) plus a fourth,
  non-video entry `questions.html` (essay questions, a standalone page copied verbatim from
  `db2/questions.html`).
- `/dc/` Data Communication: one explainer per lecture, seven tabs.
- `/dm/` Data Mining: eight lecture tabs; tabs 6 and 7 each hold two videos, one under the other.

Every subject page is the same player: `window.PAGE.chapters` holds one object per tab.

## One-time setup to rebuild

    mkdir -p /tmp/site/fonts /tmp/site/dc /tmp/site/dm
    cp _build/{build.py,styles.css,player.js,offline.js,sw.js,font-face.css} /tmp/site/
    cp fonts/* /tmp/site/fonts/
    cp -r og /tmp/site/og
    cp _build/logos/logo-dc.svg /tmp/site/dc/logo-dc.svg
    cp _build/logos/logo-dm.svg /tmp/site/dm/logo-dm.svg
    cp db2/questions.html /tmp/site/db2questions.html
    RIWAQ_SITE=/tmp/site RIWAQ_OUT=<path to a clone of this repo> python3 /tmp/site/build.py

`build.py` writes every generated page into `RIWAQ_OUT`, stamps og/twitter tags from the
`OG_IMAGE` / `OG_TITLE` / `OG_DESC` tables near the bottom, copies `sw.js`, `offline.js`, the
fonts and the page logos. Media files (`.mp4`, posters) are **not** generated: they live in the
repo next to the pages and the build never touches them.

## Adding a video to a tab

1. Put the master in the subject folder with a **new file name** (e.g. `dm/lecture3.mp4`).
   Never overwrite a published file. Two reasons: the service worker keeps downloaded videos in
   Cache storage keyed by URL, and the player remembers the playback position under
   `riwaqPos:<absolute src>`. Overwriting means some browsers keep playing the cached old file and
   resume the old position inside a different video.
2. Make the poster from the master's opening frame, 960x540 JPEG:

       ffmpeg -ss 0.2 -i dm/lecture3.mp4 -frames:v 1 -vf scale=960:-2 -q:v 4 dm/poster-lecture3.jpg

3. Add the chapter entry to the matching list in `build.py` (`SOURCES` for db2, `dc_chapters`,
   `dm_chapters`). Entry keys:

   | key | meaning |
   | --- | --- |
   | `n` | tab number, 1-based |
   | `src` | file name inside the subject folder |
   | `mb` | size in MB, one decimal, as shown on the download and save buttons |
   | `bytes` | exact size from `stat`, used by the saved-video list |
   | `dur` | exact duration in seconds from `ffprobe`; the player derives the clock from it |
   | `durText` | optional label override, e.g. `"39:20"` |
   | `file` | file name offered when the reader downloads it, e.g. `"Data Mining - Lecture 2.mp4"` |
   | `poster` | poster file name |
   | `title` | Arabic tab title, defaults to `<tabWord> <n>` |
   | `titleEn` | English caption shown under the player |
   | `slots` | only for tabs 6 and 7 on `/dm/`: `[{}, {}]`, each slot can hold a full entry |

   A tab with only `{"n": 5}` shows the page's `soonText` instead of a player.
4. Rebuild, then check the generated page: the entry must appear with the right `src`, `dur` and
   `poster`.

## Deploying

Push to `main` on `https://github.com/muddathiroshey/riwaq.git`. GitHub Pages serves the branch
root at `https://muddathiroshey.github.io/riwaq/`. A push needs a credential that is not in this
repo; ask the site owner's agent for the handoff note.

Pages lags behind the push:

- `https://raw.githubusercontent.com/muddathiroshey/riwaq/main/<path>` updates within seconds and
  is the quickest way to confirm the push landed.
- The deployed site serves the old build for one to three minutes. Poll the new asset with a
  range request until it answers `206`:

      curl -o /dev/null -w '%{http_code}' -r 0-1023 \
        "https://muddathiroshey.github.io/riwaq/dm/lecture3.mp4?cb=$RANDOM"

  and check the page HTML actually mentions the new file name before claiming it is live.

## House rules that are easy to break

- No page may carry the site owner's name.
- The Instinct word appears only on the `/db2/` hub card for the Instinct explainer and on that
  explainer's preview card. No other page or header shows it.
- Copy uses شرح / شروح, never نسخة / نسخ. The two saving options must stay visibly different:
  download the file to the device versus keep a copy in the browser for offline.
- Arabic RTL scrambles numbers around a decimal point. Keep any number that matters in its own
  `dir="ltr"` / `unicode-bidi: isolate` span, and split mixed Arabic/English captions into
  separate RTL and LTR spans.
- The player must give a working fullscreen path, must not fetch a single byte before the reader
  presses play, must keep its controls out of the way while watching, and must survive a media
  request that fails mid-deploy (retry with backoff and restore the position).
- A deploy must never break a video that is already playing or one opened next. That is what the
  service worker's non-ok fallback in `sw.js` is for; do not add videos to its precache list.
- Each published file must stay under GitHub's 100 MB per-file limit. The published site as a
  whole may not exceed 1 GB.
