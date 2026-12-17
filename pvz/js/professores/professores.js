(function () {
    function criarSpritesProfessor(pasta, prefixo, total = 12) {
        return Array.from(
            { length: total },
            (_, indice) =>
                `../images/game/personagens/professores/${pasta}/${prefixo}${indice + 1}.png`
        );
    }

    window.CATALOGO_PROFESSORES = {
        daniel: {
            custo: 100,
            hp: 300,
            cadencia: 1.425,
            dano: 20,
            velocidadeTiro: 560,
            profile: "../images/game/personagens/profiles/daniel-profile.png",
            sprites: criarSpritesProfessor("daniel", "daniel"),
            spriteTiro: "../images/weapons/daniel.png"
        },

        thais: {
            custo: 125,
            hp: 100,
            cadencia: 1.425,
            dano: 20,
            velocidadeTiro: 560,
            tirosAteParalisar: 4,
            duracaoParalisia: 2,
            profile: "../images/game/personagens/profiles/thais-profile.png",
            sprites: criarSpritesProfessor("thais", "thais"),
            spriteTiro: "../images/weapons/thais.png"
        },

        lucas: {
            custo: 100,
            hp: 400,
            tipoAtaque: "corpo-a-corpo",
            recargaGolpe: 17,
            atrasoImpacto: 5 / 12,
            profile: "../images/game/personagens/profiles/lucas-profile.png",
            sprites: criarSpritesProfessor("lucas", "lucas", 24),
            spriteTiro: "../images/weapons/lucas.png"
        },

        marcus: {
            custo: 150,
            hp: 4000,
            naoAtaca: true,
            profile: "../images/game/personagens/profiles/marcus-profile.png",
            sprites: criarSpritesProfessor("marcus", "marcus"),
            spriteTiro: "../images/weapons/marcus.png"
        },

        nacif: {
            custo: 150,
            hp: 300,
            tipoAtaque: "bomba",
            tempoAteExplodir: 2,
            raioExplosao: 1,
            imuneDano: true,
            profile: "../images/game/personagens/profiles/nacif-profile.png",
            sprites: criarSpritesProfessor("nacif", "nacif"),
            spriteTiro: ""
        },

        philipe: {
            custo: 150,
            hp: 300,
            cadencia: 1.425,
            dano: 20,
            velocidadeTiro: 560,
            reducaoLentidao: 0.50,
            duracaoLentidao: 3,
            profile: "../images/game/personagens/profiles/philipe-profile.png",
            sprites: criarSpritesProfessor("philipe", "philipe"),
            spriteTiro: "../images/weapons/philipe.png"
        },

        glaucia: {
            custo: 225,
            hp: 350,
            cadencia: 1.5,
            dano: 45,
            velocidadeTiro: 580,
            danoQueimadura: 15,
            duracaoQueimadura: 2,
            profile: "../images/game/personagens/profiles/glaucia-profile.png",
            sprites: criarSpritesProfessor("glaucia", "glaucia"),
            spriteTiro: "../images/weapons/glaucia.png"
        },

        fabricio: {
            custo: 300,
            hp: 450,
            tipoAtaque: "laser",
            danoLaserPorSegundo: 70 / 1.5,
            alcanceLaserLinhas: 1,
            profile: "../images/game/personagens/profiles/fabricio-profile.png",
            sprites: criarSpritesProfessor("fabricio", "fabricio"),
            spriteTiro: "../images/weapons/fabricio.png"
        }
    };
})();