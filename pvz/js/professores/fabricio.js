(function () {
    const registro = window.LogicaProfessores;
    registro.fabricio = {
        atualizar(prof, dt, jogo) {
            const alcance = prof.cfg.alcanceLaserLinhas ?? 1;
            const alvos = [];
            for (let deslocamento = -alcance; deslocamento <= alcance; deslocamento++) {
                const linhaAlvo = prof.linha + deslocamento;
                let primeiro = null;
                for (const z of jogo.zumbisAtivos) {
                    if (!z?.vivo || !z.ocupaLinha?.(linhaAlvo)) continue;
                    const colunaExata = z.x / (1920 / 9);
                    if (colunaExata < prof.coluna || colunaExata >= 9) continue;
                    if (!primeiro || z.x < primeiro.x) primeiro = z;
                }
                if (primeiro && !alvos.includes(primeiro)) alvos.push(primeiro);
            }

            if (alvos.length > 0) {
                if (!prof.somLaser) {
                    prof.somLaser = jogo._registrarAudioDaBatalha(new Audio("../audio/tiros/laser.mp3"));
                    prof.somLaser.loop = true;
                    prof.somLaser.volume = window.pvzAudioConfig
                        ? window.pvzAudioConfig.calcularVolume("efeitos", 0.55) : 0.55;
                }
                if (prof.somLaser.paused) prof.somLaser.play().catch(() => {});
            } else if (prof.somLaser) {
                prof.somLaser.pause(); prof.somLaser.currentTime = 0;
            }

            const atuais = new Set(alvos);
            for (const z of prof.danoLaserAcumulado.keys()) if (!atuais.has(z)) prof.danoLaserAcumulado.delete(z);
            for (const [z, el] of prof.lasersVisuais.entries()) {
                if (!atuais.has(z)) { el.remove(); prof.lasersVisuais.delete(z); }
            }

            for (const alvo of alvos) {
                let acumulado = (prof.danoLaserAcumulado.get(alvo) || 0) + prof.cfg.danoLaserPorSegundo * dt;
                const danoInteiro = Math.floor(acumulado + 1e-9);
                if (danoInteiro > 0) {
                    const morreu = alvo.receberDano(danoInteiro);
                    acumulado -= danoInteiro;
                    window.ModuloZumbis?.atualizarVisualZumbi?.(alvo);
                    if (morreu) jogo._removerZumbi(alvo, true);
                }
                prof.danoLaserAcumulado.set(alvo, acumulado);

                if (jogo.camadaTiros) {
                    let feixe = prof.lasersVisuais.get(alvo);
                    if (!feixe) {
                        feixe = document.createElement("div");
                        feixe.className = "laser-professor";
                        Object.assign(feixe.style, {
                            position: "absolute", height: "7px", background: "#ff2424",
                            boxShadow: "0 0 8px 3px #ff0000", borderRadius: "8px",
                            pointerEvents: "none", zIndex: "8", transformOrigin: "left center"
                        });
                        jogo.camadaTiros.appendChild(feixe);
                        prof.lasersVisuais.set(alvo, feixe);
                    }
                    const linhaAlvoEl = jogo.linhas[alvo.linha]?.el;
                    const rectBase = jogo.camadaTiros.getBoundingClientRect();
                    const rectLinha = linhaAlvoEl?.getBoundingClientRect();
                    const escala = jogo._obterEscalaAtual() || 1;
                    const origemX = prof.x + 35;
                    const origemY = prof.y + 45;
                    const destinoX = alvo.x;
                    const destinoY = rectLinha
                        ? ((rectLinha.top - rectBase.top) / escala) + (rectLinha.height / escala / 2)
                        : alvo.y;
                    const dx = destinoX - origemX, dy = destinoY - origemY;
                    feixe.style.left = `${origemX}px`;
                    feixe.style.top = `${origemY}px`;
                    feixe.style.width = `${Math.max(0, Math.hypot(dx, dy))}px`;
                    feixe.style.transform = `rotate(${Math.atan2(dy, dx) * 180 / Math.PI}deg)`;
                }
            }
            jogo._atualizarAnimacaoProfessor(prof, dt, alvos.length > 0);
        },

        finalizar(prof) {
            if (prof.somLaser) { prof.somLaser.pause(); prof.somLaser.currentTime = 0; prof.somLaser = null; }
        }
    };
})();
