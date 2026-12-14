
(function () {
    const registro = window.LogicaProfessores;

    registro.nacif = {
        atualizar(prof, dt, jogo) {
            if (prof.explodiu) return;

            const frames = prof.cfg?.sprites || [];

            prof.tempoAteExplodir = (prof.tempoAteExplodir || 0) + dt;

            const progresso = Math.min(
                1,
                prof.tempoAteExplodir / (prof.cfg.tempoAteExplodir || 2)
            );

            if (frames.length && prof.el) {
                const indice = Math.min(
                    frames.length - 1,
                    Math.floor(progresso * frames.length)
                );

                prof.el.src = frames[indice];
            }

            if (progresso < 1) return;

            // Impede que a explosão seja executada mais de uma vez.
            prof.explodiu = true;

            const raio = prof.cfg.raioExplosao ?? 1;
            const coluna = prof.coluna;

            const colunaInicial = Math.max(0, coluna - raio);
            const colunaFinal = Math.min(8, coluna + raio);

            const linhaInicial = Math.max(0, prof.linha - raio);
            const linhaFinal = Math.min(4, prof.linha + raio);

            // Elimina os zumbis dentro da área atingida.
            for (const z of [...jogo.zumbisAtivos]) {
                if (!z?.vivo || z.x >= 1920) continue;

                const colunaZumbi = jogo._colunaDoZumbi(z);

                const distanciaLinha =
                    typeof z.distanciaEmLinhas === "function"
                        ? z.distanciaEmLinhas(prof.linha)
                        : Math.abs(z.linha - prof.linha);

                if (
                    distanciaLinha <= raio &&
                    Math.abs(colunaZumbi - coluna) <= raio
                ) {
                    const morreu = z.receberDano(z.hp);

                    window.ModuloZumbis?.atualizarVisualZumbi?.(z);

                    if (morreu) {
                        jogo._removerZumbi(z, true);
                    }
                }
            }

            // Som da explosão.
            jogo._tocarSomJogo("../audio/kaboom.mp3", "efeitos");

            // Cria a imagem da explosão sobre toda a área atingida.
            const palco = jogo.palco;
            const camada = jogo.camadaLinhas;

            if (palco && camada && jogo.linhas) {

                const rectPalco = palco.getBoundingClientRect();
                const primeiraLinha = jogo.linhas[linhaInicial].el.getBoundingClientRect();
                const ultimaLinha = jogo.linhas[linhaFinal].el.getBoundingClientRect();
                const larguraColuna = rectPalco.width / 9;
                const explosao = document.createElement("img");

                explosao.src = "../images/game/itens/boom.png";
                explosao.alt = "Explosão";

                explosao.style.position = "fixed";
                explosao.style.left = `${rectPalco.left + colunaInicial * larguraColuna}px`;
                explosao.style.top = `${primeiraLinha.top}px`;
                explosao.style.width = `${(colunaFinal - colunaInicial + 1) * larguraColuna}px`;
                explosao.style.height = `${ultimaLinha.bottom - primeiraLinha.top}px`;
                explosao.style.objectFit = "fill";
                explosao.style.pointerEvents = "none";
                explosao.style.zIndex = "1000";

                document.body.appendChild(explosao);

                setTimeout(() => explosao.remove(), 250);
            }

            prof.hp = 0;
            prof.ativo = false;
            prof.el?.remove();
        }
    };
})();
