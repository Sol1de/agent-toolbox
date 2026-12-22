# Chargé par install.sh.
if ! command -v cc >/dev/null; then
  echo "Compilateur C requis (mergiraf, git-absorb)."
  if command -v pacman >/dev/null; then sudo pacman -S --needed base-devel
  elif command -v apt-get >/dev/null; then sudo apt-get install -y build-essential
  elif command -v dnf >/dev/null; then sudo dnf install -y gcc make
  else echo "Installe un compilateur C puis relance." >&2; exit 1
  fi
fi

export PATH="$HOME/.local/bin:$PATH"
command -v mise >/dev/null || curl -fsSL https://mise.run | sh
