# Pente fino · varredura completa no celular (19/11/2026, tarde)

Pedido do Henrique: "o pente fino mais completo da história", com foco em Android e iPhone. Rodou no site exportado (`npm run build` + `scripts/servir-out.mjs`), antes da publicação.

## Resultado

| Página | Bloqueios reais | Avisos |
|---|---|---|
| Todas as 12 | 0 | 0 reais |

Os 3 bloqueios por página (canonical, og:url e og:image apontando para syntropicstudio.com.br) são do ambiente: o teste roda em localhost e o domínio de produção não abre daqui. Em produção os três estão certos.

Avisos que ficaram e por quê:
- `/briefing/preencher`, links vazios "Baixar minha via", "Guardar no meu WhatsApp", "Enviar pelo WhatsApp": ficam na tela final e recebem o endereço quando o briefing é enviado.
- `/briefing/preencher`, "Continuar abaixo da dobra" no iPhone 13: o botão fica fixo no rodapé da tela e está visível (conferido por captura).

Home, Modelos e o formulário foram rodados de novo depois das correções (modo rápido); os relatórios dessas três páginas são os da segunda rodada.

## Verificações extras (fora do script)

- Pixel 7, iPhone 13, iPhone SE e desktop, 13 rotas: sem erros no console, sem rolagem lateral, CLS 0 no celular.
- Fluidez: 60 quadros por segundo ao rolar todas as páginas com a CPU 4× mais lenta (Android de entrada).
- Movimento reduzido: nenhuma animação infinita e nenhum texto escondido.
- Menu do celular: trava a rolagem, põe o foco no Fechar, fecha com Esc.
- Links internos e âncoras: nenhum quebrado.
- E2E: 32 testes (3 novos: sem verde, desfoque do menu, título da aba). Unitários: 34 + 3.

## O que foi corrigido nesta rodada

- Título da aba só "Syntropic Studio"; desfoque atrás do menu do cabeçalho (backdrop-filter era descartado no build).
- Celular da home sem espaço em branco no fim da rolagem.
- "Aberto" verde no desenho do Perfil (Início e Serviço).
- Menu e submenu de Serviço citando WhatsApp Business, preços e Em breve.
- Peso: fonte Archivo 189 → 108 KB; imagem de compartilhamento 650 → 46 KB; imagens de Modelos cerca de 210 KB a menos.
- Barra do navegador no Android com a cor do topo de cada página; ícones com tamanhos certos.
- iPhone SE (320 px): botões da abertura sem quebrar linha, título mais alto, estrela fora do título.
- Briefing: `/api/briefing/config` responde sem KV; uma só h1 por tela; link do PDF com noopener.

## Lista manual (para o Henrique no celular, depois de publicar)

- [ ] Abrir o site no próprio celular e rolar todas as abas.
- [ ] Abrir um menu do cabeçalho no computador e ver o desfoque.
- [ ] Mandar o link do site no WhatsApp e ver a imagem de prévia.
- [ ] Pedir a nova indexação no Search Console (ver docs/google-perfil).
