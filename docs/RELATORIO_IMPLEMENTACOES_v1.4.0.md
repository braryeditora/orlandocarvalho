# Relatório de implementações — OC-SITE-01 v1.4.0 (PPD-28)

## O que mudou para o visitante hoje
Pouco, e de propósito. Aparecem os ícones dourados das redes no rodapé (Instagram, WhatsApp e e-mail) e o bloco "Acompanhe" com o Instagram no contato. Todo o resto do site está igual ao publicado.

## O que ficou pronto, mas oculto
Esses itens se acendem sozinhos quando o material autorizado chegar:

| Item | Como se ativa |
|---|---|
| LinkedIn e YouTube (ícones) | URL em `config.js` |
| ECI na prática (projetos) | Item com `autorizado` e `publico` em `evidencias.js` |
| Depoimentos | Idem |
| Vídeos (YouTube/MP4, horizontal/vertical) | Idem |
| Menu Artigos | `artigos.ativo: true`, junto com o 1º artigo criado a partir do modelo |

## Decisões
- **Nada fictício no pacote.** Os testes da área de evidências foram feitos em uma cópia separada, com dados marcados "[TESTE]", que não acompanha o site.
- **Trava dupla de autorização.** O filtro é `autorizado` + `publico`. Mesmo assim, a orientação é não colocar material não autorizado no arquivo, porque ele é público.
- **Vídeo leve e respeitoso.** O player é carregado só no clique, sem áudio automático, e o YouTube roda em modo sem cookies.
- **Sem estrelas, notas ou indicadores.** Depoimentos são tratados como citação editorial.
- **Sem rótulo ECI retroativo.** Há o estágio "anterior" para trabalhos feitos antes da formalização.
- **Arquivos internos protegidos.** `docs/` e `_modelos/` não são servidos pelo site, por causa do `.vercelignore`.

## Verificações
- Primeira dobra idêntica à v1.3.2 em 360/390/768/1024/1440/1920, confirmada pela mesma posição dos CTAs.
- Sem rolagem horizontal, h1 único, imagens com alt, JSON-LD válido (12 entidades), console sem erros.
- Modal testado em todas as resoluções:
  - abre por clique;
  - fecha com Esc, com × e com clique fora;
  - devolve o foco ao botão de origem;
  - remove o player ao fechar;
  - vídeo vertical cabe na tela do celular.
- Modelos de artigo renderizados sem quebra em 360 e 1440.
