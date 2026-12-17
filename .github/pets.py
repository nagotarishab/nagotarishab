"""Count public, human pet comments from a single issue. Publish only a number."""
import base64
import json
import os
import sys
import urllib.request

REPO = "nagotarishab/nagotarishab"
API = "https://api.github.com/repos/" + REPO
BRANCH = "cache-counter"
FILE = "/contents/pets.svg"
ISSUE = 1


def call(path, data=None):
    headers = {"Accept": "application/vnd.github+json", "Content-Type": "application/json"}
    if "GH_TOKEN" in os.environ:
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    request = urllib.request.Request(
        API + path, headers=headers, method="PUT" if data else "GET",
        data=json.dumps(data).encode() if data else None,
    )
    with urllib.request.urlopen(request, timeout=20) as response:
        return json.load(response)


def count_pets(fetch):
    seen = set()
    page = 1
    while True:
        rows = fetch(f"/issues/{ISSUE}/comments?per_page=100&page={page}")
        for row in rows:
            if (row.get("user") or {}).get("type") != "User":
                continue
            body = (row.get("body") or "").strip().casefold()
            if body in ("pet", "🐾", "🐾\ufe0f"):
                seen.add(row["id"])
        if len(rows) < 100:
            return len(seen)
        page += 1


def badge(n):
    number = f"{n:,}"
    width = 185 + 12 * len(number)
    middle = (width + 137) / 2
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="36" viewBox="0 0 {width} 36" role="img">
<title>Global pets for Cache · {number}</title>
<desc>Each public comment containing only pet or 🐾 on issue 1 counts once.</desc>
<rect width="{width}" height="36" rx="9" fill="#091925"/>
<path fill="#69f5cf" d="M137 0H{width-9}q9 0 9 9v18q0 9-9 9H137Z"/>
<path fill="#ffba73" d="M13 10h4v5h-4zM19 7h4v6h-4zM25 7h4v6h-4zM31 10h4v5h-4zM20 16h8v3h3v3h2v5h-6v-2h-6v2h-6v-5h2v-3h3z"/>
<g font-family="monospace" font-weight="bold" text-anchor="middle">
<text x="86" y="23" font-size="14" fill="#eff7ff">Global pets</text>
<text x="{middle}" y="24" font-size="18" fill="#091925">{number}</text>
</g></svg>
""".encode()


def publish():
    total = count_pets(call)
    print(f"Counted {total} pets.")
    svg = badge(total)
    current = call(FILE + "?ref=" + BRANCH)
    if base64.b64decode(current["content"]) == svg:
        return
    call(FILE, {"branch": BRANCH, "sha": current["sha"],
                "message": "Refresh Cache's pet count",
                "content": base64.b64encode(svg).decode("ascii")})


if __name__ == "__main__":
    if sys.argv[1:] == ["--preview"]:
        sys.stdout.buffer.write(badge(count_pets(call)))
    else:
        publish()
