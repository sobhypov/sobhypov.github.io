import os
FIXES = [('<div class="lb-card lb-link lb-soon" aria-disabled="true"><span class="lb-ico"><svg viewBox="0 0 32 32" width="38" height="38"><circle cx="16" cy="16" r="14" fill="#1877f2"/><path d="M17.5 26v-8h2.7l.5-3.3h-3.2v-2c0-1 .5-1.8 1.9-1.8h1.4V8a17 17 0 0 0-2.5-.2c-2.5 0-4.2 1.500-4.200 4.300v2.600H11V18h3.100v8z" fill="#fff"/></svg></span><span class="lb-text"><b>صفحتي على فيسبوك</b><small>قريبا</small></span></div>', '<a class="lb-card lb-link" style="background:#1877f2;color:#fff" href="https://www.facebook.com/SobhyPOV" target="_blank" rel="noopener"><span class="lb-ico"><svg viewBox="0 0 32 32" width="38" height="38"><circle cx="16" cy="16" r="14" fill="#1877f2"/><path d="M17.5 26v-8h2.7l.5-3.3h-3.2v-2c0-1 .5-1.8 1.9-1.8h1.4V8a17 17 0 0 0-2.5-.2c-2.5 0-4.2 1.500-4.200 4.300v2.600H11V18h3.100v8z" fill="#fff"/></svg></span><span class="lb-text"><b>صفحتي على فيسبوك</b><small dir="ltr" style="text-align:right">SobhyPOV</small></span><span class="lb-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>'), ('href="https://www.youtube.com/@SobhyPOV" target="_blank"', 'href="https://www.youtube.com/@SobhyPOV?sub_confirmation=1" target="_blank"')]
_p = open("index.html", encoding="utf8").read()
for _o, _n in FIXES:
    _p = _p.replace(_o, _n)
open("index.html", "w", encoding="utf8").write(_p)
import re, html, os, glob, urllib.request

FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=UCI-I4FILPnTXeiB853Caj7A"
import time
def get(url):
    for i in range(6):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read()
        except Exception:
            time.sleep(8)
    raise SystemExit("fetch failed: " + url)
feed = get(FEED).decode("utf8")
vids = []
for e in feed.split("<entry>")[1:]:
    vid = re.search(r"<yt:videoId>([^<]+)</yt:videoId>", e).group(1)
    title = html.unescape(re.search(r"<title>([^<]+)</title>", e).group(1)).strip()
    m = re.search(r'<media:statistics views="(\d+)"', e)
    vids.append({"id": vid, "title": title, "views": int(m.group(1)) if m else 0})
if not vids:
    raise SystemExit("empty feed")

newest = vids[:4]
ids = {v["id"] for v in newest}
top = sorted([v for v in vids if v["id"] not in ids], key=lambda v: -v["views"])[:4]
best = max(vids, key=lambda v: v["views"])["id"]
slides = []
for i, v in enumerate(newest + top):
    tag = "جديد!" if i == 0 else ("الأكثر مشاهدة" if v["id"] == best else "")
    slides.append((v, tag))

os.makedirs("thumbs", exist_ok=True)
keep = set()
for v, _ in slides:
    path = "thumbs/%s.jpg" % v["id"]
    keep.add(path)
    if not os.path.exists(path):
        open(path, "wb").write(get("https://i.ytimg.com/vi/%s/hqdefault.jpg" % v["id"]))
for f in glob.glob("thumbs/*.jpg"):
    if f not in keep:
        os.remove(f)

play = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5l11 7-11 7z" fill="#fff"/></svg>'
def fmt(n):
    return "{:,}".format(n)
out = []
for v, tag in slides:
    out.append(
        '<a class="lb-slide" href="https://www.youtube.com/watch?v=%s" target="_blank" rel="noopener">'
        '%s<span class="im"><img src="thumbs/%s.jpg" alt="" loading="lazy"><span class="pl">%s</span></span>'
        '<span class="tx"><b>%s</b><small>%s مشاهدة</small></span></a>'
        % (v["id"], ('<span class="lb-b">%s</span>' % tag) if tag else '', v["id"], play, html.escape(v["title"]), fmt(v["views"])))
extra = open("tt.html", encoding="utf8").read() if os.path.exists("tt.html") else ""
region = '<div class="lb-car">' + "".join(out) + extra + "</div>"
page = open("index.html", encoding="utf8").read()
page = re.sub(r"<!--LATEST-->.*?<!--/LATEST-->", lambda m: "<!--LATEST-->" + region + "<!--/LATEST-->", page, flags=re.S)
open("index.html", "w", encoding="utf8").write(page)
