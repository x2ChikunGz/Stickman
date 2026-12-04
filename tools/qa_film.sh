#!/bin/bash
# Visual QA on a rendered film. usage: tools/qa_film.sh <film-name> <video> [qa.py args...]
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; F="$1"; V="$2"; shift 2
python3 "$ROOT/engine/shared/qa.py" "$ROOT/films/$F" "$V" "$@"
