(function () {
    window.TelasJogo = window.TelasJogo || {};

    window.TelasJogo.vitoriaFinal = {
        mostrar(controller) {
            const overlay = controller.overlayFim;
            if (!overlay) return;

            overlay.innerHTML = "";
            overlay.hidden = false;
            overlay.className = "overlay-vitoria-final";

            const confetes = document.createElement("div");
            confetes.className = "confetes-vitoria-final";
            confetes.setAttribute("aria-hidden", "true");

            const cores = ["#fff000", "#ff304f", "#00d9ff", "#20e060", "#ff8ad8", "#ffffff"];
            for (let i = 0; i < 100; i++) {
                const confete = document.createElement("span");
                confete.className = "confete-losango";
                confete.style.left = `${Math.random() * 100}%`;
                confete.style.backgroundColor = cores[i % cores.length];
                confete.style.animationDuration = `${8 + Math.random() * 4}s`;
                confete.style.animationDelay = `${Math.random() * 5}s`;
                confete.style.setProperty("--deslocamento", `${-80 + Math.random() * 160}px`);
                confetes.appendChild(confete);
            }

            const conteudo = document.createElement("div");
            conteudo.className = "vitoria-final-conteudo";
            const titulo = document.createElement("h1");
            titulo.textContent = "JOGO TERMINADO!";

            const jogarNovamente = document.createElement("button");
            jogarNovamente.type = "button";
            jogarNovamente.className = "vitoria-final-jogar";
            jogarNovamente.textContent = "JOGAR NOVAMENTE";
            jogarNovamente.addEventListener("click", () => {
                controller._limparTimers();
                window.location.assign(`./Jogo.html?fase=${controller.numeroFase}`);
            });

            const voltarMenu = document.createElement("button");
            voltarMenu.type = "button";
            voltarMenu.className = "vitoria-final-menu";
            voltarMenu.textContent = "VOLTAR AO MENU";
            voltarMenu.addEventListener("click", () => {
                controller._limparTimers();
                window.location.assign("../menu.html");
            });

            conteudo.append(titulo, jogarNovamente, voltarMenu);
            overlay.append(confetes, conteudo);

            const som = new Audio("../audio/vitoria-final.mp3");
            if (window.pvzAudioConfig) {
                som.volume = window.pvzAudioConfig.calcularVolume("efeitos", 1);
            }
            som.play().catch(() => {});
            controller.somVitoriaFinal = som;
        },

        vincularEventos() {
            // Os botões da tela final são criados dinamicamente em mostrar().
        }
    };
})();
