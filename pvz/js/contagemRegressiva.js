(function () {
    const DURACAO_ETAPA = 1000;
    const DURACAO_FINAL = 1680;

    function esperar(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async function iniciar(controller) {
        if (!controller?.palco) return;

        controller.contagemRegressivaAtiva = true;

        const overlay = document.createElement("div");
        overlay.className = "contagem-regressiva-overlay";

        const texto = document.createElement("div");
        texto.className = "contagem-regressiva-texto";

        overlay.appendChild(texto);
        controller.palco.appendChild(overlay);

        // Reproduz o áudio da contagem.
        const audio = new Audio("../audio/321go.mp3");
        audio.volume = 1;
        audio.currentTime = 0;

        audio.play().catch(erro => {
            console.warn("Não foi possível reproduzir o áudio:", erro);
        });

        // Exibe 3, 2 e 1.
        for (const numero of ["3", "2", "1"]) {
            texto.textContent = numero;
            await esperar(DURACAO_ETAPA);
        }

        // Exibe a mensagem final.
        texto.textContent = "programar!";
        texto.classList.add("mensagem-final");

        await esperar(DURACAO_FINAL);

        // Finaliza a contagem.
        overlay.remove();

        audio.pause();
        audio.currentTime = 0;

        controller.contagemRegressivaAtiva = false;
        controller.ultimoFrame = performance.now();
    }

    window.ContagemRegressiva = {
        iniciar
    };
})();