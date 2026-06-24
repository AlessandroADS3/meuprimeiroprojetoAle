from pathlib import Path
import shutil
import subprocess
import sys

# Caminho do projeto dentro de Downloads
PROJECT_ROOT = Path.home() / "Downloads" / "oficinaGET-main" / "oficinaGET-main"
# Arquivo que será aberto automaticamente no VS Code
TARGET_FILE = PROJECT_ROOT / "app" / "EstoqueScreen" / "index.tsx"

# Caminho padrão do executável do VS Code no Windows
DEFAULT_CODE_PATH = Path(r"C:\Users\admin\AppData\Local\Programs\Microsoft VS Code\Code.exe")


def find_vscode_executable() -> Path:
    """Retorna o executável do VS Code se estiver disponível."""
    code_cmd = shutil.which("code")
    if code_cmd:
        return Path(code_cmd)
    if DEFAULT_CODE_PATH.exists():
        return DEFAULT_CODE_PATH
    raise FileNotFoundError(
        "VS Code não encontrado. Instale o comando 'code' no PATH ou ajuste o caminho do executável no script."
    )


def open_project_in_vscode(code_exe: Path, project_root: Path, target_file: Path) -> None:
    """Abre a pasta do projeto e o arquivo específico no VS Code."""
    if not project_root.exists():
        raise FileNotFoundError(f"Pasta do projeto não encontrada: {project_root}")
    if not target_file.exists():
        raise FileNotFoundError(f"Arquivo não encontrado: {target_file}")

    subprocess.Popen([str(code_exe), str(project_root), str(target_file)], shell=False)
    print(f"Abrindo VS Code em: {project_root}")
    print(f"Abrindo arquivo: {target_file}")


def main() -> int:
    try:
        code_exe = find_vscode_executable()
        open_project_in_vscode(code_exe, PROJECT_ROOT, TARGET_FILE)
        return 0
    except Exception as error:
        print(f"Erro: {error}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
