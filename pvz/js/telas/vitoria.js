(function () {
    window.TelasJogo = window.TelasJogo || {};

    const navegar = (controller, destino) => {
        controller._limparTimers();
        window.location.assign(destino);
    };

    function agendar(controller, callback, atraso) {
        const id = window.setTimeout(callback, atraso);
        controller.timers = controller.timers || [];
        controller.timers.push(id);
    }

    function animarTextoDaVitoria(controller, painel) {
        
        const linhas = Array.from(painel.querySelectorAll(".terminal-linhas p"));
        const botoes = painel.querySelector(".terminal-botoes");
        const avisoSecreto = painel.querySelector("#avisoSecreto");
        if (avisoSecreto) avisoSecreto.hidden = true;

        if (!botoes) return;

        // Prepara o som de digitação.
        const somDigitando = new Audio("../audio/digitando.mp3");
        somDigitando.loop = true;
        somDigitando.volume = 0.5;

        function pararSom() {
            somDigitando.pause();
            somDigitando.currentTime = 0;
        }

        if (!linhas.length) {
            botoes.hidden = false;
            botoes.classList.remove("aguardando-texto");
            return;
        }

        const textos = linhas.map((linha) => linha.textContent);

        linhas.forEach((linha) => {
            linha.textContent = "";
            linha.setAttribute("aria-live", "off");
        });

        // Esconde os botões enquanto o texto é escrito.
        botoes.hidden = true;
        botoes.classList.add("aguardando-texto");

        let linhaAtual = 0;
        let caractereAtual = 0;

        // Começa a tocar o som.
        somDigitando.play().catch((erro) => {
            console.warn("Não foi possível reproduzir o som de digitação:", erro);
        });

        const escrever = () => {
            if (
                !painel.isConnected ||
                painel.hidden ||
                !controller.overlayFim ||
                controller.overlayFim.hidden
            ) {
                pararSom();
                return;
            }

            const texto = textos[linhaAtual];

            linhas[linhaAtual].textContent += texto.charAt(caractereAtual);
            caractereAtual++;

            if (caractereAtual >= texto.length) {
                linhaAtual++;
                caractereAtual = 0;

                if (linhaAtual >= linhas.length) {

                    // O texto terminou: para o som e mostra os botões.
                    pararSom();
                    botoes.classList.remove("aguardando-texto");

                    if (avisoSecreto && controller.numeroFase === 7) {
                        avisoSecreto.hidden = false;
                    }
                    
                    botoes.hidden = false;
                    return;
                }

                agendar(controller, escrever, 180);
                return;
            }

            agendar(controller, escrever, 24);
        };

        agendar(controller, escrever, 250);
    }

    window.TelasJogo.vitoria = {
        mostrar(controller) {
            const overlay = controller.overlayFim;
            const painelVitoria = document.getElementById("painelVitoria");
            const painelDerrota = document.getElementById("painelDerrota");
            const btnProxima = document.getElementById("btnProximaFase");

            if (!overlay) return;

            if (painelVitoria) painelVitoria.hidden = false;
            if (painelDerrota) painelDerrota.hidden = true;
            if (btnProxima) btnProxima.hidden = controller.numeroFase === 7;

            overlay.classList.remove("tela-derrota-ativa");
            overlay.classList.add("overlay-vitoria-terminal");
            overlay.hidden = false;
            overlay.style.display = "flex";

            if (painelVitoria) animarTextoDaVitoria(controller, painelVitoria);
        },

        vincularEventos(controller) {
            document.getElementById("btnVoltarFases")?.addEventListener("click", () => navegar(controller, "./Fases.html"));
            document.getElementById("btnContinuarFases")?.addEventListener("click", () => navegar(controller, "./Fases.html"));
            document.getElementById("btnJogarNovamente")?.addEventListener("click", () => navegar(controller, `./Jogo.html?fase=${controller.numeroFase}`));
            document.getElementById("btnProximaFase")?.addEventListener("click", () => navegar(controller, `./Jogo.html?fase=${controller.numeroFase + 1}`));
        }
    };
})();
