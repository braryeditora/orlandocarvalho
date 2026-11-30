# OC-SITE-01 — Changelog v1.4.0 · Evidências de Autoridade (PPD-28)

Princípio: **não reconstruir, enriquecer.** Primeira dobra, fotos, tipografia, geometria ECI, biografia, livros, rodapé e navegação foram preservados. A posição dos CTAs na primeira dobra está idêntica à da v1.3.2 nas seis resoluções testadas.

## P0 — Redes sociais e SEO
- Rodapé: os canais aparecem como ícones SVG minimalistas em dourado, com `aria-label`. São Instagram, LinkedIn, YouTube, WhatsApp e e-mail.
- Contato: bloco discreto "Acompanhe" abaixo dos canais WhatsApp/e-mail.
- Todas as URLs vêm de `config.js`. Canal sem URL confirmada fica oculto. Publicado hoje: Instagram (`@orlandocarvalho.gm`). LinkedIn e YouTube estão prontos, mas ocultos até os endereços serem confirmados.
- JSON-LD:
  - nova entidade `WebSite`;
  - `ProfilePage` com `isPartOf`;
  - `Person` com `sameAs` (Instagram).
  - Total: 12 entidades, todas válidas.
- Comentário-guia no `<head>` indicando onde entra a verificação do Google Search Console. Nenhum código foi inserido.

## P1 — ECI na prática, depoimentos e vídeos
- Nova área "ECI na prática — A competência que *se materializa.*", dentro de Projetos, antes dos territórios.
- Conteúdo central em `evidencias.js`, com três listas: projetos, depoimentos e vídeos.
- Só aparece o item marcado `autorizado: true` **e** `publico: true`. Com as listas vazias, a área inteira fica oculta, e é esse o estado publicado.
- Projetos seguem a arquitetura do PPD-28: identificação, contexto, intervenção, o que passou a existir, evidências e estágio. Há um projeto em destaque e os demais aparecem em lista.
- Depoimentos são editoriais, com trecho, nome, cargo, organização e vídeo opcional. Não há estrelas, notas nem índices.
- Vídeos:
  - YouTube (modo youtube-nocookie) ou MP4 próprio;
  - reprodução só por clique, sem áudio automático;
  - o player externo é carregado apenas no clique;
  - formatos horizontal e vertical;
  - legendas `.vtt` no MP4.
- Modal: fecha com Esc, com o botão × ou com clique fora. O foco volta ao botão de origem e o player é destruído ao fechar.
- `VideoObject` em JSON-LD é gerado automaticamente quando o vídeo tem título, descrição, miniatura e data.

## P2 — Artigos (infraestrutura)
- Item "Artigos" no menu, oculto (`artigos.ativo: false`).
- Modelos em `_modelos/`: página de artigo com `Article` + `BreadcrumbList`, trilha, datas, referências, links relacionados e compartilhamento (LinkedIn, WhatsApp, e-mail). Há também o índice de artigos.
- Nenhum artigo foi escrito e nenhum CMS foi criado.

## Publicação
- `.vercelignore` impede que `docs/`, `_modelos/` e `README.md` sejam servidos pelo site.

## Testes
- 360 / 390 / 768 / 1024 / 1440 / 1920 nos dois estados:
  - **publicado**, com evidências vazias: sem rolagem horizontal, h1 único, todas as imagens com alt, JSON-LD válido, zero erros no console;
  - **simulado**, com dados fictícios de teste que nunca entram no pacote: renderização da área, filtro de não autorizados, modal com vídeo horizontal, vertical e YouTube, Esc, retorno de foco e remoção do iframe.
- Os modelos de artigo foram renderizados em 360 e 1440 sem quebra.
