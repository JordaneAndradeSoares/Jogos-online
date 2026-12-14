(function () {
    window.TelasJogo = window.TelasJogo || {};

    window.TelasJogo.derrota = {
        mostrar(controller) {
            const overlay = controller.overlayFim;
            const painelVitoria = document.getElementById("painelVitoria");
            const painelDerrota = document.getElementById("painelDerrota");
            if (!overlay) return;

            if (painelVitoria) painelVitoria.hidden = true;
            if (painelDerrota) painelDerrota.hidden = false;
            overlay.classList.add("tela-derrota-ativa");
            overlay.classList.remove("overlay-vitoria-terminal");
            overlay.hidden = false;
            overlay.style.display = "flex";
        },

        vincularEventos(controller) {
            document.getElementById("btnJogarNovamenteDerrota")?.addEventListener("click", () => {
                window.location.assign(`./Jogo.html?fase=${controller.numeroFase}`);
            });
            document.getElementById("btnVoltarFasesDerrota")?.addEventListener("click", () => {
                window.location.assign("./Fases.html");
            });
        }
    };
})();
