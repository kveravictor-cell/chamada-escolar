# Chamada e Notas

Aplicativo em português para registrar a frequência e as avaliações de uma turma. A chamada mantém o histórico, as justificativas, as fotos de atestados e o relatório de frequência em PDF.

## Abrir no computador

Extraia o ZIP. Em um terminal aberto na pasta extraída, rode `python -m http.server 8000` e acesse [http://localhost:8000](http://localhost:8000). Com o Flask instalado, também é possível rodar `python app.py` e acessar [http://127.0.0.1:5000](http://127.0.0.1:5000).

Use sempre o mesmo endereço, porta e perfil de navegador para acessar seus dados locais.

## Registrar notas

Abra uma turma, selecione **Lançar notas** e clique em **Nova avaliação**. Informe o nome, a data e as notas dos alunos na escala de 0 a 10. O campo vazio representa nota pendente. As avaliações salvas podem ser consultadas, editadas e excluídas na mesma tela.

## Trazer dados do Chamada Escolar

No aplicativo anterior, abra **Backup → Fazer backup**. No novo aplicativo, abra **Backup → Restaurar backup** e selecione o arquivo JSON. A restauração substitui os dados do novo aplicativo. Os backups gerados no novo projeto também incluem as avaliações e notas.

Os dados são guardados no navegador. O aplicativo não sincroniza entre aparelhos. O modo offline depende de uma primeira visita bem-sucedida via HTTPS ou localhost.
