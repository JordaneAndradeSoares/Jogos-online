// --------------------------------------------------
// SISTEMA DE EFEITOS E GATILHOS
// --------------------------------------------------

// Guarda o efeito que está aguardando a escolha de um alvo.
let alvoDeEfeitoPendente = null;
let estadoBotaoEncerrarAntesDoAlvo = null;

// Executa os efeitos de evento de uma carta: "campo" ou "cemiterio".
function executarEfeitos(carta, jogadorAtual, gatilho, aoConcluir = null) {
    if (!carta || !Array.isArray(carta.efeitos)) {
        if (aoConcluir) aoConcluir();
        return;
    }

    const efeitos = carta.efeitos.filter(efeito => efeito.gatilho === gatilho);
    executarFilaEfeitos(efeitos, jogadorAtual, carta, aoConcluir);
}

// Executa uma sequência de efeitos e pausa quando algum deles exige um alvo.
function executarFilaEfeitos(efeitos, jogadorAtual, cartaFonte, aoConcluir = null) {
    const fila = {
        efeitos: [...efeitos],
        indice: 0,
        jogadorAtual,
        cartaFonte,
        aoConcluir
    };

    continuarFilaEfeitos(fila);
}

function continuarFilaEfeitos(fila) {
    while (fila.indice < fila.efeitos.length && !jogoEncerrado) {
        const efeito = fila.efeitos[fila.indice++];
        executarAcaoEfeito(efeito, fila.jogadorAtual, fila.cartaFonte, fila);

        // A fila só continua depois que o jogador escolher o alvo.
        if (alvoDeEfeitoPendente) return;
    }

    if (!alvoDeEfeitoPendente && typeof fila.aoConcluir === "function") {
        fila.aoConcluir();
    }

    liberarPausaSeNaoHouverAlvo();
}

function liberarPausaSeNaoHouverAlvo() {
    if (alvoDeEfeitoPendente) return;

    document.body.classList.remove("aguardando-alvo-efeito");

    if (estadoBotaoEncerrarAntesDoAlvo !== null) {
        botaoEncerrarTurno.disabled = estadoBotaoEncerrarAntesDoAlvo;
        estadoBotaoEncerrarAntesDoAlvo = null;
    }
}

// Executa a ação descrita pelo efeito.
function executarAcaoEfeito(efeito, jogadorAtual, cartaFonte, filaAtual = null) {
    const quantidade = Number(efeito.quantidade || 1);
    const adversario = jogadorAtual === jogador ? inimigo : jogador;

    switch (efeito.acao) {
        case "comprarCarta":
            for (let i = 0; i < quantidade; i++) {
                if (!comprarCarta(jogadorAtual)) break;
            }
            break;

        case "recuperarVida":
            jogadorAtual.vida += quantidade;
            console.log(`${jogadorAtual === jogador ? "Você" : "O inimigo"} recuperou ${quantidade} de vida.`);
            break;

        case "causarDano":
            adversario.vida -= quantidade;
            console.log(`${cartaFonte.nome} causou ${quantidade} de dano ao adversário.`);
            verificarFimDeJogo();
            break;

        case "destruirCriaturaInimiga": {
            if (adversario.campo.length === 0) {
                console.log("Não há criaturas inimigas para destruir.");
                break;
            }

            if (jogadorAtual === jogador) {
                if (estadoBotaoEncerrarAntesDoAlvo === null) {
                    estadoBotaoEncerrarAntesDoAlvo = botaoEncerrarTurno.disabled;
                }

                alvoDeEfeitoPendente = {
                    cartaFonte,
                    adversario,
                    fila: filaAtual
                };

                document.body.classList.add("aguardando-alvo-efeito");
                console.log("Escolha uma criatura inimiga clicando nela.");
                mostrarCampo();
                atualizarControlesCombate();
                break;
            }

            // A IA destrói a criatura com menor defesa atual.
            const indice = adversario.campo.reduce((menor, atual, i, lista) =>
                obterDefesa(atual) < obterDefesa(lista[menor]) ? i : menor, 0);

            const [destruida] = adversario.campo.splice(indice, 1);
            enviarParaCemiterio(destruida, adversario);
            console.log(`${destruida.nome} foi destruída pelo efeito de ${cartaFonte.nome}.`);
            mostrarCampo();
            break;
        }

        default:
            console.warn("Ação de efeito desconhecida:", efeito.acao);
    }

    atualizarInformacoes();
}

// Finaliza a escolha do alvo feita pelo jogador.
function selecionarAlvoDeEfeito(carta, dono) {
    if (!alvoDeEfeitoPendente) return false;

    const pendente = alvoDeEfeitoPendente;

    // Só aceita uma carta que ainda esteja no campo do adversário correto.
    if (dono !== pendente.adversario || !dono.campo.includes(carta)) {
        return true;
    }

    alvoDeEfeitoPendente = null;
    document.body.classList.remove("aguardando-alvo-efeito");

    const indice = dono.campo.indexOf(carta);
    const [destruida] = dono.campo.splice(indice, 1);

    enviarParaCemiterio(destruida, dono);
    console.log(`${destruida.nome} foi destruída pelo efeito de ${pendente.cartaFonte.nome}.`);

    // Retoma os próximos efeitos e a continuação da ação original.
    if (pendente.fila) {
        continuarFilaEfeitos(pendente.fila);
    }

    mostrarCampo();
    mostrarCartas();
    atualizarInformacoes();
    atualizarControlesCombate();
    liberarPausaSeNaoHouverAlvo();
    return true;
}

// Envia qualquer carta ao cemitério e dispara seu gatilho.
// Use esta função em todos os pontos do jogo que movem uma carta para lá.
function enviarParaCemiterio(carta, jogadorAtual) {
    if (!carta || !jogadorAtual) return;

    jogadorAtual.cemiterio.push(carta);
    console.log(`${carta.nome} foi enviada para o cemitério.`);
    executarEfeitos(carta, jogadorAtual, "cemiterio");
}

// Soma os bônus de aura. A aura só funciona enquanto a carta-fonte
// estiver no campo e virada para cima.
function obterBonusAura(cartaAlvo, atributo) {
    let bonus = 0;

    [jogador, inimigo].forEach(dono => {
        dono.campo.forEach(fonte => {
            if (fonte.viradaParaCima === false || !Array.isArray(fonte.efeitos)) return;

            fonte.efeitos.forEach(efeito => {
                if (efeito.gatilho !== "aura" || efeito.acao !== "modificarAtributos") return;

                // Sem alvo especificado, a aura beneficia seu próprio controlador.
                // alvo: "proprias" também beneficia todas as criaturas do controlador.
                const beneficiaCarta = fonte === cartaAlvo && cartaAlvo.tipo === "criatura";
                const beneficiaAliadas = efeito.alvo === "proprias" &&
                    cartaAlvo.tipo === "criatura" && dono.campo.includes(cartaAlvo);
                const beneficiaInimigas = efeito.alvo === "inimigas" &&
                    (dono === jogador ? inimigo.campo : jogador.campo).includes(cartaAlvo);

                if (beneficiaCarta || beneficiaAliadas || beneficiaInimigas) {
                    bonus += Number(efeito[atributo] || 0);
                }
            });
        });
    });

    return bonus;
}

// Ativa um efeito com gatilho "custo".
function ativarEfeitoCusto(carta, jogadorAtual, indiceEfeito) {
    if (jogoEncerrado || alvoDeEfeitoPendente || !jogadorAtual || !jogadorAtual.campo.includes(carta)) {
        return false;
    }

    if (jogadorAtual === jogador && (!vezDoJogador || faseCombate !== "jogador")) {
        console.log("Você só pode ativar efeitos no seu turno, fora da etapa de bloqueio.");
        return false;
    }

    const efeito = carta.efeitos?.[indiceEfeito];
    if (!efeito || efeito.gatilho !== "custo") {
        console.warn("Efeito de custo não encontrado nesta carta.");
        return false;
    }

    const custoEfeito = Number(efeito.custo || 0);
    if (!Number.isFinite(custoEfeito) || custoEfeito < 0) {
        console.warn("O custo do efeito é inválido.");
        return false;
    }

    if (jogadorAtual.energia < custoEfeito) {
        console.log(`Energia insuficiente. Necessário: ${custoEfeito}; disponível: ${jogadorAtual.energia}.`);
        return false;
    }

    // O custo é descontado somente depois de validar carta, turno e energia.
    jogadorAtual.energia -= custoEfeito;
    console.log(`${carta.nome}: efeito ativado pagando ${custoEfeito} de energia.`);

    executarFilaEfeitos([efeito], jogadorAtual, carta, () => {
        mostrarCampo();
        mostrarCartas();
        atualizarInformacoes();
        atualizarControlesCombate();
    });

    return true;
}
