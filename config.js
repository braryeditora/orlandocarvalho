/*
 * OC-SITE-01 · Configuração central da página
 * ------------------------------------------------------------------
 * Edite APENAS este arquivo para atualizar contatos e links.
 * Campo vazio ("") = link ainda não confirmado. Nesse caso a página
 * NÃO exibe link quebrado: o botão correspondente abre o WhatsApp
 * com uma mensagem específica sobre o assunto (ou o item fica oculto).
 */
window.OC_CONFIG = {
  contato: {
    whatsapp: "5521983461734",               // apenas dígitos, com DDI
    whatsappExibicao: "+55 21 98346-1734",
    email: "contato@braryeditora.com",
    mensagemPadrao: "Olá, Orlando. Conheci sua página e gostaria de conversar sobre um projeto."
  },

  links: {
    // Ecossistema
    braryEditora: "https://braryeditora.com.br",
    braryInstitute: "https://brary-institute-site.vercel.app/",
    iged: "",        // URL pública do Programa de Estruturação Organizacional com IGED™ (pendente)
    builder: "",     // URL pública do Brary Builder (pendente)

    // Redes e conteúdos
    instagram: "https://www.instagram.com/orlandocarvalho.gm/",
    linkedin: "",    // URL oficial do LinkedIn (pendente de confirmação)
    youtube: "",     // URL oficial do canal no YouTube (pendente de confirmação)
    podcast: "",     // canal/episódios de "O que tem dentro?" (pendente)

    // Livros (página de venda ou da obra; vazio = botão de interesse via WhatsApp)
    livroSeEstaDificil: "",
    livroQualVoz: "",
    livroNetworker: "",
    livroSunDecks: "",
    livroEugenol: ""
  },

  // Produção intelectual: mantenha false até existir ao menos um artigo aprovado e publicado em /artigos/
  artigos: { ativo: false },

  // Mensagens enviadas quando o link do assunto ainda não está configurado
  mensagensAssunto: {
    iged: "Olá, Orlando. Gostaria de conhecer o Programa de Estruturação Organizacional com IGED™.",
    builder: "Olá, Orlando. Gostaria de conhecer o Brary Builder.",
    livroSeEstaDificil: "Olá, Orlando. Tenho interesse no livro “Se está difícil é porque faltam ferramentas”.",
    livroQualVoz: "Olá, Orlando. Tenho interesse no livro “Qual voz você está ouvindo?”.",
    livroNetworker: "Olá, Orlando. Tenho interesse no livro “Sejam lembrados: Networker”.",
    livroSunDecks: "Olá, Orlando. Tenho interesse no livro “Bring Back the Sun Decks”.",
    livroEugenol: "Olá, Orlando. Tenho interesse no livro “Eugenol e outros segredos do cravo”.",
    podcast: "Olá, Orlando. Gostaria de acompanhar o podcast “O que tem dentro?”."
  }
};
