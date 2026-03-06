function abrirWhatsApp() {
    const numero = "5521964840291";
    const mensagem = "Olá, Gostaria de agendar uma consulta jurídica com Dr. Paulo Nascimento.";
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}