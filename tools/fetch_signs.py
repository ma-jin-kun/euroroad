"""data/sign_sources.json に書いた標識の画像を Wikimedia Commons から signs/ に取り込む。

GitHub Actions（.github/workflows/signs.yml）から動かす。
検索語（q）で Commons のファイルを探し、最初に見つかったSVGを使う（file があればそれを使う）。
出典（ファイル名、ページ、ライセンス、作者）を signs/credits.js に書く。
すでに同じファイルを取り込んでいるときは、もう一度は取りに行かない。
"""
import html
import json
import pathlib
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "sign_sources.json"
OUT = ROOT / "signs"
CREDITS = OUT / "credits.js"
UA = "euroroad-sign-fetch/1.0 (https://github.com/ma-jin-kun/euroroad; educational site)"
API = "https://commons.wikimedia.org/w/api.php"


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def api(**params):
    params.update(format="json", formatversion="2")
    return json.loads(get(API + "?" + urllib.parse.urlencode(params)))


def find_file(spec):
    if spec.get("file"):
        return "File:" + spec["file"]
    res = api(action="query", list="search", srsearch=spec["q"], srnamespace="6", srlimit="20")
    for hit in res["query"]["search"]:
        if hit["title"].lower().endswith(".svg"):
            return hit["title"]
    return None


def clean(text):
    text = re.sub(r"<[^>]+>", "", text or "")
    return html.unescape(text).strip()


def main():
    OUT.mkdir(exist_ok=True)
    specs = {k: v for k, v in json.loads(SRC.read_text(encoding="utf-8")).items() if not k.startswith("_")}
    old = {}
    if CREDITS.exists():
        t = CREDITS.read_text(encoding="utf-8")
        old = json.loads(t[t.index("{"): t.rindex("}") + 1])
    credits, failed = {}, []
    for sid, spec in specs.items():
        try:
            title = find_file(spec)
            if not title:
                failed.append(f"{sid}: 見つからない"); continue
            dest = OUT / f"{sid}.svg"
            if dest.exists() and old.get(sid, {}).get("file") == title[5:] and old[sid].get("q") == spec.get("q"):
                credits[sid] = old[sid]; continue
            info = api(action="query", titles=title, prop="imageinfo", iiprop="url|extmetadata")
            ii = info["query"]["pages"][0]["imageinfo"][0]
            data = get(ii["url"])
            if b"<svg" not in data[:2000]:
                failed.append(f"{sid}: SVGではない"); continue
            dest.write_bytes(data)
            md = ii.get("extmetadata", {})
            credits[sid] = {
                "file": title[5:], "page": ii.get("descriptionurl", ""), "q": spec.get("q"),
                "lic": clean(md.get("LicenseShortName", {}).get("value")),
                "by": clean(md.get("Artist", {}).get("value"))[:120],
            }
            print(f"取り込み {sid}: {title}")
            time.sleep(1)
        except Exception as e:  # noqa: BLE001
            failed.append(f"{sid}: {e}")
    for f in OUT.glob("*.svg"):
        if f.stem not in specs:
            f.unlink()
    CREDITS.write_text("// tools/fetch_signs.py が書く（手で編集しない）\nwindow.SIGN_CREDITS=" + json.dumps(credits, ensure_ascii=False, indent=1, sort_keys=True) + ";\n", encoding="utf-8")
    if failed:
        print("取り込めなかった標識:", *failed, sep="\n  ")
        sys.exit(1 if len(failed) == len(specs) else 0)


if __name__ == "__main__":
    main()
