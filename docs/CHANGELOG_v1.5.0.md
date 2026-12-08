# OC-SITE-01 · Changelog v1.5.0 (PPD-31)

**Branch:** `v1.5.0-captura-eci` · **Base:** `main` @ f3460fc (v1.4.1, em produção)

## Adicionado
- **Seção `#apresentacao-eci`**, logo depois do bloco ECI. Traz:
  - título, texto de apoio e a miniatura da capa v1.2, extraída da página 1 do PDF;
  - os números 18 · 50 · 10, com a nota explicando o que 50 e 10 representam;
  - o formulário com nome, WhatsApp e autorização opcional.
- **Fluxo pós-cadastro.**
  - O cadastro é registrado no servidor.
  - Só depois do registro o PDF baixa sozinho e o WhatsApp abre com mensagem pronta.
  - Em seguida aparece a confirmação "Sua apresentação está pronta", com os botões "Baixar PDF agora" e "Conversar sobre meu projeto".
- **`api/lead.js`** (Vercel Function), com:
  - validação no servidor e normalização do WhatsApp para o padrão E.164;
  - honeypot, tempo mínimo de preenchimento e limite de requisições por IP;
  - lista fechada de materiais e de parâmetros UTM;
  - separação entre teste e produção.
- **`docs/captura/apps-script.gs`.** Grava na planilha Google e trata cadastros duplicados como nova interação. Também cria a lista de status comerciais e manda um aviso resumido por e-mail, só em produção.
- **`privacidade.html`.** Minuta do aviso de privacidade (PRIV-2026-12-v1), que depende de aprovação.
- **`/materiais/ECI-APRES-01_Apresentacao_Institucional_v1.2.pdf`**, com cabeçalhos `attachment` e `noindex`.
- **`config.js › materiais.eci`.** Configuração central do material: id, versão, arquivo, miniatura, páginas e mensagem do WhatsApp.
- **Eventos de mensuração sem dados pessoais**, prontos para uma ferramenta de estatística: `eci_presentation_view`, `eci_form_start`, `eci_lead_created`, `eci_download_requested`, `eci_whatsapp_click` e `eci_form_error`.
- **Links novos:**
  - link discreto "Baixar apresentação ECI · PDF" na primeira dobra, abaixo dos dois botões existentes;
  - chamada contextual no fim do bloco ECI;
  - links "Apresentação institucional" e "Privacidade" no rodapé.

## Preservado
- Formulário de contato "Conte o que você quer estruturar": nenhuma linha alterada.
- Primeira dobra (os botões continuam os mesmos), menu, seções, depoimentos, livros, redes, SEO e domínio.

## Corrigido durante o desenvolvimento
- A classe `.formulario` (display:grid) anulava o atributo `hidden`. Foi incluída a regra `.formulario[hidden]{display:none}`.
