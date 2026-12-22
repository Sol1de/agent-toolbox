# Sourced by install.sh.
if ! xcode-select -p >/dev/null 2>&1; then
  xcode-select --install
  echo "Finish installing the Xcode tools, then run install.sh again." >&2
  exit 1
fi

export PATH="$HOME/.local/bin:$PATH"
command -v mise >/dev/null || curl -fsSL https://mise.run | sh
