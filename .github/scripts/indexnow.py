import json, re, sys, urllib.request, pathlib
KEY = "58894778624861016c9a05675ef1f8b5"
HOST = "hemen-oyna.com"
root = pathlib.Path(".")
urls = []
for sm in [root / "sitemap.xml", *sorted(root.glob("*/sitemap.xml"))]:
    urls += re.findall(r"<loc>([^<]+)</loc>", sm.read_text(encoding="utf-8"))
urls = [u for u in dict.fromkeys(urls) if u.startswith("https://" + HOST)]
print("toplam url:", len(urls))
ok = True
for i in range(0, len(urls), 10000):
    body = json.dumps({"host": HOST, "key": KEY,
                       "keyLocation": f"https://{HOST}/{KEY}.txt",
                       "urlList": urls[i:i + 10000]}).encode()
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body,
                                 headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            print(f"[indexnow] parti {i//10000+1}: HTTP {r.status}")
    except urllib.error.HTTPError as e:
        ok = False
        print(f"[indexnow] parti {i//10000+1}: HTTP {e.code} {e.read()[:200]!r}")
sys.exit(0 if ok else 1)
