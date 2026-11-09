# Validação da entrega

Executada em 09/11/2026, antes do envio ao GitHub.

- 11 páginas × 2 larguras = **22 estados** nos resumos de coleta.
- **123 PNGs** de páginas, estados, menus, referências e reproduções.
- Todos os JSON do pacote puderam ser interpretados.
- Scripts JavaScript passaram em `node --check`; scripts Python passaram em análise sintática.
- Todos os links relativos dos documentos de entrada apontavam para arquivos/pastas existentes.
- O prompt copiado tem o mesmo SHA-256 do arquivo original fornecido.
- Cinco rodadas Lighthouse preservadas: duas mobile da home, Sobre mobile, Serviços mobile e Home desktop. A configuração efetiva do desktop foi conferida.
- Rodada final das demos: Caixa Quente abriu diálogo com aviso de simulação e fechou por Escape; Acervo mudou de “Meio-Dia em Cinzas” para “O Observador”; Casa Vell mudou do look 15 para 16 por teclado, adicionou uma peça à sacola simulada, mostrou o aviso de ausência de pagamento e fechou o diálogo por Escape.
- Foram corrigidas seleções inadequadas do script de teste nas tentativas preliminares: diálogo nativo, foco da passarela, controles inertes de looks fora de seleção e dois links de sacola. Os logs foram preservados como diagnóstico da coleta, sem classificar esses erros do script como defeitos do site.
- Varredura do material textual para padrões comuns de credenciais não encontrou correspondências. O pacote contém conteúdo público do site e observações de auditoria; não inclui configurações privadas do ambiente nem arquivos de credenciais.
- Nenhum arquivo de aplicação foi alterado. A cópia local original e suas mudanças em andamento foram preservadas.

As verificações acima validam a integridade deste pacote e a execução dos fluxos descritos. Os limites da avaliação do produto estão em [DADOS-TECNICOS.md](DADOS-TECNICOS.md).
