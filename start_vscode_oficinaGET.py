from pathlib import Path
import shutil
import subprocess
import sys

# Caminho do projeto dentro de Downloads
PROJECT_ROOT = Path.home() / "Downloads" / "oficinaGET-main" / "oficinaGET-main"
# Arquivo específico que será aberto no VS Code
TARGET_FILE = PROJECT_ROOT / "app" / "EstoqueScreen" / "index.tsx"

# Caminho padrão do VS Code no Windows (ajuste se estiver em outro local)
DEFAULT_CODE_CMD = Path(r"C:\Users\admin\AppData\Local\Programs\Microsoft VS Code\bin\code.cmd")


def find_vscode_command() -> Path:
    """Encontra o comando do VS Code no PATH ou usa o caminho padrão."""
    code_cmd = shutil.which("code")
    if code_cmd:
        return Path(code_cmd)

    if DEFAULT_CODE_CMD.exists():
        return DEFAULT_CODE_CMD

    raise FileNotFoundError(
        "VS Code não encontrado. Instale o comando 'code' no PATH ou atualize DEFAULT_CODE_CMD no script."
    )


def open_vscode(project_root: Path, target_file: Path) -> None:
    """Abre a pasta do projeto e o arquivo alvo no VS Code."""
    if not project_root.exists():
        raise FileNotFoundError(f"Pasta do projeto não encontrada: {project_root}")

    if not target_file.exists():
        raise FileNotFoundError(f"Arquivo não encontrado: {target_file}")

    code_cmd = find_vscode_command()
    subprocess.Popen([str(code_cmd), str(project_root), str(target_file)], shell=False)
    print(f"Abrindo VS Code no projeto: {project_root}")
    print(f"Abrindo arquivo: {target_file}")


def main() -> int:
    try:
        open_vscode(PROJECT_ROOT, TARGET_FILE)
        return 0
    except Exception as error:
        print(f"Erro: {error}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
