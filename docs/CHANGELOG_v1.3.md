# OC-SITE-01 · v1.3 · Versão final para publicação · 30/11/2026

Direção de arte, arquitetura, identidade visual e funcionalidades da v1.2.1 preservadas.

## Trajetória (seção Sobre)
- Texto biográfico substituído pela versão aprovada na Mesa (primeira pessoa), com um ajuste no fecho: “a abordagem de Estruturação de Capital Intelectual que desenvolvo na Brary, aplicada ao desenvolvimento empresarial”.
- Linha de marcos na mesma linguagem gráfica da página: 1997 mercado moveleiro · 1999 indústria metalúrgica · 2004 indústria naval e offshore · 2011 Empretec/Sebrae · 2013 atuação consultiva · Hoje ECI.
- Primeira dobra: a credencial “Desde 2013” passou a “Desde 1997 · trajetória profissional · atuação consultiva desde 2013”, separando as duas datas.
- Repertório atualizado com mercado moveleiro e indústria metalúrgica.

## Livros
- Capa original de “Qual voz você está ouvindo?” aplicada (fim da capa provisória) e capa de “Se está difícil…” em alta resolução.
- Incluído “Sejam lembrados: Networker” (capa amarela com retrato, escolhida por reforçar a autoria).
- Bloco “Outras obras do autor”: “Bring Back the Sun Decks” e “Eugenol e outros segredos do cravo”.
- Descrições usam apenas o que está nas capas; nenhum dado bibliográfico, preço ou disponibilidade foi inventado. Botões abrem o WhatsApp com o título do livro até haver página de venda (config.js).

## SEO e dados estruturados
- Título e descrições (meta, Open Graph, Twitter) com “Estruturação de Capital Intelectual (ECI)”, Brary, Áreas Educacionais e Esteiras de Produtos.
- Especialidade no hero: “Estruturação de Capital Intelectual · ECI”.
- JSON-LD em grafo único: ProfilePage → Person (Orlando Carvalho) ↔ Organization (Brary) → DefinedTerm “Estruturação de Capital Intelectual” (ECI), “Área Educacional” e “Esteira de Produtos” → 5 Books com autoria.
- Linguagem de autoria: “desenvolve, na Brary, uma abordagem própria de ECI aplicada ao desenvolvimento empresarial”. Nenhuma alegação de pioneirismo, primazia ou exclusividade.

## Verificação
360, 390, 768, 1280, 1440 e 1920 px: CTA principal na primeira tela, sem erros de console, sem requisições falhas, sem rolagem horizontal. JSON-LD válido (11 entidades).

## v1.3.1 · Estante em formato de catálogo
- Os cinco livros na mesma grade (3 + 2 no desktop, centralizados; 2 por linha no celular), sem hierarquia de tamanho.
- Capas de frente, mesma altura, sobre vitrine neutra em marfim com filete dourado e sombra realista; leve elevação ao passar o mouse.
- Abaixo de cada capa: tema, título e “Conhecer o livro”. Sem preços, descontos ou selos.
- Os subtítulos completos continuam nos dados estruturados (JSON-LD).

## v1.3.2 · Domínio definitivo
- Domínio orlandocarvalho.com.br aplicado: canonical, og:url, og:image e twitter:image absolutos; identificadores e URLs do JSON-LD absolutos.
- sitemap.xml criado e referenciado no robots.txt.
- .gitignore para publicação via GitHub + Vercel.
