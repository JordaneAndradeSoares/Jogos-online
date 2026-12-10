(function () {
  const CHAVE_STORAGE = "pvz_configuracoes_jogo_v1";
  const audiosRegistrados = new Set();

  const padrao = {
    volumeMusica: 0.45,
    volumeEfeitos: 1.0,
    volumeVozes: 1.0,
    mudo: false
  };

  function lerConfig() {
    try {
      const raw = localStorage.getItem(CHAVE_STORAGE);
      if (!raw) return { ...padrao };
      const parsed = JSON.parse(raw);
      return {
        volumeMusica: typeof parsed.volumeMusica === "number" ? parsed.volumeMusica : padrao.volumeMusica,
        volumeEfeitos: typeof parsed.volumeEfeitos === "number" ? parsed.volumeEfeitos : padrao.volumeEfeitos,
        volumeVozes: typeof parsed.volumeVozes === "number" ? parsed.volumeVozes : padrao.volumeVozes,
        mudo: typeof parsed.mudo === "boolean" ? parsed.mudo : padrao.mudo
      };
    } catch (_) {
      return { ...padrao };
    }
  }

  function salvarConfig(novaConfig) {
    const atual = lerConfig();
    const mesclada = {
      volumeMusica: typeof novaConfig.volumeMusica === "number" ? Math.max(0, Math.min(1, novaConfig.volumeMusica)) : atual.volumeMusica,
      volumeEfeitos: typeof novaConfig.volumeEfeitos === "number" ? Math.max(0, Math.min(1, novaConfig.volumeEfeitos)) : atual.volumeEfeitos,
      volumeVozes: typeof novaConfig.volumeVozes === "number" ? Math.max(0, Math.min(1, novaConfig.volumeVozes)) : atual.volumeVozes,
      mudo: typeof novaConfig.mudo === "boolean" ? novaConfig.mudo : atual.mudo
    };
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(mesclada));
    } catch (_) {}
    aplicarEmTodosAudios();
    window.dispatchEvent(new CustomEvent("pvz:config-alterada", { detail: mesclada }));
    return mesclada;
  }

  function calcularVolume(categoria, volumeBase = 1) {
    const cfg = lerConfig();
    if (cfg.mudo) return 0;

    let fator = 1;
    if (categoria === "musica") fator = cfg.volumeMusica;
    else if (categoria === "efeitos") fator = cfg.volumeEfeitos;
    else if (categoria === "vozes") fator = cfg.volumeVozes;

    return Math.max(0, Math.min(1, volumeBase * fator));
  }

  function registrarAudio(audioEl, categoria = "efeitos", volumeBase = 1) {
    if (!audioEl) return audioEl;
    audioEl.dataset.pvzCategoria = categoria;
    audioEl.dataset.pvzVolumeBase = String(volumeBase);
    audiosRegistrados.add(audioEl);
    aplicarNoAudio(audioEl);
    return audioEl;
  }

  function aplicarNoAudio(audioEl) {
    if (!audioEl) return;
    const cfg = lerConfig();
    const categoria = audioEl.dataset.pvzCategoria || "efeitos";
    const base = Number(audioEl.dataset.pvzVolumeBase ?? 1);
    audioEl.muted = cfg.mudo;
    audioEl.volume = cfg.mudo ? 0 : calcularVolume(categoria, base);
  }

  function aplicarEmTodosAudios() {
    audiosRegistrados.forEach((audioEl) => aplicarNoAudio(audioEl));
  }

  window.addEventListener("storage", (e) => {
    if (e.key === CHAVE_STORAGE) {
      aplicarEmTodosAudios();
      window.dispatchEvent(new CustomEvent("pvz:config-alterada", { detail: lerConfig() }));
    }
  });

  window.pvzAudioConfig = {
    lerConfig,
    salvarConfig,
    calcularVolume,
    registrarAudio,
    aplicarEmTodosAudios
  };

  window.ConfiguracoesJogo = {
    getVolumeMusica: () => lerConfig().volumeMusica,
    setVolumeMusica: (v) => salvarConfig({ volumeMusica: v }),
    getVolumeEfeitos: () => lerConfig().volumeEfeitos,
    setVolumeEfeitos: (v) => salvarConfig({ volumeEfeitos: v }),
    getVolumeVozes: () => lerConfig().volumeVozes,
    setVolumeVozes: (v) => salvarConfig({ volumeVozes: v }),
    isMudo: () => lerConfig().mudo,
    setMudo: (m) => salvarConfig({ mudo: m })
  };

  window.AudioManager = {
    aplicarVolumeMusica: () => aplicarEmTodosAudios(),
    aplicarVolumeEfeitos: () => aplicarEmTodosAudios(),
    aplicarVolumeVozes: () => aplicarEmTodosAudios()
  };
})();