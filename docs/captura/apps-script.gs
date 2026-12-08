/**
 * OC-SITE-01 · v1.5.0 · Registro de leads na planilha (PPD-31)
 * ------------------------------------------------------------------
 * Cole este código em Extensões › Apps Script da planilha
 * "Leads · Orlando Carvalho". Siga o Manual de Captura e Gestão de Leads.
 *
 * Propriedades do script (Configurações do projeto › Propriedades do script):
 *   LEADS_SECRET   mesmo valor configurado na Vercel
 *   NOTIFY_EMAIL   e-mail que recebe o aviso de novo lead (opcional)
 *
 * Abas criadas automaticamente:
 *   Leads / Interações             → cadastros reais (site em produção)
 *   Testes / Testes · Interações   → cadastros vindos do preview
 */

var CABECALHO_LEADS = [
  "ID", "Data do cadastro", "Nome", "WhatsApp", "Material", "Versão", "Página de origem",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "Autorizou contato comercial", "Data da autorização", "Versão do aviso de privacidade",
  "Status inicial", "Interações", "Último acesso",
  // Acompanhamento comercial (preenchido pelo fundador)
  "Data do primeiro contato", "Responsável", "Status comercial", "Observações", "Próxima ação", "Data da próxima ação"
];
var CABECALHO_INTERACOES = ["Data", "ID do lead", "Material", "Versão", "Página de origem", "utm_source", "utm_campaign", "Autorizou contato nesta interação", "Tipo"];
var STATUS = ["Novo lead", "Aguardando avaliação", "Contato autorizado", "Conversa iniciada", "Oportunidade qualificada", "Diagnóstico", "Proposta", "Cliente", "Encerrado"];
var COL_WHATS = 4, COL_CONSENT = 13, COL_DATA_CONSENT = 14, COL_INTERACOES = 17, COL_ULTIMO = 18, COL_STATUS_COM = 21;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    if (!d || d.segredo !== props.getProperty("LEADS_SECRET")) return json_({ ok: false, erro: "nao_autorizado" });

    lock.waitLock(10000);
    var teste = d.ambiente !== "producao";
    var abaLeads = aba_(teste ? "Testes" : "Leads", CABECALHO_LEADS);
    var abaInt = aba_(teste ? "Testes · Interações" : "Interações", CABECALHO_INTERACOES);
    var whats = "'" + String(d.whatsapp);   // apóstrofo: o Sheets guarda como texto
    var utm = d.utm || {};
    var quando = new Date(d.data);

    // Procura o mesmo WhatsApp (cadastro repetido = nova interação, não nova linha)
    var linha = 0, n = abaLeads.getLastRow();
    if (n > 1) {
      var lista = abaLeads.getRange(2, COL_WHATS, n - 1, 1).getDisplayValues();
      for (var i = 0; i < lista.length; i++) if (lista[i][0].replace(/\D/g, "") === String(d.whatsapp)) { linha = i + 2; break; }
    }

    var id, repetido = linha > 0;
    if (repetido) {
      id = abaLeads.getRange(linha, 1).getValue();
      abaLeads.getRange(linha, COL_INTERACOES).setValue((Number(abaLeads.getRange(linha, COL_INTERACOES).getValue()) || 1) + 1);
      abaLeads.getRange(linha, COL_ULTIMO).setValue(quando);
      // Uma nova autorização é registrada; a ausência dela não apaga uma autorização anterior
      if (d.consentimento && abaLeads.getRange(linha, COL_CONSENT).getValue() !== "Sim") {
        abaLeads.getRange(linha, COL_CONSENT, 1, 2).setValues([["Sim", quando]]);
      }
    } else {
      id = Utilities.getUuid();
      abaLeads.appendRow([
        id, quando, d.nome, whats, d.material, d.versao, d.origem,
        utm.utm_source || "", utm.utm_medium || "", utm.utm_campaign || "", utm.utm_content || "", utm.utm_term || "",
        d.consentimento ? "Sim" : "Não", d.consentimento ? quando : "", d.versaoAviso,
        d.status || "Novo lead", 1, quando,
        "", "", d.status || "Novo lead", "", "", ""
      ]);
      var nova = abaLeads.getLastRow();
      abaLeads.getRange(nova, COL_STATUS_COM).setDataValidation(
        SpreadsheetApp.newDataValidation().requireValueInList(STATUS, true).setAllowInvalid(false).build());
    }
    abaInt.appendRow([quando, id, d.material, d.versao, d.origem, utm.utm_source || "", utm.utm_campaign || "",
      d.consentimento ? "Sim" : "Não", repetido ? "Novo download (contato já cadastrado)" : "Primeiro cadastro"]);

    if (!repetido && !teste) avisa_(d, props.getProperty("NOTIFY_EMAIL"));
    return json_({ ok: true, repetido: repetido });
  } catch (err) {
    return json_({ ok: false, erro: "falha" });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Aviso resumido: só o primeiro nome, sem telefone. Os dados ficam na planilha protegida.
function avisa_(d, email) {
  if (!email) return;
  var primeiro = String(d.nome).split(" ")[0];
  MailApp.sendEmail({
    to: email,
    subject: "Novo lead · Apresentação ECI",
    body: "Novo cadastro para a " + d.material + ".\n\n" +
          "Nome: " + primeiro + "\n" +
          "Autorizou contato comercial: " + (d.consentimento ? "Sim" : "Não") + "\n" +
          (d.utm && d.utm.utm_source ? "Origem: " + d.utm.utm_source + "\n" : "") +
          "\nAbrir a planilha: " + SpreadsheetApp.getActiveSpreadsheet().getUrl()
  });
}

function aba_(nome, cabecalho) {
  var pl = SpreadsheetApp.getActiveSpreadsheet(), a = pl.getSheetByName(nome);
  if (!a) {
    a = pl.insertSheet(nome);
    a.getRange(1, 1, 1, cabecalho.length).setValues([cabecalho]).setFontWeight("bold").setBackground("#101B2D").setFontColor("#F6F2E9");
    a.setFrozenRows(1);
  }
  return a;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Rode uma vez pelo editor para criar as abas e autorizar o envio de e-mail.
function configurarPlanilha() {
  aba_("Leads", CABECALHO_LEADS); aba_("Interações", CABECALHO_INTERACOES);
  aba_("Testes", CABECALHO_LEADS); aba_("Testes · Interações", CABECALHO_INTERACOES);
  var email = PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL");
  if (email) MailApp.getRemainingDailyQuota();
}

// Rode uma vez: cria um segredo aleatório, salva nas propriedades e mostra no
// "Registro de execução" para você copiar para a Vercel (LEADS_SECRET).
function gerarSegredo() {
  var s = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "");
  PropertiesService.getScriptProperties().setProperty("LEADS_SECRET", s);
  Logger.log("Copie este valor para a Vercel (LEADS_SECRET): " + s);
}
