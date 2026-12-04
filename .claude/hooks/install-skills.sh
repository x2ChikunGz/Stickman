#!/bin/bash
# Download the stickman video skills into ~/.claude/skills on session start.

D="$HOME/.claude/skills"; T="$(mktemp -d)"; mkdir -p "$D"
get() { # repo, path-inside-repo, skill-name
  [ -f "$D/$3/SKILL.md" ] && return 0
  git clone -q --depth 1 "https://github.com/$1" "$T/$3" && \
  rm -rf "$T/$3/.git" && cp -r "$T/$3/$2" "$D/$3" || echo "failed: $1" >&2
}
get kaomei/stickman-video-director skills/directing-stickman-videos directing-stickman-videos
get krishnagoswami52/stickman-skill skills/stickman stickman
get mromidev/claude-animated-shorts . cartoon-3d-short
rm -rf "$T"
# Graphify CLI
command -v graphify >/dev/null || { uv tool install -q graphifyy 2>/dev/null || pip install -q graphifyy; }
# Unslop skills (UI + writing)
[ -f "$D/unslop-ui/SKILL.md" ] || { T=$(mktemp -d); git clone -q --depth 1 https://github.com/heydamir/unslop "$T/u" && cp -r "$T/u/skills/unslop" "$D/unslop-ui" && sed -i '0,/^name: unslop$/s//name: unslop-ui/' "$D/unslop-ui/SKILL.md"; rm -rf "$T"; }
[ -f "$D/unslop-writing/SKILL.md" ] || { T=$(mktemp -d); git clone -q --depth 1 https://github.com/theclaymethod/unslop "$T/u" && rm -rf "$T/u/.git" && cp -r "$T/u" "$D/unslop-writing" && sed -i '0,/^name: unslop$/s//name: unslop-writing/' "$D/unslop-writing/SKILL.md"; rm -rf "$T"; }
# CLI tools
export PATH="$HOME/.local/bin:$PATH"
command -v yt-dlp >/dev/null || uv tool install -q yt-dlp
command -v whisperx >/dev/null || uv tool install -q --python 3.12 whisperx
command -v agent-reach >/dev/null || { uv tool install -q https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip && agent-reach setup >/dev/null; }
# earshot (CLI + listen extra, CPU torch) and skills: earshot, real-sound (Leonxlnx/earshot), real-sfx (Clipwing/skills)
command -v earshot >/dev/null || uv tool install -q "earshot[listen,measure,images] @ git+https://github.com/Leonxlnx/earshot" --index https://download.pytorch.org/whl/cpu --index-strategy unsafe-best-match
if [ ! -f "$D/earshot/SKILL.md" ] || [ ! -f "$D/real-sound/SKILL.md" ]; then T=$(mktemp -d); git clone -q --depth 1 https://github.com/Leonxlnx/earshot "$T/e" && cp -r "$T/e/skills/earshot" "$T/e/skills/real-sound" "$D/"; rm -rf "$T"; fi
if [ ! -f "$D/real-sfx/SKILL.md" ]; then T=$(mktemp -d); git clone -q --depth 1 https://github.com/Clipwing/skills "$T/c" && cp -r "$T/c/skills/real-sfx" "$D/" && (cd "$D/real-sfx" && python3 scripts/setup.py init --uisfx --index >/dev/null 2>&1); rm -rf "$T"; fi
# rea-video (Apache-2.0: reverse-engineer a video shot by shot) and reanimate (MIT: clone + verify animation frame by frame)
command -v rea-video >/dev/null || uv tool install -q -p 3.12 "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video" 2>/dev/null
if [ ! -f "$D/rea-video/SKILL.md" ] || [ ! -f "$D/reanimate/SKILL.md" ]; then T=$(mktemp -d); git clone -q --depth 1 https://github.com/JuneYaooo/rea-video "$T/r" && cp -r "$T/r/skills/rea-video" "$D/"; git clone -q --depth 1 https://github.com/NiazMorshed2007/reanimate "$T/n" && cp -r "$T/n/skills/reanimate" "$D/" && (cd "$D/reanimate/scripts" && bash setup.sh >/dev/null 2>&1); rm -rf "$T"; fi
# Thai fonts
F="$HOME/.local/share/fonts"; mkdir -p "$F"
for f in sarabun/Sarabun-Regular sarabun/Sarabun-Bold kanit/Kanit-Regular kanit/Kanit-Bold prompt/Prompt-Bold; do
  [ -f "$F/${f#*/}.ttf" ] || curl -sfL -o "$F/${f#*/}.ttf" "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/$f.ttf"
done; fc-cache -f >/dev/null 2>&1 || true
exit 0
