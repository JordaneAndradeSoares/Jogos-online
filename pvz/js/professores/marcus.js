(function () {
    const registro = window.LogicaProfessores;
    registro.marcus = {
        inicializar(prof, jogo) {
            prof.montagemConcluida = false;
            prof.frameIdx = 0;
            prof.tempoFrame = 0;
            prof.somMontagem = jogo._registrarAudioDaBatalha(new Audio("../audio/tiros/lego.mp3"));
            prof.somMontagem.loop = true;
            prof.somMontagem.volume = window.pvzAudioConfig
                ? window.pvzAudioConfig.calcularVolume("efeitos", 1)
                : 1;
        },

        atualizar(prof, dt, jogo) {
            const frames = prof.cfg?.sprites || [];
            const totalFrames = Math.min(12, frames.length);
            if (!totalFrames) return;

            if (!prof.montagemConcluida) {
                if (prof.somMontagem?.paused) prof.somMontagem.play().catch(() => {});
                prof.tempoFrame = (prof.tempoFrame || 0) + dt;
                while (prof.tempoFrame >= 0.12 && prof.frameIdx < totalFrames - 1) {
                    prof.tempoFrame -= 0.12;
                    prof.frameIdx++;
                }
                prof.el.src = frames[prof.frameIdx];

                if (prof.frameIdx >= totalFrames - 1) {
                    prof.montagemConcluida = true;
                    if (prof.somMontagem) {
                        prof.somMontagem.pause();
                        prof.somMontagem.currentTime = 0;
                    }
                }
                return;
            }

            prof.frameIdx = totalFrames - 1;
            prof.el.src = frames[totalFrames - 1];
            if (prof.somMontagem && !prof.somMontagem.paused) {
                prof.somMontagem.pause();
                prof.somMontagem.currentTime = 0;
            }
        },

        finalizar(prof) {
            if (prof.somMontagem) {
                prof.somMontagem.pause();
                prof.somMontagem.currentTime = 0;
                prof.somMontagem = null;
            }
        }
    };
})();
