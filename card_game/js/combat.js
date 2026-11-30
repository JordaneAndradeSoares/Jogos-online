// --------------------------------------------------
// COMBATE: ATAQUES, BLOQUEIOS E DANO
// --------------------------------------------------

// --------------------------------------------------
// SELEÇÃO DE ATACANTES DO JOGADOR
// --------------------------------------------------

function selecionarAtacante(carta) {

    if (jogoEncerrado || alvoDeEfeitoPendente || !vezDoJogador) {
        return;
    }

    if (faseCombate !== "jogador") {
        return;
    }

    if (!jogador.campo.includes(carta) || carta.tipo !== "criatura") {
        console.log("Terrenos não podem atacar!");
        return;
    }

    if (estaAtordoada(carta)) {
        console.log("Essa criatura está atordoada e não pode atacar!");
        return;
    }

    const indice = atacantesJogador.indexOf(carta);

    if (indice !== -1) {

        atacantesJogador.splice(indice, 1);

        console.log(`${carta.nome} não vai mais atacar.`);

    } else {

        atacantesJogador.push(carta);

        console.log(`${carta.nome} foi selecionada para atacar.`);
    }

    mostrarCampo();
    atualizarControlesCombate();
}

// --------------------------------------------------
// COMBATE, ATAQUES, BLOQUEIOS E DANO
// --------------------------------------------------

// --------------------------------------------------
// ESCOLHA DE BLOQUEADORES PELA IA
// --------------------------------------------------

function escolherBloqueiosIA(atacantes) {

    const bloqueiosIA = new Map();

    const bloqueadoresDisponiveis = inimigo.campo.filter(
        carta => !estaAtordoada(carta)
    );

    const atacantesOrdenados = [...atacantes].sort(
        (a, b) => obterAtaque(b) - obterAtaque(a)
    );

    for (const atacante of atacantesOrdenados) {

        if (bloqueadoresDisponiveis.length === 0) {
            break;
        }

        bloqueadoresDisponiveis.sort(
            (a, b) => obterAtaque(b) - obterAtaque(a)
        );

        const bloqueador = bloqueadoresDisponiveis.shift();

        bloqueiosIA.set(atacante, bloqueador);

        console.log(
            `${bloqueador.nome} vai bloquear ${atacante.nome}.`
        );
    }

    return bloqueiosIA;
}

// --------------------------------------------------
// ESCOLHA DE BLOQUEADORES PELO JOGADOR
// --------------------------------------------------

function selecionarAtacanteParaBloquear(carta) {

    if (jogoEncerrado || alvoDeEfeitoPendente || faseCombate !== "bloqueioJogador") {
        return;
    }

    if (!atacantesInimigo.includes(carta) || estaAtordoada(carta)) {
        return;
    }

    if (bloqueios.has(carta)) {
        console.log("Esse atacante já possui um bloqueador.");
        return;
    }

    atacanteSelecionadoParaBloqueio = carta;

    console.log(
        `Escolha uma criatura para bloquear ${carta.nome}.`
    );

    mostrarCampo();
    atualizarControlesCombate();
}

function selecionarBloqueador(carta) {

    if (jogoEncerrado || alvoDeEfeitoPendente || faseCombate !== "bloqueioJogador") {
        return;
    }

    if (!atacanteSelecionadoParaBloqueio) {
        console.log(
            "Primeiro selecione uma criatura atacante do inimigo."
        );
        return;
    }

    if (!jogador.campo.includes(carta)) {
        return;
    }

    if (estaAtordoada(carta)) {
        console.log(
            "Essa criatura está atordoada e não pode bloquear!"
        );
        return;
    }

    if (bloqueadoresUtilizados.has(carta)) {
        console.log(
            "Essa criatura já está bloqueando outro atacante!"
        );
        return;
    }

    bloqueios.set(atacanteSelecionadoParaBloqueio, carta);

    bloqueadoresUtilizados.add(carta);

    console.log(
        `${carta.nome} vai bloquear ` +
        `${atacanteSelecionadoParaBloqueio.nome}.`
    );

    atacanteSelecionadoParaBloqueio = null;

    mostrarCampo();
    atualizarControlesCombate();
}

// --------------------------------------------------
// RESOLUÇÃO DO COMBATE
// --------------------------------------------------

function enviarDestruidasParaCemiterio(jogadorAtual) {

    const sobreviventes = [];
    const destruidas = [];

    jogadorAtual.campo.forEach(carta => {

        if (obterDefesa(carta) <= 0) {
            destruidas.push(carta);
        } else {
            sobreviventes.push(carta);
        }
    });

    // Remove as criaturas do campo antes de ativar os efeitos de cemitério.
    // Assim, auras dessas criaturas deixam de funcionar imediatamente.
    jogadorAtual.campo = sobreviventes;

    destruidas.forEach(carta => {
        enviarParaCemiterio(carta, jogadorAtual);
    });
}

function resolverCombate(atacantes, bloqueiosAtuais, atacanteEhJogador) {

    if (jogoEncerrado || alvoDeEfeitoPendente) {
        return;
    }

    const defensor = atacanteEhJogador ? inimigo : jogador;

    for (const atacante of atacantes) {

        const campoAtacante = atacanteEhJogador
            ? jogador.campo
            : inimigo.campo;

        // Verifica se a criatura ainda está no campo
        if (!campoAtacante.includes(atacante) || atacante.tipo !== "criatura") {
            continue;
        }

        // Impede que criaturas atordoadas ataquem
        if (estaAtordoada(atacante)) {
            console.log(
                `${atacante.nome} está atordoada e não pode atacar!`
            );
            continue;
        }

        // A criatura fica atordoada por 2 turnos depois de atacar.
        // O contador não será reduzido no mesmo turno em que atacou.
        atacante.turnosAtordoada = 2;
        atacante.turnoAtordoamentoAplicado = turno;

        const bloqueador = bloqueiosAtuais.get(atacante);
        const bloqueadorValido =
            bloqueador &&
            defensor.campo.includes(bloqueador) &&
            !estaAtordoada(bloqueador);

        if (bloqueadorValido) {

            const defesaAtacante = obterDefesa(atacante);
            const defesaBloqueador = obterDefesa(bloqueador);

            const danoAtacante = obterAtaque(atacante);
            const danoBloqueador = obterAtaque(bloqueador);

            // Aplica dano aos dois simultaneamente
            atacante.defesaAtual = defesaAtacante - danoBloqueador;
            bloqueador.defesaAtual = defesaBloqueador - danoAtacante;

            console.log(
                `${atacante.nome}: defesa ${defesaAtacante} -> ${atacante.defesaAtual}`
            );

            console.log(
                `${bloqueador.nome}: defesa ${defesaBloqueador} -> ${bloqueador.defesaAtual}`
            );

        } else {

            defensor.vida -= obterAtaque(atacante);

            console.log(
                `${atacante.nome} causou ${obterAtaque(atacante)} de dano direto!`
            );
        }
    }

    enviarDestruidasParaCemiterio(jogador);
    enviarDestruidasParaCemiterio(inimigo);

    mostrarCampo();
    atualizarInformacoes();

    verificarFimDeJogo();
}

// --------------------------------------------------
// CONFIRMAR ATAQUES DO JOGADOR
// --------------------------------------------------

function confirmarAtaquesJogador() {

    if (jogoEncerrado || alvoDeEfeitoPendente || !vezDoJogador) {
        return;
    }

    if (faseCombate !== "jogador") {
        return;
    }

    if (atacantesJogador.length === 0) {
        console.log("Selecione pelo menos uma criatura para atacar.");
        return;
    }

    // A IA escolhe os bloqueadores
    const bloqueiosIA = escolherBloqueiosIA(atacantesJogador);

    // Guarda temporariamente os bloqueios para desenhar as setas
    bloqueios = bloqueiosIA;

    mostrarCampo();

    console.log("A IA escolheu seus bloqueadores.");

    // Resolve o combate
    resolverCombate(
        atacantesJogador,
        bloqueiosIA,
        true
    );

    // Limpa as seleções
    atacantesJogador = [];

    bloqueios.clear();
    bloqueadoresUtilizados.clear();

    if (jogoEncerrado) {
        return;
    }

    // IMPORTANTE:
    // Não chama finalizarTurnoIA() aqui.
    // O jogador continua no próprio turno após atacar.
    mostrarCampo();
    mostrarCartas();
    atualizarInformacoes();
    atualizarControlesCombate();
}

// --------------------------------------------------
// CONFIRMAR BLOQUEIOS DO JOGADOR
// --------------------------------------------------

function confirmarBloqueiosJogador() {

    if (jogoEncerrado || alvoDeEfeitoPendente || faseCombate !== "bloqueioJogador") {
        return;
    }

    resolverCombate(
        atacantesInimigo,
        bloqueios,
        false
    );

    atacantesInimigo = [];

    bloqueios.clear();
    bloqueadoresUtilizados.clear();

    atacanteSelecionadoParaBloqueio = null;

    if (jogoEncerrado) {
        return;
    }

    mostrarCampo();
    atualizarInformacoes();

    // Confirmar bloqueios apenas resolve o combate.
    // A IA registra sua passagem depois de concluir suas ações.
    finalizarTurnoIA();
}

