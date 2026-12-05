#!/usr/bin/env bash
# Reconstruye, prueba, despliega y verifica en vivo todas las fotos por color.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 tools/build_catalog.py >/dev/null
python3 kapso/build.py >/dev/null
bash kapso/test/run_all.sh
python3 kapso/deploy.py | tail -1
python3 - <<'PY'
import json, urllib.request, urllib.error
fc = json.load(open("data/fotos_color.json"))
bad, n = [], 0
for ref, cols in fc.items():
    for c, u in cols.items():
        try:
            urllib.request.urlopen(urllib.request.Request(u, method="HEAD"), timeout=30); n += 1
        except urllib.error.HTTPError as e:
            bad.append((ref, c, e.code))
print(f"fotos por color OK: {n} | fallan: {bad}")
PY
