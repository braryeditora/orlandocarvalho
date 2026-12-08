# OC-SITE-01 · Deploy de preview v1.5.0

Copie o texto abaixo e cole no Claude Code, no PowerShell, aberto na pasta do ZIP v1.5.0 extraído.

---

Claude, publique o site OC-SITE-01 v1.5.0 em PREVIEW, sem mexer na main.

1. Clone ou atualize o repositório braryeditora/orlandocarvalho numa pasta de trabalho. Confirme que a main está no commit f3460fc (v1.4.1) e que não há alterações pendentes. Se a main estiver diferente, PARE e me avise.
2. Crie a tag de restauração `v1.4.1-publicado` na main atual e envie a tag.
3. Crie a branch `v1.5.0-captura-eci` a partir da main.
4. Copie para a branch todo o conteúdo desta pasta (o ZIP extraído), substituindo os arquivos. Não apague nada que exista só no repositório (por exemplo README.md).
5. Confira com `git status` e `git diff --stat`. Os arquivos esperados são:
   - alterados: index.html, styles.css, main.js, config.js, vercel.json;
   - novos: api/lead.js, privacidade.html, materiais/…v1.2.pdf, assets/img/apresentacao-eci-v1-2-*.webp e docs/…
6. Faça o commit com a mensagem `OC-SITE-01 v1.5.0 — Apresentação ECI e captura de leads (PPD-31)` e dê push na branch.
7. Me passe a URL de preview que a Vercel gerar para a branch.
NÃO faça merge na main.

---

Antes de testar o preview, configure as variáveis `LEADS_WEBHOOK_URL` e `LEADS_SECRET` na Vercel, marcando o ambiente Preview (Manual, Parte 2). Depois faça um Redeploy do preview. Os cadastros feitos no preview vão para a aba **Testes** da planilha.
