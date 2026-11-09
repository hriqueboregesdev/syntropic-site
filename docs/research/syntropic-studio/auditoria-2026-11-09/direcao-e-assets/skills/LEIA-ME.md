# Skills para o Claude

Estas são cópias integrais de quatro skills disponíveis no ambiente do Henrique, com arquivos complementares e hashes em [proveniencia.json](proveniencia.json). Não é um pacote de dependências JavaScript.

| Ordem | Skill | Quando usar neste trabalho |
|---|---|---|
| 1 | [emil-design-eng](emil-design-eng/SKILL.md) | Conferir tipografia, densidade, estados, hierarquia e pequenos detalhes da UI. |
| 2 | [animate](animate/SKILL.md) + [receitas](animate/RECIPES.md) | Implementar os movimentos previstos, escolhendo propósito, propriedade, curva, duração e interrupção. |
| 3 | [animation-performance](animation-performance/SKILL.md) | Investigar custo real, navegação sob carga, main thread e quadros perdidos. |
| 4 | [review-animations](review-animations/SKILL.md) + [padrões](review-animations/STANDARDS.md) | Revisar o diff de motion depois da implementação, antes de considerar pronto. |

## Uso imediato

O Claude pode ler esses arquivos diretamente, junto da [direção de projeto](../DIRECAO-VISUAL-E-MOTION.md). Para disponibilizar invocação por nome no Claude Code, copiar as pastas escolhidas para `.claude/skills/` no checkout de trabalho, preservando skills já existentes. Não é necessário alterar a configuração global do computador.

As instruções explícitas do Henrique e os requisitos específicos deste projeto têm precedência. As skills são referências de trabalho, não um motivo para abrir novos fluxos de aprovação ou mudar o escopo. A tarefa atual é específica; os textos de saudação inicial que algumas skills prescrevem para invocação sem pergunta não se aplicam.

A hero tem espaço para uma composição editorial; controles, navegação por teclado e conteúdo funcional devem responder imediatamente. Não transformar todas as recomendações de animação em efeitos obrigatórios. Não invocar outras skills ou instalar bibliotecas apenas por serem mencionadas nesses documentos.

As cópias não transferem ao Claude ferramentas de geração de imagem disponíveis em outro aplicativo. Produzir um teste raster e entregar SVG editável são etapas distintas; o teste mostrado no chat não está no pacote.
