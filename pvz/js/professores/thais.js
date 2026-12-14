(function () {
    const registro = window.LogicaProfessores;
    registro.thais = {
        configurarTiro(tiro, prof, jogo) {
            if (prof.tirosDados % (prof.cfg.tirosAteParalisar || 4) === 0) {
                tiro.efeito = z => z.aplicarParalisia?.(prof.cfg.duracaoParalisia || 2);
            }
            jogo._tocarSomJogo("../audio/tiros/tiro1.mp3", "efeitos", 0.55);
        }
    };
})();
