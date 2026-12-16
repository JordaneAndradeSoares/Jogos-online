(function () {
  // Para testes: true libera todas as fases, sem precisar vencer as anteriores
  const DESBLOQUEAR_TODOS = false;

  const LARGURA_PALCO = 1920.0;
  const ALTURA_PALCO = 1080.0;
  const RAIO_NO = 150.0;

  const LARGURA_POPUP = 520.0;
  const ALTURA_POPUP = 190.0;
  const FOLGA_POPUP = 16.0;

  const PASTA_PERFIS = "../images/game/personagens/profiles/";
  const PASTA_ARMAS = "../images/weapons/";

  const CHAVE_PROGRESSO = "pvz_progressao_niveis_v1";
  const CHAVE_CATALOGO = "pvz_catalogo_niveis_v1";

  // Os professores desbloqueaveis (vencer de uma fase libera o professor do no dela)
  const PROFESSORES_DESBLOQUEAVEIS = [
    {
      nome: "Thais",
      poder: "Dispara blocos Go em linha reta com ritmo constante para segurar o avanço pela trilha."
    },
    {
      nome: "Philipe",
      poder: "Lança comandos Python que reduzem o ritmo de deslocamento dos alvos atingidos."
    },
    {
      nome: "Nacif",
      poder: "Configura um circuito em FPGA via Verilog para ativar um efeito inesperado no campo."
    },
    {
      nome: "Lucas",
      poder: "Avança de skate no contato direto com golpe de alto impacto e longo tempo de recarga."
    },
    {
      nome: "Marcus",
      poder: "Monta uma malha defensiva inspirada em matrizes Matlab com alta resistência estrutural."
    },
    {
      nome: "Glaucia",
      poder: "Arremessa scripts JavaScript incandescentes que causam impacto e dano contínuo por queimadura."
    },
    {
      nome: "Fabricio",
      poder: "Projota feixes Scala em três trilhas simultâneas com potência elevada."
    }
  ];

  function lerProgressao() {
    try {
      const raw = JSON.parse(localStorage.getItem(CHAVE_PROGRESSO) || "null");
      if (raw && typeof raw === "object") {
        return {
          fasesConcluidas: Number.isFinite(Number(raw.fasesConcluidas))
            ? Number(raw.fasesConcluidas)
            : 0,
          faseFinalLiberada: Boolean(raw.faseFinalLiberada),
          liberadas: Array.isArray(raw.liberadas) ? raw.liberadas.map(Number) : null
        };
      }
    } catch (_) {}

    return {
      fasesConcluidas: 0,
      faseFinalLiberada: false,
      liberadas: null
    };
  }

  function quantidadeCatalogoNiveis() {
    try {
      const raw = JSON.parse(localStorage.getItem(CHAVE_CATALOGO) || "null");
      if (Array.isArray(raw) && raw.length > 0) return raw.length;
      if (raw && Array.isArray(raw.niveis) && raw.niveis.length > 0) return raw.niveis.length;
    } catch (_) {}
    return PROFESSORES_DESBLOQUEAVEIS.length;
  }

  class SelecaoNivelController {
    constructor(gerenciadorDeTelas = null) {
      this.gerenciadorDeTelas = gerenciadorDeTelas;
      this.faseSelecionada = 1;

      this.root = document.getElementById("root");
      this.palco = document.getElementById("palco");
      this.btnVoltar = document.getElementById("btnVoltar");
      this.pontoFinal = document.getElementById("pontoFinal");
      this.painelInfo = document.getElementById("painelInfo");
      this.infoTitulo = document.getElementById("infoTitulo");
      this.infoDetalhe = document.getElementById("infoDetalhe");
      this.infoEstado = document.getElementById("infoEstado");
      this.infoArma = document.getElementById("infoArma");

      this.progressao = lerProgressao();
      this.totalFasesCatalogo = quantidadeCatalogoNiveis();

      this._onResize = this._atualizarEscala.bind(this);
      this._onKeyDown = this._aoApertarTecla.bind(this);
    }

    setGerenciadorDeTelas(gerenciadorDeTelas) {
      this.gerenciadorDeTelas = gerenciadorDeTelas;
    }

    initialize() {
      this._atualizarEscala();
      this._configurarNos();
      this._configurarPontoFinal();

      if (this.btnVoltar) {
        this.btnVoltar.addEventListener("click", (e) => {
          e.preventDefault();
          this.voltar();
        });
      }

      if (this.pontoFinal) {
        this.pontoFinal.addEventListener("click", (e) => this.aoClicarFinal(e));
      }

      window.addEventListener("resize", this._onResize);
      document.addEventListener("keydown", this._onKeyDown);
    }

    _atualizarEscala() {
        if (!this.root || !this.palco) return;

        const larguraDisponivel = this.root.clientWidth;
        const alturaDisponivel = this.root.clientHeight;

        if (larguraDisponivel <= 0 || alturaDisponivel <= 0) return;

        const escalaLargura = larguraDisponivel / LARGURA_PALCO;
        const escalaAltura = alturaDisponivel / ALTURA_PALCO;

        const escala = Math.min(escalaLargura, escalaAltura);

        this.palco.style.transformOrigin = "center center";
        this.palco.style.transform = `scale(${escala})`;
    }

    _faseLiberada(numero) {
      if (DESBLOQUEAR_TODOS) return true;
      if (Array.isArray(this.progressao.liberadas)) {
        return this.progressao.liberadas.includes(numero);
      }
      return numero === 1 || numero <= this.progressao.fasesConcluidas + 1;
    }

    _mostrar(el, visivel) {
      if (!el) return;
      el.hidden = !visivel;
      el.style.display = visivel ? "" : "none";
    }

    _configurarNos() {
      
      const totalNos = PROFESSORES_DESBLOQUEAVEIS.length;
      const totalFases = totalNos;

      for (let n = 1; n <= totalNos; n++) {
        const no = this.palco?.querySelector(`#nivel${n}`);
        const linha = this.palco?.querySelector(`#linha${n}`);
        if (!no) continue;

        if (n > totalFases) {
          this._mostrar(no, false);
          if (linha) linha.classList.add("linha-oculta");
          continue;
        }

        if (linha) linha.classList.remove("linha-oculta");
        this._mostrar(no, true);
        
        const concluida = n <= this.progressao.fasesConcluidas;
        const liberada = this._faseLiberada(n);
        const professor = PROFESSORES_DESBLOQUEAVEIS[n - 1];

        no.classList.remove("concluido", "atual", "bloqueado", "is-concluido", "is-atual", "is-bloqueado");
        const estadoClasse = concluida ? "concluido" : liberada ? "atual" : "bloqueado";
        no.classList.add(estadoClasse, `is-${estadoClasse}`);
        no.style.cursor = liberada ? "pointer" : "default";

        const linhaAnterior = this.palco?.querySelector(`#linha${n - 1}`);
        if (!liberada && linhaAnterior) {
          linhaAnterior.classList.add("linha-bloqueada");
        }

        const foto = no.querySelector(".nivel-foto");

        if (foto && professor) {
          this._carregarFoto(professor, foto);
          foto.style.filter = !liberada ? "grayscale(1) brightness(0.85)" : "";
        }

        const cadeado = no.querySelector(".nivel-cadeado");
        this._mostrar(cadeado, !liberada);

        no.addEventListener("mouseenter", (e) => this.aoEntrarNivel(e));
        no.addEventListener("mouseleave", (e) => this.aoSairNivel(e));
        no.addEventListener("click", (e) => this.aoClicarNivel(e));
      }
    }

    _configurarPontoFinal() {
      const liberada = DESBLOQUEAR_TODOS || Boolean(this.progressao.faseFinalLiberada) || this.progressao.fasesConcluidas >= PROFESSORES_DESBLOQUEAVEIS.length;
      this._mostrar(this.pontoFinal, liberada);
    }
 
    aoClicarFinal(evento) {
      if (evento) evento.preventDefault();

      const liberada =
        DESBLOQUEAR_TODOS ||
        (Boolean(this.progressao.faseFinalLiberada) || this.progressao.fasesConcluidas >= PROFESSORES_DESBLOQUEAVEIS.length);

      if (!liberada) return;

      if (typeof window.AudioManager?.pararMusica === "function") {
        window.AudioManager.pararMusica();
      } else if (typeof window.menuMusica?.parar === "function") {
        window.menuMusica.parar();
      }

      this.faseSelecionada = 8;
      window.SelecaoNivelController.faseSelecionada = 8;

      // Abre a fase final (mesmo sistema das outras fases).
      window.location.assign(`./Jogo.html?fase=8`);
    }

    _carregarArma(professor, imgEl) {
      if (!imgEl || !professor) return;
      const url = `${PASTA_ARMAS}${professor.nome.toLowerCase()}.png`;
      imgEl.onload = () => {
        imgEl.style.display = "block";
      };
      imgEl.onerror = () => {
        imgEl.style.display = "none";
      };
      imgEl.src = url;
    }

    _carregarFoto(professor, imgEl) {
      if (!imgEl || !professor) return;
      const base = `${PASTA_PERFIS}${professor.nome.toLowerCase()}-profile`;
      imgEl.dataset.tentouJpg = "";
      imgEl.onerror = () => {
        if (!imgEl.dataset.tentouJpg) {
          imgEl.dataset.tentouJpg = "1";
          imgEl.src = `${base}.jpg`;
        } else {
          // Mantém o círculo visível com o fundo estilizado em vez de esconder o <img>
          imgEl.removeAttribute("src");
          imgEl.style.opacity = "0";
        }
      };
      imgEl.onload = () => {
        imgEl.style.opacity = "1";
        imgEl.style.display = "block";
      };
      imgEl.src = `${base}.png`;
    }

    aoEntrarNivel(evento) {
      const no = evento.currentTarget;
      const n = this._numeroDe(no);
      const professor = PROFESSORES_DESBLOQUEAVEIS[n - 1];
      if (!professor || !this.painelInfo) return;

      if (this._faseLiberada(n)) {
        this._tocarSomHoverBotao();
      }

      this.infoTitulo.textContent = professor.nome;
      this.infoDetalhe.textContent = professor.poder;
      this._carregarArma(professor, this.infoArma);

      if (n <= this.progressao.fasesConcluidas) {
        this.infoEstado.textContent = "Desbloqueado";
      } else if (this._faseLiberada(n)) {
        this.infoEstado.textContent = `Vença a fase ${n} para desbloquear`;
      } else {
        this.infoEstado.textContent = `Bloqueado: vença a fase ${n - 1} primeiro`;
      }

      this._posicionarPopupOposto(no);
      this._mostrar(this.painelInfo, true);
    }

    aoSairNivel(_evento) {
      this._mostrar(this.painelInfo, false);
    }

    aoClicarNivel(evento) {
      const no = evento.currentTarget;
      const n = this._numeroDe(no);

      if (!this._faseLiberada(n)) {
        this._tremer(no);
        return;
      }

      this.faseSelecionada = n;
      window.SelecaoNivelController.faseSelecionada = n;

      if (typeof window.AudioManager?.pararMusica === "function") {
        window.AudioManager.pararMusica();
      } else if (typeof window.menuMusica?.parar === "function") {
        window.menuMusica.parar();
      }

      const gerenciador = this.gerenciadorDeTelas || window.gerenciadorDeTelas;
      if (gerenciador && typeof gerenciador.mudarTela === "function") {
        gerenciador.mudarTela("Jogo.fxml");
      } else {
        window.location.assign(`./Jogo.html?fase=${n}`);
      }
    }

    _numeroDe(no) {
      return Number.parseInt(no.dataset.nivel || no.getAttribute("data-nivel") || "1", 10);
    }

    _posicionarPopupOposto(no) {
      const layoutX = Number.parseFloat(no.style.left) || no.offsetLeft || 0;
      const layoutY = Number.parseFloat(no.style.top) || no.offsetTop || 0;

      const cx = layoutX + RAIO_NO;
      const cy = layoutY + RAIO_NO;
      const noEmCima = cy < ALTURA_PALCO / 2;

      const xCentrado = cx - LARGURA_POPUP / 2;
      const yLado = cy - ALTURA_POPUP / 2;
      const yAbaixo = cy + RAIO_NO + FOLGA_POPUP;
      const yAcima = cy - RAIO_NO - FOLGA_POPUP - ALTURA_POPUP;
      const xDireita = cx + RAIO_NO + FOLGA_POPUP;
      const xEsquerda = cx - RAIO_NO - FOLGA_POPUP - LARGURA_POPUP;

      const xDesloc = cx + 60;
      const xDeslocE = cx - 60 - LARGURA_POPUP;

      const candidatos = noEmCima
        ? [
            [xCentrado, yAbaixo],
            [xDireita, yLado],
            [xEsquerda, yLado],
            [xCentrado, yAcima],
            [xDesloc, yAcima],
            [xDeslocE, yAcima],
            [xDesloc, yAbaixo],
            [xDeslocE, yAbaixo]
          ]
        : [
            [xCentrado, yAcima],
            [xDireita, yLado],
            [xEsquerda, yLado],
            [xCentrado, yAbaixo],
            [xDesloc, yAbaixo],
            [xDeslocE, yAbaixo],
            [xDesloc, yAcima],
            [xDeslocE, yAcima]
          ];

      let escolhido = null;
      for (const c of candidatos) {
        const x = Math.max(16, Math.min(c[0], LARGURA_PALCO - LARGURA_POPUP - 16));
        const y = Math.max(16, Math.min(c[1], ALTURA_PALCO - ALTURA_POPUP - 16));
        if (!this._cobreOutroNo(x, y)) {
          escolhido = [x, y];
          break;
        }
      }

      if (!escolhido) {
        escolhido = [
          Math.max(16, Math.min(candidatos[0][0], LARGURA_PALCO - LARGURA_POPUP - 16)),
          Math.max(16, Math.min(candidatos[0][1], ALTURA_PALCO - ALTURA_POPUP - 16))
        ];
      }

      this.painelInfo.style.left = `${escolhido[0]}px`;
      this.painelInfo.style.top = `${escolhido[1]}px`;
    }

    _cobreOutroNo(x, y) {
      for (let n = 1; n <= PROFESSORES_DESBLOQUEAVEIS.length; n++) {
        const outro = this.palco?.querySelector(`#nivel${n}`);
        if (!outro || outro.hidden || outro.style.display === "none") continue;

        const ox = (Number.parseFloat(outro.style.left) || outro.offsetLeft || 0) + RAIO_NO;
        const oy = (Number.parseFloat(outro.style.top) || outro.offsetTop || 0) + RAIO_NO;

        const px = Math.max(x, Math.min(ox, x + LARGURA_POPUP));
        const py = Math.max(y, Math.min(oy, y + ALTURA_POPUP));

        if (Math.hypot(ox - px, oy - py) < RAIO_NO) {
          return true;
        }
      }
      return false;
    }

    _tremer(no) {
      if (!no || typeof no.animate !== "function") return;
      no.animate(
        [
          { transform: "translateX(0px)" },
          { transform: "translateX(-10px)" },
          { transform: "translateX(10px)" },
          { transform: "translateX(-6px)" },
          { transform: "translateX(0px)" }
        ],
        { duration: 240, easing: "linear" }
      );
    }

    _tocarSomHoverBotao() {
      try {
        if (typeof window.AudioManager?.tocarSomHoverBotao === "function") {
          window.AudioManager.tocarSomHoverBotao();
          return;
        }
        const cfg = window.pvzAudioConfig?.lerConfig();
        if (cfg?.mudo) return;
        const audio = new Audio("../audio/botao-hover.mp3");
        window.pvzAudioConfig?.registrarAudio(audio, "efeitos", 1.0);
        audio.play().catch(() => {});
      } catch (_) {}
    }

    voltar() {
      const gerenciador = this.gerenciadorDeTelas || window.gerenciadorDeTelas;
      if (gerenciador && typeof gerenciador.mudarTela === "function") {
        gerenciador.mudarTela("Menu.fxml");
      } else if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.assign("../menu.html");
      }
    }

    _aoApertarTecla(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        this.voltar();
      }
    }
  }

  window.SelecaoNivelController = SelecaoNivelController;
  window.SelecaoNivelController.faseSelecionada = 1;

  function iniciarController() {
    if (window.__selecaoNivelControllerInstance) return;
    const controller = new SelecaoNivelController(window.gerenciadorDeTelas || null);
    window.__selecaoNivelControllerInstance = controller;
    controller.initialize();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarController);
  } else {
    iniciarController();
  }
})();