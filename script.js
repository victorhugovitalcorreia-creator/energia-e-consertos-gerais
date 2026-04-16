/**
 * Função para redirecionar para o WhatsApp com mensagem automática
 * @param {string} servico - Nome do serviço selecionado
 * @param {string} valor - Valor base do serviço
 */
function solicitarServico(servico, valor) {
    // 1. Defina o seu número de telefone aqui (DDD + Número)
    // Exemplo: 55 11 99999-9999 -> 5511999999999
    const meuTelefone = "+55 61 991295469"; 

    // 2. Cria a mensagem personalizada
    const mensagem = `Olá Moisaniel! Vi no site o serviço de "${servico}" por R$ ${valor} e gostaria de mais informações.`;

    // 3. Codifica a mensagem para o formato de URL
    const mensagemCodificada = encodeURIComponent(mensagem);

    // 4. Cria o link final da API do WhatsApp
    const urlWhatsapp = `https://api.whatsapp.com/send?phone=${meuTelefone}&text=${mensagemCodificada}`;

    // 5. Abre em uma nova aba
    window.open(urlWhatsapp, '_blank');
}