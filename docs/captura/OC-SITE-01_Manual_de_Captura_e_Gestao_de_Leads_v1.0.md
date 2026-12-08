# OC-SITE-01 · Manual de Captura e Gestão de Leads v1.0

**Seção:** Apresentação Institucional ECI (`#apresentacao-eci`) · **Site:** v1.5.0 · **PPD-31**

Sem esta configuração, o formulário mostra "Não conseguimos registrar seu cadastro agora" e não libera o PDF. Isso é proposital: nenhum cadastro é dado como feito sem ter sido gravado de verdade. A configuração leva uns 15 minutos e é feita uma vez só.

---

## Parte 1 · Criar a planilha (Google)

1. Entre em **sheets.google.com** com a conta Google da Brary e crie uma planilha em branco.
2. Dê o nome **Leads · Orlando Carvalho**.
3. No menu, abra **Extensões › Apps Script**. Uma aba nova vai abrir com um editor de código.
4. Apague todo o conteúdo que aparecer e cole o arquivo `docs/captura/apps-script.gs` inteiro. Depois clique no ícone de disquete para salvar.
5. Na barra de cima, escolha a função **gerarSegredo** e clique em **Executar**.
   - O Google vai pedir autorização. Clique em *Revisar permissões*, escolha a sua conta e, se aparecer "app não verificado", clique em *Avançado › Acessar (não seguro)*. O aviso aparece porque o código é seu e não passou pela verificação do Google.
   - Abaixo do código aparece um **Registro de execução** com uma linha "Copie este valor…". **Guarde esse valor**: é o `LEADS_SECRET`. Não envie esse valor por chat nem por e-mail.
6. No menu da esquerda, clique na engrenagem (**Configurações do projeto**) e vá em **Propriedades do script**.
   - Confira se `LEADS_SECRET` aparece lá.
   - Clique em **Adicionar propriedade**: nome `NOTIFY_EMAIL`, valor `contato@braryeditora.com` (ou o e-mail onde você quer receber o aviso de novo lead). Salve.
7. Volte ao editor, escolha a função **configurarPlanilha** e clique em **Executar**. As quatro abas são criadas: *Leads*, *Interações*, *Testes* e *Testes · Interações*.
8. Clique em **Implantar › Nova implantação**.
   - Na engrenagem ao lado de "Selecionar tipo", escolha **App da Web**.
   - Descrição: `Captura ECI`.
   - Executar como: **Eu**.
   - Quem pode acessar: **Qualquer pessoa**. Isso é necessário para o site conseguir gravar. Mesmo assim, só grava quem tem o segredo.
   - Clique em **Implantar** e copie a **URL do app da Web**, que termina em `/exec`. Essa é a `LEADS_WEBHOOK_URL`.

## Parte 2 · Ligar o site à planilha (Vercel)

1. Entre em **vercel.com**, abra o projeto do site e vá em **Settings › Environment Variables**.
2. Crie duas variáveis, marcando os ambientes **Production** e **Preview**:

| Nome | Valor |
|---|---|
| `LEADS_WEBHOOK_URL` | a URL `/exec` da Parte 1 |
| `LEADS_SECRET` | o valor gerado pela função `gerarSegredo` |

3. Faça um novo deploy. Se o preview já estava publicado, use **Deployments › … › Redeploy**, porque as variáveis só valem para os deploys feitos depois de criadas.

**Testes ficam separados das vendas.** O que for cadastrado pelo preview vai para a aba *Testes*. Só o domínio oficial, orlandocarvalho.com.br, grava na aba *Leads* e manda o e-mail de aviso.

## Parte 3 · Resposta automática no WhatsApp Business

No celular, abra o **WhatsApp Business** e vá em **Ferramentas comerciais › Mensagem de saudação**.

1. Ative a opção **Enviar mensagem de saudação**.
2. Destinatários: **Todos** ou **Pessoas que não estão na lista de contatos**.
3. Sugestão de texto, que serve para qualquer pessoa nova e não só para a apresentação:

> Olá! Que bom receber sua mensagem. Sou Orlando Carvalho.
> Se você veio pela Apresentação Institucional ECI, obrigado pelo interesse. Se o download não começou, o arquivo está em orlandocarvalho.com.br/#apresentacao-eci.
> Quando quiser, me conte em poucas linhas o que você gostaria de estruturar na sua empresa. Respondo pessoalmente.

Limites do WhatsApp:
- A saudação só vai para quem escreve pela primeira vez ou depois de 14 dias sem conversa.
- Ela só dispara quando a pessoa **envia** a mensagem. O site abre a conversa já com o texto escrito, mas apertar enviar é decisão do visitante.

## Parte 4 · Consultar e acompanhar os leads

- **Aba Leads.** Cada linha é um contato único, identificado pelo WhatsApp. Se a mesma pessoa baixar de novo, a linha não se repete: aumenta a coluna *Interações* e atualiza o *Último acesso*.
- **Aba Interações.** Registra cada download, com data e origem.
- **Colunas suas.** As da direita são para você preencher: *Data do primeiro contato*, *Responsável*, *Status comercial* (lista com os 9 status), *Observações*, *Próxima ação* e *Data da próxima ação*.
- **Autorização de contato.**
  - Respeite a coluna *Autorizou contato comercial*. Quem está com **Não** baixou o material, mas não pediu para ser procurado.
  - A exceção é quem escreveu primeiro no seu WhatsApp. Aí é ela quem começou a conversa.
  - Se alguém pedir para não ser mais procurado, mude a coluna para **Não** e anote em *Observações*.
- **Exportar.** Use **Arquivo › Fazer download** e escolha Excel ou CSV.
- **Acesso.** A planilha é privada: só entra quem você convidar em **Compartilhar**. Nunca use "qualquer pessoa com o link".
- **Download não é oportunidade.** Um download não significa uma oportunidade qualificada. Quem decide o status é você.

## Parte 5 · Publicar uma nova versão do PDF

1. Coloque o PDF novo em `/materiais/` com um nome novo, por exemplo `…_v1.3.pdf`.
2. Gere a miniatura a partir da página 1 do próprio PDF e salve em `/assets/img/`, nos tamanhos 640 e 1200 px de largura.
3. Em `config.js`, no bloco `materiais.eci`, atualize os campos `id`, `versao`, `paginas`, `arquivo`, `miniatura` e `miniaturaPequena`.
4. Em `api/lead.js`, acrescente a nova versão na lista `MATERIAIS`. O servidor só aceita materiais dessa lista.
5. Em `index.html`, troque o `src`/`srcset` da miniatura. Se esquecer, o `config.js` corrige quando a página carrega.

A planilha passa a mostrar a versão nova automaticamente, e os registros antigos continuam com a versão que foi baixada.

## Observações honestas

- **O PDF não é protegido.** Ele fica num endereço público, que não é indexado pelo Google e só aparece para quem se cadastra. Quem recebe pode repassar o arquivo. O objetivo é gerar relacionamento, não impedir o compartilhamento.
- **O que dá e o que não dá para medir.**
  - Dá para medir cadastros, autorizações, origem (UTM) e downloads repetidos, tudo na planilha.
  - Não dá para saber se a pessoa **leu** o PDF.
  - Os eventos de navegação (`eci_presentation_view`, `eci_form_start` e outros) já estão preparados, mas só serão contados quando uma ferramenta de estatística for aprovada.
