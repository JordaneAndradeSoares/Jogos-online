(function () {
    const TOTAL_LINHAS_PADRAO = 5;
    const VELOCIDADE_PADRAO_CASAS = 0.14;
    const LARGURA_CASA_PADRAO = 160;
    const VELOCIDADE_PADRAO_PX = VELOCIDADE_PADRAO_CASAS * LARGURA_CASA_PADRAO; // ~22.4 px/s
    const DANO_PADRAO = 100;
    const DANO_HITKILL = 100000;
    const INTERVALO_ATAQUE_PADRAO = 1.0;
    const VELOCIDADE_EMPURRAO = 4.0 * LARGURA_CASA_PADRAO;

    const PASTA_ZUMBIS = "../images/game/personagens/zumbis";

    const SPRITES_TROTE_EXPLICITOS = {
        correr: [
            "../images/game/personagens/zumbis/trote/correr/correr_01.png",
            "../images/game/personagens/zumbis/trote/correr/correr_02.png",
            "../images/game/personagens/zumbis/trote/correr/correr_03.png",
            "../images/game/personagens/zumbis/trote/correr/correr_04.png",
            "../images/game/personagens/zumbis/trote/correr/correr_05.png",
            "../images/game/personagens/zumbis/trote/correr/correr_06.png",
            "../images/game/personagens/zumbis/trote/correr/correr_07.png",
            "../images/game/personagens/zumbis/trote/correr/correr_08.png",
            "../images/game/personagens/zumbis/trote/correr/correr_09.png",
            "../images/game/personagens/zumbis/trote/correr/correr_10.png",
            "../images/game/personagens/zumbis/trote/correr/correr_11.png",
            "../images/game/personagens/zumbis/trote/correr/correr_12.png"
        ],
        bater: [
            "../images/game/personagens/zumbis/trote/bater/bater_01.png",
            "../images/game/personagens/zumbis/trote/bater/bater_02.png",
            "../images/game/personagens/zumbis/trote/bater/bater_03.png",
            "../images/game/personagens/zumbis/trote/bater/bater_04.png",
            "../images/game/personagens/zumbis/trote/bater/bater_05.png",
            "../images/game/personagens/zumbis/trote/bater/bater_06.png",
            "../images/game/personagens/zumbis/trote/bater/bater_07.png",
            "../images/game/personagens/zumbis/trote/bater/bater_08.png",
            "../images/game/personagens/zumbis/trote/bater/bater_09.png",
            "../images/game/personagens/zumbis/trote/bater/bater_10.png",
            "../images/game/personagens/zumbis/trote/bater/bater_11.png",
            "../images/game/personagens/zumbis/trote/bater/bater_12.png"
        ],
        pulo: [
            "../images/game/personagens/zumbis/trote/pulo/pulo_01.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_02.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_03.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_04.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_05.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_06.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_07.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_08.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_09.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_10.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_11.png",
            "../images/game/personagens/zumbis/trote/pulo/pulo_12.png"
        ]
    };

    function criarSpritesEstadoZumbi(pasta, estado, prefixo, total = 12) {
        const lista = [];
        for (let i = 1; i <= total; i++) {
            const num = String(i).padStart(2, "0");
            lista.push(`${PASTA_ZUMBIS}/${pasta}/${estado}/${prefixo}_${num}.png`);
        }
        return lista;
    }

    function criarConfigSpritesZumbi(pasta, totalAndar = 12, totalBater = 12) {
        return {
            andar: criarSpritesEstadoZumbi(pasta, "andar", "andar", totalAndar),
            bater: criarSpritesEstadoZumbi(pasta, "bater", "bater", totalBater)
        };
    }

    const CATALOGO_ZUMBIS = {
        calouro: {
            chave: "calouro",
            nome: "Calouro",
            hp: 200,
            velocidadeBase: VELOCIDADE_PADRAO_PX,
            incrementoPorFase: 8,
            dano: DANO_PADRAO,
            intervaloAtaque: INTERVALO_ATAQUE_PADRAO,
            tamanhoEmLinhas: 1,
            fatorDeEfeitos: 1.0,
            imunidades: {
                lentidao: false,
                queimadura: false,
                paralisia: false,
                empurrao: false
            },
            sprites: criarConfigSpritesZumbi("calouro", 12, 12),
            visual: {
                corBase: "#4f6d4a",
                borda: "#1e2b1c",
                acessorio: null,
                estagioVisual: "normal"
            }
        },
        calouro_protegido: {
            chave: "calouro_protegido",
            nome: "Calouro Protegido",
            hp: 650,
            velocidadeBase: VELOCIDADE_PADRAO_PX,
            incrementoPorFase: 8,
            dano: DANO_PADRAO,
            intervaloAtaque: INTERVALO_ATAQUE_PADRAO,
            tamanhoEmLinhas: 1,
            fatorDeEfeitos: 1.0,
            imunidades: {
                lentidao: false,
                queimadura: false,
                paralisia: false,
                empurrao: false
            },
            sprites: criarConfigSpritesZumbi("calouroProtegido", 12, 12),
            visual: {
                corBase: "#5a7852",
                borda: "#263622",
                acessorio: "cone",
                estagioVisual: "cone-intacto"
            }
        },
        calouro_blindado: {
            chave: "calouro_blindado",
            nome: "Calouro Blindado",
            hp: 1370,
            velocidadeBase: VELOCIDADE_PADRAO_PX,
            incrementoPorFase: 8,
            dano: DANO_PADRAO,
            intervaloAtaque: INTERVALO_ATAQUE_PADRAO,
            tamanhoEmLinhas: 1,
            fatorDeEfeitos: 1.0,
            imunidades: {
                lentidao: false,
                queimadura: false,
                paralisia: false,
                empurrao: false
            },
            sprites: criarConfigSpritesZumbi("calouroBlindado", 12, 12),
            visual: {
                corBase: "#61737c",
                borda: "#222b30",
                acessorio: "balde",
                estagioVisual: "balde-intacto"
            }
        },
        trote: {
            chave: "trote",
            nome: "Trote",
            hp: 400,
            velocidadeBase: VELOCIDADE_PADRAO_PX * 2.5,
            incrementoPorFase: 10,
            dano: DANO_PADRAO,
            intervaloAtaque: INTERVALO_ATAQUE_PADRAO,
            tamanhoEmLinhas: 1,
            fatorDeEfeitos: 1.0,
            imunidades: {
                lentidao: false,
                queimadura: false,
                paralisia: false,
                empurrao: false
            },
            pulo: {
                distanciaAvanco: 220,
                duracao: 0.65,
                cooldown: 1.2,
                alturaSaltoPx: 48,
                multiplicadorVelocidade: 2.6
            },
            sprites: {
                correr: SPRITES_TROTE_EXPLICITOS.correr,
                andar: SPRITES_TROTE_EXPLICITOS.correr,
                bater: SPRITES_TROTE_EXPLICITOS.bater,
                pulo: SPRITES_TROTE_EXPLICITOS.pulo
            },
            visual: {
                corBase: "#7a5230",
                borda: "#331e0d",
                acessorio: "faixa-trote",
                estagioVisual: "rapido"
            }
        },
        vibe_coder: {
            chave: "vibe_coder",
            nome: "Vibe Coder",
            hp: 200,
            velocidadeBase: VELOCIDADE_PADRAO_PX * 1.45,
            incrementoPorFase: 8,
            dano: DANO_PADRAO,
            intervaloAtaque: INTERVALO_ATAQUE_PADRAO,
            tamanhoEmLinhas: 1,
            fatorDeEfeitos: 1.0,
            imunidades: {
                lentidao: false,
                queimadura: false,
                paralisia: false,
                empurrao: false
            },
            sprites: criarConfigSpritesZumbi("vibeCoder", 12, 12),
            visual: {
                corBase: "#5c4b7d",
                borda: "#261d38",
                acessorio: "fone-hoodie",
                estagioVisual: "rapido"
            }
        },
        viciado: {
            chave: "viciado",
            nome: "Viciado",
            hp: 550,
            vidaCorpo: 300,
            vidaTelefone: 250,
            velocidadeBase: VELOCIDADE_PADRAO_PX,
            incrementoPorFase: 9,
            dano: DANO_PADRAO,
            intervaloAtaque: INTERVALO_ATAQUE_PADRAO,
            intervaloEstressado: 0.5,
            multiplicadorEstressado: 2.2,
            tamanhoEmLinhas: 1,
            fatorDeEfeitos: 1.0,
            imunidades: {
                lentidao: false,
                queimadura: false,
                paralisia: false,
                empurrao: false
            },
            sprites: {
                andar: criarSpritesEstadoZumbi("viciado", "andar_celular", "andar_celular", 12),
                bater: criarSpritesEstadoZumbi("viciado", "bater_fase2", "bater_fase2", 12),
                correr: criarSpritesEstadoZumbi("viciado", "correr", "correr", 12)
            },
            visual: {
                corBase: "#466878",
                borda: "#1b2c33",
                acessorio: "telefone",
                estagioVisual: "com-telefone"
            }
        },
        formando: {
            chave: "formando",
            nome: "Formando",
            hp: 5000,
            velocidadeBase: VELOCIDADE_PADRAO_PX,
            incrementoPorFase: 5,
            dano: 2000,
            intervaloAtaque: INTERVALO_ATAQUE_PADRAO,
            tamanhoEmLinhas: 1,
            fatorDeEfeitos: 0.45,
            imunidades: {
                lentidao: false,
                queimadura: false,
                paralisia: false,
                empurrao: false
            },
            sprites: criarConfigSpritesZumbi("formando", 12, 12),
            visual: {
                corBase: "#3d4f63",
                borda: "#161f29",
                acessorio: "beca-capelo",
                estagioVisual: "tanque"
            }
        },
        doutorando: {
            chave: "doutorando",
            nome: "Doutorando",
            hp: 22000,
            velocidadeBase: 0.10 * LARGURA_CASA_PADRAO,
            incrementoPorFase: 2,
            dano: DANO_HITKILL,
            intervaloAtaque: INTERVALO_ATAQUE_PADRAO,
            tamanhoEmLinhas: 3,
            fatorDeEfeitos: 1.0,
            imunidades: {
                lentidao: true,
                queimadura: true,
                paralisia: true,
                empurrao: true
            },
            trocaLinha: {
                minEspera: 6.0,
                maxEspera: 10.0,
                duracaoAviso: 1.0,
                duracaoDeslize: 1.5
            },
            sprites: criarConfigSpritesZumbi("doutorando", 12, 12),
            visual: {
                corBase: "#4a1c24",
                borda: "#1f090d",
                acessorio: "toga-doutor",
                estagioVisual: "chefe"
            }
        }
    };

    const ALIASES_ZUMBI = {
        comum: "calouro",
        rapido: "trote",
        tanque: "formando",
        protegido: "calouro_protegido",
        blindado: "calouro_blindado",
        vibecoder: "vibe_coder",
        viciado: "viciado",
        doutorando: "doutorando"
    };

    function resolverChaveZumbi(tipoOuChave) {
        if (!tipoOuChave) return "calouro";
        if (CATALOGO_ZUMBIS[tipoOuChave]) return tipoOuChave;
        return ALIASES_ZUMBI[tipoOuChave] || "calouro";
    }

    function centrarLinha(linha, tamanhoEmLinhas, totalLinhas) {
        const margem = Math.floor((tamanhoEmLinhas - 1) / 2);
        const maxCentro = Math.max(margem, totalLinhas - 1 - margem);
        return Math.max(margem, Math.min(linha, maxCentro));
    }

    class ZumbiEntidade {
        constructor(tipoOuChave, linha, opcoes = {}) {
            const chave = resolverChaveZumbi(tipoOuChave);
            const cfg = CATALOGO_ZUMBIS[chave] || CATALOGO_ZUMBIS.calouro;

            this.chave = chave;
            this.cfg = cfg;
            this.nome = cfg.nome;
            this.totalLinhas = Math.max(1, Number(opcoes.totalLinhas) || TOTAL_LINHAS_PADRAO);
            this.tamanhoEmLinhas = cfg.tamanhoEmLinhas || 1;

            const linhaInicial = this.tamanhoEmLinhas > 1
                ? centrarLinha(linha, this.tamanhoEmLinhas, this.totalLinhas)
                : Math.max(0, Math.min(this.totalLinhas - 1, linha));

            this.linha = linhaInicial;
            this.linhaVisual = linhaInicial;
            this.x = Number.isFinite(opcoes.x) ? opcoes.x : 0;
            this.hp = Number.isFinite(opcoes.hp) ? opcoes.hp : cfg.hp;
            this.hpMax = this.hp;

            const numeroFase = Math.max(1, Number(opcoes.numeroFase) || 1);
            this.velocidadeBase = Number.isFinite(opcoes.velocidade)
                ? opcoes.velocidade
                : cfg.velocidadeBase + numeroFase * (cfg.incrementoPorFase || 0);

            this.dano = Number.isFinite(opcoes.dano) ? opcoes.dano : cfg.dano;
            this.intervaloAtaque = cfg.intervaloAtaque || INTERVALO_ATAQUE_PADRAO;
            this.tempoDesdeMordida = this.intervaloAtaque;
            this.atacando = false;
            this.vivo = true;

            this.fatorDeEfeitos = cfg.fatorDeEfeitos ?? 1.0;
            this.imunidades = { ...cfg.imunidades };

            this.empurraoRestante = 0;
            this.fatorLentidao = 1.0;
            this.tempoLentidao = 0;
            this.danoQueimaduraPorSegundo = 0;
            this.tempoQueimadura = 0;
            this.danoQueimaduraAcumulado = 0;
            this.tempoParalisia = 0;

            // Estado específico: Trote (máximo 1 pulo; sem colisão e com velocidade extra no pulo)
            this.pulando = false;
            this.jaPulouProfessor = false;
            this.tempoPulo = 0;
            this.duracaoPulo = cfg.pulo?.duracao ?? 0.55;
            this.elevacaoPuloPx = 0;

            // Estado específico: Viciado (perde celular e anda mais rápido com menos HP)
            this.estressado = false;
            this.perdeuCelular = false;
            this.vidaCorpo = cfg.vidaCorpo ?? null;

            // Estado específico: Doutorando (troca de linha)
            this.estadoTroca = "NORMAL"; // NORMAL | AVISANDO | DESLIZANDO
            this.tempoParaTrocar = this._sortearEsperaTroca();
            this.decorridoTroca = 0;
            this.linhaOrigem = linhaInicial;
            this.linhaDestino = linhaInicial;
            this.jaTrocouLogica = false;

            // Animação e DOM
            this.estadoAnimacao = this.chave === "trote" ? "correr" : "andar";
            this.frameIdx = 0;
            this.tempoFrame = 0;
            this.el = null;
            this.imgEl = null;
            this.logicaEspecifica = window.DefinicoesZumbis?.[this.chave] || null;
        }

        getLinhaInicial() {
            return this.linha - Math.floor((this.tamanhoEmLinhas - 1) / 2);
        }

        ocupaLinha(linhaIdx) {
            const inicio = this.getLinhaInicial();
            return linhaIdx >= inicio && linhaIdx < inicio + this.tamanhoEmLinhas;
        }

        distanciaEmLinhas(linhaIdx) {
            const inicio = this.getLinhaInicial();
            const fim = inicio + this.tamanhoEmLinhas - 1;
            if (linhaIdx < inicio) return inicio - linhaIdx;
            return Math.max(0, linhaIdx - fim);
        }

        estaParalisado() {
            return this.tempoParalisia > 0;
        }

        estaLento() {
            return this.tempoLentidao > 0;
        }

        estaQueimando() {
            return this.tempoQueimadura > 0;
        }

        estaSendoEmpurrado() {
            return this.empurraoRestante !== 0;
        }

        estaTrocandoDeLinha() {
            return this.estadoTroca !== "NORMAL";
        }

        getProgressoAviso() {
            if (this.estadoTroca !== "AVISANDO") return 0;
            const duracao = this.cfg.trocaLinha?.duracaoAviso || 1.0;
            return Math.min(1, this.decorridoTroca / duracao);
        }

        podeIniciarPuloEmProfessor(professor) {
            if (this.chave !== "trote" || !this.vivo || this.pulando || this.jaPulouProfessor) {
                return false;
            }

            if (this.estaParalisado() || this.estaSendoEmpurrado()) {
                return false;
            }

            if (!professor || !professor.ativo) {
                return false;
            }

            // Só dispara quando estiver bem colado no professor
            const dx = this.x - professor.x;
            return dx >= -15 && dx <= 55;
        }

        iniciarPulo(professor) {
            if (!this.podeIniciarPuloEmProfessor(professor)) return false;
            this.pulando = true;
            this.jaPulouProfessor = true;
            this.atacando = false;
            this.tempoPulo = 0;
            this.duracaoPulo = this.cfg.pulo?.duracao ?? 0.65;
            this.estadoAnimacao = "pulo";
            this.frameIdx = 0;
            this.tempoFrame = 0;
            return true;
        }

        getFramesEstado(estado) {
            const sprites = this.cfg.sprites;
            if (!sprites) return [];
            if (Array.isArray(sprites)) return sprites;
            if (estado === "pulo" && Array.isArray(sprites.pulo) && sprites.pulo.length > 0) {
                return sprites.pulo;
            }
            if (estado === "bater" && Array.isArray(sprites.bater) && sprites.bater.length > 0) {
                return sprites.bater;
            }
            if (this.chave === "trote" && Array.isArray(sprites.correr) && sprites.correr.length > 0) {
                return sprites.correr;
            }
            if (this.chave === "viciado" && this.perdeuCelular && Array.isArray(sprites.correr) && sprites.correr.length > 0) {
                return sprites.correr;
            }
            if (Array.isArray(sprites.andar) && sprites.andar.length > 0) {
                return sprites.andar;
            }
            return [];
        }

        getSpriteAtual() {
            const frames = this.getFramesEstado(this.estadoAnimacao);
            if (!frames.length) return "";
            return frames[this.frameIdx % frames.length];
        }

        getVelocidadeEfetiva() {
            let vel = this.velocidadeBase;

            if (this.estaLento()) {
                vel *= this.fatorLentidao;
            }

            if (this.pulando) {
                vel *= this.cfg.pulo?.multiplicadorVelocidade ?? 1.9;
            }

            return vel;
        }

        empurrar(distanciaPx) {
            if (this.imunidades.empurrao || !Number.isFinite(distanciaPx) || !this.vivo) {
                return;
            }
            this.empurraoRestante += distanciaPx;
        }

        aplicarLentidao(reducao, duracao) {
            if (this.imunidades.lentidao || this.fatorDeEfeitos <= 0) return;
            if (reducao <= 0 || reducao >= 1 || duracao <= 0) return;

            const novoFator = 1.0 - reducao * this.fatorDeEfeitos;
            this.fatorLentidao = this.estaLento()
                ? Math.min(this.fatorLentidao, novoFator)
                : novoFator;
            this.tempoLentidao = Math.max(this.tempoLentidao, duracao);
        }

        aplicarQueimadura(danoPorSegundo, duracao) {
            if (this.imunidades.queimadura || this.fatorDeEfeitos <= 0) return;
            if (danoPorSegundo <= 0 || duracao <= 0) return;

            const dpsAjustado = danoPorSegundo * this.fatorDeEfeitos;
            this.danoQueimaduraPorSegundo = this.estaQueimando()
                ? Math.max(this.danoQueimaduraPorSegundo, dpsAjustado)
                : dpsAjustado;
            this.tempoQueimadura = Math.max(this.tempoQueimadura, duracao);
        }

        aplicarParalisia(duracao) {
            if (this.imunidades.paralisia || this.fatorDeEfeitos <= 0) return;
            if (duracao <= 0) return;

            this.tempoParalisia = Math.max(this.tempoParalisia, duracao * this.fatorDeEfeitos);
        }

        _ativarModoSemCelularViciado() {
            if (this.chave !== "viciado" || this.estressado) return;
            this.estressado = true;
            this.perdeuCelular = true;
            this.velocidadeBase *= this.cfg.multiplicadorEstressado ?? 2.2;
            this.intervaloAtaque = this.cfg.intervaloEstressado ?? 0.5;
        }

        receberDano(quantidade) {
            if (!this.vivo || quantidade <= 0) return false;
            this.hp -= quantidade;

            const limiarTelefone = this.cfg.vidaTelefone ?? this.vidaCorpo ?? 250;
            if (
                this.chave === "viciado" &&
                !this.estressado &&
                this.vivo &&
                this.hp > 0 &&
                this.hp <= limiarTelefone
            ) {
                this._ativarModoSemCelularViciado();
            }

            if (this.hp <= 0) {
                this.hp = 0;
                this.vivo = false;
                return true;
            }
            return false;
        }

        _sortearEsperaTroca() {
            const cfgTroca = this.cfg.trocaLinha;
            if (!cfgTroca) return 8.0;
            return cfgTroca.minEspera + Math.random() * (cfgTroca.maxEspera - cfgTroca.minEspera);
        }

        _sortearLinhaDestino() {
            const margem = Math.floor((this.tamanhoEmLinhas - 1) / 2);
            const minimo = margem;
            const maximo = Math.max(margem, this.totalLinhas - 1 - margem);
            const opcoes = maximo - minimo;
            if (opcoes <= 0) return this.linha;
            const escolha = minimo + Math.floor(Math.random() * opcoes);
            return escolha >= this.linha ? escolha + 1 : escolha;
        }

        _atualizarEfeitos(dt) {
            if (this.tempoParalisia > 0) {
                this.tempoParalisia = Math.max(0, this.tempoParalisia - dt);
            }
            if (this.tempoLentidao > 0) {
                this.tempoLentidao = Math.max(0, this.tempoLentidao - dt);
            }
            if (this.cooldownPulo > 0) {
                this.cooldownPulo = Math.max(0, this.cooldownPulo - dt);
            }
            if (this.tempoQueimadura > 0) {
                const passo = Math.min(dt, this.tempoQueimadura);
                this.tempoQueimadura -= passo;
                this.danoQueimaduraAcumulado += this.danoQueimaduraPorSegundo * passo;

                const danoInteiro = Math.floor(this.danoQueimaduraAcumulado + 1e-9);
                if (danoInteiro > 0) {
                    this.danoQueimaduraAcumulado -= danoInteiro;
                    this.receberDano(danoInteiro);
                }
                if (this.tempoQueimadura <= 0) {
                    this.danoQueimaduraAcumulado = 0;
                }
            }
        }

        _atualizarTrocaLinhaDoutorando(dt) {
            if (this.chave !== "doutorando" || !this.vivo || this.estaParalisado()) return;

            const cfgTroca = this.cfg.trocaLinha || {
                duracaoAviso: 1.0,
                duracaoDeslize: 1.5
            };

            switch (this.estadoTroca) {
                case "NORMAL": {
                    this.tempoParaTrocar -= dt;
                    if (this.tempoParaTrocar <= 0 && !this.atacando) {
                        this.linhaDestino = this._sortearLinhaDestino();
                        if (this.linhaDestino !== this.linha) {
                            this.decorridoTroca = 0;
                            this.estadoTroca = "AVISANDO";
                        } else {
                            this.tempoParaTrocar = this._sortearEsperaTroca();
                        }
                    }
                    break;
                }
                case "AVISANDO": {
                    this.decorridoTroca += dt;
                    if (this.decorridoTroca >= cfgTroca.duracaoAviso) {
                        this.linhaOrigem = this.linha;
                        this.decorridoTroca = 0;
                        this.jaTrocouLogica = false;
                        this.estadoTroca = "DESLIZANDO";
                    }
                    break;
                }
                case "DESLIZANDO": {
                    this.decorridoTroca += dt;
                    const p = Math.min(1, this.decorridoTroca / cfgTroca.duracaoDeslize);
                    const suave = p * p * (3 - 2 * p);
                    this.linhaVisual = this.linhaOrigem + (this.linhaDestino - this.linhaOrigem) * suave;

                    if (!this.jaTrocouLogica && p >= 0.5) {
                        this.linha = this.linhaDestino;
                        this.jaTrocouLogica = true;
                    }
                    if (p >= 1) {
                        this.linhaVisual = this.linhaDestino;
                        this.estadoTroca = "NORMAL";
                        this.tempoParaTrocar = this._sortearEsperaTroca();
                    }
                    break;
                }
            }
        }

        atualizar(dt) {
            if (!this.vivo) return;

            this._atualizarEfeitos(dt);
            if (!this.vivo) return;

            if (this.pulando && !this.estaParalisado()) {
                this.atacando = false;
                this.tempoPulo += dt;

                const prog = Math.min(1, this.tempoPulo / Math.max(0.05, this.duracaoPulo));
                const alturaMax = this.cfg.pulo?.alturaSaltoPx ?? 46;
                this.elevacaoPuloPx = Math.sin(prog * Math.PI) * alturaMax;
                this.x -= this.getVelocidadeEfetiva() * dt;

                if (prog >= 1) {
                    this.pulando = false;
                    this.tempoPulo = 0;
                    this.elevacaoPuloPx = 0;
                    this.estadoAnimacao = "correr";
                    this.frameIdx = 0;
                    this.tempoFrame = 0;
                }
            } else {
                this.elevacaoPuloPx = 0;
                if (this.empurraoRestante !== 0) {
                    const sinal = Math.sign(this.empurraoRestante);
                    const passo = Math.min(Math.abs(this.empurraoRestante), VELOCIDADE_EMPURRAO * dt);
                    this.x += sinal * passo;
                    this.empurraoRestante -= sinal * passo;
                } else if (!this.atacando && !this.estaParalisado()) {
                    this.x -= this.getVelocidadeEfetiva() * dt;
                }
            }

            this._atualizarTrocaLinhaDoutorando(dt);

            const estadoBase = this.chave === "trote" ? "correr" : "andar";
            const novoEstado = this.pulando
                ? "pulo"
                : this.atacando
                    ? "bater"
                    : estadoBase;

            if (novoEstado !== this.estadoAnimacao) {
                this.estadoAnimacao = novoEstado;
                this.frameIdx = 0;
                this.tempoFrame = 0;
            }

            const framesAtuais = this.getFramesEstado(this.estadoAnimacao);
            if (framesAtuais.length > 1 && !this.estaParalisado()) {
                this.tempoFrame += dt;
                const duracaoQuadro = this.pulando ? 0.05 : 0.14;
                if (this.tempoFrame >= duracaoQuadro) {
                    this.tempoFrame = 0;
                    this.frameIdx = (this.frameIdx + 1) % framesAtuais.length;
                }
            } else if (framesAtuais.length <= 1) {
                this.frameIdx = 0;
            }

            try {
                this.logicaEspecifica?.atualizar?.(this, dt);
            } catch (erro) {
                console.error(`[Zumbis] Falha na lógica específica de ${this.nome}:`, erro);
            }
        }

        podeAtacar(dt) {
            if (!this.vivo || this.pulando || this.estaParalisado() || this.estaSendoEmpurrado()) {
                return false;
            }
            this.tempoDesdeMordida += dt;
            if (this.tempoDesdeMordida >= this.intervaloAtaque) {
                this.tempoDesdeMordida = 0;
                return true;
            }
            return false;
        }
    }

    function criarElementoVisualZumbi(zumbi, onClick) {
        const el = document.createElement("button");
        el.type = "button";
        el.className = `zumbi-sprite zumbi-${zumbi.chave.replaceAll("_", "-")}`;
        el.dataset.tipoZumbi = zumbi.chave;
        el.title = `${zumbi.nome} (${zumbi.hp}/${zumbi.hpMax} HP)`;

        if (zumbi.tamanhoEmLinhas > 1) {
            el.classList.add("zumbi-gigante");
        }

        const img = document.createElement("img");
        img.className = "zumbi-img";
        img.alt = zumbi.nome;
        img.draggable = false;
        img.src = zumbi.getSpriteAtual();
        img.onerror = () => {
            el.classList.add("zumbi-sem-imagem");
            console.error(`[Zumbis] Sprite não encontrado para ${zumbi.nome}: ${img.src}`);
            img.removeAttribute("src");
            img.alt = `${zumbi.nome} (sprite não carregado)`;
        };
        img.onload = () => {
            img.style.display = "block";
            el.classList.remove("zumbi-sem-imagem");
        };

        el.appendChild(img);
        el.style.left = `${zumbi.x}px`;

        if (typeof onClick === "function") {
            el.addEventListener("click", onClick);
        }

        zumbi.el = el;
        zumbi.imgEl = img;
        atualizarVisualZumbi(zumbi);
        return el;
    }

    function atualizarVisualZumbi(zumbi, alturaLinhaPx = 158) {
        if (!zumbi || !zumbi.el) return;
        const el = zumbi.el;

        el.style.left = `${zumbi.x}px`;

        const offsetLinha = (zumbi.linhaVisual - zumbi.linha) * alturaLinhaPx;
        const tremor = zumbi.estadoTroca === "AVISANDO"
            ? Math.sin(performance.now() * 0.06) * (4 + zumbi.getProgressoAviso() * 6)
            : 0;
        const elevacao = zumbi.elevacaoPuloPx || 0;

        el.style.top = `${50 + (offsetLinha / alturaLinhaPx) * 100}%`;
        el.style.transform = `translateY(calc(-50% - ${elevacao}px)) translateX(${tremor}px)`;

        if (zumbi.imgEl) {
            const srcEsperado = zumbi.getSpriteAtual();
            if (srcEsperado && zumbi.imgEl.getAttribute("src") !== srcEsperado) {
                zumbi.imgEl.style.display = "block";
                zumbi.imgEl.src = srcEsperado;
            }
        }

        el.classList.toggle("zumbi-pulando", Boolean(zumbi.pulando));
        el.classList.toggle("zumbi-atacando", Boolean(zumbi.atacando && !zumbi.pulando));
        el.classList.toggle("zumbi-andando", !zumbi.atacando && !zumbi.pulando);
        el.classList.toggle("zumbi-lento", zumbi.estaLento());
        el.classList.toggle("zumbi-queimando", zumbi.estaQueimando());
        el.classList.toggle("zumbi-paralisado", zumbi.estaParalisado());
        el.classList.toggle("zumbi-estressado", Boolean(zumbi.estressado));
        el.classList.toggle("zumbi-sem-celular", Boolean(zumbi.perdeuCelular));
        el.classList.toggle("zumbi-avisando-troca", zumbi.estadoTroca === "AVISANDO");
        el.classList.toggle("zumbi-deslizando-troca", zumbi.estadoTroca === "DESLIZANDO");

        el.title = `${zumbi.nome} — HP: ${Math.max(0, Math.ceil(zumbi.hp))}/${zumbi.hpMax}`;
    }

    window.ModuloZumbis = {
        CATALOGO_ZUMBIS,
        ALIASES_ZUMBI,
        ZumbiEntidade,
        resolverChaveZumbi,
        criarElementoVisualZumbi,
        atualizarVisualZumbi
    };
})();