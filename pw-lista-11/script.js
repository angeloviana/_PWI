// =============================================
// TO-DO LIST ETEC
// Prática de DOM, eventos e manipulação de listas
// =============================================

// 1. Capturando os elementos do HTML
const formularioTarefa = document.getElementById("formularioTarefa");
const campoTarefa = document.getElementById("campoTarefa");
const listaTarefas = document.getElementById("listaTarefas");
const mensagemErro = document.getElementById("mensagemErro");
const mensagemVazia = document.getElementById("mensagemVazia");
const botaoLimpar = document.getElementById("botaoLimpar");

const contadorTotal = document.getElementById("contadorTotal");
const contadorConcluidas = document.getElementById("contadorConcluidas");
const contadorPendentes = document.getElementById("contadorPendentes");
const textoContagem = document.getElementById("textoContagem");
const textoProgresso = document.getElementById("textoProgresso");
const barraPreenchida = document.getElementById("barraPreenchida");

// 2. Evento de envio do formulário
formularioTarefa.addEventListener("submit", function (evento) {
    // Impede que o formulário recarregue a página
    evento.preventDefault();

    enviarTarefa();
});

// 3. Função responsável por validar e enviar uma tarefa
function enviarTarefa() {
    const textoDigitado = campoTarefa.value.trim();

    // Verifica se o campo está vazio
    if (textoDigitado === "") {
        mensagemErro.textContent = "Digite uma tarefa antes de adicionar.";
        campoTarefa.focus();
        return;
    }

    // Cria um novo item da lista
    criarElementoTarefa(textoDigitado);

    // Limpa o campo e a mensagem de erro
    campoTarefa.value = "";
    mensagemErro.textContent = "";
    campoTarefa.focus();

    atualizarContador();
}

// 4. Função que cria os elementos da tarefa dinamicamente
function criarElementoTarefa(texto) {
    // Cria o elemento <li>
    const itemTarefa = document.createElement("li");
    itemTarefa.classList.add("item-tarefa");

    // Cria a área que contém o marcador e o texto
    const conteudoTarefa = document.createElement("div");
    conteudoTarefa.classList.add("conteudo-tarefa");

    // Cria o marcador visual de conclusão
    const marcadorTarefa = document.createElement("span");
    marcadorTarefa.classList.add("marcador-tarefa");
    marcadorTarefa.setAttribute("aria-hidden", "true");

    // Cria o texto da tarefa
    const textoTarefa = document.createElement("span");
    textoTarefa.classList.add("texto-tarefa");
    textoTarefa.textContent = texto;

    // Cria o botão de excluir
    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.classList.add("botao-excluir");
    botaoExcluir.textContent = "×";
    botaoExcluir.setAttribute("aria-label", "Excluir tarefa");

    // Monta a estrutura dos elementos
    conteudoTarefa.appendChild(marcadorTarefa);
    conteudoTarefa.appendChild(textoTarefa);

    itemTarefa.appendChild(conteudoTarefa);
    itemTarefa.appendChild(botaoExcluir);

    // Adiciona o item dentro da lista <ul>
    listaTarefas.appendChild(itemTarefa);

    // Evento para marcar ou desmarcar uma tarefa
    itemTarefa.addEventListener("click", function () {
        itemTarefa.classList.toggle("riscar");

        if (itemTarefa.classList.contains("riscar")) {
            marcadorTarefa.textContent = "✓";
        } else {
            marcadorTarefa.textContent = "";
        }

        atualizarContador();
    });

    // Evento para excluir somente esta tarefa
    botaoExcluir.addEventListener("click", function (evento) {
        // Impede que o clique no botão também marque a tarefa
        evento.stopPropagation();

        // Remove o <li> específico da lista
        itemTarefa.remove();

        atualizarContador();
    });

    atualizarContador();
}

// 5. Função que atualiza os contadores e a barra de progresso
function atualizarContador() {
    const itensTarefa = listaTarefas.querySelectorAll(".item-tarefa");
    const totalTarefas = itensTarefa.length;
    const totalConcluidas = listaTarefas.querySelectorAll(".item-tarefa.riscar").length;
    const totalPendentes = totalTarefas - totalConcluidas;

    // Atualiza os números apresentados na tela
    contadorTotal.textContent = totalTarefas;
    contadorConcluidas.textContent = totalConcluidas;
    contadorPendentes.textContent = totalPendentes;

    // Atualiza o texto de quantidade
    textoContagem.textContent =
        totalTarefas === 1 ? "1 tarefa" : totalTarefas + " tarefas";

    // Calcula a porcentagem de conclusão
    const porcentagem = totalTarefas === 0
        ? 0
        : Math.round((totalConcluidas / totalTarefas) * 100);

    textoProgresso.textContent = porcentagem + "% concluído";
    barraPreenchida.style.width = porcentagem + "%";

    // Exibe a mensagem vazia quando não existem tarefas
    mensagemVazia.style.display = totalTarefas === 0 ? "flex" : "none";
    listaTarefas.style.display = totalTarefas === 0 ? "none" : "flex";
}

// 6. Evento do botão Limpar tudo
botaoLimpar.addEventListener("click", function () {
    // Remove todos os elementos da lista
    listaTarefas.innerHTML = "";

    // Limpa o campo e a mensagem de erro
    campoTarefa.value = "";
    mensagemErro.textContent = "";

    // Atualiza os contadores
    atualizarContador();

    campoTarefa.focus();
});

// 7. Inicializa os contadores quando a página é carregada
atualizarContador();
