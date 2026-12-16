/* Lógica e recursos específicos do zumbi: viciado.
 * Carregado antes de zumbis.js; a entidade-base cuida do ciclo comum.
 */
(function (global) {
    global.DefinicoesZumbis = global.DefinicoesZumbis || {};
    
    global.DefinicoesZumbis["viciado"] = {
        pastaSprites: "viciado",
        estadoMovimento: "andar_celular",
        estadoAtaque: "bater_fase2",
        // Ao perder o celular, passa a usar a animação de corrida/fase 2.
        estadoSemCelular: "correr",
        estadoComCelular: "andar_celular",

        // Hook individual: pode ser ampliado sem alterar a entidade compartilhada.
        atualizar(zumbi, dt) { /* comportamento específico */ }
    };
})(window);
