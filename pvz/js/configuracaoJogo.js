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

        // Fase 7: corresponde à penúltima fase do projeto Java.
        7: {
            cafeInicial: 9999,
            permitidos: ["cafeteira", "daniel", "thais", "philipe", "nacif", "lucas", "marcus", "glaucia", "fabricio"],
            ondas: [
    {
        "nome": "Chegada dos calouros",
        "intervalo": 20.0,
        "zumbis": {
            "CALOURO": 4
        }
    },
    {
        "nome": "Inicio do semestre",
        "intervalo": 12.0,
        "zumbis": {
            "CALOURO": 3,
            "VIBE_CODER": 3
        },
        "aleatoria": true
    },
    {
        "nome": "Primeiros problemas",
        "intervalo": 8.0,
        "zumbis": {
            "CALOURO_PROTEGIDO": 3,
            "TROTE": 2,
            "VICIADO": 3
        },
        "aleatoria": true
    },
    {
        "nome": "Estudantes blindados",
        "intervalo": 10.0,
        "zumbis": {
            "CALOURO_BLINDADO": 4
        }
    },
    {
        "nome": "Primeira grande invasao",
        "intervalo": 0.5,
        "zumbis": {
            "CALOURO": 15,
            "VIBE_CODER": 15
        },
        "grande": true
    },
    {
        "nome": "O primeiro formando",
        "intervalo": 4.0,
        "zumbis": {
            "FORMANDO": 1,
            "CALOURO": 3
        }
    },
    {
        "nome": "Trabalhos acumulados",
        "intervalo": 2.5,
        "zumbis": {
            "CALOURO_PROTEGIDO": 4,
            "CALOURO_BLINDADO": 4,
            "TROTE": 4,
            "VICIADO": 4
        },
        "aleatoria": true
    },
    {
        "nome": "Semana de provas",
        "intervalo": 0.5,
        "zumbis": {
            "VIBE_CODER": 20,
            "CALOURO_PROTEGIDO": 10
        },
        "aleatoria": true,
        "grande": true
    },
    {
        "nome": "Semana de formatura",
        "intervalo": 5.0,
        "zumbis": {
            "FORMANDO": 3
        }
    },
    {
        "nome": "Recuperacao final",
        "intervalo": 2.0,
        "zumbis": {
            "CALOURO_BLINDADO": 4,
            "TROTE": 4,
            "VICIADO": 4
        },
        "aleatoria": true
    },
    {
        "nome": "Auditorio lotado",
        "intervalo": 0.3,
        "zumbis": {
            "CALOURO": 15,
            "VIBE_CODER": 20
        },
        "grande": true
    },
    {
        "nome": "Ultimos formandos",
        "intervalo": 4.0,
        "zumbis": {
            "FORMANDO": 2,
            "CALOURO_BLINDADO": 3
        },
        "aleatoria": true
    },
    {
        "nome": "A ultima formatura",
        "intervalo": 0.8,
        "zumbis": {
            "CALOURO": 10,
            "VIBE_CODER": 15,
            "CALOURO_PROTEGIDO": 10,
            "CALOURO_BLINDADO": 5,
            "TROTE": 5,
            "VICIADO": 5,
            "FORMANDO": 2
        },
        "aleatoria": true,
        "grande": true
    }
]
        },

        // Fase 8: fase final secreta, correspondente à fase 8 do projeto Java.
        8: {
            cafeInicial: 9999,
            semCarrinhos: true,
            permitidos: ["cafeteira", "daniel", "thais", "philipe", "nacif", "lucas", "marcus", "glaucia", "fabricio"],
            ondas: [
    {
        "nome": "Silencio na sala",
        "intervalo": 20.0,
        "zumbis": {
            "CALOURO": 4
        }
    },
    {
        "nome": "Preparacao da banca",
        "intervalo": 8.0,
        "zumbis": {
            "CALOURO": 3,
            "VIBE_CODER": 3
        },
        "aleatoria": true
    },
    {
        "nome": "Primeiros convidados",
        "intervalo": 4.0,
        "zumbis": {
            "CALOURO_PROTEGIDO": 4,
            "TROTE": 4
        },
        "aleatoria": true
    },
    {
        "nome": "Questionamentos iniciais",
        "intervalo": 3.0,
        "zumbis": {
            "CALOURO_BLINDADO": 8,
            "VICIADO": 7,
            "TROTE": 2
        },
        "aleatoria": true
    },
    {
        "nome": "Auditorio lotado",
        "intervalo": 0.5,
        "zumbis": {
            "CALOURO": 10,
            "VIBE_CODER": 10,
            "CALOURO_BLINDADO": 4,
            "TROTE": 2
        },
        "aleatoria": true,
        "grande": true
    },
    {
        "nome": "Avaliadores exigentes",
        "intervalo": 8.0,
        "zumbis": {
            "CALOURO_BLINDADO": 5,
            "FORMANDO": 3
        },
        "aleatoria": true
    },
    {
        "nome": "Pressao academica",
        "intervalo": 4.0,
        "zumbis": {
            "TROTE": 6,
            "VICIADO": 6
        },
        "aleatoria": true
    },
    {
        "nome": "O caos da universidade",
        "intervalo": 0.5,
        "zumbis": {
            "VIBE_CODER": 10,
            "CALOURO_PROTEGIDO": 10,
            "CALOURO_BLINDADO": 5,
            "VICIADO": 5,
            "TROTE": 6
        },
        "aleatoria": true,
        "grande": true
    },
    {
        "nome": "A banca examinadora",
        "intervalo": 5.0,
        "zumbis": {
            "FORMANDO": 5
        }
    },
    {
        "nome": "Ultimas perguntas",
        "intervalo": 2.5,
        "zumbis": {
            "CALOURO_BLINDADO": 4,
            "TROTE": 3,
            "VICIADO": 3
        },
        "aleatoria": true
    },
    {
        "nome": "A defesa de tese",
        "intervalo": 1.0,
        "zumbis": {
            "DOUTORANDO": 1
        },
        "grande": true
    },
    {
        "nome": "A plateia",
        "intervalo": 2.0,
        "zumbis": {
            "CALOURO": 5,
            "VIBE_CODER": 10
        },
        "aleatoria": true
    },
    {
        "nome": "Defendendo o doutorando",
        "intervalo": 2.0,
        "zumbis": {
            "CALOURO_PROTEGIDO": 4,
            "CALOURO_BLINDADO": 4,
            "VICIADO": 4
        },
        "aleatoria": true
    },
    {
        "nome": "A ultima pergunta",
        "intervalo": 1.5,
        "zumbis": {
            "CALOURO_PROTEGIDO": 5,
            "CALOURO_BLINDADO": 5,
            "TROTE": 5,
            "VICIADO": 5
        },
        "aleatoria": true,
        "grande": true
    },
    {
        "nome": "TCC FINAL",
        "intervalo": 2.0,
        "zumbis": {
            "DOUTORANDO": 1,
            "FORMANDO": 1,
            "VIBE_CODER": 10,
            "TROTE": 5
        },
        "grande": true
    },
    {
        "nome": "TCC FINAL2",
        "intervalo": 1.0,
        "zumbis": {
            "DOUTORANDO": 1,
            "CALOURO_BLINDADO": 20,
            "TROTE": 15
        },
        "grande": true
    }
]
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
