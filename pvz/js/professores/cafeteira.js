(function () {
    const CONFIG_CAFETEIRA = {
        custo: 50,
        hp: 300,
        intervaloProducao: 8,
        valorGota: 25,

        sprites: Array.from(
            { length: 12 },
            (_, indice) => `../images/game/personagens/professores/cafeteira/cafeteira${indice + 1}.png`
        ),

        profile: "../images/game/personagens/professores/cafeteira/cafeteira1.png",

        spriteGota: "../images/game/itens/cafe-gota.png"
    };

    function aplicarFrameCafeteira(cafeteira, indiceFrame) {
        const sprites = cafeteira?.cfg?.sprites || CONFIG_CAFETEIRA.sprites;
        if (!Array.isArray(sprites) || sprites.length === 0) return;

        const indiceValido = Math.max(0, Math.min(sprites.length - 1, indiceFrame));
        cafeteira.frameIdx = indiceValido;

        if (cafeteira.el) {
            cafeteira.el.src = sprites[indiceValido];
        }
    }

    function criarGota(controller, cafeteira) {
        if (!controller?.camadaCafes) return;

        const gota = document.createElement("button");

        gota.type = "button";
        gota.className = "cafe-item";
        gota.title = `Coletar café (+${CONFIG_CAFETEIRA.valorGota})`;

        const img = document.createElement("img");

        img.src = CONFIG_CAFETEIRA.spriteGota;
        img.alt = "Gota de café";

        gota.appendChild(img);

        const x = Math.max(20, cafeteira.x + 28);
        const y = Math.max(20, cafeteira.y - 38);

        gota.style.left = `${x}px`;
        gota.style.top = `${y}px`;

        let coletado = false;

        gota.addEventListener("click", () => {
            if (coletado || controller.encerrada) return;

            coletado = true;

            controller.cafeRecurso += CONFIG_CAFETEIRA.valorGota;

            controller._atualizarHud();

            gota.remove();
        });

        controller.camadaCafes.appendChild(gota);

        if (Array.isArray(controller._quedasAtivas)) {
            controller._quedasAtivas.push({
                el: gota,
                x,
                y,
                yLimite: y,
                velocidade: 0,
                coletadoRef: () => coletado
            });
        }

        const fatorVelocidade = Math.max(
            0.25,
            controller.velocidadeJogo || 1
        );

        const duracao = Math.max(
            1500,
            Math.round(9000 / fatorVelocidade)
        );

        const timer = window.setTimeout(() => {
            if (!coletado && gota.isConnected) {
                gota.remove();
            }
        }, duracao);

        if (Array.isArray(controller.timers)) {
            controller.timers.push(timer);
        }
    }

    window.CAFETEIRA_CONFIG = CONFIG_CAFETEIRA;

    window.Cafeteira = {
        config: CONFIG_CAFETEIRA,

        criarGota,

        aplicarFrameCafeteira,

        atualizar(cafeteira, dt, controller) {
            if (
                !cafeteira ||
                !cafeteira.ativo ||
                !controller ||
                controller.encerrada
            ) {
                return;
            }

            if (cafeteira.tempoProducao === undefined) {
                cafeteira.tempoProducao = 0;
                aplicarFrameCafeteira(cafeteira, 0);
            }

            cafeteira.tempoProducao += dt;

            const totalFrames = (cafeteira.cfg?.sprites || CONFIG_CAFETEIRA.sprites).length;

            if (cafeteira.tempoProducao >= CONFIG_CAFETEIRA.intervaloProducao) {
                cafeteira.tempoProducao -= CONFIG_CAFETEIRA.intervaloProducao;

                // Volta para o frame 1 (índice 0) ao dropar a gota
                aplicarFrameCafeteira(cafeteira, 0);
                criarGota(controller, cafeteira);
                return;
            }

            const progresso = Math.max(
                0,
                Math.min(0.9999, cafeteira.tempoProducao / CONFIG_CAFETEIRA.intervaloProducao)
            );
            const indiceFrame = Math.floor(progresso * totalFrames);
            aplicarFrameCafeteira(cafeteira, indiceFrame);
        }
    };
})();