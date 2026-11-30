// --------------------------------------------------
// INTELIGÊNCIA ARTIFICIAL E TURNO DO INIMIGO
// --------------------------------------------------

// --------------------------------------------------
// ATAQUE DA IA
// --------------------------------------------------

function executarJogadasIA() {

    if (alvoDeEfeitoPendente) return;

    console.log("IA analisando suas cartas...");

    while (inimigo.energia > 0 && !jogoEncerrado) {

        const cartasDisponiveis = inimigo.mao.filter(carta => {
            const tipoPermitido = ["criatura", "terreno", "magia"].includes(carta.tipo);
            const precisaDeEspaco = carta.tipo === "magia" ||
                inimigo.campo.length < LIMITE_CRIATURAS_CAMPO;

            return tipoPermitido && precisaDeEspaco &&
                   carta.custo <= inimigo.energia;
        });

        if (cartasDisponiveis.length === 0) {
            break;
        }

        cartasDisponiveis.sort((a, b) => b.custo - a.custo);

        const cartaEscolhida = cartasDisponiveis[0];

        jogarCarta(inimigo, cartaEscolhida);
    }

    console.log("IA terminou suas jogadas.");
}

function executarAtaquesIA() {

    if (alvoDeEfeitoPendente) return;

    atacantesInimigo = inimigo.campo.filter(
        carta => carta.tipo === "criatura" && !estaAtordoada(carta)
    );

    if (atacantesInimigo.length === 0) {

        console.log("IA não possui criaturas prontas para atacar.");

        finalizarTurnoIA();

        return;
    }

    if (jogador.campo.length === 0) {

        console.log("IA atacou diretamente!");

        resolverCombate(
            atacantesInimigo,
            new Map(),
            false
        );

        atacantesInimigo = [];

        if (!jogoEncerrado) {
            finalizarTurnoIA();
        }

        return;
    }

    faseCombate = "bloqueioJogador";

    bloqueios.clear();
    bloqueadoresUtilizados.clear();

    atacanteSelecionadoParaBloqueio = null;

    console.log("Escolha os bloqueadores das criaturas da IA.");

    mostrarCampo();
    atualizarControlesCombate();
}

// --------------------------------------------------
// TURNO DA IA
// --------------------------------------------------

function turnoInimigo() {

    if (jogoEncerrado || alvoDeEfeitoPendente) {
        return;
    }

    console.log("Turno da IA.");

    vezDoJogador = false;

    // IA joga suas cartas.
    // As criaturas novas entram atordoadas.
    executarJogadasIA();

    // Somente criaturas que não estão atordoadas podem atacar.
    executarAtaquesIA();

    mostrarCampo();
    mostrarCartas();
    atualizarInformacoes();
}

// A IA registra sua passagem. A rodada só avança quando os dois passaram.
function finalizarTurnoIA() {

    if (jogoEncerrado || alvoDeEfeitoPendente || inimigoPassou) {
        return;
    }

    inimigoPassou = true;

    // O atordoamento só diminui depois que a IA termina seu turno.
    // Assim, criaturas atordoadas não conseguem atacar neste turno.
    reduzirAtordoamento(inimigo);

    // O dano e a energia são atualizados ao final do turno da IA.
    restaurarDefesa(inimigo);
    restaurarDefesa(jogador);
    recuperarEnergia(inimigo);

    console.log("IA passou o turno.");

    faseCombate = "jogador";
    atacantesInimigo = [];
    bloqueios.clear();
    bloqueadoresUtilizados.clear();
    atacanteSelecionadoParaBloqueio = null;

    mostrarCampo();
    atualizarInformacoes();

    // Não basta a IA passar: o jogador também precisa ter passado.
    verificarPassagem();
}

