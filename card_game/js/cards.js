window.cartas = [

    // =============================================================
    // Criaturas podem atacar, defender e usar habilidades 
    // =============================================================

    {
        id: 1,
        nome: "Criatura 1",
        tipo: "criatura",
        defesa: 1,
        ataque: 1,
        custo: 1,
        imagem: "imagens/cards/criaturas/1.png",
        descricao: "Jogar: compre 1 carta. Aura: esta criatura recebe +1/+1.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 1 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 1 }
        ]
    },

    {
        id: 2,
        nome: "Criatura 2",
        tipo: "criatura",
        defesa: 5,
        ataque: 6,
        custo: 5,
        imagem: "imagens/cards/criaturas/2.png",
        descricao: "Jogar: cause 2 de dano ao inimigo. Aura: esta criatura recebe +1 de defesa.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 2 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 1 }
        ]
    },

    {
        id: 3,
        nome: "Criatura 3",
        tipo: "criatura",
        defesa: 2,
        ataque: 3,
        custo: 2,
        imagem: "imagens/cards/criaturas/3.png",
        descricao: "Jogar: recupere 2 pontos de vida. Aura: esta criatura recebe +1 de ataque.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 2 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 0 }
        ]
    },

    {
        id: 4,
        nome: "Criatura 4",
        tipo: "criatura",
        defesa: 7,
        ataque: 2,
        custo: 5,
        imagem: "imagens/cards/criaturas/4.png",
        descricao: "Jogar: cause 2 de dano ao inimigo. Aura: esta criatura recebe +1 de defesa.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 2 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 1 }
        ]
    },

    {
        id: 5,
        nome: "Criatura 5",
        tipo: "criatura",
        defesa: 4,
        ataque: 5,
        custo: 4,
        imagem: "imagens/cards/criaturas/5.png",
        descricao: "Jogar: compre 1 carta. Cemitério: cause 1 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 1 },
            { gatilho: "cemiterio", acao: "causarDano", quantidade: 1 }
        ]
    },

    {
        id: 6,
        nome: "Criatura 6",
        tipo: "criatura",
        defesa: 2,
        ataque: 4,
        custo: 3,
        imagem: "imagens/cards/criaturas/6.png",
        descricao: "Jogar: cause 1 de dano ao inimigo. Aura: esta criatura recebe +1 de ataque.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 1 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 0 }
        ]
    },

    {
        id: 7,
        nome: "Criatura 7",
        tipo: "criatura",
        defesa: 9,
        ataque: 5,
        custo: 7,
        imagem: "imagens/cards/criaturas/7.png",
        descricao: "Jogar: destrua uma criatura inimiga. Aura: esta criatura recebe +1 de defesa.",
        efeitos: [
            { gatilho: "campo", acao: "destruirCriaturaInimiga" },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 1 }
        ]
    },

    {
        id: 8,
        nome: "Criatura 8",
        tipo: "criatura",
        defesa: 2,
        ataque: 2,
        custo: 2,
        imagem: "imagens/cards/criaturas/8.png",
        descricao: "Jogar: recupere 1 ponto de vida. Aura: esta criatura recebe +1/+1.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 1 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 1 }
        ]
    },

    {
        id: 9,
        nome: "Criatura 9",
        tipo: "criatura",
        defesa: 8,
        ataque: 8,
        custo: 8,
        imagem: "imagens/cards/criaturas/9.png",
        descricao: "Jogar: cause 3 de dano ao inimigo. Aura: esta criatura recebe +2 de defesa.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 3 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 2 }
        ]
    },

    {
        id: 10,
        nome: "Criatura 10",
        tipo: "criatura",
        defesa: 4,
        ataque: 6,
        custo: 5,
        imagem: "imagens/cards/criaturas/10.png",
        descricao: "Jogar: compre 1 carta. Cemitério: recupere 2 pontos de vida.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 1 },
            { gatilho: "cemiterio", acao: "recuperarVida", quantidade: 2 }
        ]
    },

    {
        id: 11,
        nome: "Criatura 11",
        tipo: "criatura",
        defesa: 6,
        ataque: 3,
        custo: 4,
        imagem: "imagens/cards/criaturas/11.png",
        descricao: "Jogar: cause 2 de dano ao inimigo. Aura: suas outras criaturas recebem +1 de ataque.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 2 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 0, alvo: "proprias" }
        ]
    },

    {
        id: 12,
        nome: "Criatura 12",
        tipo: "criatura",
        defesa: 7,
        ataque: 9,
        custo: 9,
        imagem: "imagens/cards/criaturas/12.png",
        descricao: "Jogar: destrua uma criatura inimiga. Cemitério: compre 1 carta.",
        efeitos: [
            { gatilho: "campo", acao: "destruirCriaturaInimiga" },
            { gatilho: "cemiterio", acao: "comprarCarta", quantidade: 1 }
        ]
    },

    {
        id: 13,
        nome: "Criatura 13",
        tipo: "criatura",
        defesa: 3,
        ataque: 5,
        custo: 4,
        imagem: "imagens/cards/criaturas/13.png",
        descricao: "Jogar: recupere 3 pontos de vida. Aura: esta criatura recebe +1 de ataque.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 3 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 0 }
        ]
    },

    {
        id: 14,
        nome: "Criatura 14",
        tipo: "criatura",
        defesa: 8,
        ataque: 4,
        custo: 6,
        imagem: "imagens/cards/criaturas/14.png",
        descricao: "Jogar: cause 3 de dano ao inimigo. Aura: esta criatura recebe +1 de defesa.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 3 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 1 }
        ]
    },

    {
        id: 15,
        nome: "Criatura 15",
        tipo: "criatura",
        defesa: 5,
        ataque: 7,
        custo: 6,
        imagem: "imagens/cards/criaturas/15.png",
        descricao: "Jogar: cause 2 de dano ao inimigo. Cemitério: cause 2 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 2 },
            { gatilho: "cemiterio", acao: "causarDano", quantidade: 2 }
        ]
    },

    {
        id: 16,
        nome: "Criatura 16",
        tipo: "criatura",
        defesa: 3,
        ataque: 3,
        custo: 2,
        imagem: "imagens/cards/criaturas/16.png",
        descricao: "Jogar: compre 1 carta. Aura: esta criatura recebe +1/+1.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 1 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 1 }
        ]
    },

    {
        id: 17,
        nome: "Criatura 17",
        tipo: "criatura",
        defesa: 10,
        ataque: 7,
        custo: 9,
        imagem: "imagens/cards/criaturas/17.png",
        descricao: "Jogar: destrua uma criatura inimiga. Cemitério: recupere 3 pontos de vida.",
        efeitos: [
            { gatilho: "campo", acao: "destruirCriaturaInimiga" },
            { gatilho: "cemiterio", acao: "recuperarVida", quantidade: 3 }
        ]
    },

    {
        id: 18,
        nome: "Criatura 18",
        tipo: "criatura",
        defesa: 6,
        ataque: 8,
        custo: 7,
        imagem: "imagens/cards/criaturas/18.png",
        descricao: "Jogar: cause 3 de dano ao inimigo. Aura: suas outras criaturas recebem +1 de ataque.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 3 },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 0, alvo: "proprias" }
        ]
    },

    {
        id: 19,
        nome: "Criatura 19",
        tipo: "criatura",
        defesa: 5,
        ataque: 4,
        custo: 4,
        imagem: "imagens/cards/criaturas/19.png",
        descricao: "Jogar: recupere 2 pontos de vida. Cemitério: compre 1 carta.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 2 },
            { gatilho: "cemiterio", acao: "comprarCarta", quantidade: 1 }
        ]
    },

    {
        id: 20,
        nome: "Criatura 20",
        tipo: "criatura",
        defesa: 9,
        ataque: 10,
        custo: 10,
        imagem: "imagens/cards/criaturas/20.png",
        descricao: "Jogar: destrua uma criatura inimiga. Aura: esta criatura recebe +2/+2.",
        efeitos: [
            { gatilho: "campo", acao: "destruirCriaturaInimiga" },
            { gatilho: "aura", acao: "modificarAtributos", ataque: 2, defesa: 2 }
        ]
    },

    // =============================================================
    // Terrenos não possuem ataque, não atacam e permanecem no campo.
    // =============================================================

    {
        id: 21,
        nome: "Terreno 1",
        tipo: "terreno",
        defesa: 4,
        custo: 2,
        imagem: "imagens/cards/terrenos/1.png",
        descricao: "Aura: suas criaturas recebem +1 de defesa.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 1, alvo: "proprias" }
        ]
    },
    {
        id: 22,
        nome: "Terreno 2",
        tipo: "terreno",
        defesa: 5,
        custo: 3,
        imagem: "imagens/cards/terrenos/2.png",
        descricao: "Aura: suas criaturas recebem +1 de ataque.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 0, alvo: "proprias" }
        ]
    },
    {
        id: 23,
        nome: "Terreno 3",
        tipo: "terreno",
        defesa: 3,
        custo: 2,
        imagem: "imagens/cards/terrenos/3.png",
        descricao: "Aura: suas criaturas recebem +1/+1.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 1, alvo: "proprias" }
        ]
    },
    {
        id: 24,
        nome: "Terreno 4",
        tipo: "terreno",
        defesa: 6,
        custo: 4,
        imagem: "imagens/cards/terrenos/4.png",
        descricao: "Aura: suas criaturas recebem +2 de defesa.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 2, alvo: "proprias" }
        ]
    },
    {
        id: 25,
        nome: "Terreno 5",
        tipo: "terreno",
        defesa: 4,
        custo: 3,
        imagem: "imagens/cards/terrenos/5.png",
        descricao: "Aura: suas criaturas recebem +2 de ataque.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 2, defesa: 0, alvo: "proprias" }
        ]
    },
    {
        id: 26,
        nome: "Terreno 6",
        tipo: "terreno",
        defesa: 7,
        custo: 5,
        imagem: "imagens/cards/terrenos/6.png",
        descricao: "Aura: suas criaturas recebem +1/+1.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 1, alvo: "proprias" }
        ]
    },
    {
        id: 27,
        nome: "Terreno 7",
        tipo: "terreno",
        defesa: 5,
        custo: 3,
        imagem: "imagens/cards/terrenos/7.png",
        descricao: "Aura: suas criaturas recebem +1 de defesa.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 1, alvo: "proprias" }
        ]
    },
    {
        id: 28,
        nome: "Terreno 8",
        tipo: "terreno",
        defesa: 6,
        custo: 4,
        imagem: "imagens/cards/terrenos/8.png",
        descricao: "Aura: suas criaturas recebem +1 de ataque.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 0, alvo: "proprias" }
        ]
    },
    {
        id: 29,
        nome: "Terreno 9",
        tipo: "terreno",
        defesa: 8,
        custo: 6,
        imagem: "imagens/cards/terrenos/9.png",
        descricao: "Aura: suas criaturas recebem +1 de ataque e +2 de defesa.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 2, alvo: "proprias" }
        ]
    },
    {
        id: 30,
        nome: "Terreno 10",
        tipo: "terreno",
        defesa: 4,
        custo: 2,
        imagem: "imagens/cards/terrenos/10.png",
        descricao: "Aura: suas criaturas recebem +2 de ataque.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 2, defesa: 0, alvo: "proprias" }
        ]
    },
    {
        id: 31,
        nome: "Terreno 11",
        tipo: "terreno",
        defesa: 7,
        custo: 5,
        imagem: "imagens/cards/terrenos/11.png",
        descricao: "Aura: suas criaturas recebem +2 de defesa.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 2, alvo: "proprias" }
        ]
    },
    {
        id: 32,
        nome: "Terreno 12",
        tipo: "terreno",
        defesa: 5,
        custo: 3,
        imagem: "imagens/cards/terrenos/12.png",
        descricao: "Aura: suas criaturas recebem +1/+1.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 1, alvo: "proprias" }
        ]
    },
    {
        id: 33,
        nome: "Terreno 13",
        tipo: "terreno",
        defesa: 9,
        custo: 7,
        imagem: "imagens/cards/terrenos/13.png",
        descricao: "Aura: suas criaturas recebem +2 de ataque e +1 de defesa.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 2, defesa: 1, alvo: "proprias" }
        ]
    },
    {
        id: 34,
        nome: "Terreno 14",
        tipo: "terreno",
        defesa: 3,
        custo: 2,
        imagem: "imagens/cards/terrenos/14.png",
        descricao: "Aura: suas criaturas recebem +1 de defesa.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 1, alvo: "proprias" }
        ]
    },
    {
        id: 35,
        nome: "Terreno 15",
        tipo: "terreno",
        defesa: 6,
        custo: 4,
        imagem: "imagens/cards/terrenos/15.png",
        descricao: "Aura: suas criaturas recebem +1 de ataque.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 0, alvo: "proprias" }
        ]
    },
    {
        id: 36,
        nome: "Terreno 16",
        tipo: "terreno",
        defesa: 8,
        custo: 6,
        imagem: "imagens/cards/terrenos/16.png",
        descricao: "Aura: suas criaturas recebem +2/+2.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 2, defesa: 2, alvo: "proprias" }
        ]
    },
    {
        id: 37,
        nome: "Terreno 17",
        tipo: "terreno",
        defesa: 5,
        custo: 3,
        imagem: "imagens/cards/terrenos/17.png",
        descricao: "Aura: suas criaturas recebem +2 de defesa.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 0, defesa: 2, alvo: "proprias" }
        ]
    },
    {
        id: 38,
        nome: "Terreno 18",
        tipo: "terreno",
        defesa: 7,
        custo: 5,
        imagem: "imagens/cards/terrenos/18.png",
        descricao: "Aura: suas criaturas recebem +2 de ataque.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 2, defesa: 0, alvo: "proprias" }
        ]
    },
    {
        id: 39,
        nome: "Terreno 19",
        tipo: "terreno",
        defesa: 9,
        custo: 7,
        imagem: "imagens/cards/terrenos/19.png",
        descricao: "Aura: suas criaturas recebem +1/+1.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 1, defesa: 1, alvo: "proprias" }
        ]
    },
    {
        id: 40,
        nome: "Terreno 20",
        tipo: "terreno",
        defesa: 10,
        custo: 8,
        imagem: "imagens/cards/terrenos/20.png",
        descricao: "Aura: suas criaturas recebem +2/+2.",
        efeitos: [
            { gatilho: "aura", acao: "modificarAtributos", ataque: 2, defesa: 2, alvo: "proprias" }
        ]
    }

    ,

    // =============================================================
    // Magias executam seus efeitos ao serem usadas e depois vão para o cemitério.
    // Fonte da imagem (acesso em 30/11/2026): https://gatherer.wizards.com/M11/pt-br/149/lightning-bolt
    // =============================================================

    {
        id: 41,
        nome: "Magia 1",
        tipo: "magia",
        custo: 2,
        imagem: "imagens/cards/magias/1.png",
        descricao: "Jogar: cause 3 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 3 }
        ]
    },
    {
        id: 42,
        nome: "Magia 2",
        tipo: "magia",
        custo: 2,
        imagem: "imagens/cards/magias/2.png",
        descricao: "Jogar: recupere 3 pontos de vida.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 3 }
        ]
    },
    {
        id: 43,
        nome: "Magia 3",
        tipo: "magia",
        custo: 3,
        imagem: "imagens/cards/magias/3.png",
        descricao: "Jogar: compre 2 cartas.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 2 }
        ]
    },
    {
        id: 44,
        nome: "Magia 4",
        tipo: "magia",
        custo: 2,
        imagem: "imagens/cards/magias/4.png",
        descricao: "Jogar: cause 2 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 2 }
        ]
    },
    {
        id: 45,
        nome: "Magia 5",
        tipo: "magia",
        custo: 3,
        imagem: "imagens/cards/magias/5.png",
        descricao: "Jogar: recupere 5 pontos de vida.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 5 }
        ]
    },
    {
        id: 46,
        nome: "Magia 6",
        tipo: "magia",
        custo: 6,
        imagem: "imagens/cards/magias/6.png",
        descricao: "Jogar: destrua uma criatura inimiga.",
        efeitos: [
            { gatilho: "campo", acao: "destruirCriaturaInimiga" }
        ]
    },
    {
        id: 47,
        nome: "Magia 7",
        tipo: "magia",
        custo: 1,
        imagem: "imagens/cards/magias/7.png",
        descricao: "Jogar: compre 1 carta.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 1 }
        ]
    },
    {
        id: 48,
        nome: "Magia 8",
        tipo: "magia",
        custo: 4,
        imagem: "imagens/cards/magias/8.png",
        descricao: "Jogar: cause 4 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 4 }
        ]
    },
    {
        id: 49,
        nome: "Magia 9",
        tipo: "magia",
        custo: 4,
        imagem: "imagens/cards/magias/9.png",
        descricao: "Jogar: recupere 4 pontos de vida.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 4 }
        ]
    },
    {
        id: 50,
        nome: "Magia 10",
        tipo: "magia",
        custo: 7,
        imagem: "imagens/cards/magias/10.png",
        descricao: "Jogar: destrua uma criatura inimiga.",
        efeitos: [
            { gatilho: "campo", acao: "destruirCriaturaInimiga" }
        ]
    },
    {
        id: 51,
        nome: "Magia 11",
        tipo: "magia",
        custo: 5,
        imagem: "imagens/cards/magias/11.png",
        descricao: "Jogar: cause 5 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 5 }
        ]
    },
    {
        id: 52,
        nome: "Magia 12",
        tipo: "magia",
        custo: 4,
        imagem: "imagens/cards/magias/12.png",
        descricao: "Jogar: compre 2 cartas.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 2 }
        ]
    },
    {
        id: 53,
        nome: "Magia 13",
        tipo: "magia",
        custo: 5,
        imagem: "imagens/cards/magias/13.png",
        descricao: "Jogar: recupere 6 pontos de vida.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 6 }
        ]
    },
    {
        id: 54,
        nome: "Magia 14",
        tipo: "magia",
        custo: 1,
        imagem: "imagens/cards/magias/14.png",
        descricao: "Jogar: cause 1 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 1 }
        ]
    },
    {
        id: 55,
        nome: "Magia 15",
        tipo: "magia",
        custo: 8,
        imagem: "imagens/cards/magias/15.png",
        descricao: "Jogar: destrua uma criatura inimiga.",
        efeitos: [
            { gatilho: "campo", acao: "destruirCriaturaInimiga" }
        ]
    },
    {
        id: 56,
        nome: "Magia 16",
        tipo: "magia",
        custo: 6,
        imagem: "imagens/cards/magias/16.png",
        descricao: "Jogar: compre 3 cartas.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 3 }
        ]
    },
    {
        id: 57,
        nome: "Magia 17",
        tipo: "magia",
        custo: 7,
        imagem: "imagens/cards/magias/17.png",
        descricao: "Jogar: cause 6 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 6 }
        ]
    },
    {
        id: 58,
        nome: "Magia 18",
        tipo: "magia",
        custo: 2,
        imagem: "imagens/cards/magias/18.png",
        descricao: "Jogar: recupere 2 pontos de vida.",
        efeitos: [
            { gatilho: "campo", acao: "recuperarVida", quantidade: 2 }
        ]
    },
    {
        id: 59,
        nome: "Magia 19",
        tipo: "magia",
        custo: 2,
        imagem: "imagens/cards/magias/19.png",
        descricao: "Jogar: compre 1 carta.",
        efeitos: [
            { gatilho: "campo", acao: "comprarCarta", quantidade: 1 }
        ]
    },
    {
        id: 60,
        nome: "Magia 20",
        tipo: "magia",
        custo: 9,
        imagem: "imagens/cards/magias/20.png",
        descricao: "Jogar: cause 8 de dano ao inimigo.",
        efeitos: [
            { gatilho: "campo", acao: "causarDano", quantidade: 8 }
        ]
    }

];
