(function () {
  const MENSAGENS_AJUDA = {
    default:
      "Configure your game\nsettings. Adjust music,\nsound effects and voices\nvolume. Enable mute to\nsilence all sounds.\nPress Apply to save.",
    music:
      "Adjust background music\nvolume between 0 and 100.\nChanges take effect\nwhen you press Apply.",
    sfx:
      "Adjust sound effects\nvolume for UI clicks,\nactions and ambience.\nPress Apply to save.",
    voices:
      "Adjust voice lines and\nspeech volume.\nPress Apply to save.",
    mute:
      "Mute or unmute all\ngame audio channels\nimmediately after\npressing Apply."
  };

  class ExtrasController {
    constructor(gerenciadorDeTelas = null) {
      this.sliderMusica = document.getElementById("sliderMusica");
      this.sliderEfeitos = document.getElementById("sliderEfeitos");
      this.sliderVozes = document.getElementById("sliderVozes");
      this.checkMudo = document.getElementById("checkMudo");

      this.gerenciadorDeTelas = gerenciadorDeTelas;

      this.aoApertarTecla = (e) => {
        if (e.key === "Escape") {
          const modalGameplay = document.getElementById("modalConfiguracoes");
          if (modalGameplay && modalGameplay.hidden) return;
          e.preventDefault();
          this.voltar(e);
        }
      };

      this._onClick = (e) => {
        const alvo = e.target.closest("[data-action]");
        if (!alvo) return;
        const acao = alvo.getAttribute("data-action");
        if (typeof this[acao] === "function") {
          e.preventDefault();
          this[acao](e);
        }
      };
    }

    setGerenciadorDeTelas(gerenciadorDeTelas) {
      this.gerenciadorDeTelas = gerenciadorDeTelas;
    }

    initialize() {
      if (this.sliderMusica) {
        this.sliderMusica.value = ConfiguracoesJogo.getVolumeMusica() * 100;
      }
      if (this.sliderEfeitos) {
        this.sliderEfeitos.value = ConfiguracoesJogo.getVolumeEfeitos() * 100;
      }
      if (this.sliderVozes) {
        this.sliderVozes.value = ConfiguracoesJogo.getVolumeVozes() * 100;
      }
      if (this.checkMudo) {
        this.checkMudo.checked = ConfiguracoesJogo.isMudo();
      }

      document.addEventListener("click", this._onClick);
      document.addEventListener("keydown", this.aoApertarTecla);
    }

    aplicar(event) {
      if (this.sliderMusica) {
        ConfiguracoesJogo.setVolumeMusica(Number(this.sliderMusica.value) / 100.0);
      }
      if (this.sliderEfeitos) {
        ConfiguracoesJogo.setVolumeEfeitos(Number(this.sliderEfeitos.value) / 100.0);
      }
      if (this.sliderVozes) {
        ConfiguracoesJogo.setVolumeVozes(Number(this.sliderVozes.value) / 100.0);
      }
      if (this.checkMudo) {
        ConfiguracoesJogo.setMudo(this.checkMudo.checked);
      }

      AudioManager.aplicarVolumeMusica();
      AudioManager.aplicarVolumeEfeitos();
      AudioManager.aplicarVolumeVozes();
    }

    voltar(event) {
      const modalGameplay = document.getElementById("modalConfiguracoes");
      
      if (modalGameplay && !modalGameplay.hidden) {

        modalGameplay.hidden = true;
        document.dispatchEvent(new CustomEvent("jogo:configuracoes-fechadas"));
        return;
        
      }

      const gerenciador = this.gerenciadorDeTelas || window.gerenciadorDeTelas;
      if (gerenciador && typeof gerenciador.fecharConfiguracoes === "function") {
        gerenciador.fecharConfiguracoes();
      } else if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = "../menu.html";
      }
    }
  }

  window.ExtrasController = ExtrasController;

  function iniciarController() {
    if (window.__extrasControllerInstance) return;
    const controller = new ExtrasController(window.gerenciadorDeTelas || null);
    window.__extrasControllerInstance = controller;
    controller.initialize();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarController);
  } else {
    iniciarController();
  }
})();