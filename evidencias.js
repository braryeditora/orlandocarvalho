/*
 * OC-SITE-01 · Evidências públicas (ECI na prática, depoimentos e vídeos)
 * ------------------------------------------------------------------
 * ATENÇÃO: este arquivo é PÚBLICO — qualquer visitante pode lê-lo no navegador.
 * A trava autorizado + publico é regra de EXIBIÇÃO, não de confidencialidade.
 * Inclua SOMENTE materiais com autorização de divulgação confirmada por escrito.
 * Rascunhos, materiais em análise ou sem autorização NÃO entram aqui
 * (mantenha-os fora do repositório ou na pasta docs, que não é publicada).
 *
 * Enquanto as listas estiverem vazias, a seção "ECI na prática" não aparece no site.
 * Instruções e exemplos completos: docs/GUIA_EVIDENCIAS_E_SEO.md
 */
window.OC_EVIDENCIAS = {
  projetos: [
    // { id, titulo, segmento, natureza, periodo, estagio, contexto, intervencao,
    //   materializacao: [..], evidencias: [{ tipo: "imagem"|"video", ... }],
    //   destaque: true|false, ordem: 1, autorizado: true, publico: true }
  ],
  depoimentos: [
    // { id, nome, cargo, organizacao, segmento, projeto, data,
    //   trecho: SOMENTE frase literal com transcrição validada (aparece como citação),
    //   descricao: descrição factual do vídeo, usada quando não há trecho validado (sem aspas),
    //   ambito: "eci" (padrão) | "trajetoria" (registros anteriores à formalização da ECI),
    //   foto, video: { ... }, ordem: 1, autorizado: true, publico: true }
    //
    // Vídeos enviados pelos próprios clientes para publicação (registro: mensagens guardadas pelo fundador).
    // Sem transcrição validada → sem citação; apenas descrição factual.
    // ambito "trajetoria" até o fundador confirmar se a intervenção foi conduzida formalmente sob a ECI.
    {
      id: "adriano-melo",
      nome: "Adriano Melo",
      cargo: "CEO da Veredo Agro",
      descricao: "Depoimento em vídeo sobre o trabalho desenvolvido com Orlando Carvalho.",
      ambito: "trajetoria",
      video: { fonte: "youtube", youtubeId: "qzhsKdY3ik8", thumb: "assets/img/depoimentos/adriano-melo.webp", formato: "horizontal", titulo: "Depoimento de Adriano Melo" },
      ordem: 1, autorizado: true, publico: true
    },
    {
      id: "jackeline-rust",
      nome: "Jackeline Rust",
      cargo: "CEO da Haja Editora",
      ambito: "trajetoria",
      video: { fonte: "youtube", youtubeId: "Upn2A7u3pRI", thumb: "assets/img/depoimentos/jackeline-rust.webp", formato: "horizontal", titulo: "Depoimento de Jackeline Rust" },
      ordem: 2, autorizado: true, publico: true
    },
    {
      id: "kelly-sartor",
      nome: "Kelly Sartor",
      cargo: "Multiempresária nos EUA",
      ambito: "trajetoria",
      video: { fonte: "youtube", youtubeId: "FOyZ4_UnxgY", thumb: "assets/img/depoimentos/kelly-sartor.webp", formato: "horizontal", titulo: "Depoimento de Kelly Sartor" },
      ordem: 3, autorizado: true, publico: true
    }
  ],
  videos: [
    // { id, titulo, descricao, fonte: "youtube"|"mp4", youtubeId | arquivo,
    //   thumb, formato: "horizontal"|"vertical", legendas, dataPublicacao, duracao,
    //   categoria: "bastidores" | "conversas" | "" (geral),
    //   ordem: 1, autorizado: true, publico: true }
  ]
};
