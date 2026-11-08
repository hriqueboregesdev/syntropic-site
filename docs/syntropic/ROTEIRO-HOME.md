# Roteiro da home: anthropic.com → Syntropic Studio

Versão 1 · 07/11/2026 · Claude 02. **Para aprovação do Henrique antes de construir.**

Regra deste roteiro: cada seção da Syntropic cumpre **a mesma função** da seção correspondente da Anthropic. O texto vem do repositório (aprovado ou marcado "a aprovar"). Imagens são pedidas ao Codex na issue #59. Nada é inventado: sem notícias, datas, clientes ou números que não existam.

## Como a home da Anthropic conta a história

Medido em 02 e 07/11/2026 (docs/research/anthropic-com/01 a 12).

1. **Quem somos, em uma frase.** O h1 junta a tese da empresa ("AI research and products that put safety at the frontier.") e o que ela é ("a public benefit corporation dedicated to…"). Não fala de produto.
2. **O documento institucional mais importante.** O palco do "Public Benefit Report" mostra uma colagem animada de imagens da marca e um único botão. É prestação de contas, não venda.
3. **O que aconteceu de novo.** Três anúncios com data e categoria ("Announcements"). Cada um tem título, uma frase e linhas de detalhe (Model details, System card), e termina em "Read announcement". Os cards não têm imagem.
4. **Como pensamos.** "Learn more" traz quatro páginas permanentes sobre valores e compromissos: Institute, Constitution, Responsible Scaling Policy e Core views. Cada uma tem imagem 4:5, categoria, título e uma frase.
5. **Todo o resto fica na navegação e no rodapé.** Produtos, modelos, soluções e preços nunca aparecem no corpo da home. O produto aparece só como "Try Claude ▾" no header e no menu.

O que a home da Anthropic **não** tem: cartão de fundador ou de pessoa, lista de serviços, preço, depoimento ou CTA de venda no corpo da página.

## Seção a seção

| # | Anthropic (função) | Syntropic (mesma função) | Texto | Imagem |
|---|---|---|---|---|
| 0 | **Header.** News · Research▾ · Policy▾ · Commitments▾ · logo · Company▾ · Try Claude▾ · busca · menu | Novidades · Estudos▾ · Compromissos▾ · nome animado · Empresa▾ · Fale com a gente▾ · Português▾ · menu. Sem busca enquanto houver poucas páginas. | Rótulos a aprovar | ícones funcionais (pedido 3, já feito) |
| 1 | **h1:** tese + o que a empresa é | "**Design e tecnologia com propósito.** A Syntropic Studio é um estúdio de Passos, MG, que constrói o produto inteiro: estratégia, marca, interface e código." | 1ª frase aprovada; a continuação junta "Sobre o estúdio" (v3) e os Fatos: **a aprovar** | não |
| 2 | **Palco institucional** com colagem + 1 botão | Palco "**Sintropia**": o princípio que dá nome à empresa ("Sintropia é a tendência de um sistema a se organizar…"), com um botão "Conheça o estúdio" | v3, a aprovar | **Codex:** composição horizontal, ou mosaico de cenas, para o palco (pedido 1, já feito) |
| 3 | **Anúncios:** 3 novidades com data e categoria, sem imagem | "**Novidades**": 3 anúncios reais do estúdio, cada um com data, categoria, título, uma frase, linhas de detalhe e "Ler novidade". Candidatos (o Henrique confirma fatos e datas): ① nova identidade e ilustração própria (07/11/2026); ② atendimento em português, inglês e espanhol; ③ agenda aberta para novos projetos. | **Henrique fornece ou confirma** cada anúncio e data | não (como na referência) |
| 4 | **Learn more:** 4 páginas permanentes de valores, com imagem | "**Como pensamos**", com 4 páginas permanentes: ① Sintropia, o método (menos ruído, mais sentido) · ② IA com supervisão humana (frase da proposta v5) · ③ Do conceito ao produto no ar (um estúdio de ponta a ponta; apoio v3) · ④ De Passos para o mundo (PT, EN e ES) | Títulos tirados dos textos do repositório; frases **a aprovar** | **Codex:** 4 cenas novas, uma por página (pedido 4, neste roteiro) |
| 5 | **Rodapé:** todos os grupos + missão + login + redes | Serviços · Como trabalhamos · Estúdio · Termos e políticas + missão (Sintropia) + "Fale com a gente" (WhatsApp, Instagram) + assinatura "Design e tecnologia com propósito." | já aplicado | ícones de Instagram e WhatsApp (pedido 3) |
| 6 | **Menu em tela cheia**, com uma coluna de notícias em loop | Mesma mecânica; a coluna mostra as Novidades (item 3) | depende do item 3 | não |

### Onde ficam os serviços

Os serviços seguem a lógica de "Products/Solutions" da referência: aparecem no header ("Fale com a gente ▾" e "Empresa ▾"), no menu e no rodapé, com página própria em `/servicos` (preparada, não implementada). **Saem da home**, inclusive do card "O que fazemos".

### O que sai da home atual

- Cartão "Fundador": retirado nesta rodada, a pedido do Henrique.
- Cartão "Agenda" e card "Contato" em "Conheça": tinham tom de venda e passam a ser uma novidade (item 3) e o "Fale com a gente" do header.
- Card "O que fazemos" e a imagem dele: saem da home; a página de serviços recebe uma cena nova.

## Pedido ao Codex (pedido 4, aguardando aprovação do roteiro)

As 4 cenas de "Como pensamos", em PNG 1:1 de 1254 px ou mais, fundo Ivory, uma ação por cena e um recorte de cor:

1. **Sintropia (o método):** uma pessoa sem rosto arruma peças soltas sobre uma mesa até formarem um conjunto ordenado. Recorte Clay.
2. **IA com supervisão humana:** uma pessoa confere e marca, com a própria mão, os itens de uma lista que chegam em uma bandeja. Sem robô, cérebro ou engrenagem. Recorte Blue.
3. **Do conceito ao produto no ar:** um esboço em papel ao lado de um notebook aberto com a mesma página pronta; uma mão aponta do esboço para a tela. Recorte Olive.
4. **De Passos para o mundo:** uma pessoa escreve uma carta, com envelopes de destinos diferentes (sem bandeiras). Recorte Blue ou Olive.

Também, para a futura página de serviços, no lugar de "Estrutura para crescer" (o Henrique achou essa cena feia para "O que fazemos"): duas mãos montam a página de um site num notebook aberto, encaixando um bloco no layout. Recorte Olive.

## Decisões do Henrique para seguir

1. Aprovar este mapa seção a seção, principalmente os rótulos do header.
2. Fornecer ou confirmar as 3 novidades e as datas.
3. Aprovar as frases de "Como pensamos" e a continuação do h1.

---

## Versão 2 (07/11/2026): decisões do Henrique

- **Nada de IA** no site e na comunicação da empresa. Saíram "IA e automação" dos serviços e "inteligência artificial" do h1 e de Sintropia. O tema "IA com supervisão humana" foi descartado.
- **Nada de Passos:** o posicionamento é nacional. O h1 agora diz "estúdio brasileiro", o cartão de contato diz "Atendimento: Todo o Brasil" e o rodapé ficou só "© 2026 Syntropic Studio".
- **Novidades:** a seção sai da home até existirem anúncios reais com data. O componente continua pronto: basta preencher `destaques` em `src/config/links.ts` para a seção voltar (até 3, como na referência). Não usar "em breve".
- **Como pensamos** (4 cards, mesma função do "Learn more"):

  | Categoria | Título | Frase |
  |---|---|---|
  | Método | Produto inteiro | Estratégia, marca, interface e código pensados juntos, no mesmo estúdio. |
  | Qualidade | Feito para durar | Sites e sistemas que carregam rápido, crescem com o negócio e têm o acabamento de quem pensa em produto. |
  | Comunicação | Clareza antes de tudo | Um jeito simples e direto de explicar cada escolha, sem jargão, para você decidir com segurança. |
  | Atendimento | Para todo o Brasil | Atendimento a distância, para negócios de qualquer lugar do país. |

  As imagens atuais são estudos do catálogo usados de forma provisória, até o Codex entregar as cenas novas. Duas delas (Negócio crescendo e Resposta na hora) mostram o quadrado de superfície raster sobre o Ivory.
- A home não fica esperando o Codex: a estrutura e os textos já estão no ar, e as imagens são trocadas quando chegarem.

---

## Versão 3 (07/11/2026): cenas do Codex aplicadas e ideia registrada

- **Como pensamos:** recebeu os 4 PNGs do lote do Codex (syntropic-studio `codex/como-pensamos-cenas` @ `c4a5251`, PR #60), copiados sem alteração para `public/syntropic/ilustracao/como-pensamos/`. Hashes conferidos com `verificacao-tecnica.json`.
  - Os nomes dos arquivos seguem o pedido 4 original. Os temas do HTML seguem a v2:
    - conceito/produto → Produto inteiro
    - método → Feito para durar
    - lista conferida → Clareza antes de tudo
    - carta → Para todo o Brasil
  - As imagens não mostram IA nem cidade.
  - A etiqueta "estudo em revisão" saiu de cima da arte e foi para a linha da categoria.
- **Ideia salva (Henrique):** uma página só para **modelos de sites já criados**, para mostrar a futuros clientes. Ainda não será construída. Quando for, ela entra como rota preparada (ex.: `/modelos`), com link na navegação e no rodapé, e com imagens reais dos sites. Peças novas ficam com o Codex.

---

## Versão 4 (07/11/2026): imagens editoriais no estilo da referência

- O Henrique não quis os desenhos de traço na tela inicial. Saíram da home as 4 cenas de "Como pensamos" (PR #60) e a Pessoa pensando do palco. A linha de traço continua no catálogo da syntropic-studio para outros usos.
- **Como pensamos:** volta ao formato da referência, com imagem 4:5 em sangria (`object-cover`). Até as imagens chegarem, cada card mostra um espaço reservado Soft gray com a nota "imagem editorial em produção".
- **Palco Sintropia:** texto centralizado sobre a faixa, como o palco da referência. A colagem animada entra quando o Codex entregar as peças.
- **Linha editorial da referência** (conferida nas imagens de "Learn more" e no mosaico do palco, capturados de anthropic.com em 07/11):
  - colagem de material de arquivo: pranchas técnicas, papel quadriculado, gravuras científicas, fotos de objetos recortados e radiografia;
  - blocos de cor chapada dividindo o quadro e pontos de cor sobrepostos;
  - textura de papel e meio-tom.
- **Pedido ao Codex:** issue #59, comentário 6706775051, com 4 imagens 4:5 e de 10 a 12 peças para o palco. As cores, os temas e as restrições (sem IA, sem cidade, só domínio público ou CC0, nada copiado da Anthropic) estão no pedido.
- **Regra nova (Henrique):** antes de mexer em qualquer seção, consultar https://www.anthropic.com/ no navegador dele (Claude in Chrome).

---

## Versão 5 (07/11/2026): imagens reais de domínio público

- O Henrique pediu imagens reais em alta resolução, pesquisadas e não criadas, e escolheu "Todas as A + palco". A pesquisa foi feita no navegador do app, no Wikimedia Commons, porque o Chrome dele não estava conectado.
- **Cards de Como pensamos** (4:5, `cover`, como na referência):
  - Produto inteiro: projeto de móvel mecânico, ca. 1805 (Cooper Hewitt)
  - Feito para durar: prancha "Graine – germination" (Deyrolle)
  - Clareza antes de tudo: prancha de cristais e fenômenos ópticos (J. G. Kurr)
  - Para todo o Brasil: mapa do Brasil de 1850 (S. A. Mitchell)
- **Palco Sintropia:** mosaico de 5 peças ao redor do texto: Haeckel (Diatomea, Spumellaria), Blossfeldt (Cucurbita, Acanthus) e Nova Reperta, "Lapis Polaris". As peças entram em sequência (0,7 s, sem loop); com movimento reduzido, aparecem paradas.
- **Arquivos:**
  - Os derivados para web estão em `public/syntropic/editorial/`: lado maior ≤ 2400 px, JPEG q82, só redimensionados, sem crop, filtro ou recoloração. Script: `scripts/derivar-editorial.mjs`.
  - Os originais ficaram fora do repositório.
  - Fonte, autor, licença e SHA-256 do original e do derivado estão em `public/syntropic/editorial/creditos.json`.
- **Captura de página inteira:** ela não mostra a 5ª peça do palco, que é renderizada mas não aparece no fullPage. Por isso `palco-1440.png` e `palco-768.png` registram o palco visto na tela.
- **Pendente:** completar o mosaico (a referência tem de 10 a 12 peças) e decidir se as imagens recebem blocos de cor da marca, como na referência.

---

## Versão 6 (07/11/2026): palco em grade densa

- Conferido na anthropic.com: o palco é uma grade densa de peças quadradas (mais de 20), com o centro livre para o texto. O nosso palco virou uma grade de 8×4 a partir de 768 px e de 4×6 abaixo disso.
- O Henrique escolheu "As 12 sugeridas":
  - Entraram 10: Bentley (2 flocos de neve), Byrne (Euclides em cores), Trouvelot (Júpiter, Saturno, eclipse), estojo de desenho (MET, CC0), prumos (CC0), Haeckel (Cyrtoidea) e Blossfeldt (Rijksmuseum, CC0).
  - **Faltam 2**, o favo de mel (P22) e as amostras de tecido (P23): o Wikimedia recusou o download por limite de requisições (erro 429). Não houve tentativa de contornar o limite. Dá para baixar mais tarde ou pelo navegador do Henrique.
- O mosaico tem 15 peças, com entrada em sequência (70 ms entre peças, 0,7 s cada, sem loop). Créditos completos em `public/syntropic/editorial/creditos.json`.
- Capturas do palco visto na tela: `scripts/shots-palco.mjs` gera `palco-{1440,768,360}.png`.
- **Atualização:** o favo de mel (P22) e as amostras de tecido (P23) baixaram na nova tentativa, 15 minutos depois e do jeito normal. O mosaico agora tem **17 peças** a partir de 768 px (14 no celular), com os créditos completos.

---

## Versão 7 (07/11/2026): páginas internas com o conteúdo que já existe

Molde: página "Company" de anthropic.com (conferida no navegador do app): abertura em 2 colunas, rótulo e grade 2×2, bloco cinza, listas e faixa escura com a chamada final.

- **/sobre:** abertura, Como pensamos (com âncoras para os 4 cards da home), Quem conduz (Henrique), Sintropia, O estúdio (atendimento, idiomas, agenda) e a chamada final para o WhatsApp.
  - A bio aprovada foi **adaptada**: saiu "inteligência artificial", pela regra de não citar IA. O Henrique precisa confirmar.
  - A imagem de "Quem conduz" saiu porque repetia uma peça da home e não fazia sentido. Candidatas novas foram apresentadas para escolha.
- **/servicos:** as frentes da proposta v5 aprovada, sem "IA & automação" e sem ferramentas de IA, cada uma com capacidades e ferramentas.
- **/contato:** WhatsApp, atendimento, idiomas e agenda.
- **Links:** Sobre, Serviços, Contato e as âncoras agora vão direto para essas páginas. O WhatsApp e os demais links externos continuam em /destino-pendente até autorização.
- **Ainda sem conteúdo:** /como-trabalhamos, /privacidade, /termos, /en, /es, /modelos, Novidades e o handle do Instagram.
- **Regra nova:** nenhuma imagem se repete entre as páginas.
- **/como-trabalhamos** (molde: seções "How we hire" e FAQ da página Careers de anthropic.com, conferida no navegador do app):
  - Estrutura: abertura com "Fazer o diagnóstico grátis", "O processo" em 3 passos numerados (Diagnóstico com a âncora `#diagnostico`, Projeto, No ar), perguntas frequentes e uma chamada final retirada de VOZ-DA-MARCA.
  - **Os textos dos 3 passos e a abertura são rascunho do Claude 02 e precisam da aprovação do Henrique.** As respostas das perguntas usam só fatos do repositório e não mostram preço.

---

## Versão 8 (07/11/2026): conformidade com a direção audiovisual oficial (PR #61 de syntropic-studio)

- **Espaço só no Nível 3:** saíram do palco as 3 peças de Trouvelot (Júpiter, Saturno, eclipse da Lua). O palco ficou com 14 peças; as substitutas estão em pesquisa para o Henrique escolher.
- **Tratamento de cor (02 §3 e 05):**
  - aplicado em todas as imagens a partir dos originais: dessaturação de 30%, sombras para Dark, brancos para Ivory e grão de 6% com semente fixa;
  - script: `scripts/tratar-editorial.mjs`.
- **Procedência (04 §3):** `public/syntropic/editorial/ASSETS.md` no formato da biblioteca (arquivo, fonte, autor, licença, tipo, alterações, uso). Os SHA-256 continuam em `creditos.json`.
- **Ainda dependem do Henrique:** os tokens de movimento do doc 06 §5, o limite de 3 imagens por página (o palco em mosaico conta como uma imagem?), a abertura de Nível 2 e o bloco de Nível 3 em /sobre.
- **Palco diversificado e vivo** (pedido do Henrique: "diversifique, não tudo de um sentido; deixe vivo e estético como no site da Anthropic"):
  - **Entraram 10:** patente colorida, turbina (HAER), Blossfeldt, régua de cálculo, prancha de pesca (séc. XVIII), Haeckel Phaeodaria, samambaias e palmeiras de Haeckel, e duas pranchas de minerais de Kurr.
  - **Ficaram 7:** Byrne, Blossfeldt Cucurbita, floco de Bentley, estojo de desenho, tecidos, Lapis Polaris e prumos.
  - **Saíram 5:** duas pranchas de Haeckel em preto e branco, o segundo floco, uma planta de Blossfeldt e o favo.
  - **Trocas:** uma peça troca de imagem a cada 3,2 s, em fade cruzado de 700 ms (gesto "cartão que troca"). Há botão de pausa (WCAG 2.2.2), e as trocas param fora da tela, com a aba oculta e em movimento reduzido.
  - **Reserva provisória:** Haeckel Spumellaria e Acanthus. S4 e S7 aguardam download por causa do limite do Wikimedia.
- **Ajuste (Henrique):**
  - Saíram Byrne, o estojo de desenho e os prumos. Entraram o círculo cromático de Chevreul (1864), Haeckel Phaeodaria e Blossfeldt (Rijksmuseum).
  - **O botão de pausa saiu.** Para cumprir a WCAG 2.2.2 sem botão, as trocas viraram uma rajada curta: 4 trocas, uma a cada 1,1 s, que só acontecem quando o palco entra na tela (menos de 5 s, então não exige pausa). A rajada recomeça a cada nova entrada.
  - Prévias em vídeo: `docs/syntropic/capturas/palco-previa-{1440,360}.mp4` (script `scripts/video-palco.mjs`).
- **Palco aprovado pelo Henrique em 07/11/2026:** 17 peças, rajada curta de trocas ao entrar na tela, sem botão de pausa.

---

## /modelos (07/11/2026)

- **Molde:** claude.com/customers (conferido no navegador do app): título, um modelo em destaque, grade "Mais modelos" e chamada final.
- **Modelos:** os templates do Henrique em "Acervo Syntropic Studio/Templates", ambos de negócios fictícios.
  - Caixa Quente Smash: em destaque, com a tela do computador e a do celular.
  - Climatização: na grade. Usei a seção de serviços, porque a abertura do modelo mostra o rosto de uma pessoa, e rosto só entra com autorização escrita.
- **Imagens:** capturas reais dos modelos, rodando localmente, sem tratamento de cor (são prints do trabalho). Scripts: `scripts/capturar-modelo.mjs` e `scripts/derivar-modelos.mjs`.
- **Etiqueta** "Modelo de demonstração · negócio fictício" em cada modelo, conforme o BRIEF-PAGINA-EMPRESA.
- **"Ver o modelo"** leva a `/modelos/<id>`, rota preparada. Publicar o modelo em si depende do Henrique.
- **Navegação:** "Modelos de sites" entrou no menu Serviços, e "Modelos" no rodapé, no grupo Estúdio.
- **Pendentes, com bloqueio:**
  - Outfit Carousel: a versão publicada é toda da marca Nike. Precisa trocar para uma marca fictícia antes de aparecer.
  - Custom Spaces: existe só como prompt; precisa ser construído.

## /modelos como templates (08/11/2026)

- "Ateliê Prova" trocado pelo **Acervo Leon Vasari** (prompt "Curved VHS Archive"): prateleira curva 3D de 36 fitas, ficha com revelação em tinta, linha do tempo 1955–1990. Títulos em português com o original do cartaz.
- "Traço Arquitetura" trocado pela **Lume Telhados Solares** (prompt "Lumen Roof", empresa rebatizada): abertura dia/noite com névoa WebGL2 (reserva em CSS), telemetria, calculadora em R$, pilares, casos ilustrativos e cotação em 3 passos sem envio de dados.
- Entrou a **Casa Vell** (pacote "Maison Vell", traduzido e rebatizado; preços em R$).
- Página passa a chamar tudo de **template**: etiqueta "Template · negócio fictício", "Mais templates", "Ver o template". Créditos em `public/modelos-demo/ASSETS.md`; prévias em `docs/syntropic/capturas/templates/`.

## /modelos só com heros (08/11/2026, pedido do Henrique)

- Nome "Syntropic Studio" fica sempre inteiro no topo das páginas internas; só a home recolhe em "S/" ao rolar.
- Abertura refeita no molde de anthropic.com/research: rótulo, frase grande e fileira de 4 itens com fio fino.
- Saíram o destaque, a Climatização e a Lume (não eram só hero). Ficaram Caixa Quente (hero do pacote novo), Acervo Leon Vasari e Casa Vell, lado a lado, com uma vaga "Mais templates a caminho" para não deixar buraco.
- Casa Vell: a coluna lateral mostra só as 2 peças do look da modelo da frente; card com a primeira tela inteira.
- Fechamento das páginas internas sem faixa escura: frase grande em fundo claro, fio fino no topo, botão à direita (como no fim das páginas da referência). Rodapé com o nome completo a partir de 768 px.

## Publicado em syntropicstudio.com.br (08/11/2026, pedido do Henrique)

- Site exportado como estático (`output: "export"`) e servido pelo Worker `syntropic-studio` do Cloudflare (mesmo Worker que mostrava a página "Em breve").
- Publicar: `npm run build && node scripts/preparar-publicacao.mjs && npx wrangler deploy`. O preparo tira de `out/` as fontes e imagens da Anthropic que sobraram da reconstrução (`public/sites`), a rota de estudo e pastas vazias.
- Voltar para a página "Em breve": `npx wrangler rollback f0c23f25-55e6-4408-8356-c856e2376800`.
- Abertura obrigatória "S\ → SYNTROPIC STUDIO" ao entrar (portada do site "Em breve"); nome do topo animado em todas as páginas.
- WhatsApp liberado como link externo (abre em nova aba). As demais rotas previstas caem numa página "Em breve" própria.
- Liberado para buscadores em 08/11/2026 (robots.txt e sitemap.xml); só a página "Em breve" segue com noindex.

## Pente fino no celular (08/11/2026)

- Auditoria em 320, 375, 390 e 430 px (Chromium com emulação de celular) e no WebKit com iPhone SE, 13 e 15 Pro Max: sem rolagem lateral, sem erros, abertura de marca rodando.
- Topo do celular: nome inteiro "Syntropic Studio" que recolhe em "S/" ao rolar; idioma passa para o menu; botão do menu 40×40.
- Alvos de toque: setas do carrossel 40×40, links do rodapé com 40 px de altura, nome inteiro no rodapé.
- /modelos: no celular os cards mostram a tela de celular de cada template (4:5).
- Acervo: legenda e linha do tempo não se encostam em celulares baixos; selo curto "Template".
- Casa Vell: textos de 11–12 px e botões de salvar/sacola com área de toque maior.
- iOS: sem flash de toque e sem aumento automático de texto.
- Limite conhecido: o WebKit de teste do Linux não desenha perspectiva 3D (vale para qualquer site); a prateleira do Acervo precisa ser vista num iPhone real.
