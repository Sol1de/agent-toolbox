# Chargé par install.sh, sous Git Bash.
# winget ne met pas à jour le PATH du shell en cours.
export PATH="$PATH:$(cygpath "$LOCALAPPDATA")/Microsoft/WinGet/Links"
command -v mise >/dev/null || winget install --exact --id jdx.mise

# Compilateur C++ pour les outils compilés par cargo.
vswhere="$(cygpath "${PROGRAMFILES:-C:\\Program Files} (x86)")/Microsoft Visual Studio/Installer/vswhere.exe"
if [ ! -x "$vswhere" ] || [ -z "$("$vswhere" -products '*' -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath)" ]; then
  winget install --exact --id Microsoft.VisualStudio.2022.BuildTools \
    --override "--passive --wait --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"
fi
