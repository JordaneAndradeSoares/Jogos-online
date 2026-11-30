// --------------------------------------------------
// SISTEMA DE EFEITOS E GATILHOS
// --------------------------------------------------

// Executa os efeitos de evento de uma carta: "campo" ou "cemiterio".
function executarEfeitos(carta, jogadorAtual, gatilho) {
    if (!carta || !Array.isArray(carta.efeitos)) return;

    carta.efeitos.forEach(efeito => {
        if (efeito.gatilho !== gatilho) return;
        executarAcaoEfeito(efeito, jogadorAtual, carta);
    });
}

// Executa a ação descrita pelo efeito.
function executarAcaoEfeito(efeito, jogadorAtual, cartaFonte) {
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

            // O jogador escolhe pelo número exibido na lista.
            let indice = 0;
            if (jogadorAtual === jogador) {
                const opcoes = adversario.campo
                    .map((c, i) => `${i + 1}. ${c.nome}`)
                    .join("\n");
                const resposta = prompt(`Escolha uma criatura inimiga:\n${opcoes}`);
                if (resposta === null) break;
                indice = Number(resposta) - 1;
            } else {
                // A IA destrói a criatura com menor defesa atual.
                indice = adversario.campo.reduce((menor, atual, i, lista) =>
                    obterDefesa(atual) < obterDefesa(lista[menor]) ? i : menor, 0);
            }

            if (!Number.isInteger(indice) || indice < 0 || indice >= adversario.campo.length) {
                console.log("Escolha inválida. O efeito não foi executado.");
                break;
            }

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
    if (jogoEncerrado || !jogadorAtual || !jogadorAtual.campo.includes(carta)) {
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

    executarAcaoEfeito(efeito, jogadorAtual, carta);

    mostrarCampo();
    mostrarCartas();
    atualizarInformacoes();
    return true;
}
