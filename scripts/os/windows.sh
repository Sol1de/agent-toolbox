# Sourced by install.sh, under Git Bash.
# winget does not update the PATH of the running shell.
export PATH="$PATH:$(cygpath "$LOCALAPPDATA")/Microsoft/WinGet/Links"
command -v mise >/dev/null || winget install --exact --id jdx.mise

# C++ compiler for the tools built by cargo.
vswhere="$(cygpath "${PROGRAMFILES:-C:\\Program Files} (x86)")/Microsoft Visual Studio/Installer/vswhere.exe"
if [ ! -x "$vswhere" ] || [ -z "$("$vswhere" -products '*' -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath)" ]; then
  winget install --exact --id Microsoft.VisualStudio.2022.BuildTools \
    --override "--passive --wait --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"
fi
