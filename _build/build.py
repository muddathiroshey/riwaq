import os, shutil
from datetime import datetime
from zoneinfo import ZoneInfo

# footer date: the day the site was last published, in the owner's timezone
DATE = datetime.now(ZoneInfo('Africa/Cairo')).strftime('%d/%m/%Y')

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.environ.get('RIWAQ_SITE', '/downloads/site2')
OUT = os.environ.get('RIWAQ_OUT', '/downloads/publish')
DB2 = os.path.join(OUT, 'db2')

styles = open(os.path.join(SITE, 'styles.css')).read()
player = open(os.path.join(SITE, 'player.js')).read()
font_face = open(os.path.join(SITE, 'font-face.css')).read()
import hashlib
ver = hashlib.sha1(open(os.path.join(SITE, 'offline.js'),'rb').read()).hexdigest()[:8]

ARCH = ('<svg viewBox="0 0 64 64" fill="none" stroke="#1c1917" stroke-width="2.6" '
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        '<path d="M11 53V31a21 21 0 0 1 42 0v22"/>'
        '<path d="M4 53h56"/>'
        '<path d="M25 53V35a7 7 0 0 1 14 0v18"/>'
        '</svg>')

DBART = ('<svg class="dbart" viewBox="0 0 64 64" fill="none" stroke="#1c1917" stroke-width="2.4" '
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
         '<ellipse cx="32" cy="15" rx="19" ry="6.5"/>'
         '<path d="M13 15v34c0 3.6 8.5 6.5 19 6.5s19-2.9 19-6.5V15"/>'
         '<path d="M13 26.5c0 3.6 8.5 6.5 19 6.5s19-2.9 19-6.5"/>'
         '<path d="M13 38c0 3.6 8.5 6.5 19 6.5s19-2.9 19-6.5"/>'
         '</svg>')

DCLOGO = ('<svg class="dclogo" viewBox="0 0 64 64" fill="none" aria-hidden="true">'
          '<circle cx="13" cy="32" r="6" fill="#9a3f26"/>'
          '<path d="M25 18a20 20 0 0 1 0 28" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round"/>'
          '<path d="M34 11a29 29 0 0 1 0 42" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round"/>'
          '<path d="M43 4a38 38 0 0 1 0 56" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round" opacity="0.45"/>'
          '</svg>')

DMLOGO = ('<svg class="dmlogo" viewBox="0 0 64 64" fill="none" aria-hidden="true">'
          '<circle cx="26" cy="26" r="20.5" stroke="#1c1917" stroke-width="4.2"/>'
          '<path d="M40.5 40.5L57 57" stroke="#1c1917" stroke-width="4.6" stroke-linecap="round"/>'
          '<circle cx="18" cy="21" r="3.6" fill="#9a3f26"/>'
          '<circle cx="31" cy="20" r="2.8" fill="#1c1917" opacity="0.5"/>'
          '<circle cx="18" cy="32" r="2.8" fill="#1c1917" opacity="0.5"/>'
          '<circle cx="30" cy="31" r="3.4" fill="#1c1917"/>'
          '</svg>')

QART = ('<svg class="qart" viewBox="0 0 64 64" fill="none" stroke="#1c1917" stroke-width="2.6" '
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        '<path d="M16 8h26l8 8v40H16z"/>'
        '<path d="M42 8v8h8"/>'
        '<path d="M24 26h18"/>'
        '<path d="M24 34h18"/>'
        '<path d="M24 42h10"/>'
        '<circle cx="44" cy="46" r="6" fill="#9a3f26" stroke="none"/>'
        '</svg>')

PAGE = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<style>
{styles}
</style>
</head>
<body class="{bodyclass}">
<div class="{shell}">
{body}
</div>
{script}
</body>
</html>
"""

def chap(n, mb, dur, poster, src, file_name, dur_text=None):
    return dict(n=n, mb=mb, dur=dur, poster=poster, src=src, file=file_name, dur_text=dur_text)


SOURCES = [
    dict(file='claude.html', title='شرح Database 2', label='شرح Claude', logo='logo-claude.svg',
         sub='5 فصول · كلها جاهزة', card='كل الفصول جاهزة', default=1,
         ready=[chap(1, 76.7, 3302.06, 'poster-claude1.jpg', 'claude1.mp4', 'claude1.mp4'),
                chap(2, 58.6, 2491.91, 'poster-claude2.jpg', 'claude2.mp4', 'claude2.mp4', dur_text='41:32'),
                chap(3, 50.7, 2131.55, 'poster-claude3.jpg', 'claude3.mp4', 'claude3.mp4', dur_text='35:32'),
                chap(4, 42.8, 1818.27, 'poster-claude.jpg', 'claude4.mp4', 'claude4.mp4'),
                chap(5, 35.3, 1600.83, 'poster-claude5.jpg', 'claude5.mp4', 'claude5.mp4', dur_text='26:41')]),
    dict(file='chatgpt.html', title='شرح Database 2', label='شرح ChatGPT', logo='logo-chatgpt.svg',
         sub='5 فصول · الفصل 4 جاهز', card='الفصل 4 جاهز', default=4,
         ready=[chap(4, 69.1, 2917.93, 'poster-chatgpt.jpg', 'gpt4.mp4', 'gpt4.mp4')]),
    dict(file='mine.html', title='شرح Database 2', label='شرح Instinct', logo='logo-instinct.svg', nologo=True,
         sub='5 فصول · كلها جاهزة', card='كل الفصول جاهزة', default=1,
         ready=[chap(1, 60.0, 2586.26, 'poster-mine1.jpg', 'inst1.mp4', 'inst1.mp4'),
                chap(2, 38.6, 1635.90, 'poster-mine2.jpg', 'inst2.mp4', 'inst2.mp4', dur_text='27:16'),
                chap(3, 57.0, 2555.04, 'poster-mine3b.jpg', 'inst3b.mp4', 'inst3b.mp4'),
                chap(4, 14.7, 618.48, 'poster-mine4.jpg', 'inst4.mp4', 'inst4.mp4'),
                chap(5, 40.2, 2739.25, 'poster-mine.jpg', 'ch5.mp4', 'ch5.mp4')]),
]


def chapters(ready):
    by_n = {c['n']: c for c in ready}
    return [by_n.get(n, dict(n=n)) for n in range(1, 6)]


def js_chapters(items):
    rows = []
    for c in items:
        if c.get('src'):
            extra = ', "durText": "%s"' % c['dur_text'] if c.get('dur_text') else ''
            rows.append('        {"n": %d, "src": "%s", "mb": %s, "dur": %s, "poster": "%s", "file": "%s"%s}'
                        % (c['n'], c['src'], c['mb'], c['dur'], c['poster'], c['file'], extra))
        else:
            rows.append('        {"n": %d}' % c['n'])
    return '[\n' + ',\n'.join(rows) + '\n    ]'


def page_logo(source):
    return '<img src="%s" alt="">' % source['logo']


def write(path, text):
    text = text.replace('22/12/2026', DATE)
    with open(path, 'w') as handle:
        handle.write(text)
    print('wrote', path, len(text))


# home
home_body = """    <header class="band">
        <div class="band-inner">
            <h1 class="riwaq">رواق</h1>
            <p class="sub">شرح المواد</p>
            <p class="lede">كل مادة في صفحة، وكل شرح في تاب لوحده، والشاشة الكاملة والتحميل شغالين من الصفحة نفسها.</p>
        </div>
    </header>
    <main class="subjects">
        <p class="section-label">المواد</p>
        <div class="grid">
            <a class="tile" href="db2/index.html">
                <span class="art">%s</span>
                <span class="cap"><b>شرح Database 2</b><i>3 شروح · 5 فصول</i></span>
            </a>
            <a class="tile" href="dc/index.html">
                <span class="art">%s</span>
                <span class="cap"><b>شرح Data Communication</b><i>7 محاضرات</i></span>
            </a>
            <a class="tile" href="dm/index.html">
                <span class="art">%s</span>
                <span class="cap"><b>شرح Data Mining</b><i>8 محاضرات</i></span>
            </a>
        </div>
    </main>
    <p class="foot">آخر تحديث 22/12/2026 · <a href="downloads.html">المحتوى الذي تم تنزيله</a></p>""" % (DBART, DCLOGO, DMLOGO)

write(os.path.join(OUT, 'index.html'),
      PAGE.format(title='رواق', desc='شرح المواد', styles=styles + font_face, body=home_body,
                  script='<script src="offline.js?v={ver}"></script>', shell='home', bodyclass='body-home'))

# db2 hub
tiles = []
for source in SOURCES:
    art = page_logo(source)
    tiles.append("""        <a class="tile" href="%s">
            <span class="art">%s</span>
            <span class="cap"><b>%s</b><i>%s</i></span>
        </a>""" % (source['file'], art, source['label'], source['card']))

hub_body = """    <header class="head">
        <a class="crumb" href="../index.html">→ رواق</a>
        <h1>شرح Database 2</h1>
        <p class="sub">3 شروح · 5 فصول · وأسئلة مقالي</p>
        <p class="lede">اختار الشرح اللي عايز تتفرج عليه.</p>
    </header>
    <div class="grid">
%s
        <a class="tile" href="questions.html">
            <span class="art">%s</span>
            <span class="cap"><b>أسئلة مقالي</b><i>77 سؤال · الفصول 2-4</i></span>
        </a>
    </div>
    <p class="foot">آخر تحديث 22/12/2026</p>""" % ('\n'.join(tiles), QART)

write(os.path.join(DB2, 'index.html'),
      PAGE.format(title='شرح Database 2', desc='3 شروح · 5 فصول', styles=styles, body=hub_body,
                  script='<script src="../offline.js?v={ver}"></script>', shell='wrap', bodyclass=''))

# source pages
for source in SOURCES:
    items = chapters(source['ready'])
    logo_html = '' if source.get('nologo') else '<div class="pagelogo">%s</div>' % page_logo(source)
    body = """    <header class="head">
        <a class="crumb" href="index.html">→ كل الشروح</a>
        %s
        <h1>%s</h1>
        <p class="sub">%s</p>
    </header>
    <nav class="tabs" id="tabs" role="tablist" aria-label="الفصول"></nav>
    <main class="panel" id="panel"></main>
    <p class="foot">آخر تحديث 22/12/2026 · <a href="index.html">كل الشروح</a> · <a href="../downloads.html">المحتوى الذي تم تنزيله</a></p>""" % (logo_html, source['title'],
        source['sub'])

    config = """<script src="../offline.js?v={ver}"></script>
<script>
window.PAGE = {
    source: "%s",
    defaultChapter: %d,
    chapters: %s
};
</script>
<script>
%s
</script>""" % (source['label'], source['default'], js_chapters(items), player)

    write(os.path.join(DB2, source['file']),
          PAGE.format(title=source['title'], desc='قاعدة البيانات 2 · 5 فصول', styles=styles, body=body, script=config, shell='wrap', bodyclass=''))

# data communication page (one explainer per lecture, no versions)
DC = os.path.join(OUT, 'dc')
os.makedirs(DC, exist_ok=True)

dc_chapters = """[
        {"n": 1, "src": "lecture1.mp4", "mb": 27.6, "bytes": 27556961, "dur": 1161.799675,
         "file": "Data Communication - Lecture 1.mp4",
         "poster": "poster-lecture1.jpg", "durText": "19:22",
         "title": "المحاضرة 1", "titleEn": "Fundamentals of Data Communications"},
        {"n": 2, "src": "lecture2.mp4", "mb": 28.9, "bytes": 28902487, "dur": 1259.396667,
         "file": "Data Communication - Lecture 2.mp4",
         "poster": "poster-lecture2.jpg", "durText": "20:59",
         "title": "المحاضرة 2", "titleEn": "Protocol Architectures & Internet Applications"},
        {"n": 3, "src": "lecture3.mp4", "mb": 71.0, "bytes": 71043683, "dur": 3103.61,
         "file": "Data Communication - Lecture 3.mp4",
         "poster": "poster-lecture3.jpg", "durText": "51:43",
         "title": "المحاضرة 3", "titleEn": "Data Transmission & Media"},
        {"n": 4, "src": "lecture4.mp4", "mb": 36.0, "bytes": 35963170, "dur": 1584.587696,
         "file": "Data Communication - Lecture 4.mp4",
         "poster": "poster-lecture4.jpg", "durText": "26:25",
         "title": "المحاضرة 4", "titleEn": "Encoding, Modulation & Signal"},
        {"n": 5},
        {"n": 6},
        {"n": 7}
    ]"""

dc_body = """    <header class="head">
        <a class="crumb" href="../index.html">→ رواق</a>
        <div class="pagelogo">%s</div>
        <h1>شرح Data Communication</h1>
        <p class="sub">7 محاضرات · 4 جاهزين</p>
    </header>
    <nav class="tabs" id="tabs" role="tablist" aria-label="المحاضرات"></nav>
    <main class="panel" id="panel"></main>
    <p class="foot">آخر تحديث 22/12/2026 · <a href="../downloads.html">المحتوى الذي تم تنزيله</a></p>""" % DCLOGO

dc_config = """<script src="../offline.js?v={ver}"></script>
<script>
window.PAGE = {
    source: "Data Communication",
    tabWord: "المحاضرة",
    soonText: "المحاضرة {n} · قريبًا",
    defaultChapter: 1,
    chapters: %s
};
</script>
<script>
%s
</script>""" % (dc_chapters, player)

write(os.path.join(DC, 'index.html'),
      PAGE.format(title='شرح Data Communication', desc='7 محاضرات · 4 جاهزين', styles=styles,
                  body=dc_body, script=dc_config, shell='wrap', bodyclass='body-dc'))

shutil.copyfile(os.path.join(SITE, 'db2questions.html'), os.path.join(DB2, 'questions.html'))
print('copied', os.path.join(DB2, 'questions.html'), os.path.getsize(os.path.join(DB2, 'questions.html')))

shutil.copyfile(os.path.join(SITE, 'dc', 'logo-dc.svg'), os.path.join(DC, 'logo-dc.svg'))
print('copied', os.path.join(DC, 'logo-dc.svg'))

# data mining page (one explainer per lecture, lectures 6 and 7 also get a problems video)
DM = os.path.join(OUT, 'dm')
os.makedirs(DM, exist_ok=True)

dm_chapters = """[
        {"n": 1, "src": "lecture1.mp4", "mb": 35.1, "bytes": 35070030, "dur": 1522.951333,
         "file": "Data Mining - Lecture 1.mp4",
         "poster": "poster-lecture1.jpg", "durText": "25:23",
         "title": "المحاضرة 1", "titleEn": "Introduction to Data Mining"},
        {"n": 2, "src": "lecture2b.mp4", "mb": 54.0, "bytes": 53984297, "dur": 2409.667709,
         "file": "Data Mining - Lecture 2.mp4",
         "poster": "poster-lecture2b.jpg", "durText": "40:10",
         "title": "المحاضرة 2", "titleEn": "Getting to Know Your Data"},
        {"n": 3, "src": "lecture3b.mp4", "mb": 29.0, "bytes": 29043045, "dur": 1263.064388,
         "file": "Data Mining - Lecture 3.mp4",
         "poster": "poster-lecture3b.jpg", "durText": "21:03",
         "title": "المحاضرة 3", "titleEn": "Data Preprocessing I"},
        {"n": 4, "src": "lecture4.mp4", "mb": 30.9, "bytes": 30892341, "dur": 1304.197331,
         "file": "Data Mining - Lecture 4.mp4",
         "poster": "poster-lecture4.jpg", "durText": "21:44",
         "title": "المحاضرة 4", "titleEn": "Data Preprocessing II"},
        {"n": 5},
        {"n": 6, "slots": [{}, {}]},
        {"n": 7, "slots": [{}, {}]},
        {"n": 8}
    ]"""

dm_body = """    <header class="head">
        <a class="crumb" href="../index.html">→ رواق</a>
        <div class="pagelogo">%s</div>
        <h1>شرح Data Mining</h1>
        <p class="sub">8 محاضرات</p>
    </header>
    <nav class="tabs" id="tabs" role="tablist" aria-label="المحاضرات"></nav>
    <main class="panel" id="panel"></main>
    <p class="foot">آخر تحديث 22/12/2026 · <a href="lectures/">المحاضرة السابعة · شرح تفاعلي</a> · <a href="../downloads.html">المحتوى الذي تم تنزيله</a></p>""" % DMLOGO

dm_config = """<script src="../offline.js?v={ver}"></script>
<script>
window.PAGE = {
    source: "Data Mining",
    tabWord: "المحاضرة",
    soonText: "المحاضرة {n} · بتتبني من جديد",
    defaultChapter: 1,
    chapters: %s
};
</script>
<script>
%s
</script>""" % (dm_chapters, player)

write(os.path.join(DM, 'index.html'),
      PAGE.format(title='شرح Data Mining', desc='Data Mining · 8 محاضرات', styles=styles,
                  body=dm_body, script=dm_config, shell='wrap', bodyclass='body-dm'))

shutil.copyfile(os.path.join(SITE, 'dm', 'logo-dm.svg'), os.path.join(DM, 'logo-dm.svg'))
print('copied', os.path.join(DM, 'logo-dm.svg'))

# downloaded content page
dl_body = """    <header class="head">
        <a class="crumb" href="/riwaq/">→ رواق</a>
        <h1>المحتوى الذي تم تنزيله</h1>
        <p class="sub" data-summary></p>
        <p class="lede">الفيديوهات المحفوظة جوه المتصفح، وبتشتغل من غير إنترنت.</p>
    </header>
    <main class="dl-list" data-list></main>
    <p class="dl-empty" data-empty hidden>مفيش حاجة محفوظة في المتصفح لحد دلوقتي. افتح أي محاضرة واضغط «حفظ للمشاهدة بدون إنترنت» عشان تشغلها من غير نت.</p>
    <p class="foot">آخر تحديث 22/12/2026 · <a href="/riwaq/">رواق</a></p>"""

write(os.path.join(OUT, 'downloads.html'),
      PAGE.format(title='المحتوى الذي تم تنزيله', desc='الفيديوهات المحفوظة على الجهاز', styles=styles,
                  body=dl_body,
                  script='<script src="/riwaq/offline.js?v={ver}"></script>\n<script>RiwaqDownloads(document);</script>',
                  shell='wrap', bodyclass=''))

# link previews: og/twitter tags baked into the served HTML (WhatsApp runs no JS)
BASE = 'https://muddathiroshey.github.io/riwaq/'
OG = {
    'index.html': ('og/home.png', BASE),
    'downloads.html': ('og/home.png', BASE + 'downloads.html'),
    'db2/index.html': ('og/db2.png', BASE + 'db2/'),
    'db2/claude.html': ('og/claude.png', BASE + 'db2/claude.html'),
    'db2/chatgpt.html': ('og/chatgpt.png', BASE + 'db2/chatgpt.html'),
    'db2/mine.html': ('og/instinct.png', BASE + 'db2/mine.html'),
    'db2/questions.html': ('og/db2.png', BASE + 'db2/questions.html'),
    'dc/index.html': ('og/dc.png', BASE + 'dc/'),
    'dm/index.html': ('og/dm.png', BASE + 'dm/'),
}
OG_TITLE = {
    'db2/claude.html': 'شرح Claude · Database 2',
    'db2/chatgpt.html': 'شرح ChatGPT · Database 2',
    'db2/mine.html': 'شرح Instinct · Database 2',
}
OG_DESC = {
    'db2/claude.html': '5 فصول جاهزة · Database 2',
    'db2/chatgpt.html': 'الفصل 4 جاهز · Database 2',
    'db2/mine.html': '5 فصول جاهزة · Database 2',
}
OG_TITLE['db2/questions.html'] = 'أسئلة مقالي · Database 2'
OG_DESC['db2/questions.html'] = '77 سؤالاً في الفصول 2 و3 و4 · وأجوبتها من الشرائح'
OG_ALT = {
    'og/home.png': 'رواق · شرح المواد',
    'og/db2.png': 'Database 2',
    'og/claude.png': 'شرح Claude · Database 2',
    'og/chatgpt.png': 'شرح ChatGPT · Database 2',
    'og/instinct.png': 'شرح Instinct · Database 2',
    'og/dc.png': 'Data Communication',
    'og/dm.png': 'Data Mining',
}
import re as _re

def with_og(html, rel):
    if rel not in OG:
        return html
    img, url = OG[rel]
    img_path = os.path.join(SITE, img)
    img_ver = hashlib.sha1(open(img_path, 'rb').read()).hexdigest()[:8]
    alt = OG_ALT[img]
    img = img + '?v=' + img_ver
    title = _re.search(r'<title>(.*?)</title>', html, _re.S).group(1).strip()
    desc = _re.search(r'<meta name="description" content="(.*?)">', html, _re.S).group(1).strip()
    title = OG_TITLE.get(rel, title)
    desc = OG_DESC.get(rel, desc)
    tags = (
        '<meta property="og:type" content="website">\n'
        '<meta property="og:site_name" content="رواق">\n'
        '<meta property="og:locale" content="ar_EG">\n'
        '<meta property="og:title" content="' + title + '">\n'
        '<meta property="og:description" content="' + desc + '">\n'
        '<meta property="og:url" content="' + url + '">\n'
        '<meta property="og:image" content="' + BASE + img + '">\n'
        '<meta property="og:image:secure_url" content="' + BASE + img + '">\n'
        '<meta property="og:image:type" content="image/png">\n'
        '<meta property="og:image:width" content="1200">\n'
        '<meta property="og:image:height" content="630">\n'
        '<meta property="og:image:alt" content="' + alt + '">\n'
        '<meta name="twitter:card" content="summary_large_image">\n'
        '<meta name="twitter:title" content="' + title + '">\n'
        '<meta name="twitter:description" content="' + desc + '">\n'
        '<meta name="twitter:image" content="' + BASE + img + '">\n'
        '<link rel="image_src" href="' + BASE + img + '">\n'
    )
    return html.replace('</head>', tags + '</head>', 1)

for root, _dirs, files in os.walk(OUT):
    for f in files:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(root, f)
        rel = os.path.relpath(fp, OUT).replace(os.sep, '/')
        html = open(fp, encoding='utf-8').read()
        if 'og:image' in html or rel not in OG:
            continue
        open(fp, 'w', encoding='utf-8').write(with_og(html, rel))
        print('og stamped', rel)

# preview images
og_src = os.path.join(SITE, 'og')
og_dst = os.path.join(OUT, 'og')
os.makedirs(og_dst, exist_ok=True)
for name in sorted(os.listdir(og_src)):
    if not name.endswith('.png'):
        continue
    shutil.copyfile(os.path.join(og_src, name), os.path.join(og_dst, name))
    print('copied', os.path.join(og_dst, name), os.path.getsize(os.path.join(og_dst, name)))

# stamp asset version into every page that references offline.js
for root, _dirs, files in os.walk(OUT):
    for f in files:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(root, f)
        html = open(fp, encoding='utf-8').read()
        if '{ver}' in html:
            open(fp, 'w', encoding='utf-8').write(html.replace('{ver}', ver))
            print('stamped', fp)

for name in ('sw.js', 'offline.js'):
    src = os.path.join(SITE, name)
    shutil.copyfile(src, os.path.join(OUT, name))
    print('copied', os.path.join(OUT, name), os.path.getsize(src))

# fonts
font_dir = os.path.join(OUT, 'fonts')
os.makedirs(font_dir, exist_ok=True)
for name in os.listdir(os.path.join(SITE, 'fonts')):
    src = os.path.join(SITE, 'fonts', name)
    shutil.copyfile(src, os.path.join(font_dir, name))
    print('copied', os.path.join(font_dir, name), os.path.getsize(src))

# logos
for name in ('claude.svg', 'chatgpt.svg', 'instinct.svg'):
    src = os.path.join('/tmp/logos', name)
    if os.path.exists(src):
        dest = os.path.join(DB2, 'logo-' + name)
        shutil.copyfile(src, dest)
        print('copied', dest, os.path.getsize(dest))
