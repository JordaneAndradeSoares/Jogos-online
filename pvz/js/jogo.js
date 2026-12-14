(async function () {

    // Carrega as lógicas individuais antes de iniciar o controlador da fase.
    const scriptAtual = document.currentScript;
    const baseJogo = new URL(".", scriptAtual?.src || window.location.href);
    
    // Carrega as telas de encerramento antes de iniciar o jogo.
    window.TelasJogo = window.TelasJogo || {};
    const arquivosTelas = ["vitoria.js", "vitoriaFinal.js", "derrota.js"];
    await Promise.all(arquivosTelas.map((arquivo) => new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = new URL(`telas/${arquivo}`, baseJogo).href;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Não foi possível carregar telas/${arquivo}`));
        document.head.appendChild(script);
    })));

    window.LogicaProfessores = window.LogicaProfessores || {};

    const arquivosLogica = [
        "daniel.js", "thais.js", "philipe.js", "glaucia.js",
        "marcus.js", "fabricio.js", "lucas.js", "nacif.js"
    ];

    await Promise.all(arquivosLogica.map((arquivo) => new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = new URL(`professores/${arquivo}`, baseJogo).href;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Não foi possível carregar professores/${arquivo}`));
        document.head.appendChild(script);
    })));

    const LARGURA_PALCO = 1920;
    const ALTURA_PALCO = 1080;
    const TOTAL_LINHAS = 5;
    const TOTAL_COLUNAS = 9;
    const COLUNA_INICIAL_PROFESSOR = 1;
    const DISTANCIA_ABERTURA_PORTA = 260;
    const CHAVE_PROGRESSO = "pvz_progressao_niveis_v1";

    const SPRITES = {
        cafe: "../images/game/itens/cafe.png",
        cafeGota: "../images/game/itens/cafe-gota.png",
        carrinho: "../images/game/itens/carrinho.png",
        porta: "../images/game/itens/saida.png",
        portaAberta: "../images/game/itens/saida-aberta.png"
    };

    // Mantém uma referência de todos os áudios usados durante a batalha,
    // inclusive sons curtos, para interrompê-los ao exibir vitória ou derrota.
    const audiosDaBatalha = new Set();

    function registrarAudioDaBatalha(audio) {
        if (!audio) return audio;
        audiosDaBatalha.add(audio);
        audio.addEventListener("ended", () => audiosDaBatalha.delete(audio), { once: true });
        return audio;
    }

    function pararTodosSonsDaBatalha() {
        audiosDaBatalha.forEach((audio) => {
            audio.pause();
            try { audio.currentTime = 0; } catch (_) {}
        });
        audiosDaBatalha.clear();
    }

    function tocarSomJogo(caminho, categoria = "efeitos", volumeBase = 1) {
        const audio = registrarAudioDaBatalha(new Audio(caminho));

        if (window.pvzAudioConfig) {
            window.pvzAudioConfig.registrarAudio(audio, categoria, volumeBase);
        }

        audio.play().catch(() => {});
    }

    const CATALOGO_PROFESSORES = window.CATALOGO_PROFESSORES;

    if (!CATALOGO_PROFESSORES) {
        throw new Error("O arquivo professores.js não foi carregado.");
    }

    if (!window.CAFETEIRA_CONFIG || !window.Cafeteira) {
        throw new Error("O arquivo cafeteira.js não foi carregado.");
    }

    CATALOGO_PROFESSORES.cafeteira = window.CAFETEIRA_CONFIG;

    const TEMPOS_RECARGA = {
        cafeteira: 8,
        daniel: 8,
        thais: 8,
        lucas: 8,
        philipe: 8,
        glaucia: 15,
        fabricio: 25,
        marcus: 25,
        nacif: 30
    };

    const CONFIG_FASES = {

        // pode usar o daniel e a cafeteira
        1: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel"],
            onda: ["comum", "comum", "comum", "comum", "comum", "comum"]
        },

        // pode usar a thais + todos os professores da fase anterior
        2: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel", "thais"],
            onda: ["comum", "rapido", "comum", "rapido", "comum", "comum", "rapido"]
        },

        // pode usar o philipe + todos os professores da fase anterior
        3: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel", "thais", "philipe"],
            onda: ["comum", "tanque", "comum", "rapido", "tanque", "comum", "rapido", "comum"]
        },

        // pode usar o nacif + todos os professores da fase anterior
        4: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel", "thais", "philipe", "nacif"],
            onda: ["rapido", "comum", "tanque", "rapido", "comum", "tanque", "rapido", "tanque", "comum"]
        },

        // pode usar o lucas + todos os professores da fase anterior
        5: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel", "thais", "philipe", "nacif", "lucas"],
            onda: ["comum", "rapido", "tanque", "rapido", "tanque", "comum", "rapido", "tanque", "rapido", "tanque"]
        },

        // pode usar o marcus + todos os professores da fase anterior
        6: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel", "thais", "philipe", "nacif", "lucas", "marcus"],
            onda: ["rapido", "tanque", "rapido", "tanque", "comum", "tanque", "rapido", "tanque", "rapido", "tanque", "comum"]
        },

        // pode usar a glaucia + todos os professores da fase anterior
        7: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel", "thais", "philipe", "nacif", "lucas", "marcus", "glaucia"],
            onda: ["tanque", "rapido", "tanque", "rapido", "tanque", "rapido", "tanque", "comum", "tanque", "rapido", "tanque", "rapido"]
        },

        // pode usar o fabricio + todos os professores da fase anterior
        8: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel", "thais", "philipe", "nacif", "lucas", "marcus", "glaucia", "fabricio"],
            onda: ["tanque", "rapido", "tanque", "rapido", "tanque", "tanque", "rapido", "tanque", "rapido", "tanque", "rapido", "tanque", "tanque"]
        }
    };

    const DESBLOQUEIO_POR_PROGRESSO = [
        { fasesMinimas: 0, professor: "daniel" },
        { fasesMinimas: 1, professor: "thais" },
        { fasesMinimas: 2, professor: "philipe" },
        { fasesMinimas: 3, professor: "nacif" },
        { fasesMinimas: 4, professor: "lucas" },
        { fasesMinimas: 5, professor: "marcus" },
        { fasesMinimas: 6, professor: "glaucia" },
        { fasesMinimas: 7, professor: "fabricio" }
    ];

    function obterConfigFase(numeroFase) {
        return CONFIG_FASES[numeroFase] || CONFIG_FASES[8];
    }

    function obterFasesConcluidas() {
        try {
            const raw = JSON.parse(localStorage.getItem(CHAVE_PROGRESSO) || "null");
            if (raw && typeof raw === "object") {
                return Math.max(0, Number(raw.fasesConcluidas) || 0);
            }
        } catch (_) {}
        return 0;
    }

    function obterProfessoresLiberados(permitidosDaFase = []) {
        const concluidas = obterFasesConcluidas();
        const liberadosPorProgresso = DESBLOQUEIO_POR_PROGRESSO
            .filter((item) => concluidas >= item.fasesMinimas)
            .map((item) => item.professor);

        const permitidosSet = new Set(permitidosDaFase);
        const resultado = liberadosPorProgresso.filter((prof) => permitidosSet.has(prof));

        if (permitidosSet.has("cafeteira")) {
            resultado.push("cafeteira");
        }

        if (resultado.length === 0 && permitidosSet.has("daniel")) {
            resultado.push("daniel");
        }

        return resultado;
    }

    function obterNumeroFase() {
        const params = new URLSearchParams(window.location.search);
        const n = Number.parseInt(params.get("fase") || "", 10);

        if (Number.isInteger(n) && n >= 1) return n;

        const sel = Number.parseInt(window.SelecaoNivelController?.faseSelecionada || "", 10);
        return Number.isInteger(sel) && sel >= 1 ? sel : 1;
    }

    function salvarVitoria(numeroFase) {
        let atual = { fasesConcluidas: 0, faseFinalLiberada: false, liberadas: null };
        try {
            const raw = JSON.parse(localStorage.getItem(CHAVE_PROGRESSO) || "null");
            if (raw && typeof raw === "object") {
                atual = {
                    fasesConcluidas: Number(raw.fasesConcluidas) || 0,
                    faseFinalLiberada: Boolean(raw.faseFinalLiberada),
                    liberadas: Array.isArray(raw.liberadas) ? raw.liberadas.map(Number) : null
                };
            }
        } catch (_) {}

        const novasConcluidas = Math.max(atual.fasesConcluidas, numeroFase);
        const proxima = numeroFase + 1;
        const novasLiberadas = Array.isArray(atual.liberadas)
            ? Array.from(new Set([...atual.liberadas, numeroFase, proxima]))
            : null;

        localStorage.setItem(
            CHAVE_PROGRESSO,
            JSON.stringify({
                ...atual,
                fasesConcluidas: novasConcluidas,
                faseFinalLiberada: atual.faseFinalLiberada || numeroFase >= 8,
                liberadas: novasLiberadas
            })
        );
    }

    // construtor
    class FaseController {
        constructor() {
            this.somDerrotaTocado = false;

            this.velocidadesPermitidas = [0.25, 0.75, 1, 2, 4];
            this.velocidadeJogo = 1;
            this.numeroFase = obterNumeroFase();
            this.configFase = obterConfigFase(this.numeroFase);
            this.root = document.getElementById("jogoRoot");
            this.palco = document.getElementById("palcoJogo");
            this.camadaLinhas = document.getElementById("camadaLinhas");
            this.camadaCafes = document.getElementById("camadaCafes");
            this.camadaProfessores = document.getElementById("camadaProfessores");
            this.camadaTiros = document.getElementById("camadaTiros");
            this.indicadorTurno = document.getElementById("indicadorTurno");
            this.indicadorCafe = document.getElementById("indicadorCafe");
            this.btnDemissao = document.getElementById("btnDemissao");
            this.indicadorProgresso = document.getElementById("indicadorProgresso");
            this.overlayFim = document.getElementById("overlayFim");
            this.tituloFim = document.getElementById("tituloFim");
            this.textoFim = document.getElementById("textoFim");

            this.noiteAtiva = false;
            this.cafeRecurso = this.configFase.cafeInicial ?? 50;
            this.totalZumbis = (this.configFase.onda || []).length;
            this.zumbisDerrotados = 0;
            this.zumbisSpawnados = 0;
            this.encerrada = false;
            this.professorSelecionado = null;
            this.modoDemissao = false;

            this.linhas = [];
            this.professoresAtivos = [];
            this.recargasProfessores = new Map();
            this.tirosAtivos = [];
            this.zumbisAtivos = [];
            this._quedasAtivas = [];
            this.timers = [];
            this.ultimoFrame = performance.now();
        }

        iniciar() {
            this._setNoite(false);
            const professoresLiberados = obterProfessoresLiberados(this.configFase.permitidos || []);
            this._renderizarBarraProfessores(professoresLiberados);
            this._atualizarHud();
            this._construirLinhas();
            this._vincularEventos();
            this.setVelocidadeJogo(this.velocidadeJogo);
            this._observarTamanhoTela();
            this._iniciarCicloDiaNoite();
            this._iniciarQuedaCafe();
            this._iniciarOndaZumbis();

            window.addEventListener("resize", () => this._atualizarEscala());
            requestAnimationFrame((t) => this._loop(t));
        }

        _renderizarBarraProfessores(permitidos) {
            const barra = document.getElementById("barraProfessores");
            if (!barra) return;

            barra.innerHTML = "";
            this.professorSelecionado = null;

            for (const chave of permitidos) {
                const cfg = CATALOGO_PROFESSORES[chave];
                if (!cfg) continue;

                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "card-professor";
                btn.dataset.professor = chave;
                btn.dataset.custo = String(cfg.custo);

                const nomesProfessores = {
                    daniel: "Daniel",
                    thais: "Thaís",
                    lucas: "Lucas",
                    marcus: "Marcus",
                    philipe: "Philipe",
                    glaucia: "Gláucia",
                    fabricio: "Fabrício",
                    nacif: "Nacif",
                    cafeteira: "Cafeteira"
                };

                btn.title = nomesProfessores[chave] || chave;

                const img = document.createElement("img");
                img.src = cfg.profile || `../images/game/personagens/profiles/${chave}-profile.png`;
                img.alt = cfg.nome || nomesProfessores[chave] || chave;

                const custoEl = document.createElement("span");
                custoEl.className = "custo-professor";
                custoEl.textContent = String(cfg.custo);

                const coberturaRecarga = document.createElement("div");
                coberturaRecarga.className = "cobertura-recarga";

                const textoRecarga = document.createElement("span");
                textoRecarga.className = "texto-recarga";

                coberturaRecarga.appendChild(textoRecarga);

                btn.appendChild(img);
                btn.appendChild(custoEl);
                btn.appendChild(coberturaRecarga);

                barra.appendChild(btn);
            }

            this._vincularSelecaoProfessores();
        }

        _construirLinhas() {
            if (!this.camadaLinhas) return;
            this.camadaLinhas.innerHTML = "";
            this.linhas = [];

            for (let i = 0; i < TOTAL_LINHAS; i++) {
                const linhaEl = document.createElement("div");
                linhaEl.className = "linha-batalha";
                linhaEl.dataset.linha = String(i);

                const portaEl = document.createElement("img");
                portaEl.className = "porta-sprite";
                portaEl.src = SPRITES.porta;
                portaEl.alt = `Porta da linha ${i + 1}`;

                const linhaObj = {
                    indice: i,
                    el: linhaEl,
                    carrinhoEl: null,
                    portaEl,
                    portaX: 12,
                    portaAberta: false,
                    carrinhoDisponivel: true,
                    carrinhoEmMovimento: false,
                    carrinhoX: 128
                };

                portaEl.onerror = () => {
                    if (linhaObj.portaAberta && portaEl.getAttribute("src") !== SPRITES.porta) {
                        portaEl.src = SPRITES.porta;
                    } else {
                        portaEl.style.display = "none";
                    }
                };

                const carrinhoEl = document.createElement("img");
                carrinhoEl.className = "carrinho-sprite";
                carrinhoEl.src = SPRITES.carrinho;
                carrinhoEl.alt = `Carrinho da linha ${i + 1}`;
                carrinhoEl.onerror = () => {
                    carrinhoEl.style.display = "none";
                };

                linhaEl.addEventListener("click", (event) => {
                    this._tentarPosicionarProfessor(i, event);
                });

                linhaEl.appendChild(portaEl);
                linhaEl.appendChild(carrinhoEl);
                this.camadaLinhas.appendChild(linhaEl);

                linhaObj.carrinhoEl = carrinhoEl;
                this.linhas.push(linhaObj);
            }
        }

        _vincularSelecaoProfessores() {
            const cards = document.querySelectorAll(".card-professor[data-professor]");
            cards.forEach((card) => {
                card.addEventListener("click", () => {
                    const chave = card.dataset.professor;
                    const cfg = CATALOGO_PROFESSORES[chave];
                    
                    if (!cfg) return;
                    if (this.cafeRecurso < cfg.custo) return;
                    if (this.recargasProfessores.has(chave)) return;

                    if (this.professorSelecionado === chave) {
                        this.professorSelecionado = null;
                        card.classList.remove("selecionado");
                        return;
                    }

                    cards.forEach((c) => c.classList.remove("selecionado"));
                                        this.professorSelecionado = chave;
                    card.classList.add("selecionado");
                });
            });
        }

        _obterColunaPorXNoPalco(xNoPalco, esquerdaLinhaLocal, larguraColuna) {
            const idx = Math.floor((xNoPalco - esquerdaLinhaLocal) / larguraColuna);
            return Math.max(0, Math.min(TOTAL_COLUNAS - 1, idx));
        }

        _celulaTemCafeAtivo(linhaIdx, colunaIdx, esquerdaLinhaLocal, larguraColuna, topoLinhaLocal, alturaLinhaLocal) {
            const colMinX = esquerdaLinhaLocal + colunaIdx * larguraColuna;
            const colMaxX = colMinX + larguraColuna;
            const linMinY = topoLinhaLocal + linhaIdx * alturaLinhaLocal;
            const linMaxY = linMinY + alturaLinhaLocal;

            return (this._quedasAtivas || []).some((q) => {
                if (!q.el || !q.el.isConnected || q.coletadoRef?.()) return false;
                const dentroX = q.x >= colMinX - 24 && q.x <= colMaxX + 24;
                const dentroY = q.y >= linMinY - 24 && q.y <= linMaxY + 24;
                return dentroX && dentroY;
            });
        }

        _celulaEstaLivreOuSoComZumbis(linhaIdx, colunaIdx, linha, esquerdaLinhaLocal, larguraColuna, topoLinhaLocal, alturaLinhaLocal) {
            if (colunaIdx === 0) return false;

            if (linha && linha.carrinhoDisponivel && linha.carrinhoEl) {
                const xCarrinho = esquerdaLinhaLocal + 135;
                if (this._obterColunaPorXNoPalco(xCarrinho, esquerdaLinhaLocal, larguraColuna) === colunaIdx) {
                    return false;
                }
            }

            const jaTemProfessor = this.professoresAtivos.some(
                (p) => p.ativo && p.linha === linhaIdx && p.coluna === colunaIdx
            );
            if (jaTemProfessor) return false;

            if (
                this._celulaTemCafeAtivo(
                    linhaIdx,
                    colunaIdx,
                    esquerdaLinhaLocal,
                    larguraColuna,
                    topoLinhaLocal,
                    alturaLinhaLocal
                )
            ) {
                return false;
            }

            return true;
        }

        _tentarPosicionarProfessor(linhaIdx, event) {
            if (this.encerrada || !this.professorSelecionado) return;

            const cfg = CATALOGO_PROFESSORES[this.professorSelecionado];
            const chaveProfessor = this.professorSelecionado;
            const linha = this.linhas[linhaIdx];

            if (!cfg || !linha) return;

            const baseEl = this.camadaProfessores || linha.el;
            const rectBase = baseEl.getBoundingClientRect();
            const rectLinha = linha.el.getBoundingClientRect();

            const escalaBruta = this._obterEscalaAtual();
            const escala = Number.isFinite(escalaBruta) && escalaBruta > 0 ? escalaBruta : 1;

            const esquerdaLinhaLocal = (rectLinha.left - rectBase.left) / escala;
            const larguraLinhaLocal = rectLinha.width / escala;
            const larguraColuna = larguraLinhaLocal > 0 ? larguraLinhaLocal / TOTAL_COLUNAS : (LARGURA_PALCO / TOTAL_COLUNAS);

            const topoLinhaLocal = (rectLinha.top - rectBase.top) / escala;
            const alturaLinhaLocal = rectLinha.height / escala;

            let colunaIdx = COLUNA_INICIAL_PROFESSOR;
            if (event && typeof event.clientX === "number" && rectLinha.width > 0 && larguraColuna > 0) {
                const xRelativoLinha = (event.clientX - rectLinha.left) / escala;
                colunaIdx = Math.floor(xRelativoLinha / larguraColuna);
                colunaIdx = Math.max(0, Math.min(TOTAL_COLUNAS - 1, colunaIdx));
            }

            if (
                !this._celulaEstaLivreOuSoComZumbis(
                    linhaIdx,
                    colunaIdx,
                    linha,
                    esquerdaLinhaLocal,
                    larguraColuna,
                    topoLinhaLocal,
                    alturaLinhaLocal
                )
            ) {
                return;
            }

            if (this.cafeRecurso < cfg.custo) return;

            this.cafeRecurso -= cfg.custo;

            const tempoRecarga = TEMPOS_RECARGA[chaveProfessor] || 8;

            this.recargasProfessores.set(chaveProfessor, {
                restante: tempoRecarga,
                total: tempoRecarga
            });

            this._atualizarVisualRecargas();
            this._atualizarHud();

            const centroX = esquerdaLinhaLocal + larguraColuna * (colunaIdx + 0.5);
            const centroY = topoLinhaLocal + (alturaLinhaLocal > 0 ? alturaLinhaLocal / 2 : 90);

            const el = document.createElement("img");
            el.className = "professor-sprite";
            el.src = cfg.sprites?.[0] || cfg.profile || "";
            el.alt = cfg.nome || chaveProfessor;
            el.style.left = `${centroX}px`;
            el.style.top = `${centroY}px`;
            el.onerror = () => {
                const frames = cfg.sprites || [];
                const proximoValido = frames.find((src) => src !== el.src);
                if (proximoValido && !el.dataset.fallbackAplicado) {
                    el.dataset.fallbackAplicado = "1";
                    el.src = proximoValido;
                }
            };

            baseEl.appendChild(el);

            const hpInicial = cfg.hp || 300;

            const professorCriado = {
                cfg,
                tipo: chaveProfessor,
                linha: linhaIdx,
                coluna: colunaIdx,
                x: centroX,
                y: centroY,
                hp: hpInicial,
                hpMax: hpInicial,
                el,
                tempoAtaque: cfg.cadencia ? cfg.cadencia * 0.6 : 0,
                tempoProducao: 0,
                tirosDados: 0,
                tempoGolpe: 0,
                alvoGolpe: null,
                recargaGolpeRestante: 0,
                tempoAteExplodir: 0,
                danoLaserAcumulado: new Map(),
                lasersVisuais: new Map(),
                tempoFrame: 0,
                frameIdx: 0,
                montagemConcluida: chaveProfessor !== "marcus",
                somMontagem: null,
                ativo: true
            };

            this.professoresAtivos.push(professorCriado);

            // O clique no personagem só demite quando o modo de demissão está ativo.
            el.style.pointerEvents = "auto";
            el.title = "Professor";
            el.addEventListener("click", (evento) => {
                if (!this.modoDemissao) return;
                evento.preventDefault();
                evento.stopPropagation();
                this._demitirProfessor(professorCriado);
            });

            window.LogicaProfessores[chaveProfessor]?.inicializar?.(professorCriado, this);

            if (chaveProfessor !== "cafeteira") {
                tocarSomJogo(
                    `../audio/voicelines/${chaveProfessor}.mp3`,
                    "vozes"
                );
            }

            this.professorSelecionado = null;
            document
                .querySelectorAll(".card-professor")
                .forEach((c) => c.classList.remove("selecionado"));
        }

        _demitirProfessor(prof) {
            if (!this.modoDemissao || !prof || !prof.ativo) return;

            prof.ativo = false;

            window.LogicaProfessores[prof.tipo]?.finalizar?.(prof, this);

            if (prof.somMontagem) {
                prof.somMontagem.pause();
                prof.somMontagem.currentTime = 0;
                prof.somMontagem = null;
            }

            this._removerLaserVisual(prof);
            prof.el?.remove();

            this.professoresAtivos = this.professoresAtivos.filter((item) => item !== prof);

            this.modoDemissao = false;
            if (this.btnDemissao) {
                this.btnDemissao.classList.remove("ativo");
                this.palco?.classList.remove("modo-demissao");
                this.btnDemissao.setAttribute("aria-pressed", "false");
                this.btnDemissao.title = "Demissão";
            }
        }

        _registrarAudioDaBatalha(audio) {
            return registrarAudioDaBatalha(audio);
        }

        _tocarSomJogo(caminho, categoria = "efeitos", volumeBase = 1) {
            tocarSomJogo(caminho, categoria, volumeBase);
        }

        _encontrarProfessorAlvoParaZumbi(zumbi) {
            if (!zumbi || !zumbi.vivo || zumbi.pulando) return null;

            return (
                this.professoresAtivos.find((prof) => {
                    if (!prof.ativo || prof.hp <= 0) return false;
                    const naMesmaLinha = typeof zumbi.ocupaLinha === "function"
                        ? zumbi.ocupaLinha(prof.linha)
                        : zumbi.linha === prof.linha;
                    if (!naMesmaLinha) return false;

                    const distanciaX = zumbi.x - prof.x;
                    return distanciaX <= 75 && distanciaX >= -65;
                }) || null
            );
        }

        _aplicarDanoNoProfessor(prof, dano) {
            if (!prof || !prof.ativo || dano <= 0 || prof.cfg?.imuneDano) return;
            prof.hp = Math.max(0, prof.hp - dano);

            if (prof.hp <= 0) {
                prof.ativo = false;
                prof.el?.remove();
            }
        }

        _colunaDoZumbi(zumbi) {
            const larguraColuna = LARGURA_PALCO / TOTAL_COLUNAS;
            return Math.floor(zumbi.x / larguraColuna);
        }

        _removerLaserVisual(prof) {
            if (!prof?.lasersVisuais) return;
            for (const el of prof.lasersVisuais.values()) el?.remove();
            prof.lasersVisuais.clear();

            if (prof.somLaser) {
                prof.somLaser.pause();
                prof.somLaser.currentTime = 0;
                prof.somLaser = null;
            }
        }

        _obterEscalaAtual() {
            if (!this.palco) return 1;
            const rect = this.palco.getBoundingClientRect();
            return rect.width > 0 ? rect.width / LARGURA_PALCO : 1;
        }

        _criarTiro(professor) {
            const { cfg, linha, x, y, tipo } = professor;
            if (["lucas", "marcus", "nacif", "fabricio"].includes(tipo)) return;

            const el = document.createElement("img");
            el.className = "tiro-sprite";
            el.src = cfg.spriteTiro || SPRITES.cafeGota;
            el.alt = `Tiro de ${cfg.nome || tipo || "professor"}`;
            el.style.left = `${x + 45}px`;
            el.style.top = `${y}px`;
            if (this.camadaTiros) this.camadaTiros.appendChild(el);
            else if (this.linhas[linha]?.el) this.linhas[linha].el.appendChild(el);

            professor.tirosDados = (professor.tirosDados || 0) + 1;
            const tiro = {
                linha, x: x + 45, y,
                velocidade: cfg.velocidadeTiro || 560,
                dano: cfg.dano || 20,
                efeito: null, el, ativo: true
            };

            window.LogicaProfessores[tipo]?.configurarTiro?.(tiro, professor, this);
            this.tirosAtivos.push(tiro);
        }

        _vincularEventos() {
            this.btnDemissao?.addEventListener("click", () => {
                if (this.encerrada) return;

                this.modoDemissao = !this.modoDemissao;
                this.professorSelecionado = null;

                document.querySelectorAll(".card-professor.selecionado").forEach((card) => {
                    card.classList.remove("selecionado");
                });

                this.btnDemissao.classList.toggle("ativo", this.modoDemissao);
                this.palco?.classList.toggle("modo-demissao", this.modoDemissao);
                this.btnDemissao.setAttribute("aria-pressed", String(this.modoDemissao));
                this.btnDemissao.title = this.modoDemissao
                    ? "Demissão ativada: clique em um professor ou cafeteira"
                    : "Demissão";
            });

            document.querySelectorAll(".btn-velocidade[data-velocidade]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    this.setVelocidadeJogo(btn.dataset.velocidade);
                });
            });

            document.addEventListener("jogo:pause-alterado", (ev) => {
                this.ultimoFrame = performance.now();
                if (!ev.detail?.pausado && !this.encerrada) {
                    this._atualizarEscala();
                }
            });

            document.getElementById("btnAlternarCenario")?.addEventListener("click", () => {
                this._setNoite(!this.noiteAtiva);
            });

            // Cada tela administra os eventos dos seus próprios botões.
            window.TelasJogo.vitoria?.vincularEventos?.(this);
            window.TelasJogo.derrota?.vincularEventos?.(this);
            window.TelasJogo.vitoriaFinal?.vincularEventos?.(this);
        }

        _observarTamanhoTela() {
            this._atualizarEscala();

            if (typeof ResizeObserver !== "undefined") {
                if (this._resizeObserver) {
                    this._resizeObserver.disconnect();
                }
                const alvo = this.root || this.palco?.parentElement || document.body;
                this._resizeObserver = new ResizeObserver(() => {
                    this._atualizarEscala();
                });
                this._resizeObserver.observe(alvo);
            }
        }

        _atualizarEscala() {
            if (!this.palco) return;

            const larguraDisponivel = window.innerWidth || document.documentElement.clientWidth || LARGURA_PALCO;
            const alturaDisponivel = window.innerHeight || document.documentElement.clientHeight || ALTURA_PALCO;

            const escala = Math.min(
                larguraDisponivel / LARGURA_PALCO,
                alturaDisponivel / ALTURA_PALCO
            );

            if (Number.isFinite(escala) && escala > 0) {
                this.palco.style.flex = "0 0 auto";
                this.palco.style.transformOrigin = "center center";
                this.palco.style.transform = `scale(${escala})`;
            }
        }

        setVelocidadeJogo(novaVelocidade) {
            const valor = Number(novaVelocidade);
            if (!this.velocidadesPermitidas.includes(valor)) return;

            this.velocidadeJogo = valor;
            this.ultimoFrame = performance.now();

            document.querySelectorAll(".btn-velocidade[data-velocidade]").forEach((btn) => {
                const velBtn = Number(btn.dataset.velocidade);
                const selecionado = velBtn === valor;
                btn.classList.toggle("ativo", selecionado);
                btn.setAttribute("aria-pressed", String(selecionado));
            });
        }

        _setNoite(noite) {
            this.noiteAtiva = Boolean(noite);
            if (!this.palco) return;
            this.palco.classList.toggle("modo-noite", this.noiteAtiva);
            this.palco.classList.toggle("modo-dia", !this.noiteAtiva);
            if (this.indicadorTurno) {
                this.indicadorTurno.textContent = this.noiteAtiva ? "Turno Noite" : "Turno Dia";
            }
        }

        _iniciarCicloDiaNoite() {
            const id = window.setInterval(() => {
                if (this.encerrada || window.jogoPausado) return;
                this._setNoite(!this.noiteAtiva);
            }, 14000);
            this.timers.push(id);
        }

        _iniciarQuedaCafe() {
            const agendarProximo = () => {
                if (this.encerrada) return;
                const fatorVelocidade = Math.max(0.25, this.velocidadeJogo || 1);
                const atrasoBase = 4500 + Math.floor(Math.random() * 4500);
                const atrasoMs = Math.max(250, Math.round(atrasoBase / fatorVelocidade));
                const timerId = window.setTimeout(() => {
                    if (this.encerrada || window.jogoPausado) {
                        agendarProximo();
                        return;
                    }
                    this._spawnarCafeCaindo();
                    agendarProximo();
                }, atrasoMs);
                this.timers.push(timerId);
            };

            agendarProximo();
        }

        _spawnarCafeCaindo() {
            if (!this.camadaCafes) return;

            const btnCafe = document.createElement("button");
            btnCafe.type = "button";
            btnCafe.className = "cafe-item";
            btnCafe.title = "Coletar café (+25)";

            const img = document.createElement("img");
            img.src = SPRITES.cafe;
            img.alt = "Café";
            img.onerror = () => {
                if (!img.dataset.tentouGota) {
                    img.dataset.tentouGota = "1";
                    img.src = SPRITES.cafeGota;
                } else {
                    img.style.display = "none";
                }
            };
            btnCafe.appendChild(img);

            const xInicial = 180 + Math.random() * 1420;
            const yInicial = -90;
            const yLimite = 820 + Math.random() * 80;
            const velocidadeQueda = 155 + Math.random() * 65;

            btnCafe.style.left = `${xInicial}px`;
            btnCafe.style.top = `${yInicial}px`;

            let coletado = false;
            btnCafe.addEventListener("click", () => {
                if (coletado || this.encerrada) return;
                coletado = true;
                this.cafeRecurso += 25;
                this._atualizarHud();
                btnCafe.remove();
            });

            this.camadaCafes.appendChild(btnCafe);

            this._quedasAtivas.push({
                el: btnCafe,
                x: xInicial,
                y: yInicial,
                yLimite,
                velocidade: velocidadeQueda,
                coletadoRef: () => coletado
            });

            const fatorVelocidade = Math.max(0.25, this.velocidadeJogo || 1);
            const duracaoVisivelMs = Math.max(1500, Math.round(9000 / fatorVelocidade));
            const sumirId = window.setTimeout(() => {
                if (!coletado && btnCafe.isConnected) {
                    btnCafe.remove();
                }
            }, duracaoVisivelMs);
            this.timers.push(sumirId);
        }

        _iniciarOndaZumbis() {
            const onda = this.configFase.onda || ["comum"];
            this.totalZumbis = onda.length;

            const spawnarUm = () => {
                if (this.encerrada) return;
                const fatorVelocidade = Math.max(0.25, this.velocidadeJogo || 1);

                if (window.jogoPausado) {
                    const esperaId = window.setTimeout(spawnarUm, Math.max(100, Math.round(400 / fatorVelocidade)));
                    this.timers.push(esperaId);
                    return;
                }

                if (this.zumbisSpawnados >= this.totalZumbis) return;

                const tipoChave = onda[this.zumbisSpawnados] || "comum";
                const linhaIdx = Math.floor(Math.random() * TOTAL_LINHAS);
                this._spawnarZumbi(linhaIdx, tipoChave);
                this.zumbisSpawnados += 1;

                if (this.zumbisSpawnados < this.totalZumbis) {
                    const intervaloMs = Math.max(200, Math.round(2600 / fatorVelocidade));
                    const id = window.setTimeout(spawnarUm, intervaloMs);
                    this.timers.push(id);
                }
            };

            const fatorInicial = Math.max(0.25, this.velocidadeJogo || 1);
            const inicialId = window.setTimeout(spawnarUm, Math.max(150, Math.round(1500 / fatorInicial)));
            this.timers.push(inicialId);
        }

        _spawnarZumbi(linhaIdx, tipoChave = "comum") {
            const linha = this.linhas[linhaIdx];
            const modulo = window.ModuloZumbis;
            if (!linha || !modulo) return;

            const xInicial = LARGURA_PALCO - 130;
            const zumbi = new modulo.ZumbiEntidade(tipoChave, linhaIdx, {
                x: xInicial,
                totalLinhas: TOTAL_LINHAS,
                numeroFase: this.numeroFase
            });

            const el = modulo.criarElementoVisualZumbi(zumbi, () => {
                if (!zumbi.vivo || this.encerrada) return;

                const morreu = zumbi.receberDano(20);
                modulo.atualizarVisualZumbi(zumbi);

                if (morreu) {
                    this._removerZumbi(zumbi, true);
                }
            });

            linha.el.appendChild(el);
            this.zumbisAtivos.push(zumbi);
        }

        _removerZumbi(zumbi, contouDerrota = false) {
            if (!zumbi) return;
            zumbi.vivo = false;
            zumbi.el?.remove();
            this.zumbisAtivos = this.zumbisAtivos.filter((z) => z !== zumbi);

            if (contouDerrota) {
                this.zumbisDerrotados += 1;
                this._atualizarHud();
                this._verificarVitoria();
            }
        }

        _loop(agora) {

            if (this.encerrada) return;

            const dtBruto = Math.min(0.1, Math.max(0, (agora - this.ultimoFrame) / 1000));
            this.ultimoFrame = agora;

            if (!this.encerrada && !window.jogoPausado) {
                const dt = dtBruto * (this.velocidadeJogo || 1);
                this._atualizarQuedasCafe(dt);
                this._atualizarRecargasProfessores(dt);
                this._atualizarProfessores(dt);
                this._atualizarTiros(dt);
                this._atualizarZumbis(dt);
                this._atualizarCarrinhos(dt);
            }

            if (!this.encerrada) {
                requestAnimationFrame((t) => this._loop(t));
            }
        }

        _atualizarQuedasCafe(dt) {
            this._quedasAtivas = (this._quedasAtivas || []).filter((q) => {
                if (!q.el || !q.el.isConnected || q.coletadoRef?.()) return false;
                if (q.velocidade > 0 && q.y < q.yLimite) {
                    q.y = Math.min(q.yLimite, q.y + q.velocidade * dt);
                    q.el.style.top = `${q.y}px`;
                }
                return true;
            });
        }

        _atualizarAnimacaoProfessor(prof, dt, atacando) {
            const frames = prof.cfg?.sprites || [];
            if (!frames.length || !prof.el) return;

            if (!atacando) {
                prof.frameIdx = 0;
                prof.tempoFrame = 0;
                prof.el.src = frames[0];
                return;
            }

            const totalFrames = Math.min(12, frames.length);
            prof.tempoFrame = (prof.tempoFrame || 0) + dt;
            while (prof.tempoFrame >= 0.12) {
                prof.tempoFrame -= 0.12;
                prof.frameIdx = (prof.frameIdx + 1) % totalFrames;
            }
            prof.el.src = frames[prof.frameIdx];
        }

        _atualizarProfessores(dt) {
            this.professoresAtivos = this.professoresAtivos.filter((prof) => {
                if (!prof.ativo || prof.hp <= 0) {
                    window.LogicaProfessores[prof.tipo]?.finalizar?.(prof, this);
                    if (prof.somMontagem) {
                        prof.somMontagem.pause();
                        prof.somMontagem.currentTime = 0;
                        prof.somMontagem = null;
                    }
                    this._removerLaserVisual(prof);
                    prof.el?.remove();
                    return false;
                }

                if (prof.tipo === "cafeteira" && window.Cafeteira?.atualizar) {
                    window.Cafeteira.atualizar(prof, dt, this);
                    return true;
                }

                const logica = window.LogicaProfessores[prof.tipo];
                if (logica?.atualizar) {
                    logica.atualizar(prof, dt, this);
                    return prof.ativo;
                }

                if (prof.cfg?.naoAtaca) {
                    this._atualizarAnimacaoProfessor(prof, dt, false);
                    return true;
                }

                const cadencia = prof.cfg?.cadencia || 1.425;
                prof.tempoAtaque = (prof.tempoAtaque || 0) + dt;
                const haZumbiNaLinha = this.zumbisAtivos.some((z) => {
                    if (!z || !z.vivo) return false;
                    const mesmaLinha = typeof z.ocupaLinha === "function"
                        ? z.ocupaLinha(prof.linha)
                        : z.linha === prof.linha;
                    return mesmaLinha && z.x >= prof.x - 20;
                });

                this._atualizarAnimacaoProfessor(prof, dt, haZumbiNaLinha);
                if (haZumbiNaLinha && prof.tempoAtaque >= cadencia) {
                    prof.tempoAtaque -= cadencia;
                    this._criarTiro(prof);
                }
                return true;
            });
        }

        _atualizarTiros(dt) {
            this.tirosAtivos = this.tirosAtivos.filter((tiro) => {
                if (!tiro.ativo) { tiro.el?.remove(); return false; }
                tiro.x += tiro.velocidade * dt;
                if (tiro.el) tiro.el.style.left = `${tiro.x}px`;
                if (tiro.x > LARGURA_PALCO + 80) { tiro.el?.remove(); return false; }

                const alvo = this.zumbisAtivos.find((z) => {
                    if (!z || !z.vivo) return false;
                    const mesmaLinha = typeof z.ocupaLinha === "function" ? z.ocupaLinha(tiro.linha) : z.linha === tiro.linha;
                    return mesmaLinha && Math.abs(z.x - tiro.x) <= 45;
                });

                if (alvo && window.ModuloZumbis) {
                    const morreu = alvo.receberDano(tiro.dano);
                    if (!morreu && typeof tiro.efeito === "function") tiro.efeito(alvo);
                    window.ModuloZumbis.atualizarVisualZumbi(alvo);
                    tiro.el?.remove();
                    if (morreu) this._removerZumbi(alvo, true);
                    return false;
                }
                return true;
            });
        }

        _atualizarZumbis(dt) {
            const modulo = window.ModuloZumbis;

            for (const zumbi of [...this.zumbisAtivos]) {

                if (!zumbi || !zumbi.vivo || this.encerrada) continue;

                const alvoProf = this._encontrarProfessorAlvoParaZumbi(zumbi);

                // Define se o zumbi está andando ou atacando.
                zumbi.atacando = Boolean(alvoProf);

                // Atualiza movimento, efeitos e animação.
                zumbi.atualizar(dt);

                // Se estiver atacando, aplica dano ao professor.
                if (alvoProf) {
                    zumbi.tempoAtaque = (zumbi.tempoAtaque || 0) + dt;

                    const intervaloAtaque = zumbi.intervaloAtaque || 1;

                    if (zumbi.tempoAtaque >= intervaloAtaque) {
                        zumbi.tempoAtaque -= intervaloAtaque;
                        this._aplicarDanoNoProfessor(alvoProf, zumbi.dano || 20);
                    }
                } else {
                    zumbi.tempoAtaque = 0;
                }

                modulo?.atualizarVisualZumbi?.(zumbi);

                const linha = this.linhas[zumbi.linha];

                // Ativa o carrinho quando o zumbi se aproxima da porta.
                if (linha && zumbi.x <= 300 && linha.carrinhoDisponivel) {
                    this._ativarCarrinhoLinha(zumbi.linha);
                }

                if (
                    linha &&
                    !linha.portaAberta &&
                    zumbi.x <= DISTANCIA_ABERTURA_PORTA
                ) {
                    linha.portaAberta = true;

                    // Som da porta abrindo.
                    tocarSomJogo("../audio/porta-aberta.mp3", "efeitos");

                    if (linha.portaEl) {
                        linha.portaEl.src = SPRITES.portaAberta;
                    }
                }

                if (zumbi.x <= 0 && (!linha || !linha.carrinhoEmMovimento)) {
                    this._encerrarPartida(false);
                    break;
                }
            }
        }

        _ativarCarrinhoLinha(linhaIdx) {
            const linha = this.linhas[linhaIdx];

            if (!linha || !linha.carrinhoDisponivel || linha.carrinhoEmMovimento) return;

            linha.carrinhoDisponivel = false;
            linha.carrinhoEmMovimento = true;

            // Som de ativação do carrinho.
            tocarSomJogo("../audio/carrinho.mp3", "efeitos", 1);

            linha.carrinhoX = 128;

            if (linha.carrinhoEl) {
                linha.carrinhoEl.style.left = `${linha.carrinhoX}px`;
            }
        }

        _atualizarCarrinhos(dt) {
            const VELOCIDADE_CARRINHO = 1000;
            const LARGURA_CARRINHO = 132;
            const LARGURA_ZUMBI = 120;

            for (const linha of this.linhas) {
                if (!linha.carrinhoEmMovimento) continue;

                // Avança o carrinho pela linha.
                linha.carrinhoX += VELOCIDADE_CARRINHO * dt;

                if (linha.carrinhoEl) {
                    linha.carrinhoEl.style.left = `${linha.carrinhoX}px`;
                }

                // Destrói os zumbis atingidos.
                for (const z of [...this.zumbisAtivos]) {
                    if (!z || !z.vivo || z.hp <= 0) continue;

                    const mesmaLinha = typeof z.ocupaLinha === "function"
                        ? z.ocupaLinha(linha.indice)
                        : z.linha === linha.indice;

                    if (!mesmaLinha) continue;

                    const colisao =
                        linha.carrinhoX < z.x + LARGURA_ZUMBI &&
                        linha.carrinhoX + LARGURA_CARRINHO > z.x;

                    if (colisao) {
                        this._removerZumbi(z, true);
                    }
                }

                // Aguarda o carrinho sair completamente da tela.
                const larguraLinha = linha.el.clientWidth || LARGURA_PALCO;
                const fimDaTela = larguraLinha + LARGURA_CARRINHO;

                if (linha.carrinhoX >= fimDaTela) {
                    linha.carrinhoEmMovimento = false;

                    if (linha.carrinhoEl) {
                        linha.carrinhoEl.remove();
                        linha.carrinhoEl = null;
                    }
                }
            }
        }

        _atualizarRecargasProfessores(dt) {
            for (const [chave, recarga] of this.recargasProfessores) {
                recarga.restante -= dt;

                if (recarga.restante <= 0) {
                    this.recargasProfessores.delete(chave);
                }
            }

            this._atualizarVisualRecargas();
        }

        _atualizarVisualRecargas() {
            document.querySelectorAll(".card-professor[data-professor]").forEach((card) => {
                const chave = card.dataset.professor;
                const recarga = this.recargasProfessores.get(chave);

                const cobertura = card.querySelector(".cobertura-recarga");
                const texto = card.querySelector(".texto-recarga");

                if (!cobertura || !texto) return;

                if (!recarga) {
                    cobertura.style.height = "0%";
                    card.classList.remove("em-recarga");
                    texto.textContent = "";
                    return;
                }

                const porcentagem = Math.max(
                    0,
                    Math.min(100, (recarga.restante / recarga.total) * 100)
                );

                cobertura.style.height = `${porcentagem}%`;
                texto.textContent = `${recarga.restante.toFixed(1)}s`;
                card.classList.add("em-recarga");
            });
        }

        _atualizarHud() {
            if (this.indicadorCafe) {
                this.indicadorCafe.textContent = String(this.cafeRecurso);
            }
            if (this.indicadorProgresso) {
                this.indicadorProgresso.textContent = `${this.zumbisDerrotados}/${this.totalZumbis}`;
            }

            const custoAtual = this.professorSelecionado
                ? (CATALOGO_PROFESSORES[this.professorSelecionado]?.custo ?? Infinity)
                : null;

            document.querySelectorAll(".card-professor[data-professor]").forEach((card) => {
                const custo = Number(card.dataset.custo || 0);
                const semRecurso = this.cafeRecurso < custo;
                card.classList.toggle("indisponivel", semRecurso);
                if (custoAtual !== null && this.cafeRecurso < custoAtual && card.dataset.professor === this.professorSelecionado) {
                    this.professorSelecionado = null;
                    card.classList.remove("selecionado");
                }
            });
        }

        _verificarVitoria() {
            if (this.encerrada) return;
            if (
                this.zumbisSpawnados >= this.totalZumbis &&
                this.zumbisDerrotados >= this.totalZumbis &&
                this.zumbisAtivos.length === 0
            ) {
                this._encerrarPartida(true);
            }
        }

        _encerrarPartida(vitoria) {

            if (this.encerrada) return;

            this.encerrada = true;
            this._limparTimers();

            // Interrompe imediatamente tiros, lasers, vozes e sons em loop.
            // O áudio próprio da tela de vitória/derrota pode tocar em seguida.
            pararTodosSonsDaBatalha();
            this.professoresAtivos.forEach((prof) => {
                if (prof.somMontagem) prof.somMontagem = null;
                if (prof.somLaser) prof.somLaser = null;
            });

            // Esconde os botões de ajuste de velocidade.
            document.querySelectorAll(".btn-velocidade[data-velocidade]").forEach((btn) => {
                btn.style.display = "none";
            });

            if (!vitoria && !this.somDerrotaTocado) {
                this.somDerrotaTocado = true;
                tocarSomJogo("../audio/faah.mp3", "efeitos", 1);
            }

            if (vitoria) {
                salvarVitoria(this.numeroFase);

                if (this.numeroFase === 9) {
                    window.TelasJogo.vitoriaFinal.mostrar(this);
                    return;
                }

                window.TelasJogo.vitoria.mostrar(this);
                return;
            }

            window.TelasJogo.derrota.mostrar(this);
        }

        _limparTimers() {
            for (const id of this.timers) {
                window.clearTimeout(id);
                window.clearInterval(id);
            }
            this.timers = [];
        }
    }

    window.FaseController = FaseController;

    const iniciarJogo = () => {
        const palco = document.getElementById("palcoJogo");
        if (!palco) return;
        const controller = new FaseController();
        window.faseController = controller;
        controller.iniciar();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarJogo, { once: true });
    } else {
        iniciarJogo();
    }
})();