(function () {
    const registro = window.LogicaProfessores;
    registro.lucas = {
        atualizar(prof, dt, jogo) {
            prof.recargaGolpeRestante = Math.max(0, (prof.recargaGolpeRestante || 0) - dt);
            if (prof.alvoGolpe) {
                prof.tempoGolpe += dt;
                if (prof.tempoGolpe >= prof.cfg.atrasoImpacto) {
                    const alvo = prof.alvoGolpe;
                    if (alvo.vivo) {
                        const morreu = alvo.receberDano(alvo.hp);
                        window.ModuloZumbis?.atualizarVisualZumbi?.(alvo);
                        jogo._tocarSomJogo("../audio/tiros/pancada.mp3", "efeitos", 0.55);
                        if (morreu) jogo._removerZumbi(alvo, true);
                    }
                    prof.alvoGolpe = null;
                    prof.tempoGolpe = 0;
                }
                jogo._atualizarAnimacaoProfessor(prof, dt, true);
                return;
            }
            if (prof.recargaGolpeRestante > 0) {
                jogo._atualizarAnimacaoProfessor(prof, dt, false);
                return;
            }
            const larguraColuna = 1920 / 9;
            const inicio = prof.x - larguraColuna;
            const fim = prof.x + larguraColuna * 0.5;
            const alvo = jogo.zumbisAtivos
                .filter(z => z?.vivo && z.ocupaLinha?.(prof.linha) && z.x >= inicio && z.x < fim)
                .sort((a, b) => a.x - b.x)[0];
            if (alvo) {
                prof.alvoGolpe = alvo;
                prof.tempoGolpe = 0;
                prof.recargaGolpeRestante = prof.cfg.recargaGolpe;
                jogo._atualizarAnimacaoProfessor(prof, dt, true);
            } else {
                jogo._atualizarAnimacaoProfessor(prof, dt, false);
            }
        }
    };
})();
