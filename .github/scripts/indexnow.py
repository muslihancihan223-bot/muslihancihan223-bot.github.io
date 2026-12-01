import json, re, sys, urllib.request, pathlib
KEY = "58894778624861016c9a05675ef1f8b5"
HOST = "hemen-oyna.com"
root = pathlib.Path(".")
urls = []
for sm in [root / "sitemap.xml", *sorted(root.glob("*/sitemap.xml"))]:
    urls += re.findall(r"<loc>([^<]+)</loc>", sm.read_text(encoding="utf-8"))
urls = [u for u in dict.fromkeys(urls) if u.startswith("https://" + HOST)]
print("toplam url:", len(urls))
import time
ok = True
GECICI = (b"SiteVerificationNotCompleted", b"TooManyRequests")
for i in range(0, len(urls), 10000):
    body = json.dumps({"host": HOST, "key": KEY,
                       "keyLocation": f"https://{HOST}/{KEY}.txt",
                       "urlList": urls[i:i + 10000]}).encode()
    for deneme in range(3):
        req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body,
                                     headers={"Content-Type": "application/json; charset=utf-8"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                print(f"[indexnow] parti {i//10000+1}: HTTP {r.status}")
            break
        except urllib.error.HTTPError as e:
            msg = e.read()[:200]
            gecici = e.code == 429 or any(g in msg for g in GECICI)
            print(f"[indexnow] parti {i//10000+1} deneme {deneme+1}: HTTP {e.code} {msg!r}")
            if gecici and deneme < 2:
                time.sleep(60); continue
            if gecici:
                print(f"::warning::IndexNow parti {i//10000+1} gecici hata, sonraki gonderimde tekrar denenecek")
            else:
                ok = False
            break
sys.exit(0 if ok else 1)
