# Sourced by install.sh.
if ! command -v cc >/dev/null; then
  echo "C compiler required (mergiraf, git-absorb)."
  if command -v pacman >/dev/null; then sudo pacman -S --needed base-devel
  elif command -v apt-get >/dev/null; then sudo apt-get install -y build-essential
  elif command -v dnf >/dev/null; then sudo dnf install -y gcc make
  else echo "Install a C compiler, then run again." >&2; exit 1
  fi
fi

export PATH="$HOME/.local/bin:$PATH"
command -v mise >/dev/null || curl -fsSL https://mise.run | sh
