# Contexto do redesenho do site (18 e 19/11/2026)

> **Nota de 23/11/2026:** este é o doc mestre do site. As decisões da empresa (preços, prazo, garantia, domínio, marca, IA) ficam centralizadas em `syntropic-studio/contexto/DECISOES.md`; se as duas divergirem, vale aquele arquivo. A seção 6 ("o que falta para ir ao ar") é de antes da publicação de 19/11: o site já está no ar, e o que falta de verdade é o advogado, o teste em iPhone e Android reais e os Preview URLs da Cloudflare.

Registro para qualquer agente (Claude 01, 02, 03, Hermes) ou pessoa que pegar o site daqui para a frente. Resume o que o Henrique decidiu, como o site novo está montado, o que foi feito e o que falta. Antes de mexer em qualquer coisa, leia também `AGENTS.md` (regra do pente fino) e `docs/PENTE-FINO.md`.

## 1. Regras do Henrique que valem para todo o site

**Visual**
- Referência visual: o site da Discord. Cores **só** da especificação v6 (`syntropic-studio/contexto/marca/v6/ESPECIFICACAO-DE-CORES.md`): Blurple `#5865F2` (hover `#4752C4`), legado `#7289DA`, menção `#C9CDFB`, claros `#FFFFFF #F2F3F5 #EBEDEF #E3E5E8`, escuros `#060607 #111214 #1E1F22 #23272A #4E5058`.
  - Algumas páginas antigas ainda têm hex fora da especificação (por exemplo `#C7D2FE` nas bolinhas dos modelos). Corrigir quando mexer nelas.
- **Nenhum verde**, em lugar nenhum. Ícones **sempre brancos ou azuis**. Cores de destaque não vão em títulos, palavras ou números.
- **Botões e balões nunca pretos**, nem ao passar o mouse.
  - Botão transparente sozinho não pode: sempre branco com ícone azul.
  - Ao passar o mouse ou clicar, **muda de cor** (Blurple; ou azul-claro `#C9CDFB` quando o fundo já é Blurple).
- Cada aba tem uma cara própria, sem perder a identidade:

  | Aba | Fundo |
  |---|---|
  | Serviço | Preto com céu violeta |
  | Modelos | Degradê de azuis profundos |
  | Como funciona | Blurple vivo |
  | Sobre | Página clara, com o céu que amanhece |
  | Contato | Quase preto com luz Blurple no painel |
  | Documentos, briefing e 404 | Quase preto com luz no topo e folha branca |

- Nada de experimentos fora do padrão (o "kraft com grão" foi recusado de vez). Nada de "AI slop".

**Texto**
- **Nunca passar a ideia de que a empresa é uma pessoa só.** Falar em "equipe", "a gente", "estúdio".
  - O único lugar em que aparece um nome é a qualificação do contrato, por exigência legal, enquanto não há CNPJ.
- **Não prometer prazo em dias no site.** O prazo fica no contrato.
- **Título da aba:** desde 19/11/2026 (pós-lançamento) cada página tem o seu ("Serviço e preços · Syntropic Studio"); o início continua "Syntropic Studio". Antes todas eram iguais, o que atrapalhava no Google.
- **WhatsApp:** desde 19/11/2026 o nome pode aparecer quando combina, e o símbolo do WhatsApp (nas cores da marca) entra no lugar do balão de fala em todos os botões que abrem a conversa. A regra antiga "a palavra WhatsApp não aparece" foi substituída.
- **Preços:** desde 19/11/2026 ficam no site, na página de Serviço. A condição de lançamento (R$ 990 para os 5 primeiros) **não** vai ao site: só no PDF de apresentação.
- "Corrigir não é mudar": num pedido de correção, texto, layout e dados ficam como estão.

**Processo**
- Toda mudança visível vai para o Henrique como prévia que abre no celular (página privada do claude.ai).
- Nada vai ao ar sem o ok dele.
- Commit e push só quando ele pede.

## 2. Serviços e preços (fonte única: `src/lib/briefing/core.js`, `CONFIG`)

| Serviço | Preço |
|---|---|
| Site | R$ 1.190 |
| Perfil no Google | R$ 490 |
| WhatsApp Business (com catálogo de até 30 itens) | R$ 1.390 |
| **Essencial** (Site + Google) | R$ 1.490 |
| **Completo** (Site + Google + WhatsApp) | R$ 2.690 |
| Assistência mensal (só com o site) | R$ 149/mês |

- O Henrique pode negociar caso a caso.
- A página de Serviço (`src/config/precos.ts`) e o contrato leem os mesmos valores: **mude o preço só no `CONFIG`**.
- "Monte o seu plano" (`src/components/sites/syntropic/plano.ts`): a pessoa marca os serviços e vê o total na hora.
  - O pacote se aplica sozinho quando a escolha bate com ele.
  - A assistência só fica disponível com o site.
  - Os botões levam ao briefing e ao WhatsApp com a escolha pronta.
- O WhatsApp Business que vendemos agora é **configuração sem IA**: perfil, boas-vindas, ausência, respostas prontas, catálogo e etiquetas.
- O assistente de IA da Meta só como teste, para o cliente que quiser, avisado por escrito.

## 3. Briefing, contrato e .md (refeitos em 19/11/2026)

- **Fluxo:** `/briefing` (monte o plano) → `/briefing/preencher?servicos=...` (formulário) → contrato → envio (`/api/briefing/enviar`, no Worker, com KV) → `/briefing/via` (vias em A4) e `/briefing/verificar`.
- **Formulário:**
  - O primeiro passo é o plano.
  - Os passos de **Site**, **Perfil no Google** e **WhatsApp Business** só aparecem se o serviço foi escolhido.
  - "Ainda não decidi" envia só o briefing, sem contrato.
- **Contrato:**
  - O objeto traz um bloco por serviço escolhido.
  - Os não escolhidos entram como "não integram".
  - Há cláusulas que só aparecem quando cabem: plataformas de terceiros (Google/Meta), assistência mensal (só com site) e assistente virtual (só com `ia=1` no link).
  - O **valor é sempre recalculado no servidor**: o navegador manda só a lista de serviços.
- **Condições que só vêm no link enviado pela Syntropic:** `lancamento=1` (só no Essencial), `prazo=`, `entrada=` e `ia=1`.
  - **Desde 19/11/2026 (revisão pós-lançamento) elas só valem com assinatura (`sig=`).** Gere o link com
    `LINK_SECRET=... node scripts/link-condicao.mjs servicos=site,google lancamento=1`. O segredo `LINK_SECRET` está no Worker
    (Cloudflare) e precisa ser o mesmo do comando. Sem assinatura válida, o site mostra os preços de tabela e o servidor recusa o envio.
    Se o cliente trocar os serviços, as condições do link deixam de valer.
- **CPF da contratada:** a prévia do contrato e `/api/briefing/config` mostram só `•••.XXX.XXX-••`. O número completo entra apenas na via final, aberta pelo link com token.
- **Assinatura da Syntropic pelo site:** o e-mail de cada contrato novo traz "Sua via" com um token só da equipe (`k=`). Abrindo esse link, aparece o quadro para assinar como contratada; depois é só mandar a via ao cliente pelo botão do WhatsApp. Não encaminhe esse link ao cliente. Prazo padrão: **15 dias úteis** (`CONFIG.prazoPadrao`, decisão do Henrique em 19/11/2026).
- **.md do briefing:** traz só as seções dos serviços escolhidos e "Instruções para a equipe", uma por serviço (o site em Claude Code e os checklists de Google e WhatsApp).
- **Testes:**
  - `npm test`: 34 testes do núcleo, com todas as combinações de serviço, pagamento e pessoa física ou jurídica, e 3 do Worker com KV em memória.
  - `npx playwright test`: 29 testes do site exportado.
- **Pendente:** revisão do contrato por advogado; CNPJ (quando sair, troque `CONFIG.contratada` para `tipo: 'pj'` e o `DOC_CONTRATADA`).

## 4. Em breve: serviços com IA (seção "Em breve" na página de Serviço)

Cartões com as bolinhas "pensando" dos modelos (coreografias luz, gangorra, onda, conta, respira):
1. **Atendimento no WhatsApp com o Claude** (em piloto): atende, agenda, anota na planilha e confirma na véspera. Ajuda a equipe, não substitui pessoas. Pode citar o Claude (decisão do Henrique).
2. **Ligação perdida vira conversa** (em preparação).
3. **Avaliações e retorno** (em preparação).
4. **Pronto para a busca com IA** (próxima etapa).
5. **Sinal por Pix no agendamento** (próxima etapa).

Origem: `syntropic-studio/contexto/prospeccao-passos/tendencias-ia-2026-11-13.md` e a página "Em breve" da apresentação.

**Plano do agente de WhatsApp com o Sonnet (conversa de 19/11/2026)**
- **Por que não a Meta:** o assistente da Meta deixou de ser grátis (cobrança desde 01/08/2026 e plano Meta One) e, no teste do Henrique, inventou respostas.
- **Caminho escolhido:**
  - a API oficial do WhatsApp (Cloud API) no número do cliente;
  - o Claude Sonnet respondendo com as informações do negócio, restrito ao negócio (a Meta só permite IA de negócio, não assistente geral, desde 15/01/2026);
  - passagem para uma pessoa e avisos ao dono;
  - tudo rodando na mesma Cloudflare do site.
- **Custos estimados:**
  - IA: R$ 0,25 a 0,50 por conversa com o Sonnet;
  - Meta: 1.000 mensagens de atendimento grátis por número por mês, depois cobrança por mensagem (tabela em reais no site de desenvolvedores da Meta, a conferir).
- **Venda:** mensalidade com franquia de conversas, não cobrança pura por uso (prévia: R$ 497/mês com 300 conversas, em `syntropic-studio/contexto/ia-atendimento/PLANOS-PREVIA.md`).

**"Vitrine viva": assistente no próprio site da Syntropic (próximo passo, depois que o site novo estiver no ar)**
- **Para quê:** aprender com um caso sem risco para clientes e mostrar o serviço funcionando.
- **Identidade:** assistente da Syntropic, sem citar o fornecedor da IA. O Henrique pode escolher não dizer que é o Claude. Mas ele **sempre se apresenta como assistente virtual**, nunca como pessoa.
- **Escopo fechado:** só responde sobre a Syntropic (serviços, preços, processo). Recusa qualquer outro pedido ("fazer trabalho", perguntas gerais, código, textos) e oferece o WhatsApp com um resumo pronto.
- **Proteções para não gastar dinheiro:**
  - limite pequeno de mensagens por pessoa e por conversa;
  - limite por endereço IP, por dia;
  - teto de gasto mensal na conta da API;
  - respostas curtas (`max_tokens` baixo);
  - instruções do sistema fixas e em cache;
  - nada do usuário entra como instrução;
  - corte automático se o gasto do dia passar do limite.
- **Técnica:** botão que só carrega ao clicar (o site continua leve); rota no Worker com a chave da API como segredo da Cloudflare; Política de privacidade atualizada antes de ligar.

## 5. Onde está cada coisa

**Páginas**
- `src/app/page.tsx` + `home-vendas.tsx` + `hero-heading.tsx`: início.
- `servicos-nitro.tsx`: Serviço (inclui Preços, "monte o seu plano" e Em breve).
- `modelos-nitro.tsx`: Modelos.
- `como-funciona.tsx`: Como funciona.
- `sobre-nitro.tsx` + `sintropia-campo.ts`: Sobre.
- `contato-nitro.tsx` + `mensagem.ts`: Contato.
- `documento-nitro.tsx` + `v6-documentos.css`: Privacidade, Termos, Acessibilidade, Segurança, a 404 e a entrada do briefing.

**Lógica e configuração**
- `src/lib/briefing/*` + `worker/briefing.js`: briefing e contrato.
- `src/config/precos.ts`, `src/config/legal.ts`, `src/config/links.ts` (rodapé e menu).
- `icones-v6.tsx`: ícones da marca. O `whatsapp` é o símbolo nas cores da marca, sem o traço de mão.

**Prévias e conferência**
- Prévias para o Henrique: `scripts/previa-artefato/previa.sh <rota> <saida.html> "<título>"`. A prévia não roda React: todo comportamento precisa estar em `extra-home.js`, onde os módulos `.ts` de DOM puro vão transpilados.
- Pente fino: `npm run build && npm run preview` e depois `node scripts/pente-fino.mjs http://localhost:3101/... --saida docs/pente-fino/AAAA-MM-DD`. Último relatório: `docs/pente-fino/2026-11-19/README.md`.

## 6. O que falta para o site novo ir ao ar

1. **Ok do Henrique** nas prévias mais recentes: Serviço com Preços e Em breve; briefing novo.
2. **Revisão do contrato por advogado:** o contrato foi montado pela lei brasileira (Código Civil, CDC, LGPD, MP 2.200-2/2001), com prazo padrão de 15 dias úteis. O advogado do Henrique vai revisar e mandar as correções.
3. **Cloudflare:** confirmar os segredos e bindings do Worker em produção (`DOC_CONTRATADA`, KV `DOCS`, e-mail) e fazer o deploy (`wrangler deploy`) **só com o ok dele**.
4. **Teste num iPhone e num Android de verdade**, e a prévia do link colado no WhatsApp (foto, título, descrição).
5. **Feito em 19/11:** os componentes do site antigo que nenhuma página usava foram apagados. A busca do Google e as redes também foram revisadas: título da aba, descrições, dados estruturados (só os serviços atuais, com preço), `llms.txt`, manifesto, imagem de compartilhamento e logotipo na v6.

## 7. SEO, IA e conversão (21/11/2026)

- **Páginas novas para a busca** (texto em `src/config/conteudo.ts`, visual das páginas de documento): `/servicos/site`, `/servicos/perfil-no-google`, `/servicos/whatsapp-business`, `/quanto-custa-um-site` e `/criacao-de-sites-em-passos-mg`. Preços e itens vêm de `precos.ts` e do `CONFIG`; mudou o preço lá, muda aqui.
- **Dados estruturados:** FAQPage em Serviço, Como funciona e nas páginas novas; Service com preço em cada página de serviço; cidade (Passos, MG) no cadastro da empresa.
- **Título do início:** "Syntropic Studio · Site, Google e WhatsApp para empresas".
- **Botões:** "Pedir orçamento" virou "Começar pelo WhatsApp" (os preços estão no site).
- **Medição de toques** (WhatsApp, e-mail, briefing), agregada, sem cookies e sem IP: `https://syntropicstudio.com.br/api/metricas?chave=<LINK_SECRET>&dias=30`. Teto de 400 toques contados por dia, para não gastar as gravações do KV que o briefing usa.
- **Fica com o Henrique:** casos e depoimentos reais dos primeiros clientes, avaliações no Perfil do Google, CNPJ/MEI, a decisão sobre liberar os robôs de IA no `robots.txt` (painel da Cloudflare) e a presença fora do site (LinkedIn, associação comercial, diretórios).

## 8. Limpeza técnica pendente (levantada em 23/11/2026)

Tudo abaixo **está no site no ar**. Mexer muda o que o visitante recebe, então cada item precisa de prévia, pente fino e o ok do Henrique. Não remova às pressas.

- **`src/app/globals.css`:** ainda declara as fontes antigas (Sora, Newsreader, Instrument Sans, o cifrão Source Serif). As fontes estão em `public/fonts/syntropic/` e saem no CSS final. A v6 usa só Archivo + Figtree (`public/fonts/v6/`). O navegador baixa a fonte só quando ela aparece na tela, mas o peso do CSS fica.
- **`src/config/links.ts`:** guarda dados do menu antigo (imagens em `public/syntropic/editorial/`, 15 MB, e o mecanismo `/destino-pendente`). Nenhuma página leva mais para `/destino-pendente` (conferido no `out/` em 23/11), mas a rota existe, com `noindex` no `robots.ts`.
- **`public/syntropic/ilustracao/`:** nenhuma página usa.
- **Imagens editoriais** (`public/syntropic/editorial/`): a procedência está em `creditos.json`, que cita `scripts/derivar-editorial.mjs` e `scripts/tratar-editorial.mjs` (tratamento de cor da v4). Se as imagens saírem do site, os dois scripts e o `creditos.json` saem juntos.
- **`src/app/v6-teste-discord.css`:** entrou no layout em 18/11 como "TESTE ... a aprovar" e foi publicado junto com o site novo em 19/11. Confirmar com o Henrique e tirar a palavra "teste" do nome.
- **`src/components/ui/button.tsx`:** componente do template que nada importa.
- **Os 6 modelos fora da vitrine** (Terral, Vértice, Arantes Leme, Acervo, Vira Folha, Casa Vell; cerca de 37 MB em `public/modelos-demo/`): continuam abrindo por link direto. Decisão do Henrique.
