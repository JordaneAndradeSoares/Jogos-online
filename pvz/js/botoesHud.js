(function () {
  const URL_MENU_CENTRAL = "../menu.html";

  function configurarBotoesHud() {
    const btnMenu = document.getElementById("btnMenuCentral");
    const btnConfig = document.getElementById("btnConfiguracoes");
    const btnPause = document.getElementById("btnPausarJogo");
    const modalConfig = document.getElementById("modalConfiguracoes");
    const bannerPause = document.getElementById("bannerPauseJogo");
    const btnRetomar = document.getElementById("btnRetomarJogo");

    let pausado = false;

    function atualizarEstadoPause(novoEstado) {
      pausado = Boolean(novoEstado);
      window.jogoPausado = pausado;

      if (btnPause) {
        btnPause.classList.toggle("ativo", pausado);
        btnPause.setAttribute("aria-pressed", String(pausado));
        btnPause.title = pausado ? "Retomar jogo" : "Pausar jogo";
        btnPause.setAttribute(
          "aria-label",
          pausado ? "Retomar jogo" : "Pausar jogo"
        );

        const iconePause = btnPause.querySelector(".icone-pause");
        const iconePlay = btnPause.querySelector(".icone-play");

        if (iconePause) {
          iconePause.style.display = pausado ? "none" : "";
        }

        if (iconePlay) {
          iconePlay.style.display = pausado ? "" : "none";
        }
      }

      if (bannerPause) {
        bannerPause.hidden =
          !pausado || Boolean(modalConfig && !modalConfig.hidden);
      }

      document.dispatchEvent(
        new CustomEvent("jogo:pause-alterado", {
          detail: { pausado }
        })
      );
    }

    function fecharConfiguracoes() {
      if (modalConfig) {
        modalConfig.hidden = true;
      }

      // Ao fechar as configurações, a partida sempre é retomada.
      atualizarEstadoPause(false);
    }

    btnMenu?.addEventListener("click", () => {
      window.location.assign(URL_MENU_CENTRAL);
    });

    btnConfig?.addEventListener("click", () => {
      if (!modalConfig) return;

      modalConfig.hidden = false;
      atualizarEstadoPause(true);

      modalConfig
        .querySelector('input, button, [tabindex]:not([tabindex="-1"])')
        ?.focus();
    });

    document.addEventListener(
      "jogo:configuracoes-fechadas",
      fecharConfiguracoes
    );

    // Fechar clicando fora do conteúdo das configurações.
    modalConfig?.addEventListener("click", (event) => {
      if (event.target === modalConfig) {
        fecharConfiguracoes();
      }
    });

    // O botão de pausa não funciona enquanto as configurações estão abertas.
    btnPause?.addEventListener("click", () => {
      if (modalConfig && !modalConfig.hidden) return;

      atualizarEstadoPause(!pausado);
    });

    // Botão de retomar a partida.
    btnRetomar?.addEventListener("click", () => {
      atualizarEstadoPause(false);
    });

    atualizarEstadoPause(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      configurarBotoesHud,
      { once: true }
    );
  } else {
    configurarBotoesHud();
  }
})();