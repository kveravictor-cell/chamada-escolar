console.log("jsPDF:", window.jspdf);
console.log("jsPDF disponível:", typeof window.jspdf?.jsPDF);

// ==========================================
// 📚 CHAMADA ESCOLAR
// ==========================================


// ==========================================
// DADOS
// ==========================================

let turmas =
    JSON.parse(localStorage.getItem("turmas")) || [];

let alunos =
    JSON.parse(localStorage.getItem("alunos")) || [];

let chamadas =
    JSON.parse(localStorage.getItem("chamadas")) || [];


// ==========================================
// CONTROLE
// ==========================================

let turmaAtual = null;

let chamadaAtual = [];

// ID da chamada que está sendo editada.
// Se for null, significa que é uma chamada nova.
let chamadaEmEdicaoId = null;


// ==========================================
// INICIALIZAÇÃO
// ==========================================

mostrarTurmas();


// ==========================================
// CONTROLE DAS TELAS
// ==========================================

function esconderTodasAsTelas() {

    document
        .getElementById("tela-inicial")
        .classList.add("oculto");

    document
        .getElementById("tela-cadastro")
        .classList.add("oculto");

    document
        .getElementById("tela-turma")
        .classList.add("oculto");

    document
        .getElementById("tela-cadastro-aluno")
        .classList.add("oculto");

    document
        .getElementById("tela-chamada")
        .classList.add("oculto");

    document
        .getElementById("tela-historico")
        .classList.add("oculto");

    document
        .getElementById("tela-relatorio")
        .classList.add("oculto");

    document
        .getElementById("tela-detalhes-aluno")
        .classList.add("oculto");
}


// ==========================================
// TURMAS
// ==========================================

function abrirCadastroTurma() {

    esconderTodasAsTelas();

    document
        .getElementById("tela-cadastro")
        .classList.remove("oculto");
}


function voltarInicio() {

    esconderTodasAsTelas();

    document
        .getElementById("tela-inicial")
        .classList.remove("oculto");

    mostrarTurmas();
}


function salvarTurma() {

    const nome =
        document
            .getElementById("nome-turma")
            .value
            .trim();

    const disciplina =
        document
            .getElementById("disciplina")
            .value
            .trim();


    if (!nome) {

        alert(
            "Digite o nome da turma."
        );

        return;
    }


    const novaTurma = {

        id: Date.now(),

        nome: nome,

        disciplina: disciplina

    };


    turmas.push(
        novaTurma
    );


    localStorage.setItem(
        "turmas",
        JSON.stringify(turmas)
    );


    document
        .getElementById("nome-turma")
        .value = "";


    document
        .getElementById("disciplina")
        .value = "";


    voltarInicio();
}


function mostrarTurmas() {

    const lista =
        document.getElementById(
            "lista-turmas"
        );


    if (!lista) {
        return;
    }


    lista.innerHTML = "";


    if (turmas.length === 0) {

        lista.innerHTML = `

            <p>
                Nenhuma turma cadastrada.
            </p>

        `;

        return;
    }


    turmas.forEach(
        turma => {

            const div =
                document.createElement(
                    "div"
                );


            div.classList.add(
                "turma"
            );


            div.onclick =
                function() {

                    abrirTurma(
                        turma.id
                    );

                };


            const quantidadeAlunos =
                alunos.filter(
                    aluno =>
                        aluno.turmaId ===
                        turma.id
                ).length;


            div.innerHTML = `

                <h3>
                    ${turma.nome}
                </h3>

                <p>
                    ${
                        turma.disciplina ||
                        "Sem disciplina"
                    }
                </p>

                <p>
                    ${quantidadeAlunos}
                    aluno(s)
                </p>

            `;


            lista.appendChild(
                div
            );

        }
    );
}


// ==========================================
// ABRIR TURMA
// ==========================================

function abrirTurma(id) {

    turmaAtual =
        turmas.find(
            turma =>
                turma.id === id
        );


    if (!turmaAtual) {
        return;
    }


    esconderTodasAsTelas();


    document
        .getElementById("tela-turma")
        .classList.remove("oculto");


    document
        .getElementById("titulo-turma")
        .textContent =
        turmaAtual.nome;


    document
        .getElementById("disciplina-turma")
        .textContent =
        turmaAtual.disciplina || "";


    document
        .getElementById("data-aula")
        .value = "";


    document
        .getElementById("aula-dupla")
        .checked = false;


    mostrarAlunos();
}


// ==========================================
// ALUNOS
// ==========================================

function mostrarAlunos() {

    const lista =
        document.getElementById(
            "lista-alunos"
        );


    lista.innerHTML = "";


    const alunosDaTurma =
    alunos
        .filter(
            aluno =>
                aluno.turmaId ===
                turmaAtual.id
        )
        .sort((a, b) =>
            a.nome.localeCompare(
                b.nome,
                "pt-BR",
                { sensitivity: "base" }
            )
        );


    if (
        alunosDaTurma.length === 0
    ) {

        lista.innerHTML = `

            <p>
                Nenhum aluno cadastrado.
            </p>

        `;

        return;
    }


    alunosDaTurma.forEach(
        (aluno, index) => {

            const div =
                document.createElement(
                    "div"
                );


            div.classList.add(
                "aluno"
            );


            div.innerHTML = `

                <strong>
                    ${index + 1}.
                    ${aluno.nome}
                </strong>

            `;


            lista.appendChild(
                div
            );

        }
    );
}


function abrirCadastroAluno() {

    esconderTodasAsTelas();


    document
        .getElementById(
            "tela-cadastro-aluno"
        )
        .classList.remove(
            "oculto"
        );


    document
        .getElementById(
            "nome-aluno"
        )
        .value = "";


    document
        .getElementById(
            "nome-aluno"
        )
        .focus();
}


function salvarAluno() {

    const nome =
        document
            .getElementById(
                "nome-aluno"
            )
            .value
            .trim();


    if (!nome) {

        alert(
            "Digite o nome do aluno."
        );

        return;
    }


    const novoAluno = {

        id: Date.now(),

        nome: nome,

        turmaId:
            turmaAtual.id

    };


    alunos.push(
        novoAluno
    );


    localStorage.setItem(
        "alunos",
        JSON.stringify(alunos)
    );


    voltarTurma();
}


function voltarTurma() {

    esconderTodasAsTelas();


    document
        .getElementById(
            "tela-turma"
        )
        .classList.remove(
            "oculto"
        );


    mostrarAlunos();
}



// ==========================================
// APOIO PARA AULA NORMAL E AULA DUPLA
// ==========================================

function criarSituacaoAula(
    status = "pendente",
    justificativa = "",
    atestado = null
) {
    return {
        status,
        justificativa,
        atestado
    };
}


function garantirAulasRegistro(
    registro,
    aulaDupla = true
) {
    if (!aulaDupla) {
        return registro;
    }

    if (
        !Array.isArray(registro.aulas) ||
        registro.aulas.length < 2
    ) {
        const statusAntigo =
            registro.status || "pendente";

        const justificativaAntiga =
            registro.justificativa || "";

        const atestadoAntigo =
            registro.atestado || null;

        registro.aulas = [
            criarSituacaoAula(
                statusAntigo,
                justificativaAntiga,
                atestadoAntigo
            ),
            criarSituacaoAula(
                statusAntigo,
                justificativaAntiga,
                atestadoAntigo
            )
        ];
    }

    return registro;
}


function obterSituacoesRegistro(
    chamada,
    registro
) {
    if (chamada.aulaDupla) {
        if (
            Array.isArray(registro.aulas) &&
            registro.aulas.length >= 2
        ) {
            return [
                registro.aulas[0],
                registro.aulas[1]
            ];
        }

        // Compatibilidade com chamadas duplas antigas:
        // o único status antigo valia para as duas aulas.
        const situacaoAntiga =
            criarSituacaoAula(
                registro.status || "pendente",
                registro.justificativa || "",
                registro.atestado || null
            );

        return [
            { ...situacaoAntiga },
            { ...situacaoAntiga }
        ];
    }

    if (
        Array.isArray(registro.aulas) &&
        registro.aulas.length > 0
    ) {
        return [registro.aulas[0]];
    }

    return [
        criarSituacaoAula(
            registro.status || "pendente",
            registro.justificativa || "",
            registro.atestado || null
        )
    ];
}


function contarSituacoesChamada(
    chamada
) {
    const totais = {
        presente: 0,
        falta: 0,
        justificada: 0,
        pendente: 0
    };

    chamada.alunos.forEach(
        registro => {
            obterSituacoesRegistro(
                chamada,
                registro
            ).forEach(
                situacao => {
                    const status =
                        situacao.status || "pendente";

                    if (
                        Object.prototype.hasOwnProperty.call(
                            totais,
                            status
                        )
                    ) {
                        totais[status]++;
                    }
                }
            );
        }
    );

    return totais;
}


// ==========================================
// ABRIR CHAMADA
// ==========================================

function abrirChamada() {

    // Fluxo normal = nova chamada
    chamadaEmEdicaoId = null;

    const botaoSalvar =
        document.querySelector(
            '#tela-chamada button[onclick="salvarChamada()"]'
        );

    if (botaoSalvar) {
        botaoSalvar.textContent = "💾 Salvar chamada";
    }

    const data =
        document
            .getElementById("data-aula")
            .value;


    const aulaDupla =
        document
            .getElementById("aula-dupla")
            .checked;


    if (!data) {

        alert(
            "Selecione a data da aula."
        );

        return;
    }


    const alunosDaTurma =
    alunos
        .filter(
            aluno =>
                aluno.turmaId ===
                turmaAtual.id
        )
        .sort((a, b) =>
            a.nome.localeCompare(
                b.nome,
                "pt-BR",
                { sensitivity: "base" }
            )
        );


    if (
        alunosDaTurma.length === 0
    ) {

        alert(
            "Cadastre os alunos antes de fazer a chamada."
        );

        return;
    }


    // ==========================================
    // VERIFICAR CHAMADA DUPLICADA
    // ==========================================

    const chamadaExistente =
        chamadas.find(
            chamada =>
                chamada.turmaId === turmaAtual.id &&
                chamada.data === data
        );


    if (chamadaExistente) {

        alert(

            "⚠️ JÁ EXISTE UMA CHAMADA PARA ESTA DATA.\n\n" +

            "Turma: " +
            turmaAtual.nome +
            "\n" +

            "Data: " +
            formatarData(data) +
            "\n\n" +

            "A chamada não será criada novamente.\n\n" +

            "Para alterar esta chamada, utilize o Histórico de chamadas."

        );

        return;
    }


    // ==========================================
    // ABRIR TELA DA CHAMADA
    // ==========================================

    esconderTodasAsTelas();


    document
        .getElementById("tela-chamada")
        .classList.remove("oculto");


    document
        .getElementById("titulo-chamada")
        .textContent =
        turmaAtual.nome;


    document
        .getElementById("data-chamada-texto")
        .textContent =
        formatarData(data);


    // ==========================================
    // CRIAR CHAMADA
    // ==========================================

    chamadaAtual =
        alunosDaTurma.map(
            aluno => {

                if (aulaDupla) {
                    return {
                        alunoId: aluno.id,
                        nome: aluno.nome,
                        aulas: [
                            criarSituacaoAula(),
                            criarSituacaoAula()
                        ]
                    };
                }

                return {
                    alunoId: aluno.id,
                    nome: aluno.nome,
                    status: "pendente",
                    justificativa: "",
                    atestado: null
                };

            }
        );


    mostrarListaChamada();

}


// ==========================================
// LISTA DA CHAMADA
// ==========================================

function textoSituacao(
    status
) {
    if (status === "presente") {
        return "🟢 Presença confirmada";
    }

    if (status === "falta") {
        return "🔴 Falta registrada";
    }

    if (status === "justificada") {
        return "🟡 Falta justificada";
    }

    return "⚪ Aguardando chamada";
}


function botoesSituacao(
    index,
    aula = null
) {
    const parametroAula =
        aula === null
            ? ""
            : `, ${aula}`;

    return `
        <button
            class="presente"
            type="button"
            onclick="marcarPresente(${index}${parametroAula})"
        >
            🟢 Presente
        </button>

        <button
            class="faltou"
            type="button"
            onclick="marcarFalta(${index}${parametroAula})"
        >
            🔴 Falta
        </button>

        <button
            class="justificada"
            type="button"
            onclick="marcarJustificada(${index}${parametroAula})"
        >
            🟡 Justificar
        </button>
    `;
}


function campoJustificativa(
    index,
    situacao,
    aula = null
) {
    if (situacao.status !== "justificada") {
        return "";
    }

    const sufixo =
        aula === null
            ? `${index}`
            : `${index}-${aula}`;

    const parametroAula =
        aula === null
            ? ""
            : `, ${aula}`;

    return `
        <div class="campo-justificativa">
            <label>
                Motivo da falta:
            </label>

            <textarea
                id="justificativa-${sufixo}"
                placeholder="Digite o motivo da falta..."
                onchange="salvarTextoJustificativa(${index}${parametroAula})"
            >${situacao.justificativa || ""}</textarea>

            <div class="campo-atestado">
                <label>
                    📎 Atestado:
                </label>

                <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onchange="selecionarAtestado(${index}, this${parametroAula})"
                >

                <p>
                    ${
                        situacao.atestado
                            ? "✅ Atestado anexado"
                            : "Nenhum atestado anexado."
                    }
                </p>
            </div>
        </div>
    `;
}


function mostrarListaChamada() {
    const lista =
        document.getElementById(
            "lista-chamada"
        );

    lista.innerHTML = "";

    const aulaDupla =
        document
            .getElementById("aula-dupla")
            .checked;

    chamadaAtual.forEach(
        (registro, index) => {
            if (!registro.alunoId) {
                return;
            }

            const div =
                document.createElement(
                    "div"
                );

            div.classList.add(
                "registro-chamada"
            );

            if (aulaDupla) {
                garantirAulasRegistro(
                    registro,
                    true
                );

                const aula1 =
                    registro.aulas[0];

                const aula2 =
                    registro.aulas[1];

                div.innerHTML = `
                    <div class="nome-aluno-chamada">
                        <strong>
                            ${registro.nome}
                        </strong>
                    </div>

                    <div
                        style="
                            margin-top:12px;
                            padding:10px;
                            border:1px solid #ddd;
                            border-radius:8px;
                        "
                    >
                        <strong>1ª aula</strong>

                        <div style="margin:6px 0;">
                            ${textoSituacao(aula1.status)}
                        </div>

                        <div class="botoes-chamada">
                            ${botoesSituacao(index, 0)}
                        </div>

                        ${campoJustificativa(index, aula1, 0)}
                    </div>

                    <div
                        style="
                            margin-top:12px;
                            padding:10px;
                            border:1px solid #ddd;
                            border-radius:8px;
                        "
                    >
                        <strong>2ª aula</strong>

                        <div style="margin:6px 0;">
                            ${textoSituacao(aula2.status)}
                        </div>

                        <div class="botoes-chamada">
                            ${botoesSituacao(index, 1)}
                        </div>

                        ${campoJustificativa(index, aula2, 1)}
                    </div>
                `;
            }
            else {
                const situacao =
                    Array.isArray(registro.aulas)
                        ? registro.aulas[0]
                        : registro;

                div.innerHTML = `
                    <div class="nome-aluno-chamada">
                        <strong>
                            ${registro.nome}
                        </strong>

                        <div style="margin-top:4px;">
                            ${textoSituacao(situacao.status)}
                        </div>
                    </div>

                    <div class="botoes-chamada">
                        ${botoesSituacao(index)}
                    </div>

                    ${campoJustificativa(index, situacao)}
                `;
            }

            lista.appendChild(div);
        }
    );
}


function obterSituacaoEdicao(
    index,
    aula = null
) {
    const registro =
        chamadaAtual[index];

    if (!registro) {
        return null;
    }

    if (aula !== null) {
        garantirAulasRegistro(
            registro,
            true
        );

        return registro.aulas[aula];
    }

    if (
        Array.isArray(registro.aulas) &&
        registro.aulas.length > 0
    ) {
        return registro.aulas[0];
    }

    return registro;
}


// ==========================================
// PRESENTE
// ==========================================

function marcarPresente(
    index,
    aula = null
) {
    const situacao =
        obterSituacaoEdicao(
            index,
            aula
        );

    if (!situacao) {
        return;
    }

    situacao.status = "presente";
    situacao.justificativa = "";
    situacao.atestado = null;

    mostrarListaChamada();
}


// ==========================================
// FALTA
// ==========================================

function marcarFalta(
    index,
    aula = null
) {
    const situacao =
        obterSituacaoEdicao(
            index,
            aula
        );

    if (!situacao) {
        return;
    }

    situacao.status = "falta";
    situacao.justificativa = "";
    situacao.atestado = null;

    mostrarListaChamada();
}


// ==========================================
// JUSTIFICADA
// ==========================================

function marcarJustificada(
    index,
    aula = null
) {
    const situacao =
        obterSituacaoEdicao(
            index,
            aula
        );

    if (!situacao) {
        return;
    }

    situacao.status = "justificada";

    if (!situacao.justificativa) {
        situacao.justificativa = "";
    }

    mostrarListaChamada();
}


// ==========================================
// SALVAR JUSTIFICATIVA
// ==========================================

function salvarTextoJustificativa(
    index,
    aula = null
) {
    const sufixo =
        aula === null
            ? `${index}`
            : `${index}-${aula}`;

    const campo =
        document.getElementById(
            `justificativa-${sufixo}`
        );

    if (!campo) {
        return;
    }

    const situacao =
        obterSituacaoEdicao(
            index,
            aula
        );

    if (!situacao) {
        return;
    }

    situacao.justificativa =
        campo.value;
}


// ==========================================
// ATESTADO
// ==========================================

function selecionarAtestado(
    index,
    input,
    aula = null
) {
    const arquivo =
        input.files[0];

    if (!arquivo) {
        return;
    }

    if (
        !arquivo.type.startsWith(
            "image/"
        )
    ) {
        alert(
            "Selecione uma imagem."
        );

        return;
    }

    const leitor =
        new FileReader();

    leitor.onload =
        function(event) {
            comprimirImagem(
                event.target.result,
                function(
                    imagemComprimida
                ) {
                    const situacao =
                        obterSituacaoEdicao(
                            index,
                            aula
                        );

                    if (!situacao) {
                        return;
                    }

                    situacao.atestado =
                        imagemComprimida;

                    mostrarListaChamada();
                }
            );
        };

    leitor.readAsDataURL(
        arquivo
    );
}


// ==========================================
// COMPRIMIR IMAGEM
// ==========================================

function comprimirImagem(
    imagem,
    callback
) {

    const img =
        new Image();


    img.onload =
        function() {

            const canvas =
                document.createElement(
                    "canvas"
                );


            const tamanhoMaximo =
                1200;


            let largura =
                img.width;


            let altura =
                img.height;


            if (
                largura >
                tamanhoMaximo
            ) {

                altura =
                    altura *
                    (
                        tamanhoMaximo /
                        largura
                    );


                largura =
                    tamanhoMaximo;
            }


            if (
                altura >
                tamanhoMaximo
            ) {

                largura =
                    largura *
                    (
                        tamanhoMaximo /
                        altura
                    );


                altura =
                    tamanhoMaximo;
            }


            canvas.width =
                largura;


            canvas.height =
                altura;


            const contexto =
                canvas.getContext(
                    "2d"
                );


            contexto.drawImage(
                img,
                0,
                0,
                largura,
                altura
            );


            const resultado =
                canvas.toDataURL(
                    "image/jpeg",
                    0.7
                );


            callback(
                resultado
            );

        };


    img.src = imagem;
}


// ==========================================
// SALVAR CHAMADA
// ==========================================

function salvarChamada() {
    const aulaDupla =
        document
            .getElementById(
                "aula-dupla"
            )
            .checked;

    const temPendente =
        chamadaAtual.some(
            registro => {
                if (aulaDupla) {
                    garantirAulasRegistro(
                        registro,
                        true
                    );

                    return registro.aulas.some(
                        aula =>
                            aula.status === "pendente"
                    );
                }

                const situacao =
                    Array.isArray(registro.aulas)
                        ? registro.aulas[0]
                        : registro;

                return situacao.status === "pendente";
            }
        );

    if (temPendente) {
        alert(
            "⚠️ Ainda existem alunos sem chamada.\n\n" +
            "Marque Presente, Falta ou Justificada em todas as aulas."
        );
        return;
    }

    if (chamadaEmEdicaoId !== null) {
        const indiceChamada =
            chamadas.findIndex(
                chamada =>
                    chamada.id === chamadaEmEdicaoId
            );

        if (indiceChamada === -1) {
            alert(
                "Não foi possível encontrar a chamada para edição."
            );
            chamadaEmEdicaoId = null;
            return;
        }

        chamadas[indiceChamada].alunos =
            chamadaAtual.map(
                aluno => ({ ...aluno })
            );

        try {
            localStorage.setItem(
                "chamadas",
                JSON.stringify(chamadas)
            );
        }
        catch (erro) {
            console.error(erro);
            alert(
                "Não foi possível salvar as alterações da chamada."
            );
            return;
        }

        chamadaEmEdicaoId = null;

        alert(
            "✅ Chamada atualizada com sucesso!"
        );

        abrirHistorico();
        return;
    }

    const data =
        document
            .getElementById(
                "data-aula"
            )
            .value;

    if (!data) {
        alert(
            "Selecione a data da aula."
        );
        return;
    }

    const registro = {
        id: Date.now(),
        turmaId: turmaAtual.id,
        data,
        aulaDupla,
        alunos:
            chamadaAtual.map(
                aluno => ({ ...aluno })
            )
    };

    chamadas.push(registro);

    try {
        localStorage.setItem(
            "chamadas",
            JSON.stringify(chamadas)
        );
    }
    catch (erro) {
        chamadas.pop();
        console.error(erro);
        alert(
            "Não foi possível salvar a chamada. " +
            "O armazenamento pode estar cheio."
        );
        return;
    }

    const totais =
        contarSituacoesChamada(
            registro
        );

    alert(
        `Chamada salva!\n\n` +
        `Presenças: ${totais.presente}\n` +
        `Faltas registradas: ${totais.falta + totais.justificada}\n` +
        `Justificadas: ${totais.justificada}\n` +
        `Faltas consideradas: ${totais.falta}`
    );

    voltarTurma();
}


// ==========================================
// EDITAR CHAMADA SALVA
// ==========================================

function editarChamada(
    id
) {
    const chamada =
        chamadas.find(
            item =>
                item.id === id
        );

    if (!chamada) {
        alert(
            "Chamada não encontrada."
        );
        return;
    }

    const turmaDaChamada =
        turmas.find(
            turma =>
                turma.id === chamada.turmaId
        );

    if (!turmaDaChamada) {
        alert(
            "A turma desta chamada não foi encontrada."
        );
        return;
    }

    turmaAtual = turmaDaChamada;
    chamadaEmEdicaoId = chamada.id;

    chamadaAtual =
        chamada.alunos.map(
            aluno => ({
                ...aluno,
                aulas:
                    Array.isArray(aluno.aulas)
                        ? aluno.aulas.map(
                            aula => ({ ...aula })
                        )
                        : aluno.aulas
            })
        );

    // Ao editar uma aula dupla antiga, converte o status
    // único para duas aulas iguais. A partir da edição,
    // cada aula poderá ser alterada separadamente.
    if (chamada.aulaDupla) {
        chamadaAtual.forEach(
            registro =>
                garantirAulasRegistro(
                    registro,
                    true
                )
        );
    }

    esconderTodasAsTelas();

    document
        .getElementById(
            "tela-chamada"
        )
        .classList.remove(
            "oculto"
        );

    document
        .getElementById(
            "titulo-chamada"
        )
        .textContent =
        turmaAtual.nome +
        " — Editando chamada";

    document
        .getElementById(
            "data-chamada-texto"
        )
        .textContent =
        formatarData(
            chamada.data
        );

    document
        .getElementById(
            "data-aula"
        )
        .value =
        chamada.data;

    document
        .getElementById(
            "aula-dupla"
        )
        .checked =
        !!chamada.aulaDupla;

    const botaoSalvar =
        document.querySelector(
            '#tela-chamada button[onclick="salvarChamada()"]'
        );

    if (botaoSalvar) {
        botaoSalvar.textContent =
            "💾 Salvar alterações";
    }

    mostrarListaChamada();
}


// ==========================================
// HISTÓRICO
// ==========================================

function abrirHistorico() {

    esconderTodasAsTelas();


    document
        .getElementById(
            "tela-historico"
        )
        .classList.remove(
            "oculto"
        );


    document
        .getElementById(
            "titulo-historico"
        )
        .textContent =
        turmaAtual.nome;


    mostrarHistorico();
}


// ==========================================
// MOSTRAR HISTÓRICO
// ==========================================

function mostrarHistorico() {
    const lista =
        document.getElementById(
            "lista-historico"
        );

    lista.innerHTML = "";

    const chamadasDaTurma =
        chamadas
            .filter(
                chamada =>
                    chamada.turmaId === turmaAtual.id
            )
            .sort(
                (a, b) =>
                    b.data.localeCompare(a.data)
            );

    if (chamadasDaTurma.length === 0) {
        lista.innerHTML = `
            <p>
                Nenhuma chamada registrada.
            </p>
        `;
        return;
    }

    chamadasDaTurma.forEach(
        chamada => {
            const div =
                document.createElement(
                    "div"
                );

            div.classList.add(
                "item-historico"
            );

            const totais =
                contarSituacoesChamada(
                    chamada
                );

            div.innerHTML = `
                <h3>
                    📅 ${formatarData(chamada.data)}
                </h3>

                <p>
                    ${
                        chamada.aulaDupla
                            ? "☑ Aula dupla (2 aulas)"
                            : "Aula normal"
                    }
                </p>

                <p>
                    🟢 Presenças: ${totais.presente}
                </p>

                <p>
                    🔴 Faltas: ${totais.falta}
                </p>

                <p>
                    🟡 Justificadas: ${totais.justificada}
                </p>

                <button
                    type="button"
                    onclick="visualizarChamada(${chamada.id})"
                >
                    👁️ Ver chamada
                </button>

                <button
                    type="button"
                    onclick="editarChamada(${chamada.id})"
                >
                    ✏️ Editar chamada
                </button>
            `;

            lista.appendChild(div);
        }
    );
}


// ==========================================
// VISUALIZAR CHAMADA
// ==========================================

function visualizarChamada(
    id
) {
    const chamada =
        chamadas.find(
            item =>
                item.id === id
        );

    if (!chamada) {
        return;
    }

    const lista =
        document.getElementById(
            "lista-historico"
        );

    lista.innerHTML = `
        <h3>
            📅 ${formatarData(chamada.data)}
        </h3>

        <p>
            ${
                chamada.aulaDupla
                    ? "☑ Aula dupla (2 aulas)"
                    : "Aula normal (1 aula)"
            }
        </p>

        <hr>
    `;

    chamada.alunos.forEach(
        aluno => {
            const div =
                document.createElement(
                    "div"
                );

            const situacoes =
                obterSituacoesRegistro(
                    chamada,
                    aluno
                );

            const linhas =
                situacoes.map(
                    (situacao, indice) => {
                        const titulo =
                            chamada.aulaDupla
                                ? `<strong>${indice + 1}ª aula:</strong> `
                                : "";

                        const justificativa =
                            situacao.status === "justificada"
                                ? `
                                    <p>
                                        <strong>Motivo:</strong>
                                        ${situacao.justificativa || "Não informado"}
                                    </p>
                                    <p>
                                        ${
                                            situacao.atestado
                                                ? "📎 Atestado anexado"
                                                : "📎 Sem atestado"
                                        }
                                    </p>
                                `
                                : "";

                        return `
                            <div style="margin-top:8px;">
                                <p>
                                    ${titulo}${textoSituacao(situacao.status)}
                                </p>
                                ${justificativa}
                            </div>
                        `;
                    }
                )
                .join("");

            div.innerHTML = `
                <div class="registro-historico-aluno">
                    <strong>
                        ${aluno.nome}
                    </strong>

                    <button
                        type="button"
                        onclick="editarNomeAlunoHistorico(${aluno.alunoId})"
                    >
                        ✏️ Editar nome
                    </button>

                    ${linhas}
                </div>
                <hr>
            `;

            lista.appendChild(div);
        }
    );

    const botaoEditar =
        document.createElement(
            "button"
        );

    botaoEditar.textContent =
        "✏️ Editar esta chamada";

    botaoEditar.onclick =
        function() {
            editarChamada(id);
        };

    lista.appendChild(
        botaoEditar
    );

    const botao =
        document.createElement(
            "button"
        );

    botao.textContent =
        "← Voltar ao histórico";

    botao.onclick =
        mostrarHistorico;

    lista.appendChild(botao);
}


// ==========================================
// EDITAR NOME DO ALUNO NO HISTÓRICO
// ==========================================

function editarNomeAlunoHistorico(
    alunoId
) {

    // Procura o aluno no cadastro principal

    const alunoCadastro =
        alunos.find(
            aluno =>
                aluno.id === alunoId
        );


    if (!alunoCadastro) {

        alert(
            "Aluno não encontrado."
        );

        return;
    }


    // Pede o novo nome

    const novoNome =
        prompt(
            "Digite o nome correto do aluno:",
            alunoCadastro.nome
        );


    // Cancelou

    if (
        novoNome === null
    ) {

        return;
    }


    const nomeCorrigido =
        novoNome.trim();


    // Nome vazio

    if (!nomeCorrigido) {

        alert(
            "O nome não pode ficar vazio."
        );

        return;
    }


    // ==========================================
    // CONFIRMAÇÃO
    // ==========================================

    if (
        nomeCorrigido ===
        alunoCadastro.nome
    ) {

        return;
    }


    const confirmar =
        confirm(

            "Alterar o nome de:\n\n" +

            alunoCadastro.nome +

            "\n\npara:\n\n" +

            nomeCorrigido +

            "\n\n" +

            "Essa alteração será aplicada " +
            "às chamadas já salvas desse aluno.\n\n" +

            "Deseja continuar?"

        );


    if (!confirmar) {

        return;
    }


    // ==========================================
    // ALTERAR CADASTRO PRINCIPAL
    // ==========================================

    alunoCadastro.nome =
        nomeCorrigido;


    // ==========================================
    // ALTERAR TODAS AS CHAMADAS SALVAS
    // ==========================================

    chamadas.forEach(
        chamada => {

            chamada.alunos.forEach(
                registro => {

                    if (
                        registro.alunoId ===
                        alunoId
                    ) {

                        registro.nome =
                            nomeCorrigido;

                    }

                }
            );

        }
    );


    // ==========================================
    // SALVAR ALUNOS
    // ==========================================

    localStorage.setItem(
        "alunos",
        JSON.stringify(
            alunos
        )
    );


    // ==========================================
    // SALVAR CHAMADAS
    // ==========================================

    try {

        localStorage.setItem(
            "chamadas",
            JSON.stringify(
                chamadas
            )
        );

    }

    catch (erro) {

        console.error(
            erro
        );

        alert(
            "Não foi possível salvar a alteração."
        );

        return;
    }


    alert(
        "✅ Nome alterado com sucesso!"
    );


    // ==========================================
    // ATUALIZAR HISTÓRICO
    // ==========================================

    mostrarHistorico();

}

// ==========================================
// VISUALIZAR ATESTADO
// ==========================================

function visualizarAtestado(
    chamadaId,
    alunoId
) {

    const chamada =
        chamadas.find(
            item =>
                item.id === chamadaId
        );


    if (!chamada) {
        return;
    }


    const aluno =
        chamada.alunos.find(
            item =>
                item.alunoId ===
                alunoId
        );


    if (
        !aluno ||
        !aluno.atestado
    ) {

        alert(
            "Atestado não encontrado."
        );

        return;
    }


    const janela =
        window.open(
            "",
            "_blank"
        );


    janela.document.write(`

        <html>

        <head>

            <title>
                Atestado
            </title>

        </head>


        <body
            style="
                margin:0;
                padding:20px;
                text-align:center;
            "
        >

            <h2>
                Atestado
            </h2>


            <img
                src="${aluno.atestado}"
                style="
                    max-width:100%;
                    height:auto;
                "
            >

        </body>

        </html>

    `);
}


// ==========================================
// RELATÓRIO DE FREQUÊNCIA
// ==========================================

function abrirRelatorio() {

    esconderTodasAsTelas();


    document
        .getElementById(
            "tela-relatorio"
        )
        .classList.remove(
            "oculto"
        );


    document
        .getElementById(
            "titulo-relatorio"
        )
        .textContent =
        turmaAtual.nome;


    gerarRelatorio();
}


// ==========================================
// GERAR RELATÓRIO
// ==========================================

function gerarRelatorio() {
    const lista =
        document.getElementById(
            "lista-relatorio"
        );

    lista.innerHTML = "";

    const alunosDaTurma =
        alunos
            .filter(
                aluno =>
                    aluno.turmaId === turmaAtual.id
            )
            .sort(
                (a, b) =>
                    a.nome.localeCompare(
                        b.nome,
                        "pt-BR",
                        { sensitivity: "base" }
                    )
            );

    const chamadasDaTurma =
        chamadas.filter(
            chamada =>
                chamada.turmaId === turmaAtual.id
        );

    if (alunosDaTurma.length === 0) {
        lista.innerHTML = `
            <p>Nenhum aluno cadastrado.</p>
        `;
        return;
    }

    if (chamadasDaTurma.length === 0) {
        lista.innerHTML = `
            <p>
                Nenhuma chamada foi registrada para esta turma.
            </p>
        `;
        return;
    }

    alunosDaTurma.forEach(
        aluno => {
            let totalAulas = 0;
            let presencas = 0;
            let faltas = 0;
            let justificadas = 0;

            chamadasDaTurma.forEach(
                chamada => {
                    const registro =
                        chamada.alunos.find(
                            item =>
                                item.alunoId === aluno.id
                        );

                    if (!registro) {
                        return;
                    }

                    const situacoes =
                        obterSituacoesRegistro(
                            chamada,
                            registro
                        );

                    totalAulas +=
                        situacoes.length;

                    situacoes.forEach(
                        situacao => {
                            if (situacao.status === "presente") {
                                presencas++;
                            }
                            else if (situacao.status === "falta") {
                                faltas++;
                            }
                            else if (situacao.status === "justificada") {
                                justificadas++;
                            }
                        }
                    );
                }
            );

            const faltasConsideradas =
                faltas;

            const frequencia =
                totalAulas > 0
                    ? (
                        (
                            totalAulas - faltasConsideradas
                        ) /
                        totalAulas *
                        100
                    ).toFixed(1)
                    : "0.0";

            const div =
                document.createElement(
                    "div"
                );

            div.classList.add(
                "card-relatorio"
            );

            div.innerHTML = `
                <h3>
                    👤 ${aluno.nome}
                </h3>

                <p>📚 Total de aulas: <strong>${totalAulas}</strong></p>
                <p>🟢 Presenças: <strong>${presencas}</strong></p>
                <p>🔴 Faltas: <strong>${faltas}</strong></p>
                <p>🟡 Justificadas: <strong>${justificadas}</strong></p>
                <p>❌ Faltas consideradas: <strong>${faltasConsideradas}</strong></p>
                <p>📊 Frequência: <strong>${frequencia}%</strong></p>

                <button
                    onclick="abrirDetalhesAluno(${aluno.id})"
                >
                    👁️ Ver detalhes
                </button>
            `;

            lista.appendChild(div);
        }
    );
}


// ==========================================
// DETALHAMENTO INDIVIDUAL
// ==========================================

function abrirDetalhesAluno(
    alunoId
) {

    esconderTodasAsTelas();


    document
        .getElementById(
            "tela-detalhes-aluno"
        )
        .classList.remove(
            "oculto"
        );


    const aluno =
        alunos.find(
            item =>
                item.id === alunoId
        );


    if (!aluno) {

        alert(
            "Aluno não encontrado."
        );

        return;
    }


    document
        .getElementById(
            "titulo-detalhes-aluno"
        )
        .textContent =
        aluno.nome;


    gerarDetalhesAluno(
        alunoId
    );
}


// ==========================================
// GERAR DETALHES
// ==========================================

function gerarDetalhesAluno(
    alunoId
) {
    const resumo =
        document.getElementById(
            "resumo-detalhes-aluno"
        );

    const lista =
        document.getElementById(
            "lista-detalhes-aluno"
        );

    resumo.innerHTML = "";
    lista.innerHTML = "";

    const chamadasDaTurma =
        chamadas.filter(
            chamada =>
                chamada.turmaId === turmaAtual.id
        );

    let totalAulas = 0;
    let presencas = 0;
    let faltas = 0;
    let justificadas = 0;

    chamadasDaTurma.forEach(
        chamada => {
            const registro =
                chamada.alunos.find(
                    aluno =>
                        aluno.alunoId === alunoId
                );

            if (!registro) {
                return;
            }

            const situacoes =
                obterSituacoesRegistro(
                    chamada,
                    registro
                );

            totalAulas += situacoes.length;

            situacoes.forEach(
                situacao => {
                    if (situacao.status === "presente") {
                        presencas++;
                    }
                    else if (situacao.status === "falta") {
                        faltas++;
                    }
                    else if (situacao.status === "justificada") {
                        justificadas++;
                    }
                }
            );
        }
    );

    const faltasConsideradas =
        faltas;

    const frequencia =
        totalAulas > 0
            ? (
                (
                    totalAulas - faltasConsideradas
                ) /
                totalAulas *
                100
            ).toFixed(1)
            : "0.0";

    resumo.innerHTML = `
        <div class="card-resumo-aluno">
            <p>📚 Total de aulas: <strong>${totalAulas}</strong></p>
            <p>🟢 Presenças: <strong>${presencas}</strong></p>
            <p>🔴 Faltas: <strong>${faltas}</strong></p>
            <p>🟡 Justificadas: <strong>${justificadas}</strong></p>
            <p>❌ Faltas consideradas: <strong>${faltasConsideradas}</strong></p>
            <p>📊 Frequência: <strong>${frequencia}%</strong></p>
        </div>
    `;

    const chamadasOrdenadas =
        [...chamadasDaTurma].sort(
            (a, b) =>
                a.data.localeCompare(b.data)
        );

    chamadasOrdenadas.forEach(
        chamada => {
            const registro =
                chamada.alunos.find(
                    aluno =>
                        aluno.alunoId === alunoId
                );

            if (!registro) {
                return;
            }

            const situacoes =
                obterSituacoesRegistro(
                    chamada,
                    registro
                );

            const div =
                document.createElement(
                    "div"
                );

            div.classList.add(
                "item-detalhe-aula"
            );

            const linhas =
                situacoes.map(
                    (situacao, indice) => {
                        const aula =
                            chamada.aulaDupla
                                ? `${indice + 1}ª aula — `
                                : "";

                        const justificativa =
                            situacao.status === "justificada"
                                ? `
                                    <p>
                                        <strong>Motivo:</strong>
                                        ${situacao.justificativa || "Não informado"}
                                    </p>
                                `
                                : "";

                        return `
                            <div style="margin-top:8px;">
                                <p>
                                    <strong>
                                        ${aula}${textoSituacao(situacao.status)}
                                    </strong>
                                </p>
                                ${justificativa}
                            </div>
                        `;
                    }
                ).join("");

            div.innerHTML = `
                <h3>
                    📅 ${formatarData(chamada.data)}
                </h3>

                <p>
                    ${
                        chamada.aulaDupla
                            ? "☑ Aula dupla (2 aulas)"
                            : "Aula normal (1 aula)"
                    }
                </p>

                ${linhas}
            `;

            lista.appendChild(div);
        }
    );

    if (chamadasOrdenadas.length === 0) {
        lista.innerHTML = `
            <p>
                Nenhuma chamada registrada para este aluno.
            </p>
        `;
    }
}


// ==========================================
// VOLTAR PARA RELATÓRIO
// ==========================================

function voltarRelatorio() {

    esconderTodasAsTelas();


    document
        .getElementById(
            "tela-relatorio"
        )
        .classList.remove(
            "oculto"
        );


    gerarRelatorio();
}


// ==========================================
// FORMATAR DATA
// ==========================================

function formatarData(
    data
) {

    const partes =
        data.split("-");


    return (
        `${partes[2]}/` +
        `${partes[1]}/` +
        `${partes[0]}`
    );
}
// ==========================================
// GERAR PDF DO RELATÓRIO
// ==========================================

function gerarPDFRelatorio() {

    if (!turmaAtual) {

        alert(
            "Nenhuma turma selecionada."
        );

        return;
    }


    // Verifica se a biblioteca foi carregada

    if (
        typeof window.jspdf ===
        "undefined"
    ) {

        alert(
            "A biblioteca de PDF não foi carregada."
        );

        return;
    }


    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();


    // ======================================
    // DADOS DA TURMA
    // ======================================

    const nomeTurma =
        turmaAtual.nome || "";


    const disciplina =
        turmaAtual.disciplina ||
        "";


    const dataGeracao =
        new Date()
            .toLocaleDateString(
                "pt-BR"
            );


    // ======================================
    // TÍTULO
    // ======================================

    doc.setFontSize(
        18
    );


    doc.text(
        "RELATÓRIO DE FREQUÊNCIA",
        20,
        20
    );


    doc.setFontSize(
        12
    );


    doc.text(
        `Turma: ${nomeTurma}`,
        20,
        32
    );


    doc.text(
        `Disciplina: ${disciplina}`,
        20,
        40
    );


    doc.text(
        `Data: ${dataGeracao}`,
        20,
        48
    );


    // ======================================
    // DADOS
    // ======================================

    const alunosDaTurma =
    alunos
        .filter(
            aluno =>
                aluno.turmaId ===
                turmaAtual.id
        )
        .sort((a, b) =>
            a.nome.localeCompare(
                b.nome,
                "pt-BR",
                { sensitivity: "base" }
            )
        );


    const chamadasDaTurma =
        chamadas.filter(
            chamada =>
                chamada.turmaId ===
                turmaAtual.id
        );


    if (
        alunosDaTurma.length === 0
    ) {

        alert(
            "Não existem alunos cadastrados."
        );

        return;
    }


    if (
        chamadasDaTurma.length === 0
    ) {

        alert(
            "Não existem chamadas registradas."
        );

        return;
    }


    // ======================================
    // CABEÇALHO DA TABELA
    // ======================================

    let y = 65;


    doc.setFontSize(
        10
    );


    doc.text(
        "Aluno",
        20,
        y
    );


    doc.text(
        "Aulas",
        110,
        y
    );


    doc.text(
        "Pres.",
        130,
        y
    );


    doc.text(
        "Faltas",
        150,
        y
    );


    doc.text(
        "Just.",
        175,
        y
    );


    doc.text(
        "Freq.",
        195,
        y
    );


    y += 7;


    // Linha

    doc.line(
        20,
        y,
        205,
        y
    );


    y += 7;


    // ======================================
    // CADA ALUNO
    // ======================================

    alunosDaTurma.forEach(
        aluno => {

            let totalAulas = 0;

            let presencas = 0;

            let faltas = 0;

            let justificadas = 0;


            chamadasDaTurma.forEach(
                chamada => {

                    const registro =
                        chamada.alunos.find(
                            item =>
                                item.alunoId === aluno.id
                        );


                    if (!registro) {
                        return;
                    }


                    const situacoes =
                        obterSituacoesRegistro(
                            chamada,
                            registro
                        );


                    totalAulas +=
                        situacoes.length;


                    situacoes.forEach(
                        situacao => {

                            if (
                                situacao.status === "presente"
                            ) {
                                presencas++;
                            }

                            else if (
                                situacao.status === "falta"
                            ) {
                                faltas++;
                            }

                            else if (
                                situacao.status === "justificada"
                            ) {
                                justificadas++;
                            }

                        }
                    );

                }
            );


            const faltasConsideradas =
                faltas;


            let frequencia = 0;


            if (
                totalAulas > 0
            ) {

                frequencia =
                    (
                        (
                            totalAulas -
                            faltasConsideradas
                        )
                        /
                        totalAulas
                    )
                    * 100;

            }


            frequencia =
                frequencia.toFixed(
                    1
                );


            // ==================================
            // QUEBRA DE PÁGINA
            // ==================================

            if (
                y > 270
            ) {

                doc.addPage();

                y = 20;

            }


            // ==================================
            // NOME
            // ==================================

            let nome =
                aluno.nome;


            // Evita nome muito grande

            if (
                nome.length > 38
            ) {

                nome =
                    nome.substring(
                        0,
                        38
                    ) + "...";

            }


            doc.text(
                nome,
                20,
                y
            );


            doc.text(
                String(
                    totalAulas
                ),
                112,
                y
            );


            doc.text(
                String(
                    presencas
                ),
                132,
                y
            );


            doc.text(
                String(
                    faltas
                ),
                152,
                y
            );


            doc.text(
                String(
                    justificadas
                ),
                177,
                y
            );


            doc.text(
                `${frequencia}%`,
                195,
                y
            );


            y += 7;

        }
    );


    // ======================================
    // OBSERVAÇÃO
    // ======================================

    y += 10;


    if (
        y > 260
    ) {

        doc.addPage();

        y = 20;

    }


    doc.setFontSize(
        9
    );


    doc.text(
        "Observação: faltas justificadas",
        20,
        y
    );


    y += 5;


    doc.text(
        "não são contabilizadas como faltas",
        20,
        y
    );


    y += 5;


    doc.text(
        "consideradas para a frequência.",
        20,
        y
    );


    // ======================================
    // SALVAR
    // ======================================

    const nomeArquivo =
        `relatorio_${nomeTurma}`
            .replace(
                /[^a-zA-Z0-9À-ÿ ]/g,
                ""
            )
            .replace(
                /\s+/g,
                "_"
            );


    doc.save(
        `${nomeArquivo}.pdf`
    );

}

// ==========================================
// INICIAR NOVO SEMESTRE
// ==========================================

function iniciarNovoSemestre() {

    const confirmar = confirm(

        "⚠️ INICIAR NOVO SEMESTRE\n\n" +

        "ATENÇÃO: esta ação irá APAGAR TODOS OS DADOS " +
        "do semestre atual.\n\n" +

        "Serão apagados:\n\n" +

        "❌ Todas as turmas\n" +
        "❌ Todos os alunos\n" +
        "❌ Todas as chamadas\n" +
        "❌ Todas as faltas\n" +
        "❌ Todas as justificativas\n" +
        "❌ Todos os atestados\n" +
        "❌ Todo o histórico de frequência\n\n" +

        "⚠️ Esta ação não poderá ser desfeita pelo aplicativo.\n\n" +

        "Certifique-se de que você fez um BACKUP antes de continuar.\n\n" +

        "Deseja realmente iniciar um novo semestre?"

    );


    if (!confirmar) {
        return;
    }


    // ==========================================
    // SEGUNDA CONFIRMAÇÃO
    // ==========================================

    const confirmarFinal = confirm(

        "🚨 ÚLTIMA CONFIRMAÇÃO\n\n" +

        "TODAS as turmas, alunos e registros " +
        "serão apagados deste dispositivo.\n\n" +

        "O backup é a única forma de recuperar os dados depois.\n\n" +

        "Você tem certeza que deseja continuar?"

    );


    if (!confirmarFinal) {
        return;
    }


    // ==========================================
    // APAGA TODOS OS DADOS
    // ==========================================

    turmas = [];

    alunos = [];

    chamadas = [];


    // ==========================================
    // LIMPA O LOCALSTORAGE
    // ==========================================

    localStorage.removeItem("turmas");

    localStorage.removeItem("alunos");

    localStorage.removeItem("chamadas");


    // ==========================================
    // LIMPA OUTROS DADOS RELACIONADOS
    // ==========================================

    // Remove possíveis registros adicionais
    // usados pelo sistema.

    localStorage.removeItem("historico");

    localStorage.removeItem("frequencia");


    // ==========================================
    // VOLTA PARA A TELA INICIAL
    // ==========================================

    voltarInicio();


    // Atualiza a lista de turmas

    mostrarTurmas();


    // ==========================================
    // CONFIRMAÇÃO
    // ==========================================

    alert(

        "✅ NOVO SEMESTRE INICIADO!\n\n" +

        "Todos os dados do semestre anterior foram apagados.\n\n" +

        "🏫 Turmas: 0\n" +
        "👥 Alunos: 0\n" +
        "📋 Chamadas: 0\n\n" +

        "O aplicativo está pronto para começar um novo semestre."

    );

}
// ==========================================
// BACKUP DOS DADOS
// ==========================================

function fazerBackup() {

    const dadosBackup = {

        versao: "1.0",

        dataBackup:
            new Date().toISOString(),

        turmas: turmas,

        alunos: alunos,

        chamadas: chamadas

    };


    const conteudo =
        JSON.stringify(
            dadosBackup,
            null,
            2
        );


    const arquivo =
        new Blob(
            [conteudo],
            {
                type:
                    "application/json"
            }
        );


    const url =
        URL.createObjectURL(
            arquivo
        );


    const link =
        document.createElement(
            "a"
        );


    const data =
        new Date()
            .toISOString()
            .slice(
                0,
                10
            );


    link.href = url;


    link.download =
        `backup_chamada_escolar_${data}.json`;


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );


    alert(
        "✅ Backup realizado com sucesso!\n\n" +
        "O arquivo foi salvo no dispositivo."
    );
}
// ==========================================
// ABRIR SELEÇÃO DE BACKUP
// ==========================================

function abrirRestauracao() {

    const input =
        document.getElementById(
            "arquivo-backup"
        );


    if (!input) {

        alert(
            "Campo de backup não encontrado."
        );

        return;
    }


    input.value = "";

    input.click();
}



// ==========================================
// RESTAURAR BACKUP
// ==========================================

function restaurarBackup(event) {

    const arquivo =
        event.target.files[0];


    if (!arquivo) {

        return;
    }


    const leitor =
        new FileReader();


    leitor.onload =
        function(e) {

            try {

                const dados =
                    JSON.parse(
                        e.target.result
                    );


                // ==================================
                // VALIDAR BACKUP
                // ==================================

                if (
                    !dados ||
                    !Array.isArray(
                        dados.turmas
                    ) ||
                    !Array.isArray(
                        dados.alunos
                    ) ||
                    !Array.isArray(
                        dados.chamadas
                    )
                ) {

                    alert(
                        "❌ O arquivo selecionado não é um backup válido."
                    );

                    return;
                }


                // ==================================
                // CONFIRMAÇÃO
                // ==================================

                const confirmar =
                    confirm(

                        "⚠️ RESTAURAR BACKUP\n\n" +

                        "A restauração irá substituir " +
                        "os dados atuais do aplicativo.\n\n" +

                        "Turmas encontradas: " +
                        dados.turmas.length +
                        "\n" +

                        "Alunos encontrados: " +
                        dados.alunos.length +
                        "\n" +

                        "Chamadas encontradas: " +
                        dados.chamadas.length +
                        "\n\n" +

                        "Deseja continuar?"

                    );


                if (!confirmar) {

                    return;
                }


                // ==================================
                // RESTAURAR DADOS
                // ==================================

                turmas =
                    dados.turmas;


                alunos =
                    dados.alunos;


                chamadas =
                    dados.chamadas;


                // ==================================
                // SALVAR NO LOCALSTORAGE
                // ==================================

                localStorage.setItem(
                    "turmas",
                    JSON.stringify(
                        turmas
                    )
                );


                localStorage.setItem(
                    "alunos",
                    JSON.stringify(
                        alunos
                    )
                );


                localStorage.setItem(
                    "chamadas",
                    JSON.stringify(
                        chamadas
                    )
                );


                // ==================================
// ATUALIZAR A TELA
// ==================================

document.querySelectorAll(".tela").forEach(function(tela) {
    tela.classList.add("oculto");
});

document
    .getElementById("tela-inicial")
    .classList.remove("oculto");

mostrarTurmas();

alert(
    "✅ Backup restaurado com sucesso!\n\n" +
    "Turmas: " +
    turmas.length +
    "\n" +
    "Alunos: " +
    alunos.length +
    "\n" +
    "Chamadas: " +
    chamadas.length
);

            }

            catch (erro) {

                console.error(
                    erro
                );


                alert(
                    "❌ Não foi possível restaurar o backup.\n\n" +
                    "O arquivo pode estar corrompido."
                );

            }

        };


    leitor.readAsText(
        arquivo
    );

}
