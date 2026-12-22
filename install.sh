#!/usr/bin/env bash
# Usage : ./install.sh [tools] [skills] [mcp]   (sans argument : tout)
set -euo pipefail
cd "$(dirname "$0")"

case "$(uname -s)" in
  Linux)                os=linux ;;
  Darwin)               os=macos ;;
  MINGW* | MSYS*)       os=windows ;;
  *) echo "Système non géré : $(uname -s)" >&2; exit 1 ;;
esac

# Installe mise et les prérequis propres au système.
source "scripts/os/$os.sh"

mise exec node@24 -- node scripts/common.ts "$@"
