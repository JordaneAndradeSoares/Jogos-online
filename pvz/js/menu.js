
(function () {
  const CONFIG_SPRITES = {
    // Cada professor alterna entre os sprites listados em `sprites`
    professores: [
      {
        sprites: [
          "./images/game/personagens/professores/thais/thais1.png",
          "./images/game/personagens/professores/thais/thais2.png",
          "./images/game/personagens/professores/thais/thais3.png",
          "./images/game/personagens/professores/thais/thais4.png",
          "./images/game/personagens/professores/thais/thais5.png",
          "./images/game/personagens/professores/thais/thais6.png",
          "./images/game/personagens/professores/thais/thais7.png",
          "./images/game/personagens/professores/thais/thais8.png",
          "./images/game/personagens/professores/thais/thais9.png",
          "./images/game/personagens/professores/thais/thais10.png",
          "./images/game/personagens/professores/thais/thais11.png",
          "./images/game/personagens/professores/thais/thais12.png"
        ],
        fps: 12,
        x: 120,
        y: 680,
        width: 320,
        height: 440,
        flipX: false,
        fase: 0
      },
      {
        sprites: [
          "./images/game/personagens/professores/daniel/daniel1.png",
          "./images/game/personagens/professores/daniel/daniel2.png",
          "./images/game/personagens/professores/daniel/daniel3.png",
          "./images/game/personagens/professores/daniel/daniel4.png",
          "./images/game/personagens/professores/daniel/daniel5.png",
          "./images/game/personagens/professores/daniel/daniel6.png",
          "./images/game/personagens/professores/daniel/daniel7.png",
          "./images/game/personagens/professores/daniel/daniel8.png",
          "./images/game/personagens/professores/daniel/daniel9.png",
          "./images/game/personagens/professores/daniel/daniel10.png",
          "./images/game/personagens/professores/daniel/daniel11.png",
          "./images/game/personagens/professores/daniel/daniel12.png"
        ],
        fps: 12,
        x: 330,
        y: 680,
        width: 320,
        height: 440,
        flipX: false,
        fase: 0.35
      }
    ],

    zumbis: [
      {
        sprites: [
          "./images/game/personagens/zumbis/calouro/bater/bater_01.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_02.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_03.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_04.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_05.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_06.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_07.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_08.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_09.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_10.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_11.png",
          "./images/game/personagens/zumbis/calouro/bater/bater_12.png"
        ],
        fps: 12,
        x: 1240,
        y: 680,
        width: 320,
        height: 440,
        flipX: false,
        fase: 0.4
      },
      {
        sprites: [
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_01.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_02.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_03.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_04.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_05.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_06.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_07.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_08.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_09.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_10.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_11.png",
          "./images/game/personagens/zumbis/vibeCoder/bater/bater_12.png"
        ],
        fps: 12,
        x: 1440,
        y: 680,
        width: 320,
        height: 440,
        flipX: false,
        fase: 1.9
      }
    ],

    fumacaCanecas: [
      { id: "vaporCaneca1", delay: 0.0, escala: 1.0 },
      { id: "vaporCaneca2", delay: 0.9, escala: 0.92 },
      { id: "vaporCaneca3", delay: 1.8, escala: 0.85 }
    ]
  };

  function injetarEstilosAnimacao() {
    if (document.getElementById("estilo-menu-animacoes")) return;

    const style = document.createElement("style");
    style.id = "estilo-menu-animacoes";
    style.textContent = `
      .fumaca-particula {
        position: absolute;
        left: 0;
        top: -24px;
        width: 38px;
        height: 62px;
        border-radius: 50%;
        background: radial-gradient(
          circle at 50% 45%,
          rgba(255, 255, 255, 0.92) 0%,
          rgba(245, 247, 250, 0.62) 50%,
          rgba(255, 255, 255, 0) 78%
        );
        filter: blur(2.5px);
        pointer-events: none;
        transform-origin: center bottom;
        animation: subirFumacaCafe 2.6s infinite ease-out;
      }

      @keyframes subirFumacaCafe {
        0% {
          opacity: 0;
          transform: translate(0px, 0px) scale(0.6);
        }
        18% {
          opacity: 0.95;
        }
        55% {
          opacity: 0.72;
          transform: translate(14px, -65px) scale(1.15);
        }
        100% {
          opacity: 0;
          transform: translate(-10px, -135px) scale(1.65);
        }
      }

      .personagem-menu {
        position: absolute;
        pointer-events: none;
        user-select: none;
        will-change: transform;
      }
    `;
    document.head.appendChild(style);
  }

  function criarFumacaCanecas() {
    CONFIG_SPRITES.fumacaCanecas.forEach((cfg) => {
      const container = document.getElementById(cfg.id);
      if (!container) return;

      container.innerHTML = "";
      container.style.width = "40px";
      container.style.height = "110px";
      container.style.overflow = "visible";

      const totalParticulas = 2;
      for (let i = 0; i < totalParticulas; i++) {
        const particula = document.createElement("span");
        particula.className = "fumaca-particula";
        const offsetCiclo = (2.6 / totalParticulas) * i + cfg.delay;
        particula.style.animationDelay = `-${offsetCiclo.toFixed(2)}s`;
        particula.style.transform = `scale(${cfg.escala})`;
        container.appendChild(particula);
      }
    });
  }

  function precarregarSprites(listaSprites) {
    listaSprites.forEach((src) => {
      const pre = new Image();
      pre.src = src;
    });
  }

  function criarPersonagemAnimado(cfg, camada, tipo, xSeguro) {
    const sprites = Array.isArray(cfg.sprites) && cfg.sprites.length > 0
      ? cfg.sprites
      : (cfg.src ? [cfg.src] : []);
    if (sprites.length === 0) return null;

    precarregarSprites(sprites);

    const img = document.createElement("img");
    img.src = sprites[0];
    img.alt = "";
    img.className = "personagem-menu";
    img.style.left = `${xSeguro}px`;
    img.style.top = `${cfg.y}px`;
    img.style.width = `${cfg.width}px`;
    img.style.height = `${cfg.height}px`;
    img.style.objectFit = "contain";

    if (cfg.flipX) {
      img.style.transform = "scaleX(-1)";
    }

    img.onerror = () => {
      const idxAtual = sprites.indexOf(img.getAttribute("src"));
      if (sprites.length > 1) {
        const proximoIdx = (idxAtual + 1) % sprites.length;
        if (proximoIdx !== idxAtual) {
          img.src = sprites[proximoIdx];
        }
      }
    };

    camada.appendChild(img);
    return {
      tipo,
      el: img,
      sprites,
      frameAtual: 0,
      fps: cfg.fps || 12,
      flipX: Boolean(cfg.flipX),
      fase: cfg.fase || 0
    };
  }

  function criarPersonagens(camada) {
    const itens = [];

    CONFIG_SPRITES.professores.forEach((prof) => {
      const xSeguro = Math.min(prof.x, 673 - prof.width);
      const item = criarPersonagemAnimado(prof, camada, "professor", xSeguro);
      if (item) itens.push(item);
    });

    CONFIG_SPRITES.zumbis.forEach((zumbi) => {
      const xSeguro = Math.max(zumbi.x, 1216);
      const item = criarPersonagemAnimado(zumbi, camada, "zumbi", xSeguro);
      if (item) itens.push(item);
    });

    return itens;
  }

  function iniciarLoop(itens) {
    const t0 = performance.now();

    function quadro(agora) {
      const tempoSeg = (agora - t0) / 1000;

      for (let i = 0; i < itens.length; i++) {
        const item = itens[i];
        const totalFrames = item.sprites.length;

        if (totalFrames > 1) {
          const indice = Math.floor((tempoSeg + item.fase) * item.fps) % totalFrames;
          const idxNormalizado = ((indice % totalFrames) + totalFrames) % totalFrames;
          if (idxNormalizado !== item.frameAtual) {
            item.frameAtual = idxNormalizado;
            item.el.src = item.sprites[idxNormalizado];
          }
        }

        item.el.style.transform = item.flipX ? "scaleX(-1)" : "";
      }

      requestAnimationFrame(quadro);
    }

    requestAnimationFrame(quadro);
  }

  // =========================================================================
  // 1. SOM NOS BOTÕES (.menu-btn)
  // =========================================================================
  const somBotaoHover = new Audio("./audio/botao-hover.mp3");
  somBotaoHover.preload = "auto";
  window.pvzAudioConfig?.registrarAudio(somBotaoHover, "efeitos", 1.0);

  function tocarSomBotao(tipo = "hover") {
    try {
      const cfg = window.pvzAudioConfig?.lerConfig();
      if (cfg?.mudo) return;

      if (tipo === "hover") {
        window.pvzAudioConfig?.tocarSomHoverBotao?.();
        return;
      }

      if (tipo === "click") {
        window.pvzAudioConfig?.tocarSomClickBotao?.();
        return;
      }

      somBotaoHover.currentTime = 0;
      somBotaoHover.play().catch(() => {});
    } catch (e) {
      console.warn("Não foi possível tocar o som do botão:", e);
    }
  }

  function configurarSonsBotoes() {
    document.querySelectorAll(".menu-btn").forEach((btn) => {
      if (btn.dataset.somConfigurado === "1") return;
      btn.dataset.somConfigurado = "1";

      btn.addEventListener("mouseenter", () => tocarSomBotao("hover"));
      btn.addEventListener("click", () => tocarSomBotao("click"));
    });
  }

  // =========================================================================
  // 2. CLIMA DIA / NOITE E TROVÕES
  // =========================================================================
  const SONS_TROVAO = [
    "./audio/trovao1.mp3",
    "./audio/trovao2.mp3",
    "./audio/trovao3.mp3",
    "./audio/trovao4.mp3"
  ];

  const audiosTrovao = SONS_TROVAO.map((src) => {
    const audio = new Audio(src);
    audio.preload = "auto";
    window.pvzAudioConfig?.registrarAudio(audio, "efeitos", 0.8);
    return audio;
  });

  let indiceTrovao = 0;

  function tocarTrovao() {
    const cfg = window.pvzAudioConfig?.lerConfig();
    if (cfg?.mudo) return;

    const audio = audiosTrovao[indiceTrovao];
    indiceTrovao = (indiceTrovao + 1) % audiosTrovao.length;

    try {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } catch (_) {}
  }

  function ativarFundoTrovao(palco, fundoNoite) {
    if (!palco || !fundoNoite) return;

    if (!("fundoOriginal" in palco.dataset)) {
      palco.dataset.fundoOriginal = palco.style.backgroundImage || "";
    }

    const imagemNoite = window.getComputedStyle(fundoNoite).backgroundImage;
    palco.style.backgroundImage = imagemNoite;
    palco.style.backgroundSize = "cover";
    palco.style.backgroundPosition = "center";
  }

  function restaurarFundoPosTrovao(palco) {
    if (!palco || !("fundoOriginal" in palco.dataset)) return;
    palco.style.backgroundImage = palco.dataset.fundoOriginal;
  }

  function dispararRelampago(palco, fundoNoite) {
    if (!palco) return;

    let flash = document.getElementById("flashRelampago");
    if (!flash) {
      flash = document.createElement("div");
      flash.id = "flashRelampago";
      flash.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 1920px;
        height: 1080px;
        background: rgba(235, 245, 255, 0.72);
        pointer-events: none;
        opacity: 0;
        z-index: 2;
        transition: opacity 70ms ease-out;
      `;
      palco.appendChild(flash);
    }

    flash.style.opacity = "0.75";
    setTimeout(() => {
      flash.style.opacity = "0.15";
    }, 80);
    setTimeout(() => {
      flash.style.opacity = "0.55";
    }, 150);
    setTimeout(() => {
      flash.style.opacity = "0";
    }, 260);

    ativarFundoTrovao(palco, fundoNoite);
    setTimeout(() => {
      tocarTrovao();
    }, 280);

    setTimeout(() => {
      restaurarFundoPosTrovao(palco);
    }, 2200);
  }

  function iniciarClimaNoturno() {
    const fundoNoite = document.getElementById("fundoNoite");
    const palco = document.getElementById("palco");
    if (!fundoNoite || !palco) return;

    let estaDeNoite = false;
    let timerTrovao = null;

    function agendarProximoTrovao() {
      clearTimeout(timerTrovao);
      if (!estaDeNoite) return;

      const intervaloMs = 4500 + Math.random() * 6500;
      timerTrovao = setTimeout(() => {
        if (estaDeNoite) {
          dispararRelampago(palco, fundoNoite);
          agendarProximoTrovao();
        }
      }, intervaloMs);
    }

    function setNoite(ativar) {
      estaDeNoite = Boolean(ativar);
      if (estaDeNoite) {
        fundoNoite.style.display = "block";
        fundoNoite.style.opacity = "1";
        agendarProximoTrovao();
      } else {
        fundoNoite.style.opacity = "0";
        fundoNoite.style.display = "none";
        restaurarFundoPosTrovao(palco);
        clearTimeout(timerTrovao);
      }
    }

    setInterval(() => {
      setNoite(!estaDeNoite);
    }, 18000);

    window.menuClima = {
      setNoite,
      relampago: () => dispararRelampago(palco, fundoNoite)
    };
  }

  // =========================================================================
  // 3. MÚSICA DO MENU
  // =========================================================================
  const MUSICA_MENU = new Audio("./audio/menu-loop.mp3");
  MUSICA_MENU.loop = true;
  MUSICA_MENU.preload = "auto";
  MUSICA_MENU.volume = 0.45;
  window.pvzAudioConfig?.registrarAudio(MUSICA_MENU, "musica", 0.45);

  let musicaMenuAtiva = true;

  function menuEstaVisivel() {
    const palco = document.getElementById("palco");
    if (!palco || !palco.isConnected) return false;

    const estilo = window.getComputedStyle(palco);
    return estilo.display !== "none" &&
      estilo.visibility !== "hidden" &&
      Number(estilo.opacity) !== 0;
  }

  function tocarMusicaMenu() {
    const cfg = window.pvzAudioConfig?.lerConfig();
    if (cfg?.mudo) {
      MUSICA_MENU.pause();
      return;
    }

    if (!musicaMenuAtiva || !menuEstaVisivel() || document.hidden) return;

    window.pvzAudioConfig?.registrarAudio(MUSICA_MENU, "musica", 0.45);
    MUSICA_MENU.play().catch(() => {});
  }

  function pararMusicaMenu() {
    musicaMenuAtiva = false;
    MUSICA_MENU.pause();
    MUSICA_MENU.currentTime = 0;
  }

  function configurarMusicaMenu() {
    musicaMenuAtiva = true;
    tocarMusicaMenu();

    const desbloquearNaInteracao = () => {
      tocarMusicaMenu();
      if (!MUSICA_MENU.paused) {
        window.removeEventListener("pointerdown", desbloquearNaInteracao);
        window.removeEventListener("keydown", desbloquearNaInteracao);
      }
    };

    window.addEventListener("pointerdown", desbloquearNaInteracao, { passive: true });
    window.addEventListener("keydown", desbloquearNaInteracao, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (!menuEstaVisivel()) {
        MUSICA_MENU.pause();
      } else if (musicaMenuAtiva && MUSICA_MENU.paused) {
        tocarMusicaMenu();
      }
    });

    window.addEventListener("focus", () => {
      window.pvzAudioConfig?.aplicarEmTodosAudios();
      tocarMusicaMenu();
    });

    window.addEventListener("pvz:config-alterada", () => {
      window.pvzAudioConfig?.aplicarEmTodosAudios();
      tocarMusicaMenu();
    });

    const palco = document.getElementById("palco");
    if (palco && palco.parentNode) {
      const observer = new MutationObserver(() => {
        if (!menuEstaVisivel()) {
          pararMusicaMenu();
          observer.disconnect();
        }
      });
      observer.observe(palco.parentNode, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["style", "class"]
      });
    }

    window.addEventListener("beforeunload", pararMusicaMenu);

    window.menuMusica = {
      tocar: () => {
        musicaMenuAtiva = true;
        tocarMusicaMenu();
      },
      parar: pararMusicaMenu,
      volume: (valor) => {
        const vol = Math.max(0, Math.min(1, Number(valor)));
        if (window.pvzAudioConfig?.salvarConfig) {
          window.pvzAudioConfig.salvarConfig({ volumeMusica: vol });
        } else {
          MUSICA_MENU.volume = vol;
        }
      }
    };
  }

  function inicializarAnimacoesMenu() {
    const camadaPersonagens = document.getElementById("camadaPersonagens");
    if (!camadaPersonagens) return;

    injetarEstilosAnimacao();
    criarFumacaCanecas();
    const itens = criarPersonagens(camadaPersonagens);
    iniciarLoop(itens);

    configurarSonsBotoes();
    iniciarClimaNoturno();
    configurarMusicaMenu();
    configurarBotaoCreditos();
    configurarBotaoConfiguracoes();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarAnimacoesMenu);
  } else {
    inicializarAnimacoesMenu();
  }

  function abrirWordAntigo() {
    window.menuMusica?.parar?.();
    window.location.assign("./html/WordAntigo.html");
  }

  function configurarBotaoCreditos() {
    const btnCreditos =
      document.getElementById("btnCreditos") ||
      document.querySelector('[data-action="#abrirCreditos"]');

    if (!btnCreditos || btnCreditos.dataset.creditosConfigurado === "1") return;
    btnCreditos.dataset.creditosConfigurado = "1";

    btnCreditos.addEventListener("click", (evento) => {
      evento.preventDefault();
      abrirWordAntigo();
    }, true);
  }

  // =========================================================================
  // 4. CONFIGURAÇÕES DO JOGO
  // =========================================================================
  function configurarBotaoConfiguracoes() {
    const btnConfig =
      document.getElementById("btnConfiguracoes") ||
      document.querySelector('[data-action="#abrirConfiguracoes"]');

    if (!btnConfig || btnConfig.dataset.configConfigurado === "1") return;
    btnConfig.dataset.configConfigurado = "1";

    btnConfig.addEventListener("click", (evento) => {
      evento.preventDefault();
      window.menuMusica?.parar?.();
      window.location.assign("./html/Configuracoes.html");
    }, true);
  }

  // =========================================================================
  // 5. JOGAR
  // =========================================================================
  const btnJogar =
    document.getElementById("btnJogar") ||
    document.querySelector(".menu-btn");

  if (btnJogar) {
    btnJogar.addEventListener("click", (evento) => {
      evento.preventDefault();
      window.menuMusica?.parar?.();
      window.location.assign("./html/Fases.html");
    });
  }

  // =========================================================================
  // 6. RESETAR PROGRESSO SALVO
  // =========================================================================
  const btnResetarSave = document.getElementById("btnResetarSave");

  if (btnResetarSave) {
    btnResetarSave.addEventListener("click", (evento) => {
      evento.preventDefault();

      const confirmou = window.confirm(
        "Tem certeza de que deseja resetar o save?\n\n" +
        "Todo o progresso das fases será apagado e você voltará à fase 1.\n" +
        "As configurações de áudio serão mantidas.\n\n" +
        "Essa ação não pode ser desfeita."
      );

      if (!confirmou) return;

      try {
        localStorage.removeItem("pvz_progressao_niveis_v1");
        window.alert("Save resetado com sucesso! Seu progresso foi reiniciado.");
      } catch (erro) {
        console.error("Não foi possível resetar o save:", erro);
        window.alert(
          "Não foi possível resetar o save. Verifique as permissões de armazenamento do navegador."
        );
      }
    });
  }
})();
