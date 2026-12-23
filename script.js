
// ========================================
// KZ DIGITAL - FUNCIONALIDADES
// ========================================

// NÚMERO DO WHATSAPP
const numeroWhatsapp = "5511981387928";

// ========================================
// FUNÇÃO PARA ABRIR O WHATSAPP
// ========================================

function abrirWhatsApp(mensagem) {
    const mensagemCodificada = encodeURIComponent(mensagem);

    const link = `https://wa.me/${numeroWhatsapp}?text=${mensagemCodificada}`;

    window.open(link, "_blank", "noopener,noreferrer");
}

// ========================================
// BOTÃO PRINCIPAL DE CONTATO
// ========================================

const botaoWhatsapp = document.getElementById("whatsapp");

if (botaoWhatsapp) {
    botaoWhatsapp.addEventListener("click", function () {

        const mensagem =
            "Olá! Conheci a KZ Digital e gostaria de solicitar um orçamento para meu projeto.";

        abrirWhatsApp(mensagem);
    });
}

// ========================================
// BOTÕES DOS PLANOS
// ========================================

const botoesPlanos = document.querySelectorAll(
    ".plano-card .botao"
);

botoesPlanos.forEach(function (botao) {

    botao.addEventListener("click", function (evento) {

        evento.preventDefault();

        const planoCard = botao.closest(".plano-card");

        const nomePlano = planoCard
            .querySelector("h3")
            .textContent.trim();

        const mensagem =
            `Olá! Tenho interesse no Plano ${nomePlano} da KZ Digital. Gostaria de mais informações e de solicitar um orçamento.`;

        abrirWhatsApp(mensagem);

    });

});
