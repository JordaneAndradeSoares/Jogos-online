function abrirJogo(url) {
    const iframeJogo = document.getElementById("iframe-jogo");
    const jogoAberto = document.getElementById("jogo-aberto");

    // Verifica se o mesmo jogo já está aberto
    if (
        jogoAberto.style.display === "block" &&
        iframeJogo.getAttribute("src") === url
    ) {
        // Fecha o jogo e interrompe sua execução
        jogoAberto.style.display = "none";
        iframeJogo.src = "";
        return;
    }

    // Abre o jogo selecionado
    iframeJogo.src = url;
    jogoAberto.style.display = "block";

    // Desloca a página suavemente até o jogo
    jogoAberto.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Adiciona suporte ao teclado nos cartões de jogos
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".codigo-item").forEach(item => {
        item.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                item.click();
            }
        });
    });
});