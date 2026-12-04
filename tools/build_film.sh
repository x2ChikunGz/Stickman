#!/bin/bash
# Build a film with the repo's own vendored engine (no dependency on ~/.claude/skills).
# usage: tools/build_film.sh <film-name> [build.py args...]   e.g. tools/build_film.sh water --shots 8 --jobs 4
set -e; ROOT="$(cd "$(dirname "$0")/.." && pwd)"; F="$1"; shift
command -v ffmpeg >/dev/null || { echo "need ffmpeg"; exit 1; }
python3 -c "import playwright, numpy, scipy" 2>/dev/null || { echo "need python: playwright numpy scipy (pip install playwright numpy scipy)"; exit 1; }
export STICKMAN_SCRIPTS="$ROOT/engine/vendor/stickman/scripts"
cd "$ROOT/films" && python3 "$STICKMAN_SCRIPTS/build.py" "$F" --out "$ROOT/films/$F/${F}_raw.mp4" "$@"
