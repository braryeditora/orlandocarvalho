# OC-SITE-01 · Página de Posicionamento · Orlando Carvalho · v1.3.2

Página estática (HTML + CSS + JS puro), sem backend, sem dependências externas (fontes auto-hospedadas).

## Estrutura
```
index.html            página única (12 blocos da arquitetura do PPD-27)
styles.css            estilos organizados por seções (tokens, base, componentes, responsivo)
main.js               menu mobile, diagramas animados, formulário → WhatsApp, links configuráveis
config.js             ARQUIVO CENTRAL: WhatsApp, e-mail, URLs de IGED, Builder, redes, podcast, livros
vercel.json           cabeçalhos de cache e segurança
site.webmanifest · robots.txt · favicon.ico
assets/fonts          Fraunces (títulos) e Inter (texto), woff2
assets/img            retratos recortados (WebP com transparência), capa do livro, imagem Open Graph (1200×630)
assets/icons          favicons e Apple Touch Icon (escudo dourado)
docs/                 README, relatório de decisões, pendências e backlog
```

## Rodar localmente
```
cd OC-SITE-01
python3 -m http.server 8080      # abrir http://localhost:8080
```
(Abrir o index.html direto no navegador também funciona.)

## Publicar na Vercel
1. Acesse vercel.com → Add New → Project → arraste a pasta (ou importe de um repositório Git).
2. Framework Preset: **Other**. Sem comando de build. Output: raiz.
3. Deploy. Depois, em Settings → Domains, conecte o domínio definitivo.
Alternativa por terminal: `npx vercel --prod` dentro da pasta.

## Depois de definir o domínio
No `<head>` do index.html, procure o comentário `DOMINIO`:
- descomente `canonical` e `og:url` trocando `DOMINIO` pelo domínio real;
- troque `og:image` e `twitter:image` para o endereço absoluto (`https://seudominio/assets/img/og-orlando-carvalho.jpg`), exigido pelo LinkedIn e WhatsApp para exibir a prévia.

## Atualizar links sem mexer no HTML
Edite `config.js`. Enquanto um link estiver vazio, o botão correspondente abre o WhatsApp com uma mensagem específica do assunto; redes sociais vazias ficam ocultas. Nenhum link fictício é exibido.

## Acrescentar um livro
Copie um bloco `<article class="livro">` dentro de `.estante` no index.html, coloque a capa em `assets/img` e, se houver página da obra, crie a chave em `config.js > links` e use `data-link="suaChave"`.
