#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# Olympus MUI Design System — Claude Skill Installer
#
# Run this in any project directory to install the Claude Code skill.
# The skill makes Claude enforce Olympus design tokens in all UI code.
#
# Usage:
#   npx @sachinsinha0/olympus-theme setup:claude
#   — or —
#   bash node_modules/@sachinsinha0/olympus-theme/setup-claude-skill.sh
#   — or (from cloned repo) —
#   bash setup-claude-skill.sh
# ─────────────────────────────────────────────────────────────────────────────

set -e

# Find the SKILL.md relative to this script
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SKILL_SOURCE="$SCRIPT_DIR/claude-skill/SKILL.md"

# Determine target: project-local or global
if [ -d ".git" ] || [ -f "package.json" ]; then
  TARGET_DIR=".claude/skills/olympus-mui"
  echo "📦 Installing Olympus MUI skill into this project..."
else
  TARGET_DIR="$HOME/.claude/skills/olympus-mui"
  echo "🌍 No project detected. Installing globally..."
fi

mkdir -p "$TARGET_DIR"
cp "$SKILL_SOURCE" "$TARGET_DIR/SKILL.md"

echo "✅ Olympus MUI Claude skill installed at: $TARGET_DIR/SKILL.md"
echo ""
echo "Claude Code will now enforce Olympus design tokens in all UI code."
echo "Open a new Claude Code session to activate."
