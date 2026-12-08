/*
 * OC-SITE-01 · v1.5.0 · API de captura de leads (PPD-31)
 * ------------------------------------------------------------------
 * Recebe nome + WhatsApp do formulário "Apresentação ECI", valida no
 * servidor e grava na planilha Google do fundador por meio de um
 * Google Apps Script (Web App). Só responde "ok" depois que a planilha
 * confirma o registro.
 *
 * Variáveis de ambiente (configurar na Vercel, NUNCA no código):
 *   LEADS_WEBHOOK_URL  URL do Web App do Apps Script (termina em /exec)
 *   LEADS_SECRET       segredo compartilhado (o mesmo salvo no Apps Script)
 * Opcional:
 *   LEADS_AMBIENTE     força "teste" ou "producao" (padrão: VERCEL_ENV)
 */
"use strict";

var MATERIAIS = {
  "ECI-APRES-01_v1.2": { versao: "1.2", arquivo: "/materiais/ECI-APRES-01_Apresentacao_Institucional_v1.2.pdf" }
};
var VERSAO_AVISO = "PRIV-2026-12-v1";
var UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

// Limite simples por IP (melhor esforço: cada instância da função tem sua memória)
var JANELA_MS = 10 * 60 * 1000, MAX_POR_JANELA = 10, acessos = new Map();
function limitado(ip) {
  var agora = Date.now(), lista = (acessos.get(ip) || []).filter(function (t) { return agora - t < JANELA_MS; });
  lista.push(agora); acessos.set(ip, lista);
  if (acessos.size > 5000) acessos.clear();
  return lista.length > MAX_POR_JANELA;
}

function limpaTexto(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001F\u007F<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

// Aceita letras (com acentos), espaços, apóstrofo, hífen e ponto. Não exige sobrenome.
function nomeValido(n) {
  return n.length >= 2 && n.length <= 80 && /^[\p{L}][\p{L}\p{M} .'’-]*$/u.test(n);
}

// Normaliza para dígitos com DDI (formato E.164 sem o "+").
function normalizaWhatsApp(bruto) {
  var s = String(bruto || "").trim(), internacional = s.charAt(0) === "+" || s.indexOf("00") === 0;
  var d = s.replace(/\D/g, "");
  if (s.indexOf("00") === 0) d = d.slice(2);
  if (!internacional) {
    d = d.replace(/^0+/, "");
    if (d.length === 10 || d.length === 11) d = "55" + d;          // DDD + número brasileiro
    else if (!((d.length === 12 || d.length === 13) && d.indexOf("55") === 0)) return null; // sem "+": só Brasil
  }
  if (d.indexOf("55") === 0) {                                       // Brasil: 55 + DDD + 8 ou 9 dígitos
    var resto = d.slice(2);
    if (!(resto.length === 10 || resto.length === 11)) return null;
    if (!/^[1-9][1-9]/.test(resto)) return null;                     // DDD válido
    if (resto.length === 11 && resto.charAt(2) !== "9") return null; // celular começa com 9
    return d;
  }
  return d.length >= 8 && d.length <= 15 ? d : null;
}

function origemSegura(v) {
  try { var u = new URL(String(v || ""), "https://orlandocarvalho.com.br"); return (u.pathname + (u.hash || "")).slice(0, 120); }
  catch (e) { return "/"; }
}

function responde(res, status, corpo) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(corpo));
}

module.exports = async function (req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return responde(res, 405, { ok: false, erro: "metodo" }); }

  var url = process.env.LEADS_WEBHOOK_URL, segredo = process.env.LEADS_SECRET;
  if (!url || !segredo) return responde(res, 503, { ok: false, erro: "indisponivel" });

  var ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "desconhecido";
  if (limitado(ip)) return responde(res, 429, { ok: false, erro: "limite" });

  var b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== "object") return responde(res, 400, { ok: false, erro: "dados" });

  // Honeypot e tempo mínimo de preenchimento: robôs recebem "ok" sem gravar nada
  var decorrido = Number(b.t || 0);
  if (limpaTexto(b.site, 200) || (decorrido > 0 && decorrido < 1500)) return responde(res, 200, { ok: true, arquivo: null });

  var nome = limpaTexto(b.nome, 80);
  if (!nomeValido(nome)) return responde(res, 422, { ok: false, erro: "nome" });
  var whatsapp = normalizaWhatsApp(b.whatsapp);
  if (!whatsapp) return responde(res, 422, { ok: false, erro: "whatsapp" });
  var material = MATERIAIS[String(b.material || "")];
  if (!material) return responde(res, 422, { ok: false, erro: "material" });

  var utm = {};
  // Só os 5 parâmetros UTM; valores com sequência longa de dígitos (possível telefone/documento) são descartados
  UTM.forEach(function (k) { var v = limpaTexto((b.utm || {})[k], 80); if (v && !/\d{8,}/.test(v.replace(/[\s.()-]/g, ""))) utm[k] = v; });

  var consentimento = b.consentimento === true;
  var agora = new Date().toISOString();
  var registro = {
    segredo: segredo,
    ambiente: process.env.LEADS_AMBIENTE || (process.env.VERCEL_ENV === "production" ? "producao" : "teste"),
    data: agora,
    nome: nome,
    whatsapp: whatsapp,
    material: String(b.material),
    versao: material.versao,
    origem: origemSegura(b.origem),
    utm: utm,
    consentimento: consentimento,
    dataConsentimento: consentimento ? agora : "",
    versaoAviso: VERSAO_AVISO,
    status: "Novo lead"
  };

  try {
    var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 9000);
    var r = await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(registro), redirect: "follow", signal: ctrl.signal });
    clearTimeout(timer);
    var txt = await r.text(), j = null;
    try { j = JSON.parse(txt); } catch (e) { j = null; }
    if (!r.ok || !j || j.ok !== true) {
      console.error("lead: planilha recusou", r.status, j && j.erro);   // sem dados pessoais no log
      return responde(res, 502, { ok: false, erro: "armazenamento" });
    }
    return responde(res, 200, { ok: true, arquivo: material.arquivo, repetido: !!j.repetido });
  } catch (e) {
    console.error("lead: falha ao gravar", e && e.name);
    return responde(res, 502, { ok: false, erro: "armazenamento" });
  }
};

module.exports._teste = { normalizaWhatsApp: normalizaWhatsApp, nomeValido: nomeValido };
