/* Lógica e recursos específicos do zumbi: formando.
 * Carregado antes de zumbis.js; a entidade-base cuida do ciclo comum.
 */
(function (global) {
    global.DefinicoesZumbis = global.DefinicoesZumbis || {};
    
    global.DefinicoesZumbis["formando"] = {
        pastaSprites: "formando",
        estadoMovimento: "andar",
        estadoAtaque: "bater",
        // Hook individual: pode ser ampliado sem alterar a entidade compartilhada.
        atualizar(zumbi, dt) { /* comportamento específico */ }
    };
})(window);
