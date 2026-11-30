# Deploy de PREVIEW da v1.4.0 (sem tocar na produção)

Abra o PowerShell na pasta extraída `OC-SITE-01_v1.4.0`, digite `claude` e cole o pedido abaixo:

---
Quero publicar esta versão como PREVIEW na Vercel, sem alterar a produção.
1. Clone https://github.com/braryeditora/orlandocarvalho numa pasta temporária.
2. Confira se a branch main tem commits além do último que eu enviei. Se tiver, me mostre antes de continuar.
3. Crie a tag `v1.3.2-publicado` no último commit da main e envie a tag (ponto de restauração).
4. Crie a branch `v1.4.0-evidencias` a partir da main.
5. Copie para ela TODO o conteúdo desta pasta, substituindo os arquivos. Inclua `.vercelignore`, `_modelos` e `docs`.
6. Faça commit com a mensagem "OC-SITE-01 v1.4.0 — Evidências de Autoridade (PPD-28)" e dê push SOMENTE da branch `v1.4.0-evidencias`.
7. NÃO faça merge na main. Me diga quando terminar.
---

Em 1–2 minutos, a Vercel cria um link de **Preview** (Vercel → projeto orlandocarvalho → Deployments). O domínio oficial continua na v1.3.2.

**Depois da aprovação do fundador:** peça ao Claude Code "faça o merge da branch v1.4.0-evidencias na main e dê push". A produção é atualizada automaticamente.

**Para voltar atrás:** na Vercel, abra o deploy anterior e use *Promote to Production* (ou *Instant Rollback*).
