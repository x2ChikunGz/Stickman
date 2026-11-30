#!/bin/bash
# Print project memory into context at session start.
cd "$CLAUDE_PROJECT_DIR" || exit 0
echo "=== memory/facts.md ==="; cat memory/facts.md 2>/dev/null
echo "=== memory/log.md (recent) ==="; head -60 memory/log.md 2>/dev/null
echo "=== กฎ: จบงานต้องบันทึก memory/log.md + graphify update . + commit/push ==="
