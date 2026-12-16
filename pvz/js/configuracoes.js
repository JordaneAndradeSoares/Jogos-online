(function () {
  const MENSAGENS_AJUDA = {
    default: "Configure your game\nsettings. Adjust music,\nsound effects and voices\nvolume. Enable mute to\nsilence all sounds.\nPress Apply to save.",
    music: "Adjust background music\nvolume between 0 and 100.\nChanges take effect\nwhen you press Apply.",
    sfx: "Adjust sound effects\nvolume for UI clicks,\nactions and ambience.\nPress Apply to save.",
    voices: "Adjust voice lines and\nspeech volume.\nPress Apply to save.",
    mute: "Mute or unmute all\ngame audio channels\nwhen you press Apply."
  };

  class ExtrasController {
    constructor(gerenciadorDeTelas = null) {
      this.sliderMusica = document.getElementById("sliderMusica");
      this.sliderEfeitos = document.getElementById("sliderEfeitos");
      this.sliderVozes = document.getElementById("sliderVozes");
      this.checkMudo = document.getElementById("checkMudo");
      this.helpText = document.getElementById("biosHelpText");
      this.gerenciadorDeTelas = gerenciadorDeTelas;
      this.inicializado = false;

      this._onClick = (event) => {
        const alvo = event.target.closest("[data-action]");
        if (!alvo) return;
        const acao = alvo.getAttribute("data-action");
        if (typeof this[acao] === "function") {
          event.preventDefault();
          this[acao](event);
        }
      };

      this._onHelp = (event) => {
        const grupo = event.target.closest("[data-help]");
        if (!grupo || !this.helpText) return;
        const chave = grupo.getAttribute("data-help");
        this.helpText.textContent = MENSAGENS_AJUDA[chave] || MENSAGENS_AJUDA.default;
      };

      this.aoApertarTecla = (event) => {
        if (event.key !== "Escape") return;
        const modalGameplay = document.getElementById("modalConfiguracoes");
        if (modalGameplay && modalGameplay.hidden) return;
        event.preventDefault();
        this.voltar(event);
      };
    }

    initialize() {
      if (this.inicializado) return;
      this.inicializado = true;
      const cfg = window.pvzAudioConfig?.lerConfig?.();
      if (cfg) {
        if (this.sliderMusica) this.sliderMusica.value = Math.round(cfg.volumeMusica * 100);
        if (this.sliderEfeitos) this.sliderEfeitos.value = Math.round(cfg.volumeEfeitos * 100);
        if (this.sliderVozes) this.sliderVozes.value = Math.round(cfg.volumeVozes * 100);
        if (this.checkMudo) this.checkMudo.checked = cfg.mudo;
      }
      document.addEventListener("click", this._onClick);
      document.addEventListener("pointerover", this._onHelp);
      document.addEventListener("focusin", this._onHelp);
      document.addEventListener("keydown", this.aoApertarTecla);
    }

    aplicar() {
      const atual = window.pvzAudioConfig?.lerConfig?.() || {};
      const novaConfig = {
        volumeMusica: this.sliderMusica ? Number(this.sliderMusica.value) / 100 : atual.volumeMusica,
        volumeEfeitos: this.sliderEfeitos ? Number(this.sliderEfeitos.value) / 100 : atual.volumeEfeitos,
        volumeVozes: this.sliderVozes ? Number(this.sliderVozes.value) / 100 : atual.volumeVozes,
        mudo: this.checkMudo ? this.checkMudo.checked : atual.mudo
      };
      window.pvzAudioConfig?.salvarConfig?.(novaConfig);
    }

    voltar() {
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
        window.location.assign("../menu.html");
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
    document.addEventListener("DOMContentLoaded", iniciarController, { once: true });
  } else {
    iniciarController();
  }
})();