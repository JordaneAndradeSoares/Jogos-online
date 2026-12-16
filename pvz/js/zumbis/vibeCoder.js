/* Lógica e recursos específicos do zumbi: vibe_coder.
 * Carregado antes de zumbis.js; a entidade-base cuida do ciclo comum.
 */
(function (global) {
    global.DefinicoesZumbis = global.DefinicoesZumbis || {};
    
    global.DefinicoesZumbis["vibe_coder"] = {
        pastaSprites: "vibeCoder",
        estadoMovimento: "andar",
        estadoAtaque: "bater",
        // Hook individual: pode ser ampliado sem alterar a entidade compartilhada.
        atualizar(zumbi, dt) { /* comportamento específico */ }
    };
})(window);
