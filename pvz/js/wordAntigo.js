(function () {
  const ESTILOS_OPCOES = ["Normal", "Título 1", "Título 2"];
  const FONTES_OPCOES = ["Times New Roman", "Arial", "Courier New", "Verdana", "Tahoma"];
  const TAMANHOS_OPCOES = ["8", "9", "10", "11", "12", "14", "16", "18", "20", "24", "28", "36", "48", "72"];

  class WordAntigoController {
    constructor(gerenciadorDeTelas = null) {
      this.gerenciadorDeTelas = gerenciadorDeTelas;
      this.arquivoAtual = null;
      this.modificandoFonte = false;
      this.historico = [""];
      this.indiceHistorico = 0;

      this.root = document.getElementById("root");
      this.editor = document.getElementById("editor");
      this.paginaCapa = document.getElementById("paginaCapa");
      this.paginaIntegrantes1 = document.getElementById("paginaIntegrantes1");
      this.paginaIntegrantes2 = document.getElementById("paginaIntegrantes2");
      this.estilo = document.getElementById("estilo");
      this.fonte = document.getElementById("fonte");
      this.tamanho = document.getElementById("tamanho");
      this.btnNegrito = document.getElementById("btnNegrito");
      this.btnItalico = document.getElementById("btnItalico");
      this.btnSublinhado = document.getElementById("btnSublinhado");
      this.alinharEsquerda = document.getElementById("alinharEsquerda");
      this.alinharCentro = document.getElementById("alinharCentro");
      this.alinharDireita = document.getElementById("alinharDireita");
      this.reguaHorizontal = document.getElementById("reguaHorizontal");
      this.reguaVertical = document.getElementById("reguaVertical");
      this.statusPosicao = document.getElementById("statusPosicao");
      this.statusArquivo = document.getElementById("statusArquivo");

      this._onClick = this._onClick.bind(this);
      this._onChange = this._onChange.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onEditorChange = this._onEditorChange.bind(this);
    }

    setGerenciadorDeTelas(gerenciadorDeTelas) {
      this.gerenciadorDeTelas = gerenciadorDeTelas;
    }

    preencherSelect(selectEl, opcoes, valorPadrao) {
      if (!selectEl) return;
      selectEl.innerHTML = "";
      opcoes.forEach((op) => {
        const opt = document.createElement("option");
        opt.value = op;
        opt.textContent = op;
        if (op === valorPadrao) opt.selected = true;
        selectEl.appendChild(opt);
      });
      if (valorPadrao) selectEl.value = valorPadrao;
    }

    initialize() {
      this.preencherSelect(this.estilo, ESTILOS_OPCOES, "Normal");
      this.preencherSelect(this.fonte, FONTES_OPCOES, "Times New Roman");
      this.preencherSelect(this.tamanho, TAMANHOS_OPCOES, "12");

      if (this.editor) {
        this.historico = [this.editor.value || ""];
        this.indiceHistorico = 0;
        this.editor.addEventListener("input", this._onEditorChange);
        this.editor.addEventListener("click", this._onEditorChange);
        this.editor.addEventListener("keyup", this._onEditorChange);
      }

      document.addEventListener("click", this._onClick);
      document.addEventListener("change", this._onChange);

      if (this.root) {
        this.root.addEventListener("keydown", this._onKeyDown);
      } else {
        document.addEventListener("keydown", this._onKeyDown);
      }

      this.atualizarPosicao();

      queueMicrotask(() => {
        this.root?.focus?.();
      });
    }

    _onKeyDown(evento) {
      if (evento.key === "Escape") {
        evento.preventDefault();
        evento.stopPropagation();
        this.voltar();
      } else if (evento.ctrlKey && !evento.shiftKey && !evento.altKey && evento.key.toLowerCase() === "s") {
        evento.preventDefault();
        evento.stopPropagation();
        this.salvar();
      } else if (evento.ctrlKey && !evento.shiftKey && !evento.altKey && evento.key.toLowerCase() === "o") {
        evento.preventDefault();
        evento.stopPropagation();
        this.abrir();
      } else if (evento.ctrlKey && !evento.shiftKey && !evento.altKey && evento.key.toLowerCase() === "n") {
        evento.preventDefault();
        evento.stopPropagation();
        this.novo();
      }
    }

    _onClick(evento) {
      const alvo = evento.target.closest("[data-action]");
      if (!alvo) return;
      const acao = alvo.getAttribute("data-action");
      if (typeof this[acao] === "function") {
        if (alvo === this.btnNegrito || alvo === this.btnItalico || alvo === this.btnSublinhado) {
          const pressionado = alvo.getAttribute("aria-pressed") === "true";
          alvo.setAttribute("aria-pressed", String(!pressionado));
          alvo.classList.toggle("is-selected", !pressionado);
        }
        this[acao](alvo);
      }
    }

    _onChange(evento) {
      const alvo = evento.target;
      if (!alvo.matches("[data-action]")) return;
      const acao = alvo.getAttribute("data-action");
      if (typeof this[acao] === "function") {
        this[acao](alvo);
      }
    }

    _onEditorChange() {
      if (!this.editor) return;
      const atual = this.editor.value;
      if (atual !== this.historico[this.indiceHistorico]) {
        this.historico = this.historico.slice(0, this.indiceHistorico + 1);
        this.historico.push(atual);
        this.indiceHistorico = this.historico.length - 1;
      }
      this.atualizarPosicao();
    }

    _estaSelecionado(btn) {
      if (!btn) return false;
      return btn.classList.contains("is-selected") || btn.getAttribute("aria-pressed") === "true";
    }

    _definirSelecionado(btn, selecionado) {
      if (!btn) return;
      btn.classList.toggle("is-selected", selecionado);
      btn.setAttribute("aria-pressed", String(selecionado));
    }

    voltar() {
      if (this.gerenciadorDeTelas && typeof this.gerenciadorDeTelas.voltarMenu === "function") {
        this.gerenciadorDeTelas.voltarMenu();
      } else if (window.history.length > 1) {
        window.history.back();
      } else {
        this.alerta("Navegação indisponível", "O GerenciadorDeTelas não foi configurado.");
      }
    }

    minimizar() {
      if (this.gerenciadorDeTelas && typeof this.gerenciadorDeTelas.getStage === "function") {
        const stage = this.gerenciadorDeTelas.getStage();
        stage?.setIconified?.(true);
        return;
      }
      const win = document.querySelector(".word-window");
      if (win) {
        win.style.display = win.style.display === "none" ? "" : "none";
      }
    }

    maximizar() {
      if (this.gerenciadorDeTelas && typeof this.gerenciadorDeTelas.getStage === "function") {
        const stage = this.gerenciadorDeTelas.getStage();
        if (stage?.isFullScreen?.()) return;
        stage?.setMaximized?.(!stage.isMaximized?.());
        return;
      }
      const win = document.querySelector(".word-window");
      if (!win) return;
      const maximizado = win.dataset.maximizado === "true";
      if (!maximizado) {
        win.dataset.maximizado = "true";
        win.style.maxWidth = "100vw";
        win.style.maxHeight = "100vh";
        win.style.width = "100vw";
        win.style.height = "100vh";
      } else {
        win.dataset.maximizado = "false";
        win.style.maxWidth = "1250px";
        win.style.maxHeight = "950px";
        win.style.width = "";
        win.style.height = "";
      }
    }

    novo() {
      if (this.editor) {
        this.editor.value = "";
        this.historico = [""];
        this.indiceHistorico = 0;
      }
      this.arquivoAtual = null;
      if (this.statusArquivo) {
        this.statusArquivo.textContent = "Documento1";
      }
      this.atualizarPosicao();
    }

    abrir() {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".txt,text/plain";
      input.addEventListener("change", async () => {
        const arquivo = input.files && input.files[0];
        if (!arquivo) return;
        try {
          const conteudo = await arquivo.text();
          if (this.editor) {
            this.editor.value = conteudo;
            this.historico = [conteudo];
            this.indiceHistorico = 0;
          }
          this.arquivoAtual = arquivo.name;
          if (this.statusArquivo) {
            this.statusArquivo.textContent = arquivo.name;
          }
          this.atualizarPosicao();
        } catch (ex) {
          this.alerta("Erro ao abrir", ex.message || String(ex));
        }
      });
      input.click();
    }

    salvar() {
      if (!this.arquivoAtual) {
        this.salvarComo();
        return;
      }
      try {
        const blob = new Blob([this.textoDocumento()], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = this.arquivoAtual;
        link.click();
        URL.revokeObjectURL(url);
        if (this.statusArquivo) {
          this.statusArquivo.textContent = `${this.arquivoAtual} — salvo`;
        }
      } catch (ex) {
        this.alerta("Erro ao salvar", ex.message || String(ex));
      }
    }

    salvarComo() {
      const nomeInicial = this.arquivoAtual == null ? "Documento1.txt" : this.arquivoAtual;
      const escolhido = window.prompt("Salvar documento como:", nomeInicial);
      if (!escolhido || !escolhido.trim()) return;
      this.arquivoAtual = escolhido.trim();
      this.salvar();
    }

    imprimir() {
      window.print();
    }

    textoDocumento() {
      return (
        "UNIVERSIDADE FEDERAL DE VIÇOSA · CAMPUS FLORESTAL\n" +
        "CIÊNCIA DA COMPUTAÇÃO - BANCO DE DADOS\n" +
        "CCF 313 - PROGRAMAÇÃO ORIENTADA A OBJETOS\nTP1\n\n" +
        "Mateus Henrique Machado Braz - [6594]\n" +
        "Gean Augusto Lino de Oliveira - [6578]\n" +
        "Thomaz Augusto Araújo Silva - [6577]\n" +
        "Jordane Andrade Soares - [5106]\n" +
        "Luiz Henrique Laudares - [6596]\n" +
        "Rafael de Matos Silva - [6575]\nPassur Caio Lélis Alves - [6590]\nFlorestal - MG\n\n" +
        "17 de Novembro de 2026\nRafael de Matos Silva\n" +
        "Gean Augusto Lino de Oliveira\n" +
        "Thomaz Augusto Araújo Silva\nPassur Caio Lélis Alves\n\n" +
        "Mateus Henrique Machado Braz\nJordane Andrade Soares\n" +
        "Luiz Henrique Laudares\n"
      );
    }

    desfazer() {
      if (!this.editor || this.indiceHistorico <= 0) return;
      this.indiceHistorico -= 1;
      this.editor.value = this.historico[this.indiceHistorico];
      this.atualizarPosicao();
    }

    refazer() {
      if (!this.editor || this.indiceHistorico >= this.historico.length - 1) return;
      this.indiceHistorico += 1;
      this.editor.value = this.historico[this.indiceHistorico];
      this.atualizarPosicao();
    }

    async recortar() {
      if (!this.editor) return;
      const inicio = this.editor.selectionStart ?? 0;
      const fim = this.editor.selectionEnd ?? 0;
      if (inicio === fim) return;
      const selecionado = this.editor.value.slice(inicio, fim);
      try {
        await navigator.clipboard?.writeText(selecionado);
      } catch (_) {}
      this.editor.value = this.editor.value.slice(0, inicio) + this.editor.value.slice(fim);
      this.editor.setSelectionRange(inicio, inicio);
      this._onEditorChange();
    }

    async copiar() {
      if (!this.editor) return;
      const inicio = this.editor.selectionStart ?? 0;
      const fim = this.editor.selectionEnd ?? 0;
      const texto = inicio !== fim ? this.editor.value.slice(inicio, fim) : this.editor.value;
      try {
        await navigator.clipboard?.writeText(texto);
      } catch (_) {}
    }

    async colar() {
      if (!this.editor) return;
      try {
        const texto = await navigator.clipboard?.readText();
        if (typeof texto === "string") {
          this.replaceSelection(texto);
        }
      } catch (_) {
        this.editor.focus();
      }
    }

    selecionarTudo() {
      if (!this.editor) return;
      this.editor.focus();
      this.editor.select();
    }

    alternarRegua(inputEl) {
      const mostrar = inputEl && typeof inputEl.checked === "boolean"
        ? inputEl.checked
        : !(this.reguaHorizontal && this.reguaHorizontal.style.display !== "none");

      if (this.reguaHorizontal) {
        this.reguaHorizontal.style.display = mostrar ? "" : "none";
        if (this.reguaHorizontal.parentElement) {
          this.reguaHorizontal.parentElement.style.display = mostrar ? "" : "none";
        }
      }
      if (this.reguaVertical) {
        this.reguaVertical.style.display = mostrar ? "" : "none";
      }
    }

    replaceSelection(texto) {
      if (!this.editor) return;
      const inicio = this.editor.selectionStart ?? this.editor.value.length;
      const fim = this.editor.selectionEnd ?? this.editor.value.length;
      this.editor.value = this.editor.value.slice(0, inicio) + texto + this.editor.value.slice(fim);
      const novaPos = inicio + texto.length;
      this.editor.focus();
      this.editor.setSelectionRange(novaPos, novaPos);
      this._onEditorChange();
    }

    inserirData() {
      const agora = new Date();
      const dd = String(agora.getDate()).padStart(2, "0");
      const mm = String(agora.getMonth() + 1).padStart(2, "0");
      const yyyy = agora.getFullYear();
      const hh = String(agora.getHours()).padStart(2, "0");
      const min = String(agora.getMinutes()).padStart(2, "0");
      this.replaceSelection(`${dd}/${mm}/${yyyy} ${hh}:${min}`);
    }

    aplicarFonte() {
      if (this.modificandoFonte || !this.editor || !this.fonte?.value || !this.tamanho?.value) return;
      const pontos = Number.parseFloat(this.tamanho.value);
      if (Number.isNaN(pontos)) return;

      const family = this.fonte.value;
      const weight = this._estaSelecionado(this.btnNegrito) ? "bold" : "normal";
      const posture = this._estaSelecionado(this.btnItalico) ? "italic" : "normal";
      const sublinhado = this._estaSelecionado(this.btnSublinhado);

      this.editor.style.fontFamily = `'${family}'`;
      this.editor.style.fontSize = `${pontos}pt`;
      this.editor.style.fontWeight = weight;
      this.editor.style.fontStyle = posture;
      this.editor.style.textDecoration = sublinhado ? "underline" : "none";
      this.editor.style.textAlign = this.alinhamentoAtual();
    }

    alinhamentoAtual() {
      if (this._estaSelecionado(this.alinharCentro)) return "center";
      if (this._estaSelecionado(this.alinharDireita)) return "right";
      return "left";
    }

    _alinhar(selecionado) {
      this._definirSelecionado(this.alinharEsquerda, selecionado === this.alinharEsquerda);
      this._definirSelecionado(this.alinharCentro, selecionado === this.alinharCentro);
      this._definirSelecionado(this.alinharDireita, selecionado === this.alinharDireita);
      this.aplicarFonte();
    }

    alinharEsquerda() {
      this._alinhar(this.alinharEsquerda);
    }

    alinharCentro() {
      this._alinhar(this.alinharCentro);
    }

    alinharDireita() {
      this._alinhar(this.alinharDireita);
    }

    inserirMarcador() {
      this.replaceSelection("• ");
    }

    inserirNumeracao() {
      this.replaceSelection("1. ");
    }

    contarPalavras() {
      const textoBase = this.editor ? this.editor.value : "";
      const texto = textoBase.trim();
      const total = texto === "" ? 0 : texto.split(/\s+/).length;
      this.alerta("Contagem de palavras", `Palavras: ${total}\nCaracteres: ${textoBase.length}`);
    }

    indisponivel() {
      this.alerta("Recurso não implementado", "Este recurso é apenas visual nesta versão.");
    }

    ajuda() {
      this.alerta("WordAntigo", "Editor clássico em JavaFX integrado ao menu do projeto.");
    }

    atualizarPosicao() {
      if (!this.editor || !this.statusPosicao) return;
      const pos = this.editor.selectionStart ?? 0;
      const antes = this.editor.value.slice(0, Math.min(pos, this.editor.value.length));
      let linha = 1;
      let ultimaQuebra = -1;
      for (let i = 0; i < antes.length; i++) {
        if (antes[i] === "\n") {
          linha++;
          ultimaQuebra = i;
        }
      }
      this.statusPosicao.textContent = `Lin ${linha}   Col ${pos - ultimaQuebra}`;
    }

    alerta(titulo, mensagem) {
      window.alert(`${titulo}\n\n${mensagem}`);
    }
  }

  window.WordAntigoController = WordAntigoController;

  function iniciarController() {
    if (window.__wordAntigoControllerInstance) return;
    const controller = new WordAntigoController(window.gerenciadorDeTelas || null);
    window.__wordAntigoControllerInstance = controller;
    controller.initialize();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarController);
  } else {
    iniciarController();
  }
})();