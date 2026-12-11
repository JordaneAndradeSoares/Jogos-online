(function () {
    const LARGURA_PALCO = 1920;
    const ALTURA_PALCO = 1080;
    const TOTAL_LINHAS = 5;
    const TOTAL_COLUNAS = 9;
    const COLUNA_INICIAL_PROFESSOR = 1;
    const DISTANCIA_ABERTURA_PORTA = 260;
    const LIMITE_ESQUERDA = 240;
    const CHAVE_PROGRESSO = "pvz_progressao_niveis_v1";

    const SPRITES = {
        cafe: "../images/game/itens/cafe.png",
        cafeGota: "../images/game/itens/cafe-gota.png",
        carrinho: "../images/game/itens/carrinho.png",
        porta: "../images/game/itens/saida.png",
        portaAberta: "../images/game/itens/saida-aberta.png"
    };

    function tocarSomJogo(caminho, categoria = "efeitos", volumeBase = 1) {
        const audio = new Audio(caminho);

        if (window.pvzAudioConfig) {
            audio.volume = window.pvzAudioConfig.calcularVolume(
                categoria,
                volumeBase
            );
        }

        audio.play().catch(() => {});
    }

    function criarSpritesProfessor(pasta, prefixo, total = 12) {
        const lista = [];
        for (let i = 1; i <= total; i++) {
            lista.push(`../images/game/personagens/professores/${pasta}/${prefixo}${i}.png`);
        }
        return lista;
    }

    const CATALOGO_PROFESSORES = {
        daniel: {
            custo: 100,
            hp: 300,
            cadencia: 1.4,
            dano: 20,
            velocidadeTiro: 560,
            profile: "../images/game/personagens/profiles/daniel-profile.png",
            sprites: criarSpritesProfessor("daniel", "daniel", 12),
            spriteTiro: "../images/weapons/daniel.png"
        },
        thais: {
            custo: 125,
            hp: 300,
            cadencia: 1.4,
            dano: 20,
            velocidadeTiro: 560,
            profile: "../images/game/personagens/profiles/thais-profile.png",
            sprites: criarSpritesProfessor("thais", "thais", 12),
            spriteTiro: "../images/weapons/thais.png"
        },
        lucas: {
            custo: 100,
            hp: 400,
            cadencia: 1.5,
            dano: 25,
            velocidadeTiro: 560,
            profile: "../images/game/personagens/profiles/lucas-profile.png",
            sprites: criarSpritesProfessor("lucas", "lucas", 12),
            spriteTiro: "../images/weapons/lucas.png"
        },
        marcus: {
            custo: 150,
            hp: 800,
            cadencia: 1.6,
            dano: 20,
            velocidadeTiro: 540,
            profile: "../images/game/personagens/profiles/marcus-profile.png",
            sprites: criarSpritesProfessor("marcus", "marcus", 12),
            spriteTiro: "../images/weapons/marcus.png"
        },
        philipe: {
            custo: 150,
            hp: 300,
            cadencia: 1.425,
            dano: 20,
            velocidadeTiro: 560,
            profile: "../images/game/personagens/profiles/philipe-profile.png",
            sprites: criarSpritesProfessor("philipe", "philipe", 12),
            spriteTiro: "../images/weapons/philipe.png"
        },
        glaucia: {
            custo: 225,
            hp: 350,
            cadencia: 1.5,
            dano: 45,
            velocidadeTiro: 580,
            profile: "../images/game/personagens/profiles/glaucia-profile.png",
            sprites: criarSpritesProfessor("glaucia", "glaucia", 12),
            spriteTiro: "../images/weapons/glaucia.png"
        },
        fabricio: {
            custo: 300,
            hp: 450,
            cadencia: 1.2,
            dano: 50,
            velocidadeTiro: 620,
            profile: "../images/game/personagens/profiles/fabricio-profile.png",
            sprites: criarSpritesProfessor("fabricio", "fabricio", 12),
            spriteTiro: "../images/weapons/fabricio.png"
        }
    };

    const CONFIG_FASES = {
        1: {
            cafeInicial: 50,
            permitidos: ["daniel", "thais", "lucas", "marcus", "philipe", "glaucia", "fabricio"],
            onda: ["comum", "comum", "comum", "comum", "comum", "comum"]
        },
        2: {
            cafeInicial: 75,
            permitidos: ["daniel", "thais", "lucas", "marcus", "philipe", "glaucia", "fabricio"],
            onda: ["comum", "rapido", "comum", "rapido", "comum", "comum", "rapido"]
        },
        3: {
            cafeInicial: 100,
            permitidos: ["daniel", "thais", "lucas", "marcus", "philipe", "glaucia", "fabricio"],
            onda: ["comum", "tanque", "comum", "rapido", "tanque", "comum", "rapido", "comum"]
        },
        4: {
            cafeInicial: 100,
            permitidos: ["daniel", "thais", "lucas", "marcus", "philipe", "glaucia", "fabricio"],
            onda: ["rapido", "comum", "tanque", "rapido", "comum", "tanque", "rapido", "tanque", "comum"]
        },
        5: {
            cafeInicial: 125,
            permitidos: ["daniel", "thais", "lucas", "marcus", "philipe", "glaucia", "fabricio"],
            onda: ["comum", "rapido", "tanque", "rapido", "tanque", "comum", "rapido", "tanque", "rapido", "tanque"]
        },
        6: {
            cafeInicial: 125,
            permitidos: ["daniel", "thais", "lucas", "marcus", "philipe", "glaucia", "fabricio"],
            onda: ["rapido", "tanque", "rapido", "tanque", "comum", "tanque", "rapido", "tanque", "rapido", "tanque", "comum"]
        },
        7: {
            cafeInicial: 150,
            permitidos: ["daniel", "thais", "lucas", "marcus", "philipe", "glaucia", "fabricio"],
            onda: ["tanque", "rapido", "tanque", "rapido", "tanque", "rapido", "tanque", "comum", "tanque", "rapido", "tanque", "rapido"]
        },
        8: {
            cafeInicial: 150,
            permitidos: ["daniel", "thais", "lucas", "marcus", "philipe", "glaucia", "fabricio"],
            onda: ["tanque", "rapido", "tanque", "rapido", "tanque", "tanque", "rapido", "tanque", "rapido", "tanque", "rapido", "tanque", "tanque"]
        }
    };

    const DESBLOQUEIO_POR_PROGRESSO = [
        { fasesMinimas: 0, professor: "daniel" },
        { fasesMinimas: 1, professor: "thais" },
        { fasesMinimas: 2, professor: "lucas" },
        { fasesMinimas: 3, professor: "marcus" },
        { fasesMinimas: 4, professor: "philipe" },
        { fasesMinimas: 5, professor: "glaucia" },
        { fasesMinimas: 6, professor: "fabricio" }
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
                liberadas: novasLiberadas
            })
        );
    }

    class FaseController {
        constructor() {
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

            this.linhas = [];
            this.professoresAtivos = [];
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
            this._atualizarEscala();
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
                    fabricio: "Fabrício"
                };

                btn.title = nomesProfessores[chave] || chave;

                const img = document.createElement("img");
                img.src = cfg.profile || `../images/game/personagens/profiles/${chave}-profile.png`;
                img.alt = cfg.nome;

                const custoEl = document.createElement("span");
                custoEl.className = "custo-professor";
                custoEl.textContent = String(cfg.custo);

                btn.appendChild(img);
                btn.appendChild(custoEl);
                barra.appendChild(btn);
            }

            this._vincularSelecaoProfessores();
        }

        _atualizarEscala() {
            if (!this.root || !this.palco) return;
            const larguraDisponivel = Math.min(
                this.root.clientWidth || window.innerWidth,
                window.innerWidth
            );
            const alturaDisponivel = Math.min(
                this.root.clientHeight || window.innerHeight,
                window.innerHeight
            );
            const escala = Math.min(
                larguraDisponivel / LARGURA_PALCO,
                alturaDisponivel / ALTURA_PALCO
            );
            if (Number.isFinite(escala) && escala > 0) {
                this.palco.style.transformOrigin = "center center";
                this.palco.style.transform = `scale(${escala})`;
            }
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
            this._atualizarHud();

            const centroX = esquerdaLinhaLocal + larguraColuna * (colunaIdx + 0.5);
            const centroY = topoLinhaLocal + (alturaLinhaLocal > 0 ? alturaLinhaLocal / 2 : 90);

            const el = document.createElement("img");
            el.className = "professor-sprite";
            el.src = cfg.sprites[0] || "";
            el.alt = cfg.nome;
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

            this.professoresAtivos.push({
                cfg,
                linha: linhaIdx,
                coluna: colunaIdx,
                x: centroX,
                y: centroY,
                hp: hpInicial,
                hpMax: hpInicial,
                el,
                tempoAtaque: cfg.cadencia * 0.6,
                tempoFrame: 0,
                frameIdx: 0,
                ativo: true
            });

            tocarSomJogo(
                `../audio/voicelines/${chaveProfessor}.mp3`,
                "vozes"
            );

            this.professorSelecionado = null;
            document
                .querySelectorAll(".card-professor")
                .forEach((c) => c.classList.remove("selecionado"));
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
            if (!prof || !prof.ativo || dano <= 0) return;
            prof.hp = Math.max(0, prof.hp - dano);

            if (prof.hp <= 0) {
                prof.ativo = false;
                prof.el?.remove();
            }
        }

        _obterEscalaAtual() {
            if (!this.palco) return 1;
            const rect = this.palco.getBoundingClientRect();
            return rect.width > 0 ? rect.width / LARGURA_PALCO : 1;
        }

        _criarTiro(professor) {
            const { cfg, linha, x, y } = professor;
            const el = document.createElement("img");
            el.className = "tiro-sprite";
            el.src = cfg.spriteTiro || SPRITES.cafeGota;
            el.alt = `Tiro de ${cfg.nome}`;
            el.style.left = `${x + 45}px`;
            el.style.top = `${y}px`;

            if (this.camadaTiros) {
                this.camadaTiros.appendChild(el);
            } else if (this.linhas[linha]?.el) {
                this.linhas[linha].el.appendChild(el);
            }

            this.tirosAtivos.push({
                linha,
                x: x + 45,
                y,
                velocidade: cfg.velocidadeTiro || 560,
                dano: cfg.dano || 20,
                el,
                ativo: true
            });

            const sonsAtaque = {
                daniel: "tiro3.mp3",
                philipe: "tiro2.mp3",
                thais: "tiro1.mp3",
                lucas: "pancasa.mp3",
                marcus: "lego.mp3",
                fabricio: "lase.mp3",
                glaucia: "fogo.mp3"
            };

            const nomeProfessor = Object.keys(CATALOGO_PROFESSORES).find(chave => CATALOGO_PROFESSORES[chave] === professor.cfg);
            const somAtaque = sonsAtaque[nomeProfessor];

            if (somAtaque) {
                tocarSomJogo(
                    `../audio/tiros/${somAtaque}`,
                    "efeitos",
                    0.55
                );
            }
        }

        _vincularEventos() {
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

            document.getElementById("btnVoltarFases")?.addEventListener("click", () => {
                this._limparTimers();
                window.location.assign("./Fases.html");
            });

            document.getElementById("btnContinuarFases")?.addEventListener("click", () => {
                this._limparTimers();
                window.location.assign("./Fases.html");
            });

            document.getElementById("btnJogarNovamente")?.addEventListener("click", () => {
                this._limparTimers();
                window.location.assign(`./Jogo.html?fase=${this.numeroFase}`);
            });

            document.getElementById("btnProximaFase")?.addEventListener("click", () => {
                this._limparTimers();
                const proxima = this.numeroFase + 1;
                window.location.assign(`./Jogo.html?fase=${proxima}`);
            });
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

            const container = this.root || this.palco.parentElement || document.documentElement;
            const larguraDisponivel = container.clientWidth || window.innerWidth || LARGURA_PALCO;
            const alturaDisponivel = container.clientHeight || window.innerHeight || ALTURA_PALCO;

            const escala = Math.min(
                larguraDisponivel / LARGURA_PALCO,
                alturaDisponivel / ALTURA_PALCO
            )

            if (Number.isFinite(escala) && escala > 0) {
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

        _removerZumbi(zumbi, contouDerrota) {
            if (!zumbi) return;
            const jaEstavaMorto = !zumbi.vivo || zumbi.hp <= 0;
            zumbi.vivo = false;
            zumbi.hp = 0;

            if (zumbi.el) {
                zumbi.el.remove();
            }
            if (zumbi.imgEl) {
                zumbi.imgEl.remove();
            }
            zumbi.el = null;
            zumbi.imgEl = null;

            this.zumbisAtivos = this.zumbisAtivos.filter((item) => item !== zumbi && item.vivo);

            if (contouDerrota && jaEstavaMorto) {
                this.zumbisDerrotados += 1;
                this._atualizarHud();
                this._checarVitoria();
            }
        }

        _ativarCarrinhoLinha(linhaIdx) {
            const linha = this.linhas[linhaIdx];

            if (!linha || !linha.carrinhoDisponivel) return;

            linha.carrinhoDisponivel = false;
            linha.carrinhoEmMovimento = true;
            linha.carrinhoX = 128;

            if (linha.carrinhoEl) {
                linha.carrinhoEl.style.left = `${linha.carrinhoX}px`;
                linha.carrinhoEl.style.opacity = "1";
                linha.carrinhoEl.style.transform = "translateY(-50%)";
            }
        }

        _atualizarCarrinhos(dt) {
            for (const linha of this.linhas) {
                if (!linha.carrinhoEmMovimento) continue;

                // Velocidade do carrinho.
                linha.carrinhoX += 1000 * dt;

                if (linha.carrinhoEl) {
                    linha.carrinhoEl.style.left = `${linha.carrinhoX}px`;
                }

                // Verifica colisão individual com cada zumbi.
                for (const z of [...this.zumbisAtivos]) {
                    if (!z || !z.vivo || z.linha !== linha.indice) continue;

                    const larguraCarrinho = 132;
                    const larguraZumbi = 120;

                    const colisao =
                        linha.carrinhoX < z.x + larguraZumbi &&
                        linha.carrinhoX + larguraCarrinho > z.x;

                    if (colisao) {
                        this._removerZumbi(z, true);
                    }
                }

                // Remove o carrinho quando chegar ao final da linha.
                if (linha.carrinhoX > LARGURA_PALCO) {
                    linha.carrinhoEmMovimento = false;

                    if (linha.carrinhoEl) {
                        linha.carrinhoEl.remove();
                        linha.carrinhoEl = null;
                    }
                }
            }
        }

        _loop(agora) {
            const dtBruto = (agora - this.ultimoFrame) / 1000;
            const dtBase = Math.min(0.05, Math.max(0, dtBruto));

            this.ultimoFrame = agora;

            if (window.jogoPausado) {
                requestAnimationFrame((t) => this._loop(t));
                return;
            }

            const dt = dtBase * this.velocidadeJogo;

            if (!this.encerrada) {
                for (const q of this._quedasAtivas) {
                    if (!q.el.isConnected || q.coletadoRef()) continue;
                    if (q.y < q.yLimite) {
                        q.y = Math.min(q.yLimite, q.y + q.velocidade * dt);
                        q.el.style.top = `${q.y}px`;
                    }
                }

                for (const prof of [...this.professoresAtivos]) {
                    if (!prof.ativo || prof.hp <= 0) continue;

                    const cfg = prof.cfg || {};
                    const frames = cfg.sprites || [];
                    if (frames.length > 0 && prof.el) {
                        prof.tempoFrame += dt;
                        const duracaoFrame = 0.12;
                        if (prof.tempoFrame >= duracaoFrame) {
                            prof.tempoFrame %= duracaoFrame;
                            prof.frameIdx = (prof.frameIdx + 1) % frames.length;
                            prof.el.src = frames[prof.frameIdx];
                        }
                    }

                    const haZumbiNaLinha = this.zumbisAtivos.some((z) => {
                        if (!z || !z.vivo || z.hp <= 0) return false;
                        const mesmaLinha = typeof z.ocupaLinha === "function"
                            ? z.ocupaLinha(prof.linha)
                            : z.linha === prof.linha;
                        return mesmaLinha && z.x >= prof.x - 20;
                    });

                    const cadencia = cfg.cadencia || 1.5;
                    prof.tempoAtaque += dt;
                    if (haZumbiNaLinha && prof.tempoAtaque >= cadencia) {
                        prof.tempoAtaque = 0;
                        this._criarTiro(prof);
                    }
                }

                for (const tiro of [...this.tirosAtivos]) {
                    if (!tiro.ativo) continue;
                    tiro.x += tiro.velocidade * dt;
                    if (tiro.el) {
                        tiro.el.style.left = `${tiro.x}px`;
                    }

                    if (tiro.x > LARGURA_PALCO + 120) {
                        tiro.ativo = false;
                        tiro.el?.remove();
                        continue;
                    }

                    const zumbiAtingido = this.zumbisAtivos.find((z) => {
                        if (!z || !z.vivo || z.hp <= 0) return false;
                        const mesmaLinha = typeof z.ocupaLinha === "function"
                            ? z.ocupaLinha(tiro.linha)
                            : z.linha === tiro.linha;
                        if (!mesmaLinha) return false;

                        const dx = Math.abs((z.x + 55) - tiro.x);
                        return dx <= 70;
                    });

                    if (zumbiAtingido) {
                        tiro.ativo = false;
                        tiro.el?.remove();

                        const modulo = window.ModuloZumbis;
                        const morreu = typeof zumbiAtingido.receberDano === "function"
                            ? zumbiAtingido.receberDano(tiro.dano)
                            : ((zumbiAtingido.hp -= tiro.dano) <= 0);

                        if (modulo && typeof modulo.atualizarVisualZumbi === "function") {
                            modulo.atualizarVisualZumbi(zumbiAtingido);
                        }

                        if (morreu) {
                            this._removerZumbi(zumbiAtingido, true);
                        }
                    }
                }
                
                this.tirosAtivos = this.tirosAtivos.filter((t) => t.ativo);

                this._atualizarCarrinhos(dt);

                const moduloZumbis = window.ModuloZumbis;

                for (const z of [...this.zumbisAtivos]) {

                    if (!z || !z.vivo || z.hp <= 0) continue;

                    if (z.chave === "trote" && !z.pulando && !z.jaPulouProfessor && typeof z.podeIniciarPuloEmProfessor === "function") {
                        const profNaFrente = this.professoresAtivos.find(
                            (p) =>
                                p &&
                                p.ativo &&
                                (typeof z.ocupaLinha === "function" ? z.ocupaLinha(p.linha) : p.linha === z.linha) &&
                                z.podeIniciarPuloEmProfessor(p)
                        );
                        if (profNaFrente) {
                            z.iniciarPulo(profNaFrente);
                        }
                    }

                    const profAlvo = z.pulando ? null : this._encontrarProfessorAlvoParaZumbi(z);
                    z.atacando = Boolean(!z.pulando && profAlvo && !z.estaParalisado() && !z.estaSendoEmpurrado());

                    if (typeof z.atualizar === "function") {
                        z.atualizar(dt);
                    } else if (typeof z.x === "number") {
                        const vel = typeof z.getVelocidadeEfetiva === "function"
                            ? z.getVelocidadeEfetiva()
                            : (z.velocidade || 35);
                        z.x -= vel * dt;
                    }

                    if (moduloZumbis && typeof moduloZumbis.atualizarVisualZumbi === "function") {
                        moduloZumbis.atualizarVisualZumbi(z);
                    }

                    const linha = this.linhas[z.linha];
                    if (linha && !linha.portaAberta && typeof z.x === "number") {
                        const distanciaPorta = Math.abs(z.x - (linha.portaX ?? 12));
                        if (distanciaPorta <= DISTANCIA_ABERTURA_PORTA) {
                            linha.portaAberta = true;
                            if (linha.portaEl && SPRITES.portaAberta) {
                                linha.portaEl.src = SPRITES.portaAberta;
                            }
                        }
                    }

                    if (typeof z.x === "number" && z.x <= LIMITE_ESQUERDA) {
                        if (linha && linha.carrinhoDisponivel) {
                            this._ativarCarrinhoLinha(z.linha);
                        } else {
                            this._finalizarPartida(false, "Um zumbi invadiu o campus!");
                            break;
                        }
                    }
                }
            }

            requestAnimationFrame((t) => this._loop(t));
        }

        _atualizarHud() {
            if (this.indicadorCafe) {
                this.indicadorCafe.textContent = String(this.cafeRecurso);
            }
            if (this.indicadorProgresso) {
                this.indicadorProgresso.textContent = `${this.zumbisDerrotados}/${this.totalZumbis}`;
            }
        }

        _checarVitoria() {
            if (this.encerrada) return;
            const todosSpawnaram = this.zumbisSpawnados >= this.totalZumbis;
            const nenhumZumbiVivo = this.zumbisAtivos.every((z) => !z || !z.vivo || z.hp <= 0);

            if (todosSpawnaram && nenhumZumbiVivo && this.zumbisDerrotados >= this.totalZumbis) {
                salvarVitoria(this.numeroFase);
                this._finalizarPartida(true, "BUILD SUCCESS :)");
            }
        }

        _finalizarPartida(vitoria, mensagem) {
            if (this.encerrada) return;
            this.encerrada = true;
            this._limparTimers();

            const ultimaFasePadrao = Object.keys(CONFIG_FASES).length;
            const btnProxima = document.getElementById("btnProximaFase");
            if (btnProxima) {
                btnProxima.hidden = !vitoria || this.numeroFase >= ultimaFasePadrao;
            }

            if (this.tituloFim) {
                this.tituloFim.textContent = vitoria ? "BUILD SUCCESS :)" : "BUILD FAILED :(";
            }
            if (this.textoFim) {
                this.textoFim.textContent = mensagem;
            }
            if (this.overlayFim) {
                this.overlayFim.hidden = false;
            }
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

    // Inicia o controlador quando a tela do nível estiver carregada.
    function iniciarFase() {
        if (window.faseController) return;
        const controller = new FaseController();
        window.faseController = controller;
        controller.iniciar();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarFase, { once: true });
    } else {
        iniciarFase();
    }
})();