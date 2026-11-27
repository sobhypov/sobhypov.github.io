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
