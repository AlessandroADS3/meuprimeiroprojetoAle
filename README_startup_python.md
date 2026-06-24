# Abrir Projeto oficinaGET-main no VS Code na Inicialização do Windows

Este guia cria um script Python que abre automaticamente o VS Code no projeto `oficinaGET-main` e o arquivo `app/EstoqueScreen/index.tsx`.

## Passo a passo

1. Certifique-se de ter Python instalado.
2. Salve o script `start_vscode_oficinaGET.py` na pasta do projeto:
   - `c:\Users\admin\Downloads\oficinaGET-main\oficinaGET-main\start_vscode_oficinaGET.py`
3. Execute o script manualmente para confirmar:
   - `C:\Python314\python.exe c:\Users\admin\Downloads\oficinaGET-main\oficinaGET-main\start_vscode_oficinaGET.py`
4. Se funcionar, crie um atalho na pasta de inicialização do Windows:
   - Pressione `Win + R`
   - Digite `shell:startup`
   - Crie um novo atalho que execute o Python com o script como argumento.
   - Exemplo do campo "Destino" do atalho:
     ```
     "C:\Python314\python.exe" "C:\Users\admin\Downloads\oficinaGET-main\oficinaGET-main\start_vscode_oficinaGET.py"
     ```

## Detalhes do script

O script faz o seguinte:
- encontra o executável `code` do VS Code no PATH
- usa o caminho padrão `C:\Users\admin\AppData\Local\Programs\Microsoft VS Code\bin\code.cmd` se necessário
- abre a pasta do projeto e o arquivo `app/EstoqueScreen/index.tsx`

## Ajustes

Se o VS Code estiver instalado em outro local, atualize `DEFAULT_CODE_CMD` no script.
Se quiser abrir outro arquivo, altere `TARGET_FILE`.
