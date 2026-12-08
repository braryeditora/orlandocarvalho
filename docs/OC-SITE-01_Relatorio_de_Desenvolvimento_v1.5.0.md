# OC-SITE-01 · Relatório de Desenvolvimento v1.5.0

**PPD-31 · Ativação Comercial: Apresentação Institucional ECI e Captura de Leads**
**Data:** 07/12/2026 · **Mesa:** Orlando · Oliver · Claude · **Material:** ECI-APRES-01 v1.2

## 1. Governança

- **Versão em produção:** `main` @ f3460fc (v1.4.1). Conferida no GitHub e igual à cópia de trabalho; não havia alterações pendentes.
- **Branch criada:** `v1.5.0-captura-eci`. A sugestão é criar a tag de restauração `v1.4.1-publicado` antes do push (veja DEPLOY_PREVIEW_v1.5.0.md).
- **Merge na main:** não feito. Depende da aprovação do fundador.

## 2. Decisões da Mesa nesta rodada

Pedido do fundador: "A pessoa coloca o nome e o WhatsApp e, quando aperta o botão, o PDF baixa e ela já é direcionada para uma resposta no meu WhatsApp."

| Tema | PPD-31 (Oliver) | Implementado | Motivo |
|---|---|---|---|
| Ida para o WhatsApp | Não redirecionar compulsoriamente | Abre automaticamente uma conversa com mensagem pronta, e **enviar é opcional** | Pedido direto do fundador. A conversa abre numa nova aba, então o site continua aberto e a confirmação traz os botões de alternativa |
| Resposta no WhatsApp | Sem automação nesta rodada | **Mensagem de saudação do WhatsApp Business**, ferramenta nativa e gratuita | Não é um disparo do site: só responde a quem escreveu. Não exige a API paga da Meta |
| Armazenamento | Avaliar Sheets, Supabase ou CRM | **Planilha Google**, via Apps Script, chamada pela Vercel Function | Custo zero, sem chaves no navegador, consulta e exportação sem código |
| Controle de acesso ao PDF | URL temporária, se o cadastro for exigido de fato | PDF em endereço público, `noindex`, liberado só depois do registro | O próprio PPD reconhece que o PDF pode circular. Uma URL temporária somaria armazenamento privado e complexidade sem ganho comercial real |

## 3. Arquitetura

```
Formulário (site) ─► /api/lead (Vercel Function) ─► Apps Script ─► Planilha Google
                         │ validação, antispam,              │ duplicados, status,
                         │ normalização, segredo              │ e-mail de aviso (produção)
                         ◄────────────── ok somente após gravar
Navegador: download do PDF ─► WhatsApp com mensagem pronta ─► saudação automática do WhatsApp Business
```

- **Custo:** R$ 0. Vercel Hobby (funções incluídas), Google Sheets e Apps Script na conta existente, WhatsApp Business gratuito.
- **Dependências:**
  - as variáveis `LEADS_WEBHOOK_URL` e `LEADS_SECRET` na Vercel;
  - a planilha com o script implantado como App da Web.
- **Acessos necessários:** só os do próprio fundador (conta Google e Vercel). Nenhuma credencial foi compartilhada com a Mesa ou incluída no repositório.

## 4. Registro de cada lead

O registro guarda os campos mínimos do PPD:

- ID e data;
- nome e WhatsApp normalizado;
- material `ECI-APRES-01_v1.2` e versão;
- página de origem e os 5 UTM;
- autorização e data da autorização;
- versão do aviso (`PRIV-2026-12-v1`) e status `Novo lead`.

Além disso, cada registro tem as colunas de acompanhamento comercial e o log de interações. Um cadastro duplicado vira nova interação, não uma linha nova.

## 5. Privacidade

- **Autorização comercial:** separada, opcional, desmarcada e sem impedir o download.
- **Minuta do aviso** em `/privacidade`. **Precisa da aprovação do fundador antes da produção.** Pontos para validar:
  1. Responsável: "Brary Editora Ltda." (o CNPJ não foi incluído por não ter sido confirmado).
  2. Prazo de retenção sugerido: 24 meses sem relacionamento.
  3. Bases legais sugeridas. **Não substituem orientação jurídica.**
     - Entrega do material: procedimento a pedido do titular ou legítimo interesse.
     - Contato comercial: consentimento.
- **Dados pessoais:** não vão para analytics, URLs, logs nem para o e-mail de aviso, que mostra só o primeiro nome.

## 6. Condições para publicar em produção (§20)

| Item | Situação |
|---|---|
| 18 páginas, integridade, links e QR Code | ✅ Conferidos |
| Miniatura igual ao documento | ✅ Extraída da página 1 do PDF |
| Sem informação confidencial | ✅ |
| **Autorização dos empresários do slide 13** (Adriano, Kelly, Jackeline e Amanda) para uso de nome, foto e cargo num **material para download** | ⚠️ **Confirmar com cada um.** Fotos ou depoimentos enviados antes não equivalem a autorização para este uso |
| Categoria de Amanda Pereira como "empresária atendida" | ⚠️ Confirmar |
| Aprovação do aviso de privacidade | ⚠️ Pendente |

## 7. Indicadores disponíveis

- **Na planilha:** cadastros registrados, autorizações, origem por UTM e downloads repetidos.
- **Eventos de navegação:** preparados no `dataLayer`, mas sem ferramenta de estatística ativa no site. Os eventos personalizados do Vercel Web Analytics exigem plano pago, por isso não foram ativados.
- **Download servido:** não é medido; contamos a solicitação.
- **Leitura do PDF:** não é medida.

## 8. Entregáveis

| # | Entregável | Arquivo |
|---|---|---|
| 1–5 | Site, seção, formulário, integração e fluxo | `index.html`, `styles.css`, `main.js`, `config.js`, `api/lead.js`, `vercel.json` |
| 6 | Base protegida | Planilha Google + `docs/captura/apps-script.gs` |
| 7 | Minuta de privacidade | `privacidade.html` |
| 8 | Indicadores | Seção 7 deste relatório |
| 9 | Testes | `docs/OC-SITE-01_Relatorio_de_Testes_v1.5.0.md` |
| 10–12 | Consulta dos leads, troca do PDF, configurações e custos | `docs/captura/OC-SITE-01_Manual_de_Captura_e_Gestao_de_Leads_v1.0.md` |
| 13 | Changelog | `docs/CHANGELOG_v1.5.0.md` |
| 14 | Preview | `docs/DEPLOY_PREVIEW_v1.5.0.md` (executar no Claude Code) |
| 15 | Este relatório | — |
