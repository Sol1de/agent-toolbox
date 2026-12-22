# Chargé par install.sh.
if ! xcode-select -p >/dev/null 2>&1; then
  xcode-select --install
  echo "Termine l'installation des outils Xcode, puis relance install.sh." >&2
  exit 1
fi

export PATH="$HOME/.local/bin:$PATH"
command -v mise >/dev/null || curl -fsSL https://mise.run | sh
