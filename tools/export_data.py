"""ペン評価帳（claude.ai の管理用ページ）の HTML から、公開サイト用の data.json を作る。

使い方: python3 tools/export_data.py <管理用ページの index.html> data.json
公開しない項目（自分で撮った写真の ID、Claude の下書きメモなど）はここで外す。
"""
import json, re, sys
from urllib.parse import urlparse

KEEP = ["id","cat","name","maker","model","ink","sizes","colorCount","colorNote","price",
        "features","barrel","inkColor","ratings","overall","memo","verify","colors"]
RK = ("rakuten.co.jp",); RK_IMG = ("rakuten.co.jp","r10s.jp"); AMZ = ("amazon.co.jp","amzn.to","amzn.asia")

def ok(url, hosts):
    try:
        u = urlparse(str(url).strip())
    except Exception:
        return ""
    if u.scheme != "https" or not u.hostname:
        return ""
    return u.geturl() if any(u.hostname == h or u.hostname.endswith("." + h) for h in hosts) else ""

def main(src, dst):
    html = open(src, encoding="utf-8").read()
    m = re.search(r'<script type="application/json" id="pen-data">(.*?)</script>', html, re.S)
    data = json.loads(m.group(1))
    pens = []
    for p in data.get("pens", []):
        q = {k: p[k] for k in KEEP if k in p}
        s = p.get("shop") or {}
        shop = {k: v for k, v in {
            "rakutenUrl": ok(s.get("rakutenUrl", ""), RK),
            "rakutenImg": ok(s.get("rakutenImg", ""), RK_IMG),
            "amazonUrl": ok(s.get("amazonUrl", ""), AMZ),
        }.items() if v}
        if shop:
            q["shop"] = shop
        pens.append(q)
    out = {"updated": data.get("updated"), "pens": pens}
    with open(dst, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f"{len(pens)} 本を書き出しました -> {dst}")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
