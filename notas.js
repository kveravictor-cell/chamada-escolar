const formularioAvaliacao = document.getElementById("form-avaliacao");
const listaAvaliacoes = document.getElementById("lista-avaliacoes");
const statusNotas = document.getElementById("notas-status");
const erroAvaliacao = document.getElementById("avaliacao-erro");
let avaliacaoEmEdicao = null;

function validarAvaliacoes(registros, turmasBackup, alunosBackup) {
    if (registros === undefined) return true;
    if (!Array.isArray(registros)) return false;

    const ids = new Set();
    return registros.every(avaliacao => {
        if (!avaliacao || typeof avaliacao.id !== "string" || ids.has(avaliacao.id) ||
            typeof avaliacao.nome !== "string" || !avaliacao.nome.trim() ||
            typeof avaliacao.data !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(avaliacao.data) ||
            !turmasBackup.some(turma => turma?.id === avaliacao.turmaId) ||
            !avaliacao.notas || typeof avaliacao.notas !== "object" ||
            Array.isArray(avaliacao.notas)) return false;

        ids.add(avaliacao.id);
        return Object.entries(avaliacao.notas).every(([id, nota]) =>
            Number.isFinite(nota) && nota >= 0 && nota <= 10 &&
            alunosBackup.some(aluno => aluno?.turmaId === avaliacao.turmaId && String(aluno.id) === id)
        );
    });
}

function abrirNotas() {
    esconderTodasAsTelas();
    document.getElementById("tela-notas").classList.remove("oculto");
    document.getElementById("notas-turma").textContent = turmaAtual.nome;
    statusNotas.textContent = "";
    fecharAvaliacao();
    mostrarAvaliacoes();
}

function fecharAvaliacao() {
    formularioAvaliacao.reset();
    erroAvaliacao.textContent = "";
    formularioAvaliacao.classList.add("oculto");
    avaliacaoEmEdicao = null;
}

function editarAvaliacao(avaliacao = null) {
    const alunosTurma = alunos.filter(aluno => aluno.turmaId === turmaAtual.id);
    if (!alunosTurma.length) {
        statusNotas.textContent = "Cadastre um aluno na turma antes de lançar notas.";
        return;
    }

    avaliacaoEmEdicao = avaliacao;
    const hoje = new Date();
    hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
    document.getElementById("avaliacao-titulo").textContent =
        avaliacao ? "Editar avaliação" : "Nova avaliação";
    const nome = document.getElementById("avaliacao-nome");
    nome.value = avaliacao?.nome ?? "";
    document.getElementById("avaliacao-data").value = avaliacao?.data ?? hoje.toISOString().slice(0, 10);

    const campos = document.getElementById("avaliacao-alunos");
    campos.replaceChildren();
    alunosTurma.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    for (const aluno of alunosTurma) {
        const rotulo = document.createElement("label");
        rotulo.className = "nota-aluno";
        const nomeAluno = document.createElement("span");
        nomeAluno.textContent = aluno.nome;
        const campo = document.createElement("input");
        campo.type = "text";
        campo.inputMode = "decimal";
        campo.dataset.alunoId = aluno.id;
        campo.setAttribute("aria-label", "Nota de " + aluno.nome);
        const nota = avaliacao?.notas[aluno.id];
        campo.value = nota === undefined ? "" : String(nota).replace(".", ",");
        rotulo.append(nomeAluno, campo);
        campos.append(rotulo);
    }

    statusNotas.textContent = "";
    erroAvaliacao.textContent = "";
    formularioAvaliacao.classList.remove("oculto");
    nome.focus();
}

function atualizarAvaliacoes(registros, mensagem) {
    try {
        salvarDiario({ turmas, alunos, chamadas, avaliacoes: registros });
    } catch (erro) {
        console.error(erro);
        const destino = formularioAvaliacao.classList.contains("oculto") ? statusNotas : erroAvaliacao;
        destino.textContent = "Não foi possível salvar. Verifique se o navegador permite armazenar dados e se há espaço disponível.";
        destino.scrollIntoView({ block: "nearest" });
        return;
    }

    avaliacoes = registros;
    fecharAvaliacao();
    mostrarAvaliacoes();
    statusNotas.textContent = mensagem;
    statusNotas.focus();
}

function gerarIdAvaliacao() {
    const prefixo = "avaliacao-" + Date.now().toString(36);
    let id = prefixo;
    let sufixo = 0;
    while (avaliacoes.some(avaliacao => avaliacao.id === id)) {
        sufixo += 1;
        id = prefixo + "-" + sufixo;
    }
    return id;
}

function salvarAvaliacao(evento) {
    evento.preventDefault();
    erroAvaliacao.textContent = "";
    const campoNome = document.getElementById("avaliacao-nome");
    const nome = campoNome.value.trim();
    if (!nome) {
        erroAvaliacao.textContent = "Informe o nome da avaliação.";
        campoNome.focus();
        return;
    }

    const campoData = document.getElementById("avaliacao-data");
    if (!campoData.value || !campoData.validity.valid) {
        erroAvaliacao.textContent = "Informe uma data válida para a avaliação.";
        campoData.focus();
        return;
    }

    const notas = {};
    for (const campo of formularioAvaliacao.querySelectorAll("[data-aluno-id]")) {
        const valor = campo.value.trim().replace(",", ".");
        if (!valor) continue;

        const nota = Number(valor);
        if (!/^\d+(\.\d{1,2})?$/.test(valor) || nota > 10) {
            erroAvaliacao.textContent = campo.getAttribute("aria-label") + ": use uma nota de 0 a 10 com até duas casas decimais.";
            campo.focus();
            return;
        }
        notas[campo.dataset.alunoId] = nota;
    }

    const avaliacao = {
        id: avaliacaoEmEdicao?.id ?? gerarIdAvaliacao(),
        turmaId: turmaAtual.id,
        nome,
        data: campoData.value,
        notas
    };
    const registros = avaliacoes.filter(registro => registro.id !== avaliacao.id);
    registros.push(avaliacao);
    atualizarAvaliacoes(registros, "Notas salvas.");
}

function mostrarAvaliacoes() {
    const registros = avaliacoes
        .filter(avaliacao => avaliacao.turmaId === turmaAtual.id)
        .sort((a, b) => b.data.localeCompare(a.data) || a.nome.localeCompare(b.nome, "pt-BR"));
    const alunosTurma = alunos.filter(aluno => aluno.turmaId === turmaAtual.id);
    listaAvaliacoes.replaceChildren();

    if (!registros.length) {
        listaAvaliacoes.textContent = "Nenhuma avaliação lançada nesta turma.";
        return;
    }

    const formatador = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
    for (const avaliacao of registros) {
        const item = document.createElement("article");
        item.className = "avaliacao-card";
        const titulo = document.createElement("h3");
        titulo.textContent = avaliacao.nome;
        const data = document.createElement("p");
        data.textContent = formatarData(avaliacao.data);

        const resumo = document.createElement("details");
        const cabecalho = document.createElement("summary");
        const preenchidas = alunosTurma.filter(aluno => avaliacao.notas[aluno.id] !== undefined).length;
        cabecalho.textContent = "Ver notas (" + preenchidas + " de " + alunosTurma.length + ")";
        const notas = document.createElement("dl");
        for (const aluno of alunosTurma) {
            const nome = document.createElement("dt");
            nome.textContent = aluno.nome;
            const valor = document.createElement("dd");
            const nota = avaliacao.notas[aluno.id];
            valor.textContent = nota === undefined ? "Pendente" : formatador.format(nota);
            notas.append(nome, valor);
        }
        resumo.append(cabecalho, notas);

        const acoes = document.createElement("div");
        acoes.className = "notas-acoes";
        const editar = document.createElement("button");
        editar.type = "button";
        editar.textContent = "Editar notas";
        editar.addEventListener("click", () => editarAvaliacao(avaliacao));
        const excluir = document.createElement("button");
        excluir.type = "button";
        excluir.className = "botao-secundario";
        excluir.textContent = "Excluir avaliação";
        excluir.addEventListener("click", () => {
            if (confirm("Excluir a avaliação " + avaliacao.nome + " e todas as suas notas?")) {
                atualizarAvaliacoes(avaliacoes.filter(registro => registro.id !== avaliacao.id), "Avaliação excluída.");
            }
        });
        acoes.append(editar, excluir);
        item.append(titulo, data, resumo, acoes);
        listaAvaliacoes.append(item);
    }
}

document.getElementById("nova-avaliacao").addEventListener("click", () => editarAvaliacao());
document.getElementById("cancelar-avaliacao").addEventListener("click", fecharAvaliacao);
formularioAvaliacao.addEventListener("submit", salvarAvaliacao);
