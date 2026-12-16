/* Lógica e recursos específicos do zumbi: trote.
 * Carregado antes de zumbis.js; a entidade-base cuida do ciclo comum.
 */
(function (global) {
    global.DefinicoesZumbis = global.DefinicoesZumbis || {};
    
    global.DefinicoesZumbis["trote"] = {
        pastaSprites: "trote",
        estadoMovimento: "correr",
        estadoAtaque: "bater",
        // O Trote usa corrida e mantém o salto controlado pela entidade-base.
        estadoEmMovimento: "correr",
        podePular: true,

        // Hook individual: pode ser ampliado sem alterar a entidade compartilhada.
        atualizar(zumbi, dt) { /* comportamento específico */ }
    };
})(window);
