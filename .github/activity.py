"""Refresh the arcade's public calendar. The bundled snapshot works offline."""
import datetime as dt
import json
import os
import pathlib
import urllib.request

query = """
query {
  user(login: "nagotarishab") {
    contributionsCollection {
      contributionCalendar {
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}
"""
target = pathlib.Path("docs/activity.json")
request = urllib.request.Request(
    "https://api.github.com/graphql",
    data=json.dumps({"query": query}).encode(),
    headers={"Authorization": "Bearer " + os.environ["GH_TOKEN"],
             "Content-Type": "application/json"},
)
with urllib.request.urlopen(request, timeout=20) as response:
    calendar = json.load(response)["data"]["user"]["contributionsCollection"]["contributionCalendar"]
days = [{"date": dt.date.fromisoformat(day["date"]).isoformat(), "count": int(day["contributionCount"])}
        for week in calendar["weeks"] for day in week["contributionDays"]]
if not 350 <= len(days) <= 380 or any(d["count"] < 0 for d in days):
    raise ValueError("Incomplete contribution calendar")
target.write_text(json.dumps(days, separators=(",", ":")) + "\n", encoding="utf8")
print(f"Updated {len(days)} calendar days through {days[-1]['date']}.")
