#!/bin/bash
# Download the stickman video skills into ~/.claude/skills on session start.
set -e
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
