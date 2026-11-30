# Relatório de decisões · OC-SITE-01 v1.0 · 29/11/2026

## Posicionamento
- Uma única especialidade: **Estruturação de Capital Intelectual**. Livros, Área Educacional, esteiras, IGED™ e Builder aparecem como materializações, nunca como posicionamentos concorrentes.
- Proposta de valor mantida literalmente: “Transformo conhecimento em métodos, produtos, negócios e patrimônio.” Assinatura “Generalista na visão. Especialista na estruturação.” aplicada no retrato e na seção Sobre.
- “Desde 2013” usado como **atuação em consultoria e desenvolvimento de conhecimento**, sem afirmar data de constituição empresarial (BB-00 registra inscrição atual de 2020).

## Arquitetura (12 blocos, fusões feitas)
1 Hero · 2 Problema · 3 ECI (inclui cadeia de transformação **e** as duas dimensões de valor) · 4 Área Educacional (tese, públicos, evolução) · 5 Esteiras · 6 Estruturação empresarial (IGED™, Builder) · 7 Projetos · 8 Como trabalho · 9 Sobre · 10 Livros + podcast · 11 Filosofia + ecossistema · 12 Contato.
- “Duas dimensões” foi fundida à ECI para não criar seção extra.
- Menu com 7 itens, conforme PPD; botão flutuante “Conversar” no celular.

## Evidências
- Casos extraídos **somente** do Dossiê ECI (agro, patrimônio predial, infraestrutura/formação técnica, clínica), no formato Contexto · Intervenção · Ativos · Estágio. Nenhuma métrica, faturamento ou depoimento.
- Caso agro em destaque e **anonimizado** (sem autorização documentada de divulgação nominal). A separação jurídica da frente educacional foi registrada sem citar nome nem CNPJ.
- O 4º território do PPD (“desenvolvimento e estruturação empresarial”) não tem caso documentado no Dossiê; não foi criado caso. Os precedentes do Builder constam no BB-00, documento interno: ficaram fora.
- Territórios de aplicação apresentados explicitamente como **possibilidades**, não carteira de clientes.
- Materiais e marcas de terceiros: ausentes. Brary On, Brary Hub, Journal e GM OS™: fora da comunicação pública.

## Metodologia e conceitos
- E1–E7 do Dossiê, com E6 representada como faixa transversal. Nenhuma sigla, método ou framework novo.
- Área Educacional com referência a Marisa Eboli e a ressalva de que as 4 possibilidades não são escala validada nem percurso obrigatório.
- Esteira de produtos agrupada em 4 famílias (Obra, Experiência formativa, Acompanhamento, Escala e continuidade) ao redor do “conhecimento estruturado”. É um recurso visual de leitura, não um framework, e o texto afirma que não há sequência obrigatória.

## Direção de arte
- Paleta do PPD; tipografia Fraunces (serifada editorial) + Inter, auto-hospedadas.
- Metáfora visual do Dossiê (peças dispersas → grade estruturada) recriada em SVG animado na seção Problema.
- Arco dourado do retrato herdado da linguagem do Builder; escudo dourado como favicon (o ícone de rede laranja pertence ao IGED™).
- Animações só com JavaScript ativo e desativadas com `prefers-reduced-motion`.
- Sem pop-ups, contadores, promessas ou fotos artificiais.

## Conversão
- CTA único: “Conversar sobre meu projeto”. O formulário **não simula envio**: monta a mensagem e abre o WhatsApp institucional (+55 21 98346-1734). Nota explícita de que o primeiro contato não é diagnóstico gratuito.
- Links de IGED™, Builder, livros e podcast sem URL confirmada abrem o WhatsApp com assunto específico (configurável em `config.js`).

## Fontes usadas
PPD-27, Dossiê ECI (PDF), BB-00, HTML IGED™ (retrato e capa extraídos dele), HTML Builder (index e educacional), banner LinkedIn (referência visual), favicons/Apple Touch Icons, imagem da capa do Dossiê.
Não recebidos nesta rodada: transcrição da consultoria com Renata Alarcão, BI-00, capa de “Qual voz você está ouvindo?”. O pacote Oliver Care não foi usado (fora do escopo e com dados internos).

## Verificação feita
Renderização completa em 1440 px e 390 px (Chrome headless), sem rolagem horizontal, sem erros de console, sem requisições falhas.
