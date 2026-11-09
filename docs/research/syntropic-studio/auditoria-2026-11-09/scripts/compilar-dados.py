from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]
ev = root / 'evidencias'
read = lambda p: json.loads(p.read_text())
summaries = [read(ev / 'resumo-coleta.json'), read(ev / 'resumo-demos.json')]
rows = [r for s in summaries for r in s['pages']]
lh = read(ev / 'resumo-lighthouse.json')

lines = ['# Dados técnicos e limites da auditoria', '',
         'Coleta do site publicado em 09/11/2026. Dados derivados dos JSON desta pasta; recomendações em [RELATORIO.md](RELATORIO.md).', '',
         '## Cobertura funcional', '',
         '| Rota | Largura | HTTP | Erros JS/console | Regras axe com achados | Largura do documento |',
         '|---|---:|---:|---:|---|---:|']
for r in rows:
    vs = ', '.join(f"{v['id']} ({v['nodes']} nós)" for v in r['violations']) or 'Nenhuma nesta rodada'
    lines.append(f"| `{r['route']}` | {r['width']} | {r['status']} | {r['errors']} | {vs} | {r['scrollWidth']} |")
lines += ['', 'As 11 rotas foram coletadas nas duas larguras, totalizando 22 estados de página. Nenhum erro de JavaScript/console foi capturado nesses estados. Houve requisições `net::ERR_ABORTED` nas páginas institucionais durante a coleta; as rotas de destino foram verificadas e responderam 200. Não foram classificadas como links quebrados. Isso não garante ausência de erro em todos os fluxos ou navegadores.', '',
          'As demos usam elementos nativos `dialog`. A primeira tentativa de teste procurava apenas `[role="dialog"]` e não os detectou. Os arquivos com `tentativa-inicial` preservam essa limitação; a rodada final usa o papel acessível e o foco correto da passarela.', '',
          '## Lighthouse: laboratório', '',
          'Lighthouse 13.6.0, Chromium 151. Cada JSON guarda configuração, data e user agent. Rodadas em sequência, sem os demais scripts de navegador ativos. Duas rodadas mobile da home mostram variação; uma rodada de cada outro cenário. Não representam percentil 75 de usuários reais.', '',
          '| Página/cenário | Viewport Lighthouse | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT | Bytes totais |',
          '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|']
for r in lh:
    c, m, screen = r['categories'], r['metrics'], r['config']['screenEmulation']
    lines.append(f"| `{r['route']}` {r['mode']} | {screen['width']} × {screen['height']} | {round(c['performance']*100)} | {round(c['accessibility']*100)} | {round(c['best-practices']*100)} | {round(c['seo']*100)} | {m['largest-contentful-paint']['value']/1000:.2f} s | {m['cumulative-layout-shift']['value']:.4f} | {m['total-blocking-time']['value']:.0f} ms | {m['total-byte-weight']['value']/1024:.0f} KiB |")
lines += ['',
          '- Mobile: 412 × 823 CSS px, DPR 1,75, RTT simulado de 150 ms, throughput de 1638,4 Kbps e CPU 4×. É o preset do Lighthouse, separado da inspeção visual em 375 px.',
          '- Desktop real: 1350 × 940 CSS px, DPR 1, RTT 40 ms, throughput 10240 Kbps e CPU 1×. A inspeção visual desktop foi em 1440 px.',
          '- `home-lighthouse-mobile-repeticao.json` é a segunda rodada MOBILE, confirmada pela configuração efetiva. O rótulo inicial foi corrigido antes da entrega; não é evidência de desktop.',
          '- **INP de campo: não medido.** Não houve consulta a CrUX nem acesso a RUM/Analytics de visitantes. TBT é uma métrica de laboratório diferente de INP.',
          '- Metas de referência para dados de campo: LCP até 2,5 s, INP até 200 ms e CLS até 0,1 no percentil 75, segmentado por dispositivo. [Google](https://web.dev/articles/vitals).',
          '- Lighthouse SEO 100 confirma apenas os checks executados; não comprova posicionamento, indexação efetiva ou qualidade de copy.',
          '- O alerta de contraste na rodada mobile de Serviços refere-se às letras em fade da abertura, não ao texto estável dos serviços. O axe após a estabilização não reproduziu contraste baixo nessa página.',
          '- Bom LCP não elimina a espera visual de aproximadamente 5 segundos pela abertura. São medidas diferentes da experiência.', '',
          '### Oportunidades medidas na home mobile', '']
home_lh = read(ev / 'home-lighthouse-mobile.json')
for key in ['image-delivery-insight', 'unused-javascript', 'legacy-javascript-insight', 'render-blocking-insight']:
    a = home_lh['audits'].get(key, {})
    lines.append(f"- `{key}`: {a.get('displayValue', 'ver JSON')}. Estimativas da ferramenta, não ganhos já obtidos.")
lines += ['', '## Rede e imagens após percorrer a página', '',
          'A tabela inclui a transferência do documento HTML e das entradas Resource Timing até o momento registrado, após rolagem e antes da abertura do menu. É uma rodada sem limitação de rede, distinta do carregamento inicial medido pelo Lighthouse. A transferência de terceiros pode não estar integralmente exposta por Resource Timing; use também o waterfall do Lighthouse.', '',
          '| Página desktop | Transferência observável | Entradas de recursos | Imagens no DOM | Com srcset | H1 | Canonical |',
          '|---|---:|---:|---:|---:|---:|---|']
docs = []
for r in [r for r in rows if r['width'] == 1440]:
    slug = 'home' if r['route'] == '/' else r['route'].lstrip('/').translate(str.maketrans({'/':'-', '.':'-'}))
    d = read(ev / (slug + '-1440.json'))
    docs.append((slug,d))
    total = sum(x['transferSize'] for x in d['resources']) + sum(x['transferSize'] for x in d['navigation'])
    lines.append(f"| `{d['route']}` | {total/1024:.0f} KiB | {len(d['resources'])} | {len(d['images'])} | {sum(bool(x['srcset']) for x in d['images'])} | {sum(x['tag']=='H1' for x in d['headings'])} | {'Presente' if d.get('canonical') else 'Não observado'} |")
lines += ['',
          'Contar `<img>` não mede todo o peso visual: Acervo e Casa Vell usam outros meios de desenho/recursos. Casa Vell transfere cerca de 1220 KiB no próprio HTML, com imagens embutidas. Na galeria Modelos, variantes ocultas/lazy das miniaturas podem ter `naturalWidth=0`; as três miniaturas visíveis foram renderizadas nas capturas e isso não foi classificado como imagem quebrada.', '',
          'Na home, os JPEGs do DOM não têm srcset; os JSON registram dimensões naturais, renderizadas e lazy loading. As famílias carregadas incluem a fonte de marca `syntropicDisplay`, Newsreader e Instrument Sans, com `font-display: swap`. Priorizar tamanhos de imagens e trabalho de main thread antes de trocar toda a estratégia de fontes.', '',
          '## SEO e entrega HTTP', '',
          '- As oito páginas institucionais têm title/description específicos, `lang=pt-BR`, canonical e Open Graph/Twitter. Um H1 em cada página amostrada.',
          '- Dados estruturados `ProfessionalService` já existem, com nome, URL, fundador, telefone, e-mail e área atendida. Não recomendar sua criação como se estivessem ausentes.',
          '- robots.txt permite rastreamento e informa sitemap; o sitemap lista as oito rotas institucionais. A URL inexistente de controle retornou HTTP 404.',
          '- Foram observados headers HTTPS/HSTS, `x-content-type-options`, `x-frame-options` e `referrer-policy`. Isso não constitui teste de segurança.',
          '- As demos não apresentaram canonical no DOM coletado. A decisão de indexar demos ou mantê-las fora da busca deve ser explícita, sem gerar conteúdo fictício que concorra com o estúdio. Não é falha crítica comprovada.',
          '- O rodapé mostra “Português · English · Español” como texto; não foram encontradas traduções navegáveis no mapa publicado coletado. Idiomas de atendimento não provam disponibilidade de versões traduzidas.', '',
          '## Links, âncoras e ações', '',
          'Ver [links-e-ancoras.json](evidencias/links-e-ancoras.json) para status/destinos e [ancoras-no-navegador.json](evidencias/ancoras-no-navegador.json) para navegação efetiva. Todas as cinco âncoras de Serviços posicionaram a seção aproximadamente em y=112 no celular, abaixo do cabeçalho.', '',
          '| Card da home | Destino | Mensagem decodificada |',
          '|---|---|---|',
          '| Sites | `https://wa.me/5535984038390` | Olá! Quero conversar sobre um site. |',
          '| Sistemas | `https://wa.me/5535984038390` | Olá! Quero conversar sobre um sistema. |',
          '| Produtos e CRM | `https://wa.me/5535984038390` | Olá! Quero conversar sobre um SaaS ou CRM. |', '',
          'As URLs e mensagens foram inspecionadas; nenhuma mensagem foi enviada e não foi testado o atendimento humano ou o aplicativo WhatsApp autenticado.', '',
          '## Acessibilidade, foco e movimento', '',
          '- Home: regra `definition-list`, três ocorrências em cada largura. Link de “Ver o que inclui” fora dos grupos permitidos dentro de `dl`.',
          '- Acervo VHS: contraste `#6d6a63` sobre `#ece8e0` de 4,41:1, abaixo de 4,5:1 para os textos normais indicados. 11 nós desktop e 6 mobile na rodada.',
          '- Casa Vell: links “A Casa”, “Lookbook” e “Loja”, `#a4adb8` sobre branco, 2,27:1 no desktop. Esses links não estavam expostos da mesma forma no mobile; ausência de alerta mobile não é correção do desktop.',
          '- Caixa Quente: `aria-label` em parágrafo sem papel apropriado, desktop. Preferir texto nativo em vez de acrescentar role apenas para preservar ARIA redundante.',
          '- Skip link recebe foco visível. Menu abre com Enter, foca fechar, mantém os 23 passos observados dentro do diálogo e devolve foco ao botão após Escape. O diálogo tem nome via `aria-labelledby="menu-title"`.',
          '- Carrossel mobile: clique em Próximo e Enter mudaram o contador de 01 para 02 e 03; existe `aria-live="polite"` no contador. Não foi demonstrada falha dos controles.',
          '- Movimento reduzido: abertura ausente e nenhuma animação CSS/WAAPI em execução na amostragem. Essa verificação não cobre todo código com timers, canvas ou animações iniciadas posteriormente.',
          '- Alvos principais de muitos botões medem 40 px de altura; 44 px é uma recomendação de conforto. Não classificar automaticamente como violação WCAG AA de tamanho de alvo.', '',
          '## Responsividade', '',
          '| Home — largura da viewport | Largura do documento observada | Resultado |',
          '|---:|---:|---|']
for w in [320,375,768,1024,1440,1920]:
    if w in [375,1440]:
        d=read(ev/f'home-{w}.json');sw=d['viewport']['scrollWidth']
    else:
        d=read(ev/f'home-{w}-layout.json');sw=d['scrollWidth']
    lines.append(f"| {w} | {sw} | {'Overflow confirmado' if sw>w else 'Sem overflow global nessa verificação'} |")
lines += ['',
          'Em 320 px, a reprodução adicional com movimento reduzido confirmou largura global de 370 px e cards começando em x=32 e terminando em x≈370. O grid/dados de linha única impõem largura intrínseca. Elementos de slides fora da viewport, quando contidos em seu carrossel, não devem ser confundidos com esse overflow global. Em desktop, a diferença de 15 px corresponde à área de scrollbar observada.', '',
          '## O que não foi medido ou validado', '',
          '- INP/percentis de visitantes, taxa de conversão, origem de tráfego, indexação no Search Console, leads e atendimento.',
          '- Dispositivo físico, Safari/Firefox, leitor de tela, alto contraste e auditoria completa com zoom de 200%/400%. A largura 320 ajuda a verificar reflow, mas não substitui esses testes.',
          '- Checkout, pagamentos, autenticação e backend das demonstrações; são aberturas fictícias.',
          '- Validade jurídica de Privacidade/Termos, cumprimento operacional de todas as declarações ou comprovação externa de informações biográficas.',
          '- Commit efetivamente publicado: o HEAD local e a main remota divergem e há alterações em andamento. Nenhuma comparação de código foi tratada como prova de que uma correção já está no ar.', '',
          'Não foram aplicadas correções na aplicação. Portanto, não há resultados de performance “depois”, testes de regressão de implementação ou ganhos de conversão a reportar.']
(root/'DADOS-TECNICOS.md').write_text('\n'.join(lines)+'\n')

gallery=['# Galeria da auditoria','','Capturas estabilizadas para leitura visual. Para estados iniciais e menus, consulte os demais PNG em evidencias.','','| Página | Desktop 1440 | Mobile 375 |','|---|---|---|']
for slug,d in docs:
    end='full.png' if 'modelos-demo' in slug else 'full-ready.png'
    gallery.append(f"| `{d['route']}` | [Abrir](evidencias/{slug}-1440-{end}) | [Abrir](evidencias/{slug}-375-{end}) |")
gallery += ['','- [Overflow home em 320 px](evidencias/home-320-overflow.png)',
            '- [Carrossel mobile após Próximo](evidencias/home-375-carrossel-proximo.png)',
            '- [Referência Anthropic — home](evidencias/referencia-anthropic-home-1440.png)',
            '- [Referência Anthropic — Company](evidencias/referencia-anthropic-company-1440.png)',
            '- [Caixa Quente — diálogo de simulação](evidencias/demo-caixa-quente-modal.png)',
            '- [Casa Vell — interação com sacola](evidencias/demo-casa-vell-modal.png)']
(root/'GALERIA.md').write_text('\n'.join(gallery)+'\n')
