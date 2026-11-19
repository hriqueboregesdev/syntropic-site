# Pente fino da revisão pós-lançamento (19/11/2026)

Site exportado e servido pelo Worker local (`npm run build && npm run preview`), antes de publicar a branch `claude/revisao-pos-lancamento`.

- **Bloqueios:** só "canonical/og:url aponta para outro domínio", que aparece porque o teste roda em `localhost` e o endereço canônico é o domínio real. Não é defeito.
- **Avisos:** os mesmos do relatório anterior (botão abaixo da dobra no iPhone SE; links do "pronto" do briefing que só ganham endereço depois do envio).
- Páginas: início, serviço, modelos, como funciona e contato completas; briefing/preencher no modo rápido. Sobre, briefing e páginas legais da primeira rodada (só mudou o título da aba).
- Também passaram: `npm run lint`, `npm run typecheck`, `npm test` (34 + 6) e `npx playwright test` (32).

Lista manual: conferir no iPhone e no Android depois da publicação (Serviço, Contato e o link especial do briefing).
