# OC-SITE-01 · v1.1 · Refinamento visual · 29/11/2026

Posicionamento, copy, estrutura de seções e funcionalidades **preservados** da v1.0. Mudou somente a camada visual e de interação.

## Primeira dobra
- Fundo removido das duas fotografias (recorte por segmentação, sem retoque de rosto ou corpo).
- Retrato fora do card: integrado ao ambiente com luz dourada atrás da cabeça, arcos arquitetônicos desenhados em traço, horizonte em perspectiva e esmaecimento na base.
- Nome em tipografia editorial de grande corpo (Fraunces com eixo óptico): “Orlando” romano e “Carvalho” itálico em gradiente marfim→dourado.
- Luz que acompanha o ponteiro, entrada coreografada (nome sobe por máscara, retrato emerge, arcos se desenham).

## Assinatura visual ECI
Um único sistema gráfico gerado em código: **peças dispersas que se conectam e formam uma estrutura isométrica** (nós, arestas, pilares e faces). Aparece em cinco pontos, sempre com o mesmo significado:
1. Hero: a estrutura se monta atrás do retrato ao carregar.
2. O problema: peças coloridas (paleta do Dossiê ECI) se organizam conforme a rolagem; a barra “Disperso → Estruturado” acompanha.
3. Faixa da pergunta “o que se perderia?”.
4. Sobre: estrutura atrás do retrato.
5. Contato: a estrutura completa ao fundo.
Complementos coerentes: cubo isométrico no núcleo das esteiras e no eixo das duas dimensões; ícone de marca no topo; trilho lateral que “constrói” a página durante a leitura (telas ≥ 1280 px).

## Experiência premium
- Composições assimétricas, numerais editoriais vazados por seção, espaço negativo ampliado.
- Títulos com palavras emergindo por máscara; revelações escalonadas em listas.
- Cadeia de transformação com linha de progresso ligada à rolagem.
- Cards convencionais substituídos por linhas, tipografia e faixas de largura total (caminhos IGED™/Builder, casos, ecossistema, dimensões, esteira).
- Microinterações: botões magnéticos, sublinhados que deslizam, livros em 3D que inclinam com o ponteiro, linhas de fluxo na esteira, varredura na faixa E6, anéis pulsantes no podcast e no núcleo educacional.
- Topo que se recolhe ao descer e reaparece ao subir; botão flutuante no celular.
- Seção Sobre ganhou a segunda fotografia (sorrindo), resolvendo a pendência da v1.0.
- Formulário com campos de linha e rótulos flutuantes; continua abrindo o WhatsApp com a mensagem organizada.

## Desempenho e acessibilidade
- Sem bibliotecas externas: animações em CSS e um laço de rolagem único com requestAnimationFrame.
- Com `prefers-reduced-motion`, todo movimento é desligado e as estruturas aparecem já organizadas.
- Sem JavaScript, todo o conteúdo permanece visível.
- Verificado em 1440×900 e 390×844 (Chrome): sem erros de console, sem requisições falhas, sem rolagem horizontal.
