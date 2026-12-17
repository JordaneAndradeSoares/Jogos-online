(function () {
    const registro = window.LogicaProfessores;

    // Tempo que cada imagem permanece na tela.
    const TEMPO_FRAME = 0.10;

    // Índices dos sprites (começam em zero).
    const FRAME_PRONTO_INICIAL = 0;  // lucas1
    const FRAME_ATAQUE_INICIAL = 1;  // lucas2
    const FRAME_ATAQUE_FINAL = 12;   // lucas13
    const FRAME_DESCANSO_INICIAL = 13; // lucas14
    const FRAME_DESCANSO_FINAL = 22;   // lucas23
    const FRAME_PRONTO_FINAL = 23;     // lucas24

    function atualizarAnimacaoLucas(prof, dt, iniciarAtaque = false) {
        const frames = prof.cfg?.sprites || [];

        if (!prof.el || frames.length < 24) {
            return;
        }

        if (
            iniciarAtaque &&
            prof.animacaoLucasEstado !== "ataque" &&
            prof.animacaoLucasEstado !== "descanso"
        ) {
            prof.animacaoLucasEstado = "ataque";
            prof.animacaoLucasFrame = 1;
            prof.animacaoLucasTempo = 0;
            prof.el.src = frames[1];
            return;
        }

        if (!prof.animacaoLucasEstado) {
            prof.animacaoLucasEstado = "pronto";
            prof.animacaoLucasFrame = 0;
            prof.el.src = frames[0];
            return;
        }

        if (prof.animacaoLucasEstado === "ataque") {
            prof.animacaoLucasTempo += dt;

            while (prof.animacaoLucasTempo >= TEMPO_FRAME) {
                prof.animacaoLucasTempo -= TEMPO_FRAME;
                prof.animacaoLucasFrame++;

                if (prof.animacaoLucasFrame > 12) {
                    prof.animacaoLucasEstado = "descanso";
                    prof.animacaoLucasFrame = 13;
                    prof.tempoDescansoLucas = 0;
                    prof.animacaoLucasTempo = 0;
                    break;
                }
            }

            prof.el.src = frames[prof.animacaoLucasFrame];
            return;
        }

        if (prof.animacaoLucasEstado === "descanso") {
            prof.tempoDescansoLucas =
            (prof.tempoDescansoLucas || 0) + dt;

            prof.animacaoLucasTempo += dt;

            // Alterna entre lucas14 e lucas23.
            while (prof.animacaoLucasTempo >= TEMPO_FRAME) {
                prof.animacaoLucasTempo -= TEMPO_FRAME;

                prof.animacaoLucasFrame++;

                if (prof.animacaoLucasFrame > 22) {
                    prof.animacaoLucasFrame = 13;
                }
            }

            // Após 17 segundos, Lucas fica pronto novamente.
            if (prof.tempoDescansoLucas >= 17) {
                prof.animacaoLucasEstado = "pronto";
                prof.animacaoLucasFrame = 23;
                prof.animacaoLucasTempo = 0;
                prof.el.src = frames[23];
                return;
            }

            prof.el.src = frames[prof.animacaoLucasFrame];
            return;
        }

        if (prof.animacaoLucasEstado === "pronto") {
            prof.animacaoLucasFrame = 23;
            prof.el.src = frames[23];
        }
    }

    registro.lucas = {
        atualizar(prof, dt, jogo) {
            prof.recargaGolpeRestante = Math.max(0, (prof.recargaGolpeRestante || 0) - dt);

            // Lucas precisa descansar após atacar.
            if (prof.animacaoLucasEstado === "descanso") {
                atualizarAnimacaoLucas(prof, dt);
                return;
            }

            // Lucas já iniciou um ataque.
            if (prof.alvoGolpe) {
                prof.tempoGolpe += dt;

                if (prof.tempoGolpe >= prof.cfg.atrasoImpacto) {
                    const alvo = prof.alvoGolpe;

                    if (alvo.vivo) {
                        const morreu = alvo.receberDano(alvo.hp);

                        window.ModuloZumbis?.atualizarVisualZumbi?.(alvo);

                        jogo._tocarSomJogo(
                            "../audio/tiros/pancada.mp3",
                            "efeitos",
                            0.55
                        );

                        if (morreu) {
                            jogo._removerZumbi(alvo, true);
                        }
                    }

                    prof.alvoGolpe = null;
                    prof.tempoGolpe = 0;
                }

                atualizarAnimacaoLucas(prof, dt);
                return;
            }

            // Continua a animação de descanso mesmo durante a recarga.
            if (prof.recargaGolpeRestante > 0) {
                atualizarAnimacaoLucas(prof, dt);
                return;
            }

            // A grade atual possui 11 colunas.
            const larguraColuna = 1920 / 11;

            const inicio = prof.x - larguraColuna;
            const fim = prof.x + larguraColuna * 0.5;

            const alvo = jogo.zumbisAtivos
                .filter((z) => {
                    if (!z?.vivo) return false;

                    const mesmaLinha =
                        typeof z.ocupaLinha === "function"
                            ? z.ocupaLinha(prof.linha)
                            : z.linha === prof.linha;

                    return (
                        mesmaLinha &&
                        z.x >= inicio &&
                        z.x < fim
                    );
                })
                .sort((a, b) => a.x - b.x)[0];

            if (alvo) {
                prof.alvoGolpe = alvo;
                prof.tempoGolpe = 0;
                prof.recargaGolpeRestante = prof.cfg.recargaGolpe;

                // Inicia a sequência: lucas2 até lucas13.
                atualizarAnimacaoLucas(prof, dt, true);
            } else {
                atualizarAnimacaoLucas(prof, dt);
            }
        }
    };
})();
