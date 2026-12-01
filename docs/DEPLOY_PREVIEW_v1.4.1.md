# Atualizar o PREVIEW com a v1.4.1

Extraia o ZIP, abra o PowerShell na pasta `OC-SITE-01_v1.4.1`, digite `claude` e cole:

---
Atualize o preview da Vercel com esta versão, sem alterar a produção.
1. Use o repositório https://github.com/braryeditora/orlandocarvalho (clone numa pasta temporária, se precisar).
2. Faça checkout da branch v1.4.0-evidencias e atualize com o remoto.
3. Copie para ela TODO o conteúdo desta pasta, substituindo os arquivos, incluindo .vercelignore, _modelos e docs.
4. Commit com a mensagem "OC-SITE-01 v1.4.1 — Ativação de evidências (LinkedIn, YouTube, depoimentos)" e push SOMENTE da branch v1.4.0-evidencias.
5. NÃO faça merge na main. Me avise quando terminar.
---

A Vercel cria um novo Preview na mesma branch. Depois da aprovação, faça o merge da v1.4.0-evidencias na main e dê push.
