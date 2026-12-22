#!/usr/bin/env bash
# Usage: ./install.sh [tools] [skills] [mcp]   (no argument: everything)
set -euo pipefail
cd "$(dirname "$0")"

case "$(uname -s)" in
  Linux)                os=linux ;;
  Darwin)               os=macos ;;
  MINGW* | MSYS*)       os=windows ;;
  *) echo "Unsupported system: $(uname -s)" >&2; exit 1 ;;
esac

# Installs mise and the system-specific prerequisites.
source "scripts/os/$os.sh"

mise exec node@24 -- node scripts/common.ts "$@"
