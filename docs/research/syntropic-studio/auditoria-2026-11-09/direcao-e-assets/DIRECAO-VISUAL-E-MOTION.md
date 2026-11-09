# Direção visual e movimento

## Referência escolhida

A referência prioritária indicada pelo Henrique é a hero de [Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5). A inspeção mostrou três painéis altos: recorte gráfico amarelo, horizonte com luz quente e textura vermelha sobre escuro; há grão e desenho de horizonte. Essa combinação de escalas e materiais é a pista principal, mais específica que apenas “minimalismo”. Screenshots em [fontes](fontes/).

**Aplicação proposta:** colagem editorial de recortes grandes, com uma faixa de luz e texturas reais. Uma composição marcada, apoiada por páginas calmas. Tipografia e CTA devem permanecer legíveis e disponíveis durante o movimento.

## Como dar identidade à Syntropic

- Relacionar os recortes por cor, direção e linha de horizonte. A imagem deve parecer escolhida, não sorteada de um banco.
- Usar uma composição principal, três imagens e pausas. A quantidade de material aparece no acervo de opções, não toda ao mesmo tempo na home.
- Linha preta expressiva e Clay entram em pequenas ilustrações de apoio, em outro contexto. Não sobrepor personagem, forma Clay, três fotos, headline e efeitos na mesma dobra.
- Manter o ritmo editorial: grande gesto na hero, seções legíveis, modelos evidenciados e ações consistentes.
- Usar textura nativa das fotos e obras. Grão adicional, se necessário, deve ser estático, discreto e opcional; evitar ruído animado em tela inteira.
- O menu e o rodapé devem herdar o sistema do site. Uma foto diferente em cada item não é necessária para dar acabamento.

| Antes observado | Depois proposto | Por quê |
|---|---|---|
| Mosaico de muitas imagens de arquivo disputando atenção. | Três recortes grandes com uma relação cromática e um foco. | Cria reconhecimento e reduz carga visual. |
| Introdução de marca cobrindo toda a página. | Nome e conteúdo presentes desde o primeiro quadro; movimento dentro da hero. | A identidade acompanha a visita sem atrasar a tarefa. |
| Valores abstratos repetidos. | Conceito curto junto de trabalho e entrega concreta. | A sensação premium precisa de evidência. |
| Efeitos decididos componente a componente. | Poucos tempos e curvas, com entradas e saídas previsíveis. | A consistência cria assinatura. |

## Especificação pequena de motion para hoje

Adapte os tokens existentes; não crie uma segunda escala se o projeto já tiver equivalentes. Valores de partida derivados das skills copiadas:

```css
--motion-press: 120ms;
--motion-fast: 180ms;
--motion-ui: 240ms;
--motion-editorial: 600ms;
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
```

| Elemento | Movimento proposto | Tempo/curva | Condições |
|---|---|---|---|
| Botão de ação | Pressão `scale(.98)` e retorno. | 120 ms / ease-out. | Alvo não se desloca; foco de teclado permanece imediato. |
| Card com imagem | Imagem `scale(1 → 1.02)` dentro de recorte fixo; conteúdo não se move. | 240 ms / ease-out. | Hover apenas com mouse; nenhuma elevação exagerada. |
| Menu | Opacidade e deslocamento de até 8 px no painel, a partir de sua origem. | 180–240 ms entrada; 150–180 ms saída. | Foco e bloqueio do fundo imediatos; abrir/fechar rápido retoma do estado atual. Teclado sem espera. |
| Navegação entre páginas | Conteúdo novo faz uma transição breve; topo permanece estável. | 180 ms / ease-out. | Progressive enhancement, sem impedir navegação nativa ou apagar a tela aguardando fetch. |
| Hero editorial | Entrada única dos três recortes, deslocamento máximo de 12 px e assentamento. | 600 ms / ease-out; no máximo 50 ms de defasagem entre painéis. | Texto/CTA independentes; nenhuma intro preta nem autoplay interminável. |
| Troca de imagem/carrossel | Navegação manual com movimento curto e anúncio de estado. | 240 ms / ease-in-out. | Preservar botões e contador. Pelo teclado, estado deve mudar sem esperar efeito. |

Animação de scroll é opcional. Se a composição usar scroll, limitar-se ao trecho visível da hero, sem travar a rolagem, e parar quando ela sair de tela. Uma implementação estática forte é a base; o efeito não pode ser pré-requisito para ver o conteúdo.

## Escolha de ferramenta

CSS transitions para hover, press e troca simples de estado; WAAPI quando for preciso controlar uma sequência pequena. Preservar uma biblioteca já presente se houver justificativa concreta. Não instalar Motion, GSAP, Lenis ou um motor 3D apenas para fades e três imagens.

A hero da referência usa um canvas na versão inspecionada. Isso descreve a implementação dela, não uma exigência para a Syntropic. Para fechar hoje, três elementos com recorte, transformação e fallback estático são um ponto de partida mais previsível. WebGL só deve entrar se um efeito indispensável justificar seu custo e for validado nos aparelhos alvo.

## Comportamentos a evitar nesta entrega

Texto surgindo letra por letra em todas as seções; gradientes neon; brilho seguindo mouse; cartões de vidro genéricos; ícones 3D de banco; cursor substituído; bolhas de palavras vagas; scroll com inércia imposta; todos os cards flutuando; loops sem controle; imagens de robôs, cérebros e circuitos como atalho para “tecnologia”.

Não é uma lista de estilos universalmente ruins. São escolhas que desviam da referência e da personalidade pedida para este site.

## Performance e acessibilidade

- `transform` e `opacity` como base. Propriedades e filtros adicionais exigem medição; não presumir aceleração por GPU em qualquer navegador.
- Nada de `transition: all` ou atualização de estado React a cada frame.
- Alvos e texto permanecem estáveis. Não animar posição de botões durante leitura ou clique.
- Movimento reduzido: composição parada; transições de estado discretas podem continuar, sem deslocamento, zoom, parallax ou espera.
- Conteúdo visível por padrão; habilitar apenas o aprimoramento visual depois de pronto. Uma falha de JS não pode deixar tudo em `opacity:0`.
- Pausar efeitos fora de tela e com aba oculta. Evitar acumular imagens, vídeos e canvas em loop.
- No preview, testar navegação rápida, duplo clique, Escape, voltar/avançar e troca de viewport no meio da interação.
- Revisar uma passagem em velocidade reduzida e uma em aparelho real quando disponível. CPU throttling não substitui GPU de um celular.

## Orçamento de imagens para o primeiro teste

Usar só as três imagens da combinação escolhida. Começar pelas variantes de 640 px para painéis estreitos e servir 1280 px quando a dimensão/DPR justificar. Objetivo proposto: até aproximadamente 500 KiB de imagens na primeira dobra mobile, com inspeção visual e medição; não é um resultado já validado. Os demais arquivos do acervo não devem ser importados todos no carregamento inicial.
