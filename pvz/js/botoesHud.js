(function () {
    const URL_MENU_CENTRAL = "../menu.html";

    function configurarBotoesHud() {
        const btnMenu = document.getElementById("btnMenuCentral");
        const btnConfig = document.getElementById("btnConfiguracoes");
        const btnPause = document.getElementById("btnPausarJogo");

        const modalConfig = document.getElementById("modalConfiguracoes");
        const btnFecharConfig = document.getElementById("btnFecharConfiguracoes");
        const btnFecharConfigRodape = document.getElementById("btnFecharConfiguracoesRodape");
        const controleVolume = document.getElementById("controleVolumeJogo");
        const checkboxDicas = document.getElementById("checkboxMostrarDicas");

        const bannerPause = document.getElementById("bannerPauseJogo");
        const btnRetomar = document.getElementById("btnRetomarJogo");

        let pausado = false;
        let pausadoAntesConfiguracoes = false;

        function atualizarEstadoPause(novoEstado) {
            pausado = Boolean(novoEstado);
            window.jogoPausado = pausado;

            if (btnPause) {
                btnPause.classList.toggle("ativo", pausado);
                btnPause.setAttribute("aria-pressed", String(pausado));
                btnPause.title = pausado ? "Retomar jogo" : "Pausar jogo";
                btnPause.setAttribute("aria-label", pausado ? "Retomar jogo" : "Pausar jogo");

                const iconePause = btnPause.querySelector(".icone-pause");
                const iconePlay = btnPause.querySelector(".icone-play");
                if (iconePause) iconePause.style.display = pausado ? "none" : "";
                if (iconePlay) iconePlay.style.display = pausado ? "" : "none";
            }

            if (bannerPause) {
                bannerPause.hidden = !pausado || (modalConfig && !modalConfig.hidden);
            }

            document.dispatchEvent(
                new CustomEvent("jogo:pause-alterado", { detail: { pausado } })
            );
        }

        btnMenu?.addEventListener("click", () => {
            window.location.assign(URL_MENU_CENTRAL);
        });

        btnConfig?.addEventListener("click", () => {
            if (!modalConfig) return;

            pausadoAntesConfiguracoes = pausado;

            modalConfig.hidden = false;
            atualizarEstadoPause(true);
        });

        const fecharConfiguracoes = () => {
            if (!modalConfig) return;

            modalConfig.hidden = true;

            atualizarEstadoPause(pausadoAntesConfiguracoes);
        };

        document.addEventListener("jogo:configuracoes-fechadas", fecharConfiguracoes);

        btnFecharConfig?.addEventListener("click", fecharConfiguracoes);
        btnFecharConfigRodape?.addEventListener("click", fecharConfiguracoes);

        modalConfig?.addEventListener("click", (event) => {
            if (event.target === modalConfig) {
                modalConfig.hidden = true;
            }
        });

        controleVolume?.addEventListener("input", () => {
            const volume = Number(controleVolume.value) / 100;
            window.volumeJogo = volume;
            document.querySelectorAll("audio, video").forEach((midia) => {
                midia.volume = volume;
            });
            document.dispatchEvent(
                new CustomEvent("jogo:volume-alterado", { detail: { volume } })
            );
        });

        checkboxDicas?.addEventListener("change", () => {
            const mostrar = Boolean(checkboxDicas.checked);
            document.body.classList.toggle("ocultar-indicadores-visuais", !mostrar);
            document.dispatchEvent(
                new CustomEvent("jogo:indicadores-alterados", { detail: { mostrar } })
            );
        });

        btnPause?.addEventListener("click", () => {
            atualizarEstadoPause(!pausado);
        });

        btnRetomar?.addEventListener("click", () => {
            atualizarEstadoPause(false);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", configurarBotoesHud);
    } else {
        configurarBotoesHud();
    }
})();