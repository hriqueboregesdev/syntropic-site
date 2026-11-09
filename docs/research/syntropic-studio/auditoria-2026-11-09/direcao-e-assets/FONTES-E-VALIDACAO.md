# Fontes, estado e validação

## Referências de direção

- [Anthropic — home](https://www.anthropic.com/): referência geral fornecida no pedido.
- [Anthropic — Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5): referência específica da hero, indicada pelo Henrique durante esta rodada; tem prioridade sobre a pesquisa visual exploratória anterior.
- Estudo v6 e notas de ilustração do repositório corporativo, consultados localmente. O status de estudo/reprovação dos documentos foi preservado no briefing; não foi presumida aprovação de peças finais.
- Auditoria de 09/11/2026, no mesmo repositório do site, com 11 páginas e 22 estados de página. A implementação local continua divergindo do publicado observado; os achados devem ser conferidos na versão de integração.

## Imagens

O manifesto lista os 12 itens finais com as páginas de procedência e a indicação de licença por item. A pesquisa foi realizada em fontes públicas, incluindo Wikimedia Commons, museus e USGS. As consultas intermediárias estão em `fontes/pesquisa-*.json`. Os snapshots HTML tiveram apenas espaços finais de linha normalizados para versionamento.

As variantes foram abertas por Pillow para conferência de integridade e suas dimensões/hashes foram verificados. A prancha foi inspecionada visualmente. Uma opção de mineral com etiqueta de museu foi descartada e substituída por fotomicrografia; somente as 12 opções finais aparecem em `assets`.

Foram produzidas duas larguras por item, sem ampliar além da fonte recebida. A modificação técnica foi registrada no manifesto. A cor e o conteúdo das fotos não foram gerados ou alterados com IA. Fontes institucionais de apoio:

- [The Met — Open Access](https://www.metmuseum.org/hubs/open-access).
- [USGS — Empty Quarter](https://www.usgs.gov/media/images/empty-quarter).
- [USGS — Namib Desert](https://www.usgs.gov/media/images/namib-desert).
- [USGS — Icelandic Tiger](https://www.usgs.gov/media/images/icelandic-tiger).
- [USGS — Azurite and Malachite](https://www.usgs.gov/media/images/azurite-and-malachite).

APIs de busca do Art Institute e do Met não responderam às consultas desta sessão (403/410). A pesquisa continuou pela API do Commons e páginas de fonte; nenhum item foi considerado licenciado apenas por aparecer em um resultado de busca.

## Screenshots da referência

Os arquivos `anthropic-opus-hero-6s.png` e `anthropic-opus-hero-12s.png` mostram a composição da hero. São momentos de observação, não uma medição da duração de sua animação. O primeiro screenshot capturou uma tela preta durante inicialização; ele não é a referência do estado visual final.

O canvas, os fundos e as URLs de textura foram registrados para identificar o mecanismo de apresentação. Os arquivos originais de textura da Anthropic não foram redistribuídos como assets da Syntropic. O texto do anúncio foi retirado do registro, pois a pesquisa é de direção visual, não de especificações do produto.

## Ilustração privada

Foram geradas duas amostras privadas em rodadas distintas: a primeira de mãos trocando uma folha; a segunda de uma mão organizando papéis, depois das 11 referências anexadas. Ambas foram exibidas no chat e estão fora do pacote. Não há pack final de desenhos ou animações aprovado nesta entrega. O documento de ilustração descreve a continuação proposta.

## Skills

As quatro skills foram copiadas do ambiente local, incluindo `RECIPES.md` e `STANDARDS.md` quando referenciados. O manifesto de procedência contém caminho de origem e SHA-256. As instruções do Henrique e a direção específica do projeto prevalecem.

## Limite da entrega

O pacote reúne direção, plano, assets e referências de implementação. Não contém uma implementação nova do site, uma validação de build dessa implementação ou um deploy. As estimativas de tempo e orçamento de imagens são metas propostas; os resultados precisam ser medidos na versão final.
