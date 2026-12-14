(function () {
    const registro = window.LogicaProfessores;
    registro.daniel = {
        configurarTiro(tiro, prof, jogo) {
            jogo._tocarSomJogo("../audio/tiros/tiro3.mp3", "efeitos", 0.55);
        }
    };
})();
