/* Lógica e recursos específicos do zumbi: doutorando.
 * Carregado antes de zumbis.js; a entidade-base cuida do ciclo comum.
 */
(function (global) {
    global.DefinicoesZumbis = global.DefinicoesZumbis || {};
    
    global.DefinicoesZumbis["doutorando"] = {
        pastaSprites: "doutorando",
        estadoMovimento: "andar",
        estadoAtaque: "bater",
        // A troca de linha é temporizada pela entidade-base; os parâmetros
        // específicos permanecem no catálogo do Doutorando.
        trocaLinha: true,

        // Hook individual: pode ser ampliado sem alterar a entidade compartilhada.
        atualizar(zumbi, dt) { /* comportamento específico */ }
    };
})(window);
