# OC-SITE-01 — Changelog v1.4.1 · Ativação de evidências (Deliberação Oliver, 30/11/2026)

A rodada fez apenas a ativação incremental. Não houve nova rodada de design, a primeira dobra está idêntica e o site não foi reconstruído.

## Redes
- Entraram o LinkedIn `linkedin.com/in/limaorlando` e o YouTube `@orlandocarvalho.mentor`.
- Os dois aparecem no rodapé, em "Acompanhe" e no `sameAs` do JSON-LD.

## Evidências
- Depoimentos de **Adriano Melo** (CEO da Veredo Agro), **Jackeline Rust** e **Kelly Sartor**:
  - em vídeo do YouTube, enviados pelos próprios clientes para publicação;
  - sem transcrição validada, por isso **sem citação**, só com descrição factual;
  - classificados como **"Reconhecimento ao longo da trajetória"** (`ambito: "trajetoria"`) até o fundador confirmar se cada intervenção foi conduzida formalmente sob a ECI. Para passar a "Quem viveu o processo", basta trocar para `ambito: "eci"`.
- Novos campos:
  - `descricao` (depoimento sem citação);
  - `ambito` (eci | trajetoria);
  - `categoria` do vídeo (bastidores | conversas).
- As quatro categorias conceituais foram preservadas: Depoimentos, Projetos executados, "Por trás da construção" e "Conversas e entrevistas". Cada bloco aparece somente quando tem item real, então não há grade fixa nem espaço vazio.
- O comentário de `evidencias.js` reforça que a trava autorizado + publico é regra de **exibição**, não de confidencialidade.

## Testes
- 360/390/768/1024/1440/1920: CTAs na mesma posição, sem rolagem horizontal, h1 único, JSON-LD válido e console sem erros.
- Modal abre o vídeo correto do YouTube (modo sem cookies).
- Corrigido um conflito de nome de classe com a linha do tempo da biografia, que desalinhava os depoimentos no desktop.

## Conferir no preview (fundador)
- Abrir os dois vídeos e confirmar que são os depoimentos certos.
- Miniatura do vídeo do Adriano: o fundador vai substituir a capa no próprio YouTube (padrão sóbrio, sem números); o site atualiza sozinho.
- Confirmar cargo e descrição exibidos ("Perito agronômico e empresário"; "Empresária").

## Ajuste final
- Player do YouTube com `referrerpolicy` explícito. O YouTube não toca vídeos em páginas abertas como arquivo local (Erro 153), só em site publicado.
- Link "Assistir no YouTube" sob o vídeo aberto, como alternativa.

## Composição dos depoimentos
- Com 3 ou mais depoimentos, o primeiro (`ordem: 1`) aparece em destaque: vídeo grande, com nome e cargo ao lado no computador. Os demais seguem 2 por linha. Se sobrar um, ele fica centralizado.
- No celular, todos aparecem em coluna.
- A descrição factual aparece só no destaque, para evitar repetição.
- Capas: puxadas automaticamente do YouTube. As três foram atualizadas pelo fundador.

## Capas próprias dos depoimentos
- As capas enviadas pelo fundador (1280×720) foram convertidas para WebP, em 1280 px e 640 px para celular, e ficam em `assets/img/depoimentos/`.
  - Isso deixa as capas nítidas e independentes do YouTube.
- Para vídeos futuros sem capa própria, o site tenta a versão em alta do YouTube (`maxresdefault`) e, se não houver, usa a padrão.
- O botão de play fica no canto inferior esquerdo, na área verde da capa, para não cobrir o rosto. No celular ele é menor.
- Cargos: Jackeline Rust → "CEO da Haja Editora"; Kelly Sartor → "Multiempresária nos EUA", conforme as capas aprovadas.
