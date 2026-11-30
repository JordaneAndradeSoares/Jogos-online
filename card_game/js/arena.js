// --------------------------------------------------
// INTERFACE DA ARENA: MÃO, CAMPO, SETAS E INDICADORES
// --------------------------------------------------

// --------------------------------------------------
// EXIBIR CARTAS NA MÃO
// --------------------------------------------------

function criarEspacosDoCampo(campo) {
    for (let i = 0; i < 6; i++) {
        const espaco = document.createElement("div");
        espaco.classList.add("espaco-carta-campo");
        campo.appendChild(espaco);
    }
}

function mostrarCartas() {

    maoJogador.innerHTML = "";

    jogador.mao.forEach((carta, indiceCarta) => {

        const elementoCarta = document.createElement("div");

        elementoCarta.classList.add("carta");

        if (precisaDescartar) {
            elementoCarta.classList.add("carta-descartar");
        }

        if (
            ["criatura", "terreno", "magia"].includes(carta.tipo) &&
            carta.custo <= jogador.energia &&
            (carta.tipo === "magia" || jogador.campo.length < LIMITE_CRIATURAS_CAMPO) &&
            vezDoJogador &&
            faseCombate === "jogador" &&
            !jogoEncerrado
        ) {
            elementoCarta.classList.add("carta-jogavel");
        }

        elementoCarta.innerHTML = `
            <h3>${carta.nome}</h3>

            <img src="${carta.imagem}" alt="${carta.nome}">

            <div class="tooltip-efeitos">${carta.descricao}</div>

            <p>Tipo: ${carta.tipo}</p>
            <p>Custo: ${carta.custo}</p>
            ${carta.tipo === "criatura" ? `<p class="atributos-carta">${carta.ataque}/${carta.defesa}</p>` : ""}
            ${carta.tipo === "terreno" ? `<p class="atributos-carta">${carta.defesa}</p>` : ""}
        `;

        elementoCarta.addEventListener("click", function() {

            if (jogoEncerrado || alvoDeEfeitoPendente) {
                return;
            }

            if (precisaDescartar) {

                if (!vezDoJogador) {
                    return;
                }

                const indice = jogador.mao.indexOf(carta);

                if (indice !== -1) {

                    const descartada =
                        jogador.mao.splice(indice, 1)[0];

                    enviarParaCemiterio(descartada, jogador);
                    console.log("Carta descartada:", descartada.nome);

                    verificarLimiteMao(jogador);

                    mostrarCartas();
                    atualizarInformacoes();
                }

                return;
            }

            jogarCarta(jogador, carta);
        });

        // Distribui as cartas em um arco simétrico, sempre centralizado,
        // independentemente da quantidade de cartas na mão.
        const totalCartas = jogador.mao.length;
        const posicao = totalCartas <= 1
            ? 0
            : (indiceCarta / (totalCartas - 1)) * 2 - 1;
        const inclinacao = posicao * 11;
        const deslocamentoVertical = Math.abs(posicao) * 14;

        elementoCarta.style.setProperty("--inclinacao-leque", `${inclinacao}deg`);
        elementoCarta.style.setProperty("--deslocamento-leque", `${deslocamentoVertical}px`);

        maoJogador.appendChild(elementoCarta);
    });

    informacoesBaralho.textContent =
        `Cartas na mão: ${jogador.mao.length} ` +
        `Cartas no deck: ${jogador.deck.length}`;
}


// --------------------------------------------------
// SETAS DE ATAQUE E DEFESA
// --------------------------------------------------

function desenharSetasCombate() {

    const svg = document.getElementById("setas-combate");
    const area = document.getElementById("area-de-jogo");

    if (!svg || !area) {
        return;
    }

    svg.innerHTML = "";

    const largura = area.clientWidth;
    const altura = area.clientHeight;

    svg.setAttribute("viewBox", `0 0 ${largura} ${altura}`);

    svg.innerHTML = `
        <defs>
            <marker id="seta-vermelha"
                markerWidth="10"
                markerHeight="10"
                refX="8"
                refY="3"
                orient="auto"
                markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#ff3333"/>
            </marker>

            <marker id="seta-azul"
                markerWidth="10"
                markerHeight="10"
                refX="8"
                refY="3"
                orient="auto"
                markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#3399ff"/>
            </marker>
        </defs>
    `;

    const obterElementoCarta = (carta) => {

        const elementos = document.querySelectorAll(".carta-campo");

        return Array.from(elementos).find(
            elemento =>
                elemento.dataset.instanciaId ===
                String(carta.instanciaId)
        );
    };

    const obterCentro = (elemento) => {

        const retangulo = elemento.getBoundingClientRect();
        const areaRetangulo = area.getBoundingClientRect();

        return {
            x: retangulo.left + retangulo.width / 2 -
                areaRetangulo.left,

            y: retangulo.top + retangulo.height / 2 -
                areaRetangulo.top
        };
    };

    function criarSeta(origem, destino, cor, marcador, deslocamento = 0) {

        const dx = destino.x - origem.x;
        const dy = destino.y - origem.y;

        const distancia = Math.sqrt(dx * dx + dy * dy);

        if (distancia === 0) {
            return;
        }

        const normalX = -dy / distancia;
        const normalY = dx / distancia;

        const linha = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        linha.setAttribute(
            "x1",
            origem.x + normalX * deslocamento
        );

        linha.setAttribute(
            "y1",
            origem.y + normalY * deslocamento
        );

        linha.setAttribute(
            "x2",
            destino.x + normalX * deslocamento
        );

        linha.setAttribute(
            "y2",
            destino.y + normalY * deslocamento
        );

        linha.setAttribute("stroke", cor);
        linha.setAttribute("stroke-width", "4");
        linha.setAttribute("stroke-linecap", "round");
        linha.setAttribute("marker-end", `url(#${marcador})`);

        svg.appendChild(linha);
    }

    let atacantes;
    let defensor;
    let relacoes;

    if (faseCombate === "jogador") {

        atacantes = atacantesJogador;
        defensor = inimigo;
        relacoes = bloqueios;

    } else if (faseCombate === "bloqueioJogador") {

        atacantes = atacantesInimigo;
        defensor = jogador;
        relacoes = bloqueios;

    } else {
        return;
    }

    for (const atacante of atacantes) {

        const elementoAtacante = obterElementoCarta(atacante);

        if (!elementoAtacante) {
            continue;
        }

        const centroAtacante = obterCentro(elementoAtacante);

        const bloqueador = relacoes.get(atacante);

        if (bloqueador) {

            const elementoBloqueador =
                obterElementoCarta(bloqueador);

            if (!elementoBloqueador) {
                continue;
            }

            const centroBloqueador =
                obterCentro(elementoBloqueador);

            criarSeta(
                centroAtacante,
                centroBloqueador,
                "#ff3333",
                "seta-vermelha",
                -5
            );

            criarSeta(
                centroBloqueador,
                centroAtacante,
                "#3399ff",
                "seta-azul",
                5
            );

        } else {

            const elementoDefensor = document.getElementById(
                defensor === jogador
                    ? "jogador"
                    : "jogador-inimigo"
            );

            if (!elementoDefensor) {
                continue;
            }

            const centroDefensor = obterCentro(elementoDefensor);

            criarSeta(
                centroAtacante,
                centroDefensor,
                "#ff3333",
                "seta-vermelha"
            );
        }
    }
}


// --------------------------------------------------
// EXIBIR CRIATURAS NO CAMPO
// --------------------------------------------------

function mostrarCampo() {

    campoJogador.innerHTML = "";
    campoInimigo.innerHTML = "";

    // Cria os seis espaços disponíveis em cada campo.
    criarEspacosDoCampo(campoJogador);
    criarEspacosDoCampo(campoInimigo);

    // Criaturas do jogador
    jogador.campo.forEach(carta => {

        const elementoCarta = document.createElement("div");

        elementoCarta.classList.add("carta-campo");
        if (carta.tipo === "terreno") elementoCarta.classList.add("carta-terreno");

        elementoCarta.dataset.instanciaId = carta.instanciaId;

        if (carta.tipo === "criatura") {
            if (carta.turnosAtordoada === 1) {
                elementoCarta.classList.add("carta-atordoada-proximo-turno");
            } else if (carta.turnosAtordoada > 1) {
                elementoCarta.classList.add("carta-atordoada");
            } else {
                elementoCarta.classList.add("carta-pronta");
            }
        }

        if (atacantesJogador.includes(carta)) {
            elementoCarta.classList.add("carta-atacante-selecionada");
        }

        if (bloqueadoresUtilizados.has(carta)) {
            elementoCarta.classList.add("carta-bloqueadora-selecionada");
        }

        if (
            faseCombate === "bloqueioJogador" &&
            !estaAtordoada(carta) &&
            !bloqueadoresUtilizados.has(carta)
        ) {
            elementoCarta.classList.add("carta-selecionavel");
        }

        elementoCarta.innerHTML = `
            <h3>${carta.nome}</h3>

            <img src="${carta.imagem}" alt="${carta.nome}">

            ${carta.tipo === "criatura" ? `
                <p class="atributos-carta">${obterAtaque(carta)}/${obterDefesa(carta)}</p>
                <p>${estaAtordoada(carta) ? `Atordoada (${carta.turnosAtordoada} ${carta.turnosAtordoada === 1 ? "turno" : "turnos"})` : "Pronta"}</p>
            ` : `
                <p class="atributos-carta">${obterDefesa(carta)}</p>
            `}

            <div class="tooltip-efeitos">${carta.descricao || "Sem efeitos."}</div>

            ${
                (carta.efeitos || []).map((efeito, indice) => {
                    if (efeito.gatilho !== "custo") return "";

                    const custoEfeito = Number(efeito.custo || 0);
                    const podeAtivar =
                        !jogoEncerrado &&
                        vezDoJogador &&
                        faseCombate === "jogador" &&
                        jogador.energia >= custoEfeito;

                    return `
                        <button
                            type="button"
                            class="btn-efeito"
                            data-indice-efeito="${indice}"
                            ${podeAtivar ? "" : "disabled"}
                            title="${podeAtivar ? "Ativar habilidade" : "Disponível no seu turno quando houver energia suficiente"}">
                            Ativar (custo ${custoEfeito})
                        </button>
                    `;
                }).join("")
            }

            ${
                bloqueadoresUtilizados.has(carta)
                    ? "<p>Bloqueando</p>"
                    : ""
            }
        `;

        elementoCarta.querySelectorAll(".btn-efeito").forEach(botao => {
            botao.addEventListener("click", function(event) {
                // Impede que o clique no botão também selecione a criatura para atacar.
                event.preventDefault();
                event.stopPropagation();

                if (botao.disabled) return;

                const indiceEfeito = Number(botao.dataset.indiceEfeito);
                ativarEfeitoCusto(carta, jogador, indiceEfeito);
            });
        });

        elementoCarta.addEventListener("click", function() {

            if (alvoDeEfeitoPendente) return;

            if (faseCombate === "jogador") {
                selecionarAtacante(carta);

            } else if (faseCombate === "bloqueioJogador") {
                selecionarBloqueador(carta);
            }
        });

        // Coloca a carta no espaço correspondente.
        const indiceEspaco = jogador.campo.indexOf(carta);
        campoJogador.children[indiceEspaco].appendChild(elementoCarta);
    });

    // Criaturas do inimigo
    inimigo.campo.forEach(carta => {

        const elementoCarta = document.createElement("div");

        elementoCarta.classList.add("carta-campo");
        if (carta.tipo === "terreno") elementoCarta.classList.add("carta-terreno");

        elementoCarta.dataset.instanciaId = carta.instanciaId;

        if (alvoDeEfeitoPendente) {
            elementoCarta.classList.add("carta-alvo-efeito");
        }

        if (carta.tipo === "criatura") {
            if (carta.turnosAtordoada === 1) {
                elementoCarta.classList.add("carta-atordoada-proximo-turno");
            } else if (carta.turnosAtordoada > 1) {
                elementoCarta.classList.add("carta-atordoada");
            } else {
                elementoCarta.classList.add("carta-pronta");
            }
        }

        if (atacantesInimigo.includes(carta)) {
            elementoCarta.classList.add("carta-alvo-ataque");
        }

        elementoCarta.innerHTML = `
            <h3>${carta.nome}</h3>

            <img src="${carta.imagem}" alt="${carta.nome}">

            ${carta.tipo === "criatura" ? `
                <p class="atributos-carta">${obterAtaque(carta)}/${obterDefesa(carta)}</p>
                <p>${estaAtordoada(carta) ? `Atordoada (${carta.turnosAtordoada} ${carta.turnosAtordoada === 1 ? "turno" : "turnos"})` : "Pronta"}</p>
            ` : `
                <p class="atributos-carta">${obterDefesa(carta)}</p>
            `}

            <div class="tooltip-efeitos">${carta.descricao || "Sem efeitos."}</div>

            ${
                bloqueios.has(carta)
                    ? `<p>Bloqueada por ${bloqueios.get(carta).nome}</p>`
                    : ""
            }
        `;

        elementoCarta.addEventListener("click", function() {

            if (alvoDeEfeitoPendente) {
                selecionarAlvoDeEfeito(carta, inimigo);
                return;
            }

            if (faseCombate === "bloqueioJogador") {
                selecionarAtacanteParaBloquear(carta);
            }
        });

        // Coloca a carta no espaço correspondente.
        const indiceEspaco = inimigo.campo.indexOf(carta);
        campoInimigo.children[indiceEspaco].appendChild(elementoCarta);
    });

    desenharSetasCombate();
}


// --------------------------------------------------
// ATUALIZAR INFORMAÇÕES
// --------------------------------------------------

function atualizarInformacoes() {

    if (vidaJogador) {
        vidaJogador.textContent = `Vida: ${jogador.vida}`;
    }

    if (vidaInimigo) {
        vidaInimigo.textContent = `Vida: ${inimigo.vida}`;
    }

    energiaJogador.textContent =
        `Energia: ${jogador.energia}/${jogador.energiaMaxima}`;

    energiaInimigo.textContent =
        `Energia: ${inimigo.energia}/${inimigo.energiaMaxima}`;

    informacoesBaralho.textContent =
        `Cartas na mão: ${jogador.mao.length} ` +
        `Cartas no deck: ${jogador.deck.length} ` +
        `Cartas em jogo: ${jogador.campo.length}/6`;
}
