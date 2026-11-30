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
# Thai fonts
F="$HOME/.local/share/fonts"; mkdir -p "$F"
for f in sarabun/Sarabun-Regular sarabun/Sarabun-Bold kanit/Kanit-Regular kanit/Kanit-Bold prompt/Prompt-Bold; do
  [ -f "$F/${f#*/}.ttf" ] || curl -sfL -o "$F/${f#*/}.ttf" "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/$f.ttf"
done; fc-cache -f >/dev/null 2>&1 || true
exit 0
