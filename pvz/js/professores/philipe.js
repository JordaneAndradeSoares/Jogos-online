(function () {
    const registro = window.LogicaProfessores;
    registro.philipe = {
        configurarTiro(tiro, prof, jogo) {
            tiro.efeito = z => z.aplicarLentidao?.(prof.cfg.reducaoLentidao || 0.5, prof.cfg.duracaoLentidao || 3);
            jogo._tocarSomJogo("../audio/tiros/tiro2.mp3", "efeitos", 0.55);
        }
    };
})();
