# 10 — Mudanças detectadas no original

| Data | O que mudou | Ação |
|---|---|---|
| 2026-11-07 (vs. 2026-11-02) | Texto de missão do footer foi trocado | `footerMission` atualizado em `src/config/links.ts` |
| 2026-11-07 | Dropdown "Company" passou a ter 3 colunas tituladas (Who we are / Join us / Programs) e o link "Customers" | `navGroups.company.columns` |
| 2026-11-07 | Menu em tela cheia inspecionado pela 1ª vez: lista de notícias recentes (conteúdo dinâmico), cartões Press/Support/Media assets em Company | `menuNews`, `contacts` |
| — | Notícias do menu mudam com o tempo; a réplica guarda o snapshot de 2026-11-07 | refazer `node scripts/audit-links.mjs` e atualizar `menuNews` |

Sem mudanças nas seções principais da home (h1, collage, 3 announcements, 4 Learn more), nem na altura total em 1440×900 (3204 px).
