// Verificar se o catálogo foi carregado
if (!Array.isArray(window.cartas)) {
    throw new Error(
        "O arquivo cartas.js não foi carregado corretamente."
    );
}

// Catálogo de cartas
const catalogoCartas = window.cartas;

// Quantidade máxima de cartas no deck
const TAMANHO_MAXIMO_DECK = 40;

// Quantidade máxima de cópias de cada carta
const MAXIMO_COPIAS = 3;

// Quantidade máxima de criaturas no campo
const LIMITE_CRIATURAS_CAMPO = 6;

// Mão inicial
const MAO_INICIAL = 5;

// Limite máximo de cartas na mão
const LIMITE_MAO = 9;

// Energia máxima
const ENERGIA_MAXIMA = 10;

// O jogador monta seu próprio deck antes de iniciar a partida.
let deckJogadorIds = [];

// Deck do inimigo
const deckInimigoIds = [
    1, 1, 2, 2, 3, 3, 4, 4, 5, 5,
    6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13, 14, 14, 15, 15,
    16, 16, 17, 18, 19, 20, 21, 22, 23, 24
];

// Elementos HTML
const maoJogador = document.getElementById("cartas-do-jogador");
const informacoesBaralho = document.getElementById("informacoes-baralho");
const botaoEncerrarTurno = document.getElementById("btn-encerrar-turno");

const botaoAcaoCombate = document.getElementById("btn-acao-combate");
const statusCombate = document.getElementById("status-combate");
const informacoesBloqueio = document.getElementById("informacoes-bloqueio");

const campoJogador = document.getElementById("campo-do-jogador");
const campoInimigo = document.getElementById("campo-do-inimigo");

const energiaJogador = document.getElementById("energia-jogador");
const energiaInimigo = document.getElementById("energia-inimigo");

const vidaJogador = document.getElementById("vida-jogador");
const vidaInimigo = document.getElementById("vida-inimigo");

const mostradorTurno = document.getElementById("mostrador-turno");

// Elementos da tela final
const telaFinal = document.getElementById("tela-final");
const tituloFinal = document.getElementById("titulo-final");
const mensagemFinal = document.getElementById("mensagem-final");
const botaoJogarNovamente = document.getElementById("btn-jogar-novamente");

// Estado dos jogadores
const jogador = {
    deck: [],
    mao: [],
    campo: [],
    cemiterio: [],
    energia: 1,
    energiaMaxima: 1,
    vida: 20
};

const inimigo = {
    deck: [],
    mao: [],
    campo: [],
    cemiterio: [],
    energia: 1,
    energiaMaxima: 1,
    vida: 20
};

// Controle do jogo
let turno = 1;
let vezDoJogador = true;

// Cada participante precisa registrar sua passagem.
let jogadorPassou = false;
let inimigoPassou = false;


let precisaDescartar = false;
let jogoEncerrado = false;

// Fases de combate:
// "jogador" = jogador pode selecionar atacantes
// "bloqueioJogador" = jogador escolhe bloqueadores
// "nenhuma" = combate não está acontecendo
let faseCombate = "jogador";

// Criaturas que o jogador escolheu para atacar
let atacantesJogador = [];

// Criaturas que a IA escolheu para atacar
let atacantesInimigo = [];

// Relação entre atacantes e bloqueadores
let bloqueios = new Map();

// Atacante da IA selecionado pelo jogador
let atacanteSelecionadoParaBloqueio = null;

// Bloqueadores já utilizados
let bloqueadoresUtilizados = new Set();

// --------------------------------------------------
// FUNÇÕES AUXILIARES
// --------------------------------------------------

function encerrarPartida(titulo, mensagem) {

    if (jogoEncerrado) {
        return;
    }

    jogoEncerrado = true;

    tituloFinal.textContent = titulo;
    mensagemFinal.textContent = mensagem;

    if (titulo === "VITÓRIA!") {
        tituloFinal.style.color = "#00ff88";
    } else {
        tituloFinal.style.color = "#ff3333";
    }

    telaFinal.style.display = "flex";

    botaoEncerrarTurno.disabled = true;
    botaoAcaoCombate.disabled = true;
}

function verificarFimDeJogo() {

    if (jogoEncerrado) {
        return true;
    }

    if (jogador.vida <= 0) {

        jogador.vida = 0;

        encerrarPartida(
            "DERROTA!",
            "Sua vida chegou a zero. Você perdeu a partida!"
        );

    } else if (inimigo.vida <= 0) {

        inimigo.vida = 0;

        encerrarPartida(
            "VITÓRIA!",
            "A vida do inimigo chegou a zero. Você venceu!"
        );
    }

    if (jogoEncerrado) {
        mostrarCampo();
        atualizarInformacoes();
    }

    return jogoEncerrado;
}

function atualizarControlesCombate() {

    if (alvoDeEfeitoPendente) {
        statusCombate.textContent = "Escolha uma criatura inimiga para concluir o efeito.";
        informacoesBloqueio.textContent = "A partida está pausada até a escolha do alvo.";
        botaoAcaoCombate.disabled = true;
        botaoEncerrarTurno.disabled = true;
        return;
    }

    if (jogoEncerrado) {

        statusCombate.textContent = "Partida encerrada.";
        informacoesBloqueio.textContent = "";

        botaoAcaoCombate.disabled = true;

        return;
    }

    botaoAcaoCombate.disabled = false;

    if (faseCombate === "jogador") {

        statusCombate.textContent =
            "Selecione suas criaturas para atacar.";

        botaoAcaoCombate.textContent = "Confirmar ataques";

        informacoesBloqueio.textContent =
            `Atacantes selecionados: ${atacantesJogador.length}`;

    } else if (faseCombate === "bloqueioJogador") {

        statusCombate.textContent =
            "A IA está atacando! Escolha bloqueadores ou confirme sem bloquear.";

        botaoAcaoCombate.textContent = "Confirmar bloqueios";

        informacoesBloqueio.textContent =
            `Bloqueios escolhidos: ${bloqueios.size}/${atacantesInimigo.length}`;

    } else {

        statusCombate.textContent = "Combate encerrado.";
        informacoesBloqueio.textContent = "";

        botaoAcaoCombate.textContent = "Confirmar ataques";
    }
}

// --------------------------------------------------
// BOTÃO DE COMBATE
// --------------------------------------------------

function confirmarAcaoCombate() {

    if (jogoEncerrado || alvoDeEfeitoPendente) {
        return;
    }

    if (faseCombate === "jogador") {

        confirmarAtaquesJogador();

    } else if (faseCombate === "bloqueioJogador") {

        confirmarBloqueiosJogador();
    }
}

// --------------------------------------------------
// INICIALIZAR JOGO
// --------------------------------------------------

function iniciarJogo() {

    try {

        jogador.deck = criarDeck(deckJogadorIds);
        inimigo.deck = criarDeck(deckInimigoIds);

        distribuirMaoInicial(jogador);
        distribuirMaoInicial(inimigo);

        mostrarCartas();
        mostrarCampo();
        atualizarInformacoes();
        atualizarControlesCombate();

        if (mostradorTurno) {
            mostradorTurno.textContent = `Turno: ${turno}`;
        }

        botaoEncerrarTurno.addEventListener(
            "click",
            encerrarTurno
        );

        botaoAcaoCombate.addEventListener(
            "click",
            confirmarAcaoCombate
        );

        botaoJogarNovamente.addEventListener("click", function() {
            location.reload();
        });

    } catch (erro) {

        console.error("Erro ao iniciar o jogo:", erro);

        alert(erro.message);
    }
}

// --------------------------------------------------
// CEMITÉRIO
// --------------------------------------------------

const popupCemiterio = document.getElementById("popup-cemiterio");
const tituloPopupCemiterio = document.getElementById("titulo-popup-cemiterio");
const cartasPopupCemiterio = document.getElementById("cartas-popup-cemiterio");

const botaoAbrirCemiterioInimigo = document.getElementById("abrir-cemiterio-inimigo");
const botaoAbrirCemiterioJogador = document.getElementById("abrir-cemiterio-jogador");
const botaoFecharPopupCemiterio = document.getElementById("fechar-popup-cemiterio");

if (
    popupCemiterio &&
    tituloPopupCemiterio &&
    cartasPopupCemiterio &&
    botaoAbrirCemiterioInimigo &&
    botaoAbrirCemiterioJogador &&
    botaoFecharPopupCemiterio
) {

    function abrirPopupCemiterio(jogadorAtual, titulo) {

        tituloPopupCemiterio.textContent = titulo;

        cartasPopupCemiterio.innerHTML = "";

        if (jogadorAtual.cemiterio.length === 0) {

            cartasPopupCemiterio.innerHTML = `
                <p style="color: white;">
                    Este cemitério está vazio.
                </p>
            `;

        } else {

            jogadorAtual.cemiterio.forEach(carta => {

                const elementoCarta = document.createElement("div");

                elementoCarta.classList.add("carta-campo");

                elementoCarta.innerHTML = `
                    <h3>${carta.nome}</h3>

                    <img src="${carta.imagem}" alt="${carta.nome}">

                    <div class="tooltip-efeitos">${carta.descricao}</div>

                    <p>Custo: ${carta.custo}</p>

                    <p class="atributos-carta">
                        ${carta.ataque}/${carta.defesa}
                    </p>
                `;

                cartasPopupCemiterio.appendChild(elementoCarta);
            });
        }

        popupCemiterio.style.display = "flex";
    }

    botaoAbrirCemiterioInimigo.addEventListener("click", function() {

        abrirPopupCemiterio(
            inimigo,
            "Cemitério do Inimigo"
        );
    });

    botaoAbrirCemiterioJogador.addEventListener("click", function() {

        abrirPopupCemiterio(
            jogador,
            "Seu Cemitério"
        );
    });

    botaoFecharPopupCemiterio.addEventListener("click", function() {
        popupCemiterio.style.display = "none";
    });

    popupCemiterio.addEventListener("click", function(event) {

        if (event.target === popupCemiterio) {
            popupCemiterio.style.display = "none";
        }
    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            popupCemiterio.style.display = "none";
        }
    });

} else {

    console.error(
        "Não foi possível encontrar todos os elementos HTML do popup dos cemitérios."
    );
}


// --------------------------------------------------
// MONTAGEM DO BARALHO DO JOGADOR
// --------------------------------------------------

const telaMontagemDeck = document.getElementById("tela-montagem-deck");
const catalogoMontagem = document.getElementById("catalogo-montagem-deck");
const listaDeckSelecionado = document.getElementById("lista-deck-selecionado");
const contadorDeck = document.getElementById("contador-deck");
const buscaCartasDeck = document.getElementById("busca-cartas-deck");
const botaoIniciarComDeck = document.getElementById("btn-iniciar-com-deck");
const botaoLimparDeck = document.getElementById("btn-limpar-deck");
const botaoDeckAleatorio = document.getElementById("btn-deck-aleatorio");
const abasTiposDeck = document.querySelectorAll("[data-tipo-deck]");

const cartasSelecionadas = new Map();
let tipoCatalogoAtual = "todos";

function quantidadeTotalDeck() {
    return Array.from(cartasSelecionadas.values())
        .reduce((total, quantidade) => total + quantidade, 0);
}

function gerarDeckAleatorio() {
    cartasSelecionadas.clear();

    const cartasDisponiveis = [...catalogoCartas];

    if (cartasDisponiveis.length * MAXIMO_COPIAS < TAMANHO_MAXIMO_DECK) {
        alert("Não há cartas suficientes no catálogo para montar um baralho de 40 cartas.");
        renderizarMontagemDeck();
        return;
    }

    while (quantidadeTotalDeck() < TAMANHO_MAXIMO_DECK) {
        const indiceAleatorio = Math.floor(
            Math.random() * cartasDisponiveis.length
        );

        const carta = cartasDisponiveis[indiceAleatorio];
        const quantidadeAtual = cartasSelecionadas.get(carta.id) || 0;

        if (quantidadeAtual < MAXIMO_COPIAS) {
            cartasSelecionadas.set(carta.id, quantidadeAtual + 1);
        }
    }

    renderizarMontagemDeck();
}

function alterarQuantidadeCarta(id, variacao) {
    const carta = catalogoCartas.find(item => item.id === id);
    if (!carta) return;

    const atual = cartasSelecionadas.get(id) || 0;
    const novaQuantidade = atual + variacao;
    const total = quantidadeTotalDeck();

    if (novaQuantidade < 0 || novaQuantidade > MAXIMO_COPIAS) return;
    if (variacao > 0 && total >= TAMANHO_MAXIMO_DECK) return;

    if (novaQuantidade === 0) cartasSelecionadas.delete(id);
    else cartasSelecionadas.set(id, novaQuantidade);

    renderizarMontagemDeck();
}

function criarMiniaturaCarta(carta, quantidade) {
    const item = document.createElement("article");
    item.className = "item-catalogo-deck";
    item.innerHTML = `
        <div class="miniatura-carta-deck">
            <img src="${carta.imagem}" alt="${carta.nome}" onerror="this.style.display='none'">
        </div>
        <div class="dados-carta-deck">
            <strong>${carta.nome}</strong>
            <span>${carta.tipo} · Custo ${carta.custo}</span>
            <small>${carta.tipo === "criatura" ? `Ataque ${carta.ataque} · Defesa ${carta.defesa}` : carta.tipo === "terreno" ? `Defesa ${carta.defesa}` : "Magia"}</small>
            <div class="controles-quantidade-deck">
                <button type="button" class="menos-carta" aria-label="Remover uma cópia de ${carta.nome}">−</button>
                <b>${quantidade}</b>
                <button type="button" class="mais-carta" aria-label="Adicionar uma cópia de ${carta.nome}">+</button>
            </div>
        </div>
    `;

    item.querySelector(".menos-carta").disabled = quantidade === 0;
    item.querySelector(".mais-carta").disabled = quantidade >= MAXIMO_COPIAS || quantidadeTotalDeck() >= TAMANHO_MAXIMO_DECK;
    item.querySelector(".menos-carta").addEventListener("click", () => alterarQuantidadeCarta(carta.id, -1));
    item.querySelector(".mais-carta").addEventListener("click", () => alterarQuantidadeCarta(carta.id, 1));
    return item;
}

function renderizarMontagemDeck() {
    if (!catalogoMontagem) return;

    const termo = (buscaCartasDeck?.value || "").trim().toLocaleLowerCase("pt-BR");
    const cartasVisiveis = catalogoCartas.filter(carta => {
        const tipoCorreto = tipoCatalogoAtual === "todos" || carta.tipo === tipoCatalogoAtual;
        const nomeCorreto = carta.nome.toLocaleLowerCase("pt-BR").includes(termo);
        return tipoCorreto && nomeCorreto;
    });

    catalogoMontagem.innerHTML = "";
    cartasVisiveis.forEach(carta => {
        catalogoMontagem.appendChild(
            criarMiniaturaCarta(carta, cartasSelecionadas.get(carta.id) || 0)
        );
    });

    listaDeckSelecionado.innerHTML = "";
    const cartasNoDeck = catalogoCartas.filter(carta => cartasSelecionadas.has(carta.id));

    if (cartasNoDeck.length === 0) {
        listaDeckSelecionado.innerHTML = '<p class="deck-vazio">Adicione cartas ao seu baralho.</p>';
    } else {
        cartasNoDeck.forEach(carta => {
            const linha = document.createElement("div");
            linha.className = "linha-deck-selecionado";
            linha.innerHTML = `<span>${carta.nome}</span><strong>x${cartasSelecionadas.get(carta.id)}</strong>`;
            listaDeckSelecionado.appendChild(linha);
        });
    }

    const total = quantidadeTotalDeck();
    contadorDeck.textContent = `${total}/${TAMANHO_MAXIMO_DECK} cartas`;
    contadorDeck.classList.toggle("deck-completo", total === TAMANHO_MAXIMO_DECK);
    botaoIniciarComDeck.disabled = total !== TAMANHO_MAXIMO_DECK;
    botaoIniciarComDeck.textContent = total === TAMANHO_MAXIMO_DECK
        ? "Iniciar partida"
        : `Escolha mais ${TAMANHO_MAXIMO_DECK - total} cartas`;
}

function iniciarMontagemDeck() {
    if (!telaMontagemDeck) {
        console.error("A tela de montagem do deck não foi encontrada.");
        return;
    }

    document.getElementById("layout-jogo").style.display = "none";
    telaMontagemDeck.style.display = "flex";

    abasTiposDeck.forEach(aba => {
        aba.addEventListener("click", () => {
            tipoCatalogoAtual = aba.dataset.tipoDeck;
            abasTiposDeck.forEach(item => item.classList.toggle("aba-deck-ativa", item === aba));
            renderizarMontagemDeck();
        });
    });

    buscaCartasDeck.addEventListener("input", renderizarMontagemDeck);

    botaoDeckAleatorio.addEventListener("click", () => {
        gerarDeckAleatorio();
    });

    botaoLimparDeck.addEventListener("click", () => {
        cartasSelecionadas.clear();
        renderizarMontagemDeck();
    });

    botaoIniciarComDeck.addEventListener("click", () => {
        const total = quantidadeTotalDeck();
        if (total !== TAMANHO_MAXIMO_DECK) return;

        deckJogadorIds = [];
        cartasSelecionadas.forEach((quantidade, id) => {
            for (let i = 0; i < quantidade; i++) deckJogadorIds.push(id);
        });

        telaMontagemDeck.style.display = "none";
        document.getElementById("layout-jogo").style.display = "flex";
        iniciarJogo();
    });

    renderizarMontagemDeck();
}

iniciarMontagemDeck();