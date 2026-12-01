# Guia simples — como incluir evidências, redes, artigos e Search Console

Mudanças de conteúdo são feitas em **dois arquivos**:
- `config.js`: redes sociais, contato e o item Artigos do menu;
- `evidencias.js`: projetos, depoimentos e vídeos.

Depois de cada mudança, publique pelo mesmo caminho de sempre: GitHub, depois Vercel.

---

## 1. Regra de ouro (antes de qualquer inclusão)

`evidencias.js` é **público**. Qualquer pessoa pode abrir esse arquivo no navegador. Por isso, só entra nele o que tiver:

1. **autorização de divulgação por escrito** (e-mail ou mensagem guardada), do cliente e de cada pessoa que aparece;
2. conteúdo **real**, sem textos inventados, resultados financeiros não comprovados ou notas e estrelas;
3. nada de contratos, valores, dados financeiros de clientes, dados de pacientes, gravações privadas ou documentos internos.

Material em análise ou sem autorização **não entra no arquivo**, nem comentado, nem com `publico: false`. Guarde-o fora do repositório. Os campos `autorizado` e `publico` são uma segunda trava, e não um lugar para guardar rascunhos.

Projetos anteriores não recebem o rótulo "ECI" retroativamente. Descreva o que foi feito com as palavras daquela época. O Veredo Educacional só aparece com nome após autorização. Até lá, se for publicado, use uma descrição anônima (ex.: *"Empresa de laudos agronômicos — Área Educacional"*).

---

## 2. Redes sociais (`config.js`)

```js
instagram: "https://www.instagram.com/orlandocarvalho.gm/",
linkedin:  "",   // cole aqui a URL completa quando confirmada
youtube:   "",   // idem
```

O ícone aparece sozinho, no rodapé e em "Acompanhe", assim que a URL é preenchida. Campo vazio mantém o canal oculto.

**Também atualize o SEO.** Em `index.html`, procure `"sameAs"` e acrescente a URL na lista:

```json
"sameAs": [
  "https://www.instagram.com/orlandocarvalho.gm/",
  "https://www.linkedin.com/in/SEU-PERFIL/"
]
```

---

## 3. Projeto (área "ECI na prática")

Coloque as imagens em `assets/img/projetos/` (formato .webp ou .jpg, até cerca de 300 KB cada).

```js
projetos: [
  {
    id: "veredo-educacional",
    titulo: "Área Educacional para empresa de laudos agronômicos",
    segmento: "Agronegócio",
    natureza: "Área Educacional",
    periodo: "2025–2026",
    estagio: "implantacao",   // concluido | entregue | andamento | implantacao | piloto | anterior
    contexto: "Qual era a situação antes.",
    intervencao: "O que foi estruturado.",
    materializacao: ["Menu Educacional", "Trilhas de formação"],   // o que passou a existir
    evidencias: [
      { tipo: "imagem", src: "assets/img/projetos/veredo-1.webp", alt: "Descrição da imagem", legenda: "opcional" },
      { tipo: "video", fonte: "youtube", youtubeId: "ID_DO_VIDEO", titulo: "Título do vídeo" }
    ],
    destaque: true,     // somente UM projeto em destaque
    ordem: 1,
    autorizado: true,
    publico: true
  }
]
```

Campos vazios simplesmente não aparecem. O estágio "anterior" serve para trabalhos feitos antes da formalização da ECI.

---

## 4. Depoimento

```js
depoimentos: [
  {
    id: "nome-sobrenome",
    nome: "Nome Sobrenome",
    cargo: "Fundador",
    organizacao: "Empresa",          // opcional
    segmento: "Indústria",           // opcional
    projeto: "Documento Fundador",   // opcional
    trecho: "Frase real, autorizada, sem edição que mude o sentido.",
    data: "2026-11",
    foto: "assets/img/depoimentos/nome.webp",   // opcional; usada quando não há vídeo
    video: { fonte: "mp4", arquivo: "assets/video/nome.mp4", formato: "vertical",
             legendas: "assets/video/nome.vtt", titulo: "Depoimento de Nome" },   // opcional
    ordem: 1,
    autorizado: true,
    publico: true
  }
]
```

---

### Depoimento sem transcrição validada
Não use `trecho`, porque ele aparece como citação entre aspas. Use `descricao`, com uma frase factual:
```js
descricao: "Depoimento em vídeo sobre o trabalho desenvolvido com Orlando Carvalho.",
```

### Trajetória × ECI
- `ambito: "eci"` → aparece em **"Quem viveu o processo"**.
- `ambito: "trajetoria"` → aparece em **"Reconhecimento ao longo da trajetória"**, com a nota de que é anterior à formalização da ECI.
Só use "eci" para trabalhos conduzidos formalmente sob a abordagem.

## 5. Vídeo avulso

**YouTube (recomendado: leve e com legendas automáticas)**
```js
{ id: "eci-o-que-e", titulo: "O que é ECI", descricao: "Uma frase sobre o vídeo.",
  fonte: "youtube", youtubeId: "dQw4w9WgXcQ",          // parte final da URL do YouTube
  formato: "horizontal", dataPublicacao: "2026-12-10", duracao: "4:12",
  ordem: 1, autorizado: true, publico: true }
```

**MP4 próprio.** Arquivos ficam em `assets/video/`, com até cerca de 15 MB. Vídeos maiores vão para o YouTube.
```js
{ ..., fonte: "mp4", arquivo: "assets/video/nome.mp4", thumb: "assets/video/nome.webp",
  legendas: "assets/video/nome.vtt", formato: "vertical" }
```

Categorias opcionais (cada bloco só aparece quando tiver vídeo):
- `categoria: "bastidores"` → "Por trás da construção"
- `categoria: "conversas"` → "Conversas e entrevistas"
- sem categoria → "Em vídeo"

Quando o vídeo tem título, descrição, miniatura e data, o site gera sozinho os dados para o Google (VideoObject).

---

## 6. Publicar um artigo

1. Copie `_modelos/artigo/index.html` para `artigos/<slug-do-artigo>/index.html`. Exemplo: `artigos/o-que-e-eci/index.html`.
2. Troque todos os campos `{{ }}`, inclusive os dados no bloco `application/ld+json`.
3. Na primeira vez, copie `_modelos/artigos-indice/index.html` para `artigos/index.html`.
4. Acrescente um cartão do novo artigo em `artigos/index.html`.
5. Acrescente a URL em `sitemap.xml`.
6. Em `config.js`, ative o menu com `artigos: { ativo: true }`.

---

## 7. Google Search Console (passo a passo, sem pressa)

O método recomendado é a **propriedade de Domínio**, que cobre `orlandocarvalho.com.br` e `www`.

1. Acesse search.google.com/search-console, escolha **Adicionar propriedade → Domínio** e digite `orlandocarvalho.com.br`.
2. O Google mostrará um registro **TXT** (começa com `google-site-verification=`). Copie exatamente o que aparecer.
3. No Registro.br, abra **orlandocarvalho.com.br → DNS → Editar zona**. Adicione um registro **TXT** com nome vazio/@ e o valor copiado, e salve.
   Não altere os registros A e CNAME existentes, que mantêm o site no ar.
4. Volte ao Search Console e clique em **Verificar**. A verificação pode levar de minutos a algumas horas.
5. Em **Sitemaps**, envie `https://orlandocarvalho.com.br/sitemap.xml`.
6. Em **Inspeção de URL**, peça a indexação da página inicial.

Se preferir não mexer no DNS, use **Prefixo de URL → Tag HTML**. Cole a meta tag fornecida pelo Google no lugar indicado pelo comentário `Google Search Console` no `<head>` do `index.html` e publique.

Nunca use um código de verificação que não tenha vindo da sua própria conta do Google.
