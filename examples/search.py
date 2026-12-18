"""Search the Trotro Guide over plain HTTP. Python 3.9+, no dependencies."""
import json
import urllib.parse
import urllib.request

BASE = "https://trotro.loreto.io/v1"


def search(q: str, **filters: str) -> list[dict]:
    url = f"{BASE}/search?" + urllib.parse.urlencode({"q": q, **filters})
    req = urllib.request.Request(url, headers={"User-Agent": "trotro-example/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.load(resp)["results"]


if __name__ == "__main__":
    for r in search("romantic dinner in Accra"):
        print(f"{r['name']:<28} {r['rating']}")
