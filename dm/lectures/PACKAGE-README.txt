Riwaq - Data Mining lecture 7 rebuild (KNN / SVM / evaluation)
================================================================

WHAT TO DEPLOY
  Unpack everything so the tree lands at the site path dm/lectures/ :

    dm/lectures/index.html            (hub page, two tabs)
    dm/lectures/sw.js                 (service worker)
    dm/lectures/offline-version.js    (offline download manifest)
    dm/lectures/lectures/dm7/index.html
    dm/lectures/lectures/dm7/player.js
    dm/lectures/lectures/dm7/manifest.js
    dm/lectures/lectures/dm7/fonts.css
    dm/lectures/lectures/dm7/fonts/*.woff2
    dm/lectures/lectures/dm7/slides/slide-NNN.webp    (33 originals)
    dm/lectures/lectures/dm7/slides/plate-NNN.webp    (33 plates)
    dm/lectures/lectures/dm7/audio/Sxx.yy.mp3         (343 clips)
    dm/lectures/lectures/dm7/README.txt

  This replaces the previous lecture-7 folder at the same paths.
  Lecture 6 (the other tab) is untouched and still empty.

PARTS
  riwaq-dm7-page.zip     page shell, manifest, player, fonts, slides + plates
  riwaq-dm7-audio-1.zip  lectures/dm7/audio/ clips 1-167
  riwaq-dm7-audio-2.zip  lectures/dm7/audio/ clips 168-343 (S15.05 .. S34.05)
  The two audio parts unpack into the same lectures/dm7/audio/ folder.

CONSISTENCY (already set, do not edit by hand)
  manifest.js         version 2, 33 slides, 343 segments
  sw.js               var VERSION = '3089a63fc9'
  offline-version.js  window.DM_OFFLINE = {version:'3089a63fc9', bytes:30543060, files:[452]}
  The service worker version and the offline manifest version must stay equal.
  offline-version.js must list every file in the folder (452 files, audio included),
  otherwise the offline download button under-reports. Both were generated from the
  actual folder contents; if any file changes, regenerate both.

NOTES
  No build step. Static files only. No external requests: fonts are local,
  audio and slides are local.
  Plates are the slides with the body blanked (title stays visible); the player
  reveals each segment's own rectangle over the plate as the audio advances.
  On slide 11 the diagram is split into six boxes (both panels, the KNN panel, the
  Weighted KNN panel, the r1/r2/r3 distances, the weight comparison, the weighted
  result) so the highlight moves with the voice instead of sitting on the whole figure.
