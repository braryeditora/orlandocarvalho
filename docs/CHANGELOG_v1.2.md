# OC-SITE-01 · v1.2 · Release Candidate · 29/11/2026

Identidade visual, arquitetura, tipografia, geometria ECI e composição desktop da v1.1 **preservadas**. Somente refinamentos.

## 1. Fotografia
- Recorte refeito na **resolução original** (2576 px) com bordas suavizadas e nitidez leve; nenhuma alteração de traços físicos.
- Três tamanhos (640, 960 e 1400 px) servidos conforme a tela e a densidade de pixels.
- Sombra movida da imagem para o contêiner: ela não é mais cortada pela máscara de esmaecimento, e o retrato se funde ao fundo sem contorno.

## 2–5. Primeira dobra mobile
- Fotografia reduzida a cerca de 36% da altura da tela (196–400 px) e centralizada.
- Ordem no celular: especialidade → nome → proposta de valor → CTA; o texto de apoio vem logo depois.
- A assinatura “Generalista na visão…” não fica mais sobre o retrato: no celular ela sai da primeira dobra (continua como título da seção Sobre); no desktop foi para a base esmaecida, abaixo das mãos.
- Resultado medido (CTA principal visível na primeira tela):

| Tela | Foto | Fim do CTA | Primeira tela |
|---|---|---|---|
| 360×640 | 230 px | 604 px | ✓ |
| 390×844 | 304 px | 695 px | ✓ |
| 768×1024 | 369 px | 801 px | ✓ |
| 1280×800 | 607 px | 731 px | ✓ |
| 1440×900 | 707 px | 793 px | ✓ |
| 1920×1080 | 786 px | 885 px | ✓ |

## 6. Legibilidade e desempenho
- Contraste elevado em textos pequenos sobre fundo escuro (credenciais, notas, rótulos do formulário, rodapé, descrições da esteira).
- `decoding="async"` nas imagens não críticas; pré-carregamento do retrato com `imagesrcset`.
- Carga inicial no celular (HTML, CSS, JS, fontes e retrato): cerca de 380 KB, sem bibliotecas externas.

## 7. Links e funcionalidades conferidos
- 18 âncoras internas: todas com destino existente.
- 8 links de WhatsApp com mensagem por assunto; 1 e-mail; 3 links externos (Brary Editora ×2, Brary Institute).
- Menu mobile: abre, fecha ao navegar e com Esc; rolagem para a seção correta.
- Formulário: bloqueia envio sem nome; gera mensagem completa e abre o WhatsApp institucional.
- Botão flutuante: aparece após a primeira dobra e some perto do contato.

## 8. Resoluções testadas
360, 390, 768, 1280, 1440 e 1920 px: sem erros de console, sem requisições falhas, sem rolagem horizontal. Modo de movimento reduzido verificado.

## v1.2.1 · ajuste pós-revisão do fundador
- A assinatura “Generalista na visão. Especialista na estruturação.” voltou à posição aprovada na v1.1 (lateral direita do retrato, a 18% da base), pois na v1.2 ela encostava na faixa de credenciais. Folga medida até as credenciais: 91 a 141 px entre 1024 e 1920 px de largura. No celular ela continua fora da primeira dobra.
