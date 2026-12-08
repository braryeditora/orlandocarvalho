# OC-SITE-01 · Relatório de Testes v1.5.0

**Data:** 07/12/2026 · **Ambiente:** emulação local do site (arquivos estáticos + `api/lead.js` real) e uma planilha simulada, que segue as mesmas regras do Apps Script. Navegador: Chrome (Playwright). Todos os dados usados são fictícios e identificados como teste.

## Cenários do PPD-31 (§19)

| # | Cenário | Resultado |
|---|---|---|
| 1 | Cadastro válido | ✅ Registro gravado; em seguida apareceu "Sua apresentação está pronta" |
| 2 | Nome vazio | ✅ Bloqueado com "Informe seu nome para continuar." |
| 3 | WhatsApp inválido | ✅ Bloqueado com uma orientação sobre DDD ou + e código do país |
| 4 | Número internacional (+351) | ✅ Aceito e normalizado: `351912345678` |
| 5 | Cadastro duplicado | ✅ Nenhuma linha nova: a contagem de Interações foi a 2 e o download ficou no log |
| 6 | Autorização concedida | ✅ "Sim" registrado, com data da autorização |
| 7 | Autorização recusada | ✅ "Não" registrado e o download liberado normalmente |
| 8 | Falha de conexão | ✅ Mensagem pedindo para verificar a internet; nada é liberado |
| 9 | Falha no armazenamento | ✅ Nenhum sucesso exibido, PDF não liberado e janela do WhatsApp fechada |
| 10 | Clique repetido no botão | ✅ Só 1 requisição enviada |
| 11 | Download no desktop | ✅ Download automático do arquivo `Apresentacao-Institucional-ECI-Orlando-Carvalho.pdf` |
| 12 | Download no Android | ⏳ Não testado aqui por falta de aparelho; testar no preview |
| 13 | Download no iOS | ⏳ Não testado aqui por falta de aparelho; testar no preview |
| 14 | Acesso com UTM | ✅ source, medium e campaign gravados; um `utm_term` com número de telefone foi descartado |
| 15 | Exportação da base | ⏳ Depende da planilha real; é o recurso nativo do Google Sheets (Arquivo › Fazer download) |
| 16 | Acesso não autorizado à base | ✅ A API recusa gravação sem o segredo (`nao_autorizado`). A planilha não tem link público e é privada por padrão no Google |
| 17 | Troca futura do PDF | ✅ Centralizada em `config.js`, com a lista `MATERIAIS` na API (Manual, Parte 5) |
| 18 | Links da apresentação | ✅ Os 12 links e o QR Code foram conferidos na rodada PPD-30 v1.2 |

## Verificações adicionais

- WhatsApp aberto com a mensagem pronta: `wa.me/5521983461734?text=Olá, Orlando! Sou Maria Teste. Acabei de baixar a Apresentação Institucional ECI…` ✅
- Honeypot: o envio preenchido por robô não foi gravado ✅
- Servidor recusa material desconhecido e nome com HTML (422) ✅
- `GET /api/lead` é recusado (405) ✅
- Cadastros feitos no preview foram para a aba *Testes*, nunca para *Leads* ✅
- Nenhum erro de JavaScript no console ✅
- Formulário de contato existente intacto ✅
- Sem rolagem horizontal em 360, 390, 768, 1024, 1440 e 1920 px ✅
- O PDF não é carregado ao abrir o site. Só a miniatura, de 21 a 53 KB, com carregamento tardio ✅

## Testes pendentes no preview real

1. **Fluxo completo com a planilha Google real** (Manual, Partes 1 e 2), conferindo se o registro aparece na aba *Testes*.
2. **Android e iPhone.** Verificar o download automático, a abertura do WhatsApp e os botões de alternativa.
   - Comportamento esperado no iPhone: o Safari pode abrir o PDF numa visualização própria em vez de baixar. Os botões da tela de confirmação resolvem isso.
3. **Saudação do WhatsApp Business** disparando depois do envio da mensagem.
4. **Aviso por e-mail.** Só em produção; testar no primeiro cadastro real ou de forma controlada.
