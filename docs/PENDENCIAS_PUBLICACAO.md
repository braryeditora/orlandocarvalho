# Checklist de pendências reais para publicação

## Bloqueantes
- [ ] **Domínio definitivo** e ajuste de `canonical`, `og:url`, `og:image` absolutos (ver README).
- [ ] **Autorização da Veredo** para identificação nominal, ou confirmação de que o caso segue anonimizado.
- [ ] **Revisão do fundador** da trajetória na seção Sobre (indústria → serralheria/caldeiraria → naval/offshore → editora), redigida a partir do PPD e da carta do Dossiê.

## Importantes
- [ ] URL pública do **Programa com IGED™** → `config.js > links.iged`.
- [ ] URL pública do **Brary Builder** → `config.js > links.builder`.
- [ ] **Capa original** de “Qual voz você está ouvindo?” (hoje há uma capa tipográfica marcada “Capa original em breve”) e dados bibliográficos dos dois livros (editora, ano, ISBN, onde comprar) → `config.js > links.livro…`.
- [ ] Perfis oficiais **Instagram e LinkedIn** → `config.js` (aparecem no rodapé ao serem preenchidos).
- [ ] **Podcast “O que tem dentro?”**: confirmar nome definitivo (ainda provisório) e link de episódios → `config.js > links.podcast`.
- [ ] Ler a **transcrição da consultoria com Renata Alarcão** (não chegou nesta rodada) e verificar se alguma direção de copy precisa de ajuste.

## Recomendadas
- [ ] Segunda fotografia executiva (ambiente de trabalho/palestra) para a seção Sobre.
- [ ] Confirmar se o e-mail contato@braryeditora.com será o canal pessoal ou se haverá um e-mail de Orlando.
- [ ] Testar a prévia do link no WhatsApp e no LinkedIn Post Inspector após o deploy.

## Atualização v1.1
- [x] Segunda fotografia executiva aplicada na seção Sobre.
- [ ] Validar com o fundador o recorte das fotografias (feito por segmentação automática).
- [ ] Opcional: regenerar a imagem Open Graph com o retrato recortado, após definir o domínio.

## Atualização v1.3
- [x] Capa original de “Qual voz você está ouvindo?” aplicada.
- [x] Trajetória desde 1997 incorporada.
- [ ] Links de venda dos livros (config.js: livroSeEstaDificil, livroQualVoz, livroNetworker, livroSunDecks, livroEugenol).
- [ ] Após publicar: preencher `sameAs` no JSON-LD com LinkedIn e Instagram oficiais e tornar absolutos os endereços (canonical, og:image, image).

## Atualização v1.4.0 — Evidências de Autoridade (PPD-28)
Já resolvido: domínio definitivo (orlandocarvalho.com.br), endereços absolutos, Instagram no rodapé e `sameAs`.

Materiais que o fundador precisa enviar (nada é publicado sem eles):
- [ ] **URL do LinkedIn** → `config.js > linkedin` + `sameAs` no `index.html`.
- [ ] **URL do canal do YouTube** → `config.js > youtube` + `sameAs`.
- [ ] **Veredo Educacional**: autorização por escrito (nominal ou anônima), textos de contexto/intervenção revisados e imagens/vídeo liberados.
- [ ] **Depoimentos**: vídeo ou texto real, com autorização escrita de cada pessoa.
- [ ] **Projetos editoriais, industriais e empresariais**: quais podem ser publicados, com que nível de identificação e com quais imagens.
- [ ] **Podcast/lives**: link público dos episódios, quando houver.
- [ ] **Primeiro artigo** (texto do fundador), para ativar o menu Artigos.
- [ ] **Search Console**: verificação pelo próprio fundador (passo a passo no GUIA), seguida do envio do sitemap.
- [ ] **Aprovação do preview** v1.4.0 para o merge em produção.

## Atualização v1.4.1
- [x] LinkedIn e YouTube confirmados e publicados no preview.
- [x] Depoimentos de Adriano Melo e Jackeline Rust cadastrados (sem citação, como trajetória).
- [ ] Conferir no preview os vídeos e a miniatura do Adriano.
- [ ] Decidir se algum dos dois foi conduzido sob a ECI (`ambito: "eci"`).
- [ ] Caso Veredo Educacional: autorização, textos e imagens para o estudo de caso.
- [ ] Aprovação do preview → merge na main.
