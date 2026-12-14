(function () {
    const registro = window.LogicaProfessores;

    registro.glaucia = {
        atualizar(prof, dt, jogo) {
            const cfg = prof.cfg || {};
            const cadencia = cfg.cadencia || 1.5;
            const alcance = cfg.alcanceCone || (1920 / 9) * 2;
            const dano = cfg.dano || 45;
            const danoQueimadura = cfg.danoQueimadura || 15;
            const duracaoQueimadura = cfg.duracaoQueimadura || 2;

            prof.tempoAtaque = (prof.tempoAtaque || 0) + dt;

            // A Gláucia só ataca quando há zumbis à sua frente, dentro do alcance do cone.
            const alvosNaFrente = (jogo.zumbisAtivos || []).filter((z) => {
                if (!z?.vivo) return false;
                const distanciaX = z.x - (prof.x + 25);
                return distanciaX >= 0 && distanciaX <= alcance &&
                    Math.abs(z.linha - prof.linha) <= 2;
            });

            jogo._atualizarAnimacaoProfessor(prof, dt, alvosNaFrente.length > 0);

            if (alvosNaFrente.length === 0 || prof.tempoAtaque < cadencia) return;
            prof.tempoAtaque -= cadencia;

            const base = jogo.camadaTiros || jogo.camadaProfessores;
            const rectBase = base?.getBoundingClientRect();
            const escala = jogo._obterEscalaAtual?.() || 1;
            const origemX = prof.x + 38;
            const origemY = prof.y;
            const alturaLinha = jogo.linhas?.[prof.linha]?.el?.getBoundingClientRect()?.height / escala || 180;
            const aberturaMaxima = alturaLinha * 1.5;

            // O cone abre progressivamente à medida que avança para a direita.
            const alvos = alvosNaFrente.filter((z) => {
                const distanciaX = z.x - origemX;
                if (distanciaX < 0 || distanciaX > alcance) return false;

                const linhaZumbi = jogo.linhas?.[z.linha]?.el;
                const rectLinha = linhaZumbi?.getBoundingClientRect();
                const centroY = rectLinha && rectBase
                    ? ((rectLinha.top + rectLinha.height / 2 - rectBase.top) / escala)
                    : (origemY + (z.linha - prof.linha) * alturaLinha);
                const aberturaNestePonto = (distanciaX / alcance) * aberturaMaxima;
                return Math.abs(centroY - origemY) <= aberturaNestePonto + alturaLinha * 0.12;
            });

            if (alvos.length === 0) return;

            // Efeito visual: labareda larga e irregular, semelhante à referência.
            // O SVG usa bordas onduladas e camadas amarelas/alaranjadas para
            // parecer uma massa de fogo contínua, em vez de um triângulo liso.
            if (base && rectBase) {
                const ns = "http://www.w3.org/2000/svg";
                const largura = alcance;
                const altura = aberturaMaxima * 2;
                const fogo = document.createElementNS(ns, "svg");
                fogo.setAttribute("viewBox", `0 0 ${largura} ${altura}`);
                fogo.setAttribute("preserveAspectRatio", "none");
                fogo.setAttribute("aria-hidden", "true");
                Object.assign(fogo.style, {
                    position: "absolute",
                    left: `${origemX}px`,
                    top: `${origemY - aberturaMaxima}px`,
                    width: `${largura}px`,
                    height: `${altura}px`,
                    overflow: "visible",
                    pointerEvents: "none",
                    zIndex: "12",
                    opacity: "0",
                    mixBlendMode: "screen"
                });

                fogo.innerHTML = `
                    <defs>
                        <linearGradient id="glaucia-fogo-externo-${prof.linha}" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0" stop-color="#fff9bd" stop-opacity=".98"/>
                            <stop offset=".12" stop-color="#ffe36a" stop-opacity=".99"/>
                            <stop offset=".42" stop-color="#ff9b16" stop-opacity=".98"/>
                            <stop offset=".76" stop-color="#ff6500" stop-opacity=".94"/>
                            <stop offset="1" stop-color="#ff4b00" stop-opacity=".16"/>
                        </linearGradient>
                        <linearGradient id="glaucia-fogo-interno-${prof.linha}" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stop-color="#ff7100" stop-opacity=".10"/>
                            <stop offset=".5" stop-color="#fff5a0" stop-opacity=".94"/>
                            <stop offset="1" stop-color="#ff7100" stop-opacity=".12"/>
                        </linearGradient>
                        <filter id="glaucia-fogo-organico-${prof.linha}" x="-2%" y="-3%" width="104%" height="106%">
                            <feTurbulence type="fractalNoise" baseFrequency=".018 .035" numOctaves="1" seed="11" result="ruido"/>
                            <feDisplacementMap in="SourceGraphic" in2="ruido" scale="2" xChannelSelector="R" yChannelSelector="G"/>
                        </filter>
                    </defs>
                    <g filter="url(#glaucia-fogo-organico-${prof.linha})">
                        <!-- Cone como na referência: ponta estreita à esquerda, laterais diagonais e recortes agudos somente na borda da frente. -->
                        <path fill="url(#glaucia-fogo-externo-${prof.linha})" d="
                            M 0 ${altura*.50}
                            L ${largura*.12} ${altura*.43}
                            L ${largura*.28} ${altura*.32}
                            L ${largura*.47} ${altura*.22}
                            L ${largura*.66} ${altura*.12}
                            L ${largura*.88} ${altura*.015}
                            L ${largura*.80} ${altura*.23}
                            L ${largura*.99} ${altura*.32}
                            L ${largura*.79} ${altura*.46}
                            L ${largura*.96} ${altura*.59}
                            L ${largura*.77} ${altura*.61}
                            L ${largura*.90} ${altura*.83}
                            L ${largura*.66} ${altura*.77}
                            L ${largura*.75} ${altura*.985}
                            L ${largura*.52} ${altura*.87}
                            L ${largura*.32} ${altura*.72}
                            L ${largura*.14} ${altura*.59}
                            Z"/>
                        <!-- Núcleo luminoso acompanha o mesmo formato pontudo do cone. -->
                        <path fill="url(#glaucia-fogo-interno-${prof.linha})" opacity=".82" d="
                            M ${largura*.015} ${altura*.50}
                            L ${largura*.22} ${altura*.42}
                            L ${largura*.43} ${altura*.31}
                            L ${largura*.68} ${altura*.20}
                            L ${largura*.87} ${altura*.08}
                            L ${largura*.81} ${altura*.30}
                            L ${largura*.94} ${altura*.34}
                            L ${largura*.78} ${altura*.49}
                            L ${largura*.91} ${altura*.59}
                            L ${largura*.76} ${altura*.64}
                            L ${largura*.84} ${altura*.81}
                            L ${largura*.64} ${altura*.73}
                            L ${largura*.69} ${altura*.89}
                            L ${largura*.46} ${altura*.77}
                            L ${largura*.23} ${altura*.61}
                            Z"/>
                    </g>`;

                base.appendChild(fogo);
                fogo.animate(
                    [
                        { opacity: 0, transform: "scaleX(.12)" },
                        { opacity: 1, transform: "scaleX(1)" },
                        { opacity: .92, transform: "scaleX(1)" },
                        { opacity: 0, transform: "scaleX(1.04)" }
                    ],
                    { duration: 560, easing: "ease-out", fill: "forwards" }
                ).onfinish = () => fogo.remove();
            }

            // Dano em área: cada zumbi dentro do cone recebe o impacto e a queimadura.
            for (const z of alvos) {
                if (!z.vivo) continue;
                const morreu = z.receberDano(dano);
                if (!morreu) z.aplicarQueimadura?.(danoQueimadura, duracaoQueimadura);
                window.ModuloZumbis?.atualizarVisualZumbi?.(z);
                if (morreu) jogo._removerZumbi(z, true);
            }

            jogo._tocarSomJogo("../audio/tiros/fogo.mp3", "efeitos", 0.55);
            prof.tirosDados = (prof.tirosDados || 0) + 1;
        }
    };
})();
