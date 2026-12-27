#!/usr/bin/env bash
# Corre todas las pruebas del bot en Kapso. Uso: bash kapso/test/run_all.sh
set -euo pipefail
cd "$(dirname "$0")/.."
python3 build.py >/dev/null
node test/search.test.mjs
node test/functions.test.mjs
node test/pausa.test.mjs
node test/aviso.test.mjs
python3 test/test_definition.py
