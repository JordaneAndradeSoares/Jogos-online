// --------------------------------------------------
// REGRAS GERAIS, DECKS, COMPRA E TURNOS
// --------------------------------------------------

let proximaInstanciaCarta = 1;

function embaralharDeck(deck) {
    const copia = [...deck];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function criarDeck(ids) {
    if (!Array.isArray(ids) || ids.length > TAMANHO_MAXIMO_DECK) {
        throw new Error(`O deck deve ter no máximo ${TAMANHO_MAXIMO_DECK} cartas.`);
    }

    const quantidadePorId = new Map();
    ids.forEach(id => {
        const quantidade = (quantidadePorId.get(id) || 0) + 1;
        quantidadePorId.set(id, quantidade);

        if (quantidade > MAXIMO_COPIAS) {
            throw new Error(`A carta de ID ${id} ultrapassa o limite de ${MAXIMO_COPIAS} cópias.`);
        }
    });

    const cartasDoDeck = ids.map(id => {
        const cartaOriginal = catalogoCartas.find(carta => carta.id === id);

        if (!cartaOriginal) {
            throw new Error(`A carta de ID ${id} não existe em cards.js.`);
        }

        return {
            ...cartaOriginal,
            defesaAtual: cartaOriginal.defesa,
            turnosAtordoada: 0,
            turnoAtordoamentoAplicado: null,
            viradaParaCima: true,
            instanciaId: proximaInstanciaCarta++
        };
    });

    return embaralharDeck(cartasDoDeck);
}

function estaAtordoada(carta) {
    return (carta.turnosAtordoada || 0) > 0;
}

function obterAtaque(carta) {
    // Terrenos não possuem ataque e nunca causam dano de combate.
    if (carta.tipo !== "criatura") return 0;
    return Number(carta.ataque || 0) + obterBonusAura(carta, "ataque");
}

function obterDefesa(carta) {
    return (carta.defesaAtual ?? carta.defesa) + obterBonusAura(carta, "defesa");
}

function reduzirAtordoamento(jogadorAtual) {
    jogadorAtual.campo.forEach(carta => {
        if (carta.tipo !== "criatura" || carta.turnosAtordoada <= 0) {
            return;
        }

        // Não reduz no mesmo turno em que o atordoamento foi aplicado.
        // Isso garante que a criatura cumpra o período completo de atordoamento.
        if (carta.turnoAtordoamentoAplicado === turno) {
            return;
        }

        carta.turnosAtordoada--;

        if (carta.turnosAtordoada === 0) {
            carta.turnoAtordoamentoAplicado = null;
        }
    });
}

function restaurarDefesa(jogadorAtual) {
    jogadorAtual.campo.forEach(carta => {
        carta.defesaAtual = carta.defesa;
    });
}

function recuperarEnergia(jogadorAtual) {
    jogadorAtual.energiaMaxima = Math.min(
        jogadorAtual.energiaMaxima + 1,
        ENERGIA_MAXIMA
    );
    jogadorAtual.energia = jogadorAtual.energiaMaxima;
}

function verificarLimiteMao(jogadorAtual) {
    if (jogadorAtual === jogador && jogadorAtual.mao.length > LIMITE_MAO) {
        precisaDescartar = true;
        console.log(`Sua mão excedeu ${LIMITE_MAO} cartas. Descarte uma.`);
    } else if (jogadorAtual === jogador) {
        precisaDescartar = false;
    } else {
        while (jogadorAtual.mao.length > LIMITE_MAO) {
            enviarParaCemiterio(jogadorAtual.mao.shift(), jogadorAtual);
        }
    }
}

function comprarCarta(jogadorAtual) {
    if (jogoEncerrado || alvoDeEfeitoPendente) return false;

    if (jogadorAtual.deck.length === 0) {
        if (jogadorAtual === jogador) {
            encerrarPartida('DERROTA!', 'Seu deck acabou! Você não pode comprar mais cartas.');
        } else {
            encerrarPartida('VITÓRIA!', 'O deck do inimigo acabou! Ele não pode comprar mais cartas.');
        }
        return false;
    }

    const carta = jogadorAtual.deck.pop();
    jogadorAtual.mao.push(carta);
    verificarLimiteMao(jogadorAtual);
    mostrarCartas();
    atualizarInformacoes();
    return true;
}

function distribuirMaoInicial(jogadorAtual) {
    for (let i = 0; i < MAO_INICIAL; i++) {
        if (!comprarCarta(jogadorAtual)) return;
    }
}


// --------------------------------------------------
// JOGAR CARTAS
// --------------------------------------------------

function jogarCarta(jogadorAtual, carta) {

    if (jogoEncerrado || alvoDeEfeitoPendente) {
        return false;
    }

    if (jogadorAtual === jogador && precisaDescartar) {
        console.log("Você precisa descartar uma carta primeiro!");
        return false;
    }

    if (jogadorAtual === jogador && !vezDoJogador) {
        console.log("Não é sua vez!");
        return false;
    }

    if (jogadorAtual === jogador && faseCombate !== "jogador") {
        return false;
    }

    const indice = jogadorAtual.mao.indexOf(carta);

    if (indice === -1) {
        console.log("Essa carta não está na mão!");
        return false;
    }

    if (!["criatura", "terreno", "magia"].includes(carta.tipo)) {
        console.log("Tipo de carta inválido!");
        return false;
    }

    // Criaturas e terrenos permanecem no campo; magias são resolvidas e descartadas.
    const permaneceNoCampo = carta.tipo === "criatura" || carta.tipo === "terreno";

    if (permaneceNoCampo && jogadorAtual.campo.length >= LIMITE_CRIATURAS_CAMPO) {
        console.log("O campo já possui 6 cartas permanentes!");
        return false;
    }

    if (jogadorAtual.energia < carta.custo) {
        console.log("Energia insuficiente!");
        return false;
    }

    jogadorAtual.energia -= carta.custo;
    jogadorAtual.mao.splice(indice, 1);
    carta.viradaParaCima = true;

    if (carta.tipo === "magia") {
        console.log(`${carta.nome} foi usada!`);
        executarEfeitos(carta, jogadorAtual, "campo", () => {
            // A magia só vai ao cemitério depois que todos os efeitos terminarem.
            enviarParaCemiterio(carta, jogadorAtual);
            mostrarCartas();
            mostrarCampo();
            atualizarInformacoes();
            atualizarControlesCombate();
        });
        return true;
    }

    carta.defesaAtual = carta.defesa;

    if (carta.tipo === "criatura") {
        carta.turnosAtordoada = 1;
        carta.turnoAtordoamentoAplicado = turno;
    } else {
        carta.turnosAtordoada = 0;
        carta.turnoAtordoamentoAplicado = null;
    }

    jogadorAtual.campo.push(carta);

    console.log(`${carta.nome} foi jogada!`);
    executarEfeitos(carta, jogadorAtual, "campo", () => {
        mostrarCartas();
        mostrarCampo();
        atualizarInformacoes();
        atualizarControlesCombate();
    });

    return true;
}

// --------------------------------------------------
// PASSAGEM DE TURNO E NOVA RODADA
// --------------------------------------------------

function iniciarTurno() {
    if (jogoEncerrado || alvoDeEfeitoPendente) return;

    turno++;
    jogadorPassou = false;
    inimigoPassou = false;
    vezDoJogador = true;
    faseCombate = "jogador";

    if (mostradorTurno) mostradorTurno.textContent = `Turno: ${turno}`;

    atacantesJogador = [];
    atacantesInimigo = [];
    bloqueios.clear();
    bloqueadoresUtilizados.clear();
    atacanteSelecionadoParaBloqueio = null;

    comprarCarta(jogador);
    if (jogoEncerrado) return;
    comprarCarta(inimigo);
    if (jogoEncerrado) return;

    mostrarCartas();
    mostrarCampo();
    atualizarInformacoes();
    atualizarControlesCombate();
    botaoEncerrarTurno.disabled = false;

    console.log(`Turno ${turno}`);
}

function encerrarTurno() {
    if (jogoEncerrado || alvoDeEfeitoPendente || !vezDoJogador || jogadorPassou) return;
    if (precisaDescartar) {
        console.log("Você precisa descartar uma carta primeiro!");
        return;
    }
    if (faseCombate === "bloqueioJogador") {
        console.log("Resolva os bloqueios antes de passar.");
        return;
    }

    jogadorPassou = true;
    vezDoJogador = false;

    // O atordoamento só diminui depois que o jogador termina seu turno.
    // Assim, uma criatura atordoada permanece impedida de atacar durante todo o turno.
    reduzirAtordoamento(jogador);

    restaurarDefesa(jogador);
    restaurarDefesa(inimigo);
    recuperarEnergia(jogador);
    botaoEncerrarTurno.disabled = true;

    console.log("Jogador passou o turno.");
    turnoInimigo();
}

function verificarPassagem() {
    if (!alvoDeEfeitoPendente && jogadorPassou && inimigoPassou && !jogoEncerrado) {
        console.log("Os dois jogadores passaram. Começando nova rodada.");
        iniciarTurno();
    }
}
