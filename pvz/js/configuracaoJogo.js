/*
 * Configurações estáticas do jogo.
 * Mantém dimensões, sprites, recargas, ondas e desbloqueios fora do controlador.
 */
window.CONFIGURACAO_JOGO = (() => {
    const LARGURA_PALCO = 1920;
    const ALTURA_PALCO = 1080;

    // Limites das células conforme o fundo-game.png 
    const LIMITES_COLUNAS = [203, 363, 523, 683, 843, 1004, 1164, 1324, 1484, 1645, 1805, 1920];
    const LIMITES_LINHAS = [26, 207, 388, 563, 738, 918];
    const TOTAL_LINHAS = LIMITES_LINHAS.length - 1;
    const TOTAL_COLUNAS = LIMITES_COLUNAS.length - 1;
    const COLUNA_INICIAL_PROFESSOR = 0;
    const DISTANCIA_ABERTURA_PORTA = 260;
    const CHAVE_PROGRESSO = "pvz_progressao_niveis_v1";

    const SPRITES = {
        cafe: "../images/game/itens/cafe.png",
        cafeGota: "../images/game/itens/cafe-gota.png",
        carrinho: "../images/game/itens/carrinho.png",
        porta: "../images/game/itens/saida.png",
        portaAberta: "../images/game/itens/saida-aberta.png"
    };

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
        "1": {
                "cafeInicial": 50,
                "permitidos": [
                        "cafeteira",
                        "daniel"
                ],
                "ondas": [
                        {
                                "nome": "Chegada dos calouros",
                                "inicio": 10.0,
                                "intervalo": 15.0,
                                "zumbis": {
                                        "calouro": 6
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Inicio das aulas",
                                "intervalo": 5.0,
                                "zumbis": {
                                        "calouro": 10
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Sala lotada",
                                "intervalo": 2.0,
                                "zumbis": {
                                        "calouro": 16
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Invasao dos calouros",
                                "intervalo": 1.0,
                                "zumbis": {
                                        "calouro": 20
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Grande calourada",
                                "intervalo": 0.2,
                                "zumbis": {
                                        "calouro": 10
                                },
                                "aleatoria": false,
                                "grande": true
                        }
                ]
        },
        "2": {
                "cafeInicial": 50,
                "permitidos": [
                        "cafeteira",
                        "daniel",
                        "thais"
                ],
                "ondas": [
                        {
                                "nome": "Chegada dos estudantes",
                                "inicio": 10.0,
                                "intervalo": 10.0,
                                "zumbis": {
                                        "calouro": 4
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Primeiro trabalho",
                                "intervalo": 5,
                                "zumbis": {
                                        "vibe_coder": 6
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Trabalho em grupo",
                                "intervalo": 4,
                                "zumbis": {
                                        "calouro": 3,
                                        "vibe_coder": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Trabalhos acumulados",
                                "intervalo": 2,
                                "zumbis": {
                                        "calouro": 5,
                                        "vibe_coder": 5
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Prazo de entrega",
                                "intervalo": 2,
                                "zumbis": {
                                        "calouro": 15,
                                        "vibe_coder": 20
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Entrega final",
                                "intervalo": 1.2,
                                "zumbis": {
                                        "vibe_coder": 30
                                },
                                "aleatoria": false,
                                "grande": true
                        }
                ]
        },
        "3": {
                "cafeInicial": 50,
                "permitidos": [
                        "cafeteira",
                        "daniel",
                        "thais",
                        "philipe"
                ],
                "ondas": [
                        {
                                "nome": "Inicio do semestre",
                                "inicio": 10.0,
                                "intervalo": 9.0,
                                "zumbis": {
                                        "calouro": 4,
                                        "vibe_coder": 2
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Primeira prova",
                                "intervalo": 8.0,
                                "zumbis": {
                                        "calouro_protegido": 1
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Prova surpresa",
                                "intervalo": 6.0,
                                "zumbis": {
                                        "calouro": 4,
                                        "vibe_coder": 4,
                                        "calouro_protegido": 1
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Notas baixas",
                                "intervalo": 5.0,
                                "zumbis": {
                                        "calouro": 4,
                                        "vibe_coder": 4,
                                        "calouro_protegido": 2
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Provas acumuladas",
                                "intervalo": 3.0,
                                "zumbis": {
                                        "calouro": 5,
                                        "vibe_coder": 8,
                                        "calouro_protegido": 2
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Semana de desespero",
                                "intervalo": 1.5,
                                "zumbis": {
                                        "vibe_coder": 25
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Recuperacao",
                                "intervalo": 2.125,
                                "zumbis": {
                                        "calouro_protegido": 10
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Exame final",
                                "intervalo": 1,
                                "zumbis": {
                                        "calouro_protegido": 8,
                                        "vibe_coder": 10
                                },
                                "aleatoria": false,
                                "grande": true
                        }
                ]
        },
        "4": {
                "cafeInicial": 50,
                "permitidos": [
                        "cafeteira",
                        "daniel",
                        "thais",
                        "philipe",
                        "nacif"
                ],
                "ondas": [
                        {
                                "nome": "Chegada dos calouros",
                                "intervalo": 20.0,
                                "zumbis": {
                                        "calouro": 3
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Inicio das aulas",
                                "intervalo": 12.0,
                                "zumbis": {
                                        "calouro": 3,
                                        "vibe_coder": 2
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Primeiros problemas",
                                "intervalo": 4.0,
                                "zumbis": {
                                        "calouro": 3,
                                        "vibe_coder": 2,
                                        "calouro_protegido": 2
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Reforcos blindados",
                                "intervalo": 3.5,
                                "zumbis": {
                                        "calouro_protegido": 2,
                                        "calouro_blindado": 1
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Primeira invasao",
                                "intervalo": 0.5,
                                "zumbis": {
                                        "calouro": 10
                                },
                                "aleatoria": true,
                                "grande": true
                        },
                        {
                                "nome": "Reforcos estudantis",
                                "intervalo": 20.0,
                                "zumbis": {
                                        "calouro_blindado": 4
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Segunda invasao",
                                "intervalo": 0.4,
                                "zumbis": {
                                        "vibe_coder": 15
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Ultimos reforcos",
                                "intervalo": 5.0,
                                "zumbis": {
                                        "calouro_protegido": 5,
                                        "calouro_blindado": 2
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Invasao final",
                                "intervalo": 2.3,
                                "zumbis": {
                                        "calouro": 5,
                                        "vibe_coder": 20,
                                        "calouro_protegido": 10
                                },
                                "aleatoria": false,
                                "grande": true
                        }
                ]
        },
        "5": {
                "cafeInicial": 50,
                "permitidos": [
                        "cafeteira",
                        "daniel",
                        "thais",
                        "philipe",
                        "nacif",
                        "lucas"
                ],
                "ondas": [
                        {
                                "nome": "Chegada dos calouros",
                                "intervalo": 20.0,
                                "zumbis": {
                                        "calouro": 3
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Inicio das atividades",
                                "intervalo": 12.0,
                                "zumbis": {
                                        "calouro": 3,
                                        "vibe_coder": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Primeiro trote",
                                "intervalo": 8.0,
                                "zumbis": {
                                        "calouro": 2,
                                        "trote": 2
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Estudantes resistentes",
                                "intervalo": 5.0,
                                "zumbis": {
                                        "calouro_protegido": 3,
                                        "calouro_blindado": 2
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Corrida dos estudantes",
                                "intervalo": 8.0,
                                "zumbis": {
                                        "trote": 5
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Pressao constante",
                                "intervalo": 4.0,
                                "zumbis": {
                                        "calouro_blindado": 3,
                                        "calouro_protegido": 4,
                                        "trote": 2
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Primeira grande invasao",
                                "intervalo": 0.5,
                                "zumbis": {
                                        "vibe_coder": 20
                                },
                                "aleatoria": false,
                                "grande": true
                        },
                        {
                                "nome": "Resistencia dos blindados",
                                "intervalo": 8.0,
                                "zumbis": {
                                        "calouro_blindado": 2,
                                        "trote": 1
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Quebrando as defesas",
                                "intervalo": 2.0,
                                "zumbis": {
                                        "calouro_protegido": 5,
                                        "trote": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Ultima resistencia",
                                "intervalo": 3.2,
                                "zumbis": {
                                        "calouro": 5,
                                        "vibe_coder": 10,
                                        "calouro_protegido": 2,
                                        "calouro_blindado": 2
                                },
                                "aleatoria": false,
                                "grande": true
                        }
                ]
        },
        "6": {
                "cafeInicial": 50,
                "permitidos": [
                        "cafeteira",
                        "daniel",
                        "thais",
                        "philipe",
                        "nacif",
                        "lucas",
                        "marcus"
                ],
                "ondas": [
                        {
                                "nome": "Chegada dos calouros",
                                "intervalo": 20.0,
                                "zumbis": {
                                        "calouro": 3
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Corredores movimentados",
                                "intervalo": 12.0,
                                "zumbis": {
                                        "calouro": 3,
                                        "vibe_coder": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Primeiros viciados",
                                "intervalo": 10.0,
                                "zumbis": {
                                        "viciado": 3
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Estudantes agressivos",
                                "intervalo": 6.0,
                                "zumbis": {
                                        "trote": 2,
                                        "viciado": 4
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Primeira invasao",
                                "intervalo": 2.5,
                                "zumbis": {
                                        "viciado": 8
                                },
                                "aleatoria": false,
                                "grande": true
                        },
                        {
                                "nome": "Resistencia blindada",
                                "intervalo": 10.0,
                                "zumbis": {
                                        "calouro_protegido": 4,
                                        "calouro_blindado": 4
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Ataque continuo",
                                "intervalo": 3.0,
                                "zumbis": {
                                        "trote": 4,
                                        "viciado": 4
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Segunda invasao",
                                "intervalo": 0.5,
                                "zumbis": {
                                        "calouro": 10,
                                        "calouro_blindado": 4
                                },
                                "aleatoria": false,
                                "grande": true
                        },
                        {
                                "nome": "Destruindo as defesas",
                                "intervalo": 6.0,
                                "zumbis": {
                                        "calouro_blindado": 4,
                                        "viciado": 4,
                                        "trote": 2
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Ultima resistencia",
                                "intervalo": 3.0,
                                "zumbis": {
                                        "calouro": 5,
                                        "vibe_coder": 5,
                                        "calouro_protegido": 5,
                                        "calouro_blindado": 3,
                                        "trote": 4,
                                        "viciado": 8
                                },
                                "aleatoria": true,
                                "grande": true
                        }
                ]
        },
        "7": {
                "cafeInicial": 50,
                "permitidos": [
                        "cafeteira",
                        "daniel",
                        "thais",
                        "philipe",
                        "nacif",
                        "lucas",
                        "marcus",
                        "glaucia"
                ],
                "ondas": [
                        {
                                "nome": "Chegada dos calouros",
                                "intervalo": 20.0,
                                "zumbis": {
                                        "calouro": 4
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Inicio do semestre",
                                "intervalo": 12.0,
                                "zumbis": {
                                        "calouro": 3,
                                        "vibe_coder": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Primeiros problemas",
                                "intervalo": 8.0,
                                "zumbis": {
                                        "calouro_protegido": 3,
                                        "trote": 2,
                                        "viciado": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Estudantes blindados",
                                "intervalo": 10.0,
                                "zumbis": {
                                        "calouro_blindado": 4
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Primeira grande invasao",
                                "intervalo": 0.5,
                                "zumbis": {
                                        "calouro": 15,
                                        "vibe_coder": 15
                                },
                                "aleatoria": false,
                                "grande": true
                        },
                        {
                                "nome": "O primeiro formando",
                                "intervalo": 4.0,
                                "zumbis": {
                                        "formando": 1,
                                        "calouro": 3
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Trabalhos acumulados",
                                "intervalo": 2.5,
                                "zumbis": {
                                        "calouro_protegido": 4,
                                        "calouro_blindado": 4,
                                        "trote": 4,
                                        "viciado": 4
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Semana de provas",
                                "intervalo": 0.5,
                                "zumbis": {
                                        "vibe_coder": 20,
                                        "calouro_protegido": 10
                                },
                                "aleatoria": true,
                                "grande": true
                        },
                        {
                                "nome": "Semana de formatura",
                                "intervalo": 5.0,
                                "zumbis": {
                                        "formando": 3
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Recuperacao final",
                                "intervalo": 2.0,
                                "zumbis": {
                                        "calouro_blindado": 4,
                                        "trote": 4,
                                        "viciado": 4
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Auditorio lotado",
                                "intervalo": 0.3,
                                "zumbis": {
                                        "calouro": 15,
                                        "vibe_coder": 20
                                },
                                "aleatoria": false,
                                "grande": true
                        },
                        {
                                "nome": "Ultimos formandos",
                                "intervalo": 4.0,
                                "zumbis": {
                                        "formando": 2,
                                        "calouro_blindado": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "A ultima formatura",
                                "intervalo": 0.8,
                                "zumbis": {
                                        "calouro": 10,
                                        "vibe_coder": 15,
                                        "calouro_protegido": 10,
                                        "calouro_blindado": 5,
                                        "trote": 5,
                                        "viciado": 5,
                                        "formando": 2
                                },
                                "aleatoria": true,
                                "grande": true
                        }
                ]
        },
        "8": {
                "cafeInicial": 50,
                "permitidos": [
                        "cafeteira",
                        "daniel",
                        "thais",
                        "philipe",
                        "nacif",
                        "lucas",
                        "marcus",
                        "glaucia",
                        "fabricio"
                ],
                "ondas": [
                        {
                                "nome": "Silencio na sala",
                                "inicio": 5.0,
                                "intervalo": 20.0,
                                "zumbis": {
                                        "calouro": 4
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Preparacao da banca",
                                "intervalo": 8.0,
                                "zumbis": {
                                        "calouro": 3,
                                        "vibe_coder": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Primeiros convidados",
                                "intervalo": 4.0,
                                "zumbis": {
                                        "calouro_protegido": 4,
                                        "trote": 4
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Questionamentos iniciais",
                                "intervalo": 3.0,
                                "zumbis": {
                                        "calouro_blindado": 8,
                                        "viciado": 7,
                                        "trote": 2
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Auditorio lotado",
                                "intervalo": 0.5,
                                "zumbis": {
                                        "calouro": 10,
                                        "vibe_coder": 10,
                                        "calouro_blindado": 4,
                                        "trote": 2
                                },
                                "aleatoria": true,
                                "grande": true
                        },
                        {
                                "nome": "Avaliadores exigentes",
                                "intervalo": 8.0,
                                "zumbis": {
                                        "calouro_blindado": 5,
                                        "formando": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Pressao academica",
                                "intervalo": 4.0,
                                "zumbis": {
                                        "trote": 6,
                                        "viciado": 6
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "O caos da universidade",
                                "intervalo": 0.5,
                                "zumbis": {
                                        "vibe_coder": 10,
                                        "calouro_protegido": 10,
                                        "calouro_blindado": 5,
                                        "viciado": 5,
                                        "trote": 6
                                },
                                "aleatoria": true,
                                "grande": true
                        },
                        {
                                "nome": "A banca examinadora",
                                "intervalo": 5.0,
                                "zumbis": {
                                        "formando": 5
                                },
                                "aleatoria": false,
                                "grande": false
                        },
                        {
                                "nome": "Ultimas perguntas",
                                "intervalo": 2.5,
                                "zumbis": {
                                        "calouro_blindado": 4,
                                        "trote": 3,
                                        "viciado": 3
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "A defesa de tese",
                                "intervalo": 1.0,
                                "zumbis": {
                                        "doutorando": 1
                                },
                                "aleatoria": false,
                                "grande": true
                        },
                        {
                                "nome": "A plateia",
                                "intervalo": 2.0,
                                "zumbis": {
                                        "calouro": 5,
                                        "vibe_coder": 10
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "Defendendo o doutorando",
                                "intervalo": 2.0,
                                "zumbis": {
                                        "calouro_protegido": 4,
                                        "calouro_blindado": 4,
                                        "viciado": 4
                                },
                                "aleatoria": true,
                                "grande": false
                        },
                        {
                                "nome": "A ultima pergunta",
                                "intervalo": 1.5,
                                "zumbis": {
                                        "calouro_protegido": 5,
                                        "calouro_blindado": 5,
                                        "trote": 5,
                                        "viciado": 5
                                },
                                "aleatoria": true,
                                "grande": true
                        },
                        {
                                "nome": "TCC FINAL",
                                "intervalo": 2.0,
                                "zumbis": {
                                        "doutorando": 1,
                                        "formando": 1,
                                        "vibe_coder": 10,
                                        "trote": 5
                                },
                                "aleatoria": false,
                                "grande": true
                        },
                        {
                                "nome": "TCC FINAL2",
                                "intervalo": 1.0,
                                "zumbis": {
                                        "doutorando": 1,
                                        "calouro_blindado": 20,
                                        "trote": 15
                                },
                                "aleatoria": false,
                                "grande": true
                        }
                ],
                "semCarrinhos": true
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

    return Object.freeze({
        LARGURA_PALCO,
        ALTURA_PALCO,
        LIMITES_COLUNAS,
        LIMITES_LINHAS,
        TOTAL_LINHAS,
        TOTAL_COLUNAS,
        COLUNA_INICIAL_PROFESSOR,
        DISTANCIA_ABERTURA_PORTA,
        CHAVE_PROGRESSO,
        SPRITES,
        TEMPOS_RECARGA,
        CONFIG_FASES,
        DESBLOQUEIO_POR_PROGRESSO
    });
})();
