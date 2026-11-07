# 09 — Inventário de elementos clicáveis da home (original)

Gerado por `node scripts/audit-links.mjs` em 2026-11-07 · viewport 1440×900 · 142 elementos (todos os estados: dropdowns, footer, cookies, menu em tela cheia).
Cobertura em `src/config/links.ts`: 62/62 hrefs distintos. Nenhum href faltando.

Hover/focus: ver 05-animacoes-e-interacoes.md (medidos por tipo de elemento). Foco = anel 2px #154c92, offset 4px (#90c3f6 no tema escuro). Mobile: ver 03.

| # | Local | Tipo | Texto / identificação | URL original | Ação observada | Rota local | Estado |
|---|---|---|---|---|---|---|---|
| 1 | Header | a | News | /news | navega p/ página interna | /destino-pendente?ref=%2Fnews | destino PENDENTE (rota local de pendência testada) |
| 2 | Header | button | Research | — | alterna menu/acordeão | — | implementado + testado |
| 3 | Header | button | Policy | — | alterna menu/acordeão | — | implementado + testado |
| 4 | Header | button | Commitments | — | alterna menu/acordeão | — | implementado + testado |
| 5 | Header | a | Anthropic | / | navega p/ página interna | / | implementado + testado |
| 6 | Header | button | Company | — | alterna menu/acordeão | — | implementado + testado |
| 7 | Header | button | Try Claude | — | alterna menu/acordeão | — | implementado + testado |
| 8 | Header | a | Search | /search | navega p/ página interna | /destino-pendente?ref=%2Fsearch | destino PENDENTE (rota local de pendência testada) |
| 9 | Header | button | Open menu | — | alterna menu/acordeão | — | implementado + testado |
| 10 | Header › Research | a | Overview | /research | navega p/ página interna | /destino-pendente?ref=%2Fresearch | destino PENDENTE (rota local de pendência testada) |
| 11 | Header › Research | a | Alignment | /research/team/alignment | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fteam%2Falignment | destino PENDENTE (rota local de pendência testada) |
| 12 | Header › Research | a | Interpretability | /research/team/interpretability | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fteam%2Finterpretability | destino PENDENTE (rota local de pendência testada) |
| 13 | Header › Research | a | Engineering | /engineering | navega p/ página interna | /destino-pendente?ref=%2Fengineering | destino PENDENTE (rota local de pendência testada) |
| 14 | Header › Research | a | Science | /science | navega p/ página interna | /destino-pendente?ref=%2Fscience | destino PENDENTE (rota local de pendência testada) |
| 15 | Header › Research | a | The Anthropic Institute | /institute | navega p/ página interna | /destino-pendente?ref=%2Finstitute | destino PENDENTE (rota local de pendência testada) |
| 16 | Header › Research | a | Economics | /research/team/economics | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fteam%2Feconomics | destino PENDENTE (rota local de pendência testada) |
| 17 | Header › Research | a | Frontier Red Team | /research/team/frontier-red-team | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fteam%2Ffrontier-red-team | destino PENDENTE (rota local de pendência testada) |
| 18 | Header › Research | a | Societal Impacts | /research/team/societal-impacts | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fteam%2Fsocietal-impacts | destino PENDENTE (rota local de pendência testada) |
| 19 | Header › Policy | a | Overview | /policy | navega p/ página interna | /destino-pendente?ref=%2Fpolicy | destino PENDENTE (rota local de pendência testada) |
| 20 | Header › Policy | a | Policy on the AI Exponential | /policy-on-the-ai-exponential | navega p/ página interna | /destino-pendente?ref=%2Fpolicy-on-the-ai-exponential | destino PENDENTE (rota local de pendência testada) |
| 21 | Header › Commitments | a | Claude’s Constitution | /constitution | navega p/ página interna | /destino-pendente?ref=%2Fconstitution | destino PENDENTE (rota local de pendência testada) |
| 22 | Header › Commitments | a | Beneficial Deployments | /beneficial-deployments | navega p/ página interna | /destino-pendente?ref=%2Fbeneficial-deployments | destino PENDENTE (rota local de pendência testada) |
| 23 | Header › Commitments | a | Responsible Scaling Policy | /responsible-scaling-policy | navega p/ página interna | /destino-pendente?ref=%2Fresponsible-scaling-policy | destino PENDENTE (rota local de pendência testada) |
| 24 | Header › Commitments | a | Frontier Safety Roadmap | /responsible-scaling-policy/roadmap | navega p/ página interna | /destino-pendente?ref=%2Fresponsible-scaling-policy%2Froadmap | destino PENDENTE (rota local de pendência testada) |
| 25 | Header › Commitments | a | Transparency | /transparency | navega p/ página interna | /destino-pendente?ref=%2Ftransparency | destino PENDENTE (rota local de pendência testada) |
| 26 | Header › Commitments | a | Threat Intelligence | /threat-intelligence | navega p/ página interna | /destino-pendente?ref=%2Fthreat-intelligence | destino PENDENTE (rota local de pendência testada) |
| 27 | Header › Company | a | About us | /company | navega p/ página interna | /destino-pendente?ref=%2Fcompany | destino PENDENTE (rota local de pendência testada) |
| 28 | Header › Company | a | Leadership | /company/leadership | navega p/ página interna | /destino-pendente?ref=%2Fcompany%2Fleadership | destino PENDENTE (rota local de pendência testada) |
| 29 | Header › Company | a | Public benefit report | /public-benefit-report | navega p/ página interna | /destino-pendente?ref=%2Fpublic-benefit-report | destino PENDENTE (rota local de pendência testada) |
| 30 | Header › Company | a | Customers | https://claude.com/customers | link externo | /destino-pendente?ref=https%3A%2F%2Fclaude.com%2Fcustomers | destino PENDENTE (rota local de pendência testada) |
| 31 | Header › Company | a | Careers | /careers | navega p/ página interna | /destino-pendente?ref=%2Fcareers | destino PENDENTE (rota local de pendência testada) |
| 32 | Header › Company | a | Events | /events | navega p/ página interna | /destino-pendente?ref=%2Fevents | destino PENDENTE (rota local de pendência testada) |
| 33 | Header › Company | a | Claude Corps | /claude-corps | navega p/ página interna | /destino-pendente?ref=%2Fclaude-corps | destino PENDENTE (rota local de pendência testada) |
| 34 | Header › Company | a | Economic Futures | /economic-futures | navega p/ página interna | /destino-pendente?ref=%2Feconomic-futures | destino PENDENTE (rota local de pendência testada) |
| 35 | Header › Try Claude | a | Claude AI | https://claude.ai/ | link externo | /destino-pendente?ref=https%3A%2F%2Fclaude.ai%2F | destino PENDENTE (rota local de pendência testada) |
| 36 | Header › Try Claude | a | Console | https://platform.claude.com/login?returnTo=%2F%3F | link externo | /destino-pendente?ref=https%3A%2F%2Fplatform.claude.com%2Flogin%3FreturnTo%3D%252F%253F | destino PENDENTE (rota local de pendência testada) |
| 37 | Seção 2 | a | Learn more | /public-benefit-charter | navega p/ página interna | /destino-pendente?ref=%2Fpublic-benefit-charter | destino PENDENTE (rota local de pendência testada) |
| 38 | Seção 2 | button | Pause animation | — | botão (ação local) | — | implementado + testado |
| 39 | Seção 3 | button | Related to Introducing Claude Haiku 5.5 | — | alterna menu/acordeão | — | implementado + testado |
| 40 | Seção 3 | a | Announcements | /news/announcements | navega p/ página interna | /destino-pendente?ref=%2Fnews%2Fannouncements | destino PENDENTE (rota local de pendência testada) |
| 41 | Seção 3 | a | Introducing Claude Haiku 5.5 | /claude-haiku-5-5 | navega p/ página interna | /destino-pendente?ref=%2Fclaude-haiku-5-5 | destino PENDENTE (rota local de pendência testada) |
| 42 | Seção 3 | a | Haiku | /claude/haiku | navega p/ página interna | /destino-pendente?ref=%2Fclaude%2Fhaiku | destino PENDENTE (rota local de pendência testada) |
| 43 | Seção 3 | a | View | /document/claude-haiku-5-5-system-card | navega p/ página interna | /destino-pendente?ref=%2Fdocument%2Fclaude-haiku-5-5-system-card | destino PENDENTE (rota local de pendência testada) |
| 44 | Seção 3 | a | Read announcement | /claude-haiku-5-5 | navega p/ página interna | /destino-pendente?ref=%2Fclaude-haiku-5-5 | destino PENDENTE (rota local de pendência testada) |
| 45 | Seção 3 | button | Related to Introducing Claude Sonnet 5.5 | — | alterna menu/acordeão | — | implementado + testado |
| 46 | Seção 3 | a | Introducing Claude Sonnet 5.5 | /claude-sonnet-5-5 | navega p/ página interna | /destino-pendente?ref=%2Fclaude-sonnet-5-5 | destino PENDENTE (rota local de pendência testada) |
| 47 | Seção 3 | a | Sonnet | /claude/sonnet | navega p/ página interna | /destino-pendente?ref=%2Fclaude%2Fsonnet | destino PENDENTE (rota local de pendência testada) |
| 48 | Seção 3 | a | View | /document/claude-sonnet-5-5-system-card | navega p/ página interna | /destino-pendente?ref=%2Fdocument%2Fclaude-sonnet-5-5-system-card | destino PENDENTE (rota local de pendência testada) |
| 49 | Seção 3 | a | Read announcement | /claude-sonnet-5-5 | navega p/ página interna | /destino-pendente?ref=%2Fclaude-sonnet-5-5 | destino PENDENTE (rota local de pendência testada) |
| 50 | Seção 3 | button | Related to Introducing Claude Opus 5.5 | — | alterna menu/acordeão | — | implementado + testado |
| 51 | Seção 3 | a | Introducing Claude Opus 5.5 | /claude-opus-5-5 | navega p/ página interna | /destino-pendente?ref=%2Fclaude-opus-5-5 | destino PENDENTE (rota local de pendência testada) |
| 52 | Seção 3 | a | Opus | /claude/opus | navega p/ página interna | /destino-pendente?ref=%2Fclaude%2Fopus | destino PENDENTE (rota local de pendência testada) |
| 53 | Seção 3 | a | View | /document/claude-opus-5-5-system-card | navega p/ página interna | /destino-pendente?ref=%2Fdocument%2Fclaude-opus-5-5-system-card | destino PENDENTE (rota local de pendência testada) |
| 54 | Seção 3 | a | Read announcement | /claude-opus-5-5 | navega p/ página interna | /destino-pendente?ref=%2Fclaude-opus-5-5 | destino PENDENTE (rota local de pendência testada) |
| 55 | Seção 4 | button | Related to The Anthropic Institute | — | alterna menu/acordeão | — | implementado + testado |
| 56 | Seção 4 | a | Institute | /search?topic=institute | navega p/ página interna | /destino-pendente?ref=%2Fsearch%3Ftopic%3Dinstitute | destino PENDENTE (rota local de pendência testada) |
| 57 | Seção 4 | a | The Anthropic Institute Our effort to confront the most significant ch | /institute | navega p/ página interna | /destino-pendente?ref=%2Finstitute | destino PENDENTE (rota local de pendência testada) |
| 58 | Seção 4 | button | Related to Claude's Constitution | — | alterna menu/acordeão | — | implementado + testado |
| 59 | Seção 4 | a | Alignment | /research/team/alignment | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fteam%2Falignment | destino PENDENTE (rota local de pendência testada) |
| 60 | Seção 4 | a | Claude's Constitution A detailed description of our vision for Claude’ | /constitution | navega p/ página interna | /destino-pendente?ref=%2Fconstitution | destino PENDENTE (rota local de pendência testada) |
| 61 | Seção 4 | button | Related to Responsible Scaling Policy | — | alterna menu/acordeão | — | implementado + testado |
| 62 | Seção 4 | a | Responsible Scaling Policy | /search?topic=responsible-scaling-policy | navega p/ página interna | /destino-pendente?ref=%2Fsearch%3Ftopic%3Dresponsible-scaling-policy | destino PENDENTE (rota local de pendência testada) |
| 63 | Seção 4 | a | Responsible scaling policy Our voluntary framework for managing catast | /responsible-scaling-policy | navega p/ página interna | /destino-pendente?ref=%2Fresponsible-scaling-policy | destino PENDENTE (rota local de pendência testada) |
| 64 | Seção 4 | button | Related to Core views on AI safety: When, why, what, and how | — | alterna menu/acordeão | — | implementado + testado |
| 65 | Seção 4 | a | Policy | /news/policy | navega p/ página interna | /destino-pendente?ref=%2Fnews%2Fpolicy | destino PENDENTE (rota local de pendência testada) |
| 66 | Seção 4 | a | Core views on AI safety Why we believe AI safety research is critical, | /news/core-views-on-ai-safety | navega p/ página interna | /destino-pendente?ref=%2Fnews%2Fcore-views-on-ai-safety | destino PENDENTE (rota local de pendência testada) |
| 67 | Seção 4 | button | Previous slide | — | botão (ação local) | — | implementado + testado |
| 68 | Seção 4 | button | Next slide | — | botão (ação local) | — | implementado + testado |
| 69 | Footer | a | News | /news | navega p/ página interna | /destino-pendente?ref=%2Fnews | destino PENDENTE (rota local de pendência testada) |
| 70 | Footer | button | Research | — | alterna menu/acordeão | — | implementado + testado |
| 71 | Footer | button | Policy | — | alterna menu/acordeão | — | implementado + testado |
| 72 | Footer | button | Commitments | — | alterna menu/acordeão | — | implementado + testado |
| 73 | Footer | a | Anthropic | / | navega p/ página interna | / | implementado + testado |
| 74 | Footer | button | Company | — | alterna menu/acordeão | — | implementado + testado |
| 75 | Footer | button | Try Claude | — | alterna menu/acordeão | — | implementado + testado |
| 76 | Footer | a | Search | /search | navega p/ página interna | /destino-pendente?ref=%2Fsearch | destino PENDENTE (rota local de pendência testada) |
| 77 | Footer | button | Open menu | — | alterna menu/acordeão | — | implementado + testado |
| 78 | Footer | a | Anthropic home | / | navega p/ página interna | / | implementado + testado |
| 79 | Footer | a | Overview | /policy | navega p/ página interna | /destino-pendente?ref=%2Fpolicy | destino PENDENTE (rota local de pendência testada) |
| 80 | Footer | a | Policy on the AI Exponential | /policy-on-the-ai-exponential | navega p/ página interna | /destino-pendente?ref=%2Fpolicy-on-the-ai-exponential | destino PENDENTE (rota local de pendência testada) |
| 81 | Footer | a | Claude’s Constitution | /constitution | navega p/ página interna | /destino-pendente?ref=%2Fconstitution | destino PENDENTE (rota local de pendência testada) |
| 82 | Footer | a | Beneficial Deployments | /beneficial-deployments | navega p/ página interna | /destino-pendente?ref=%2Fbeneficial-deployments | destino PENDENTE (rota local de pendência testada) |
| 83 | Footer | a | Responsible Scaling Policy | /responsible-scaling-policy | navega p/ página interna | /destino-pendente?ref=%2Fresponsible-scaling-policy | destino PENDENTE (rota local de pendência testada) |
| 84 | Footer | a | Frontier Safety Roadmap | /responsible-scaling-policy/roadmap | navega p/ página interna | /destino-pendente?ref=%2Fresponsible-scaling-policy%2Froadmap | destino PENDENTE (rota local de pendência testada) |
| 85 | Footer | a | Transparency | /transparency | navega p/ página interna | /destino-pendente?ref=%2Ftransparency | destino PENDENTE (rota local de pendência testada) |
| 86 | Footer | a | Threat Intelligence | /threat-intelligence | navega p/ página interna | /destino-pendente?ref=%2Fthreat-intelligence | destino PENDENTE (rota local de pendência testada) |
| 87 | Footer | button | Products | — | alterna menu/acordeão | — | implementado + testado |
| 88 | Footer | button | Models | — | alterna menu/acordeão | — | implementado + testado |
| 89 | Footer | button | Solutions | — | alterna menu/acordeão | — | implementado + testado |
| 90 | Footer | button | Help and security | — | alterna menu/acordeão | — | implementado + testado |
| 91 | Footer | button | Terms and policies | — | alterna menu/acordeão | — | implementado + testado |
| 92 | Footer | a | Claude.ai | https://claude.ai/ | link externo | /destino-pendente?ref=https%3A%2F%2Fclaude.ai%2F | destino PENDENTE (rota local de pendência testada) |
| 93 | Footer | a | Claude console | https://platform.claude.com/ | link externo | /destino-pendente?ref=https%3A%2F%2Fplatform.claude.com%2F | destino PENDENTE (rota local de pendência testada) |
| 94 | Footer | a | Link to Anthropic's youtube account | https://www.youtube.com/@anthropic-ai | link externo | /destino-pendente?ref=https%3A%2F%2Fwww.youtube.com%2F%40anthropic-ai | destino PENDENTE (rota local de pendência testada) |
| 95 | Footer | a | Link to Anthropic's x account | https://x.com/AnthropicAI | link externo | /destino-pendente?ref=https%3A%2F%2Fx.com%2FAnthropicAI | destino PENDENTE (rota local de pendência testada) |
| 96 | Footer | a | Link to Anthropic's linkedin account | https://www.linkedin.com/company/anthropicresearch | link externo | /destino-pendente?ref=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2Fanthropicresearch | destino PENDENTE (rota local de pendência testada) |
| 97 | Cookie banner | a | here | /legal/cookies | navega p/ página interna | /destino-pendente?ref=%2Flegal%2Fcookies | destino PENDENTE (rota local de pendência testada) |
| 98 | Cookie banner | button | Customize 
cookie settings | — | botão (ação local) | — | implementado + testado |
| 99 | Cookie banner | button | Reject 
all cookies | — | botão (ação local) | — | implementado + testado |
| 100 | Cookie banner | button | Accept 
all cookies | — | botão (ação local) | — | implementado + testado |
| 101 | Menu em tela cheia | a | Anthropic | / | navega p/ página interna | / | implementado + testado |
| 102 | Menu em tela cheia | button | Close menu | — | botão (ação local) | — | implementado + testado |
| 103 | Menu em tela cheia | a | Home | / | navega p/ página interna | / | implementado + testado |
| 104 | Menu em tela cheia | a | News | /news | navega p/ página interna | /destino-pendente?ref=%2Fnews | destino PENDENTE (rota local de pendência testada) |
| 105 | Menu em tela cheia | button | Research | — | alterna menu/acordeão | — | implementado + testado |
| 106 | Menu em tela cheia | button | Policy | — | alterna menu/acordeão | — | implementado + testado |
| 107 | Menu em tela cheia | button | Commitments | — | alterna menu/acordeão | — | implementado + testado |
| 108 | Menu em tela cheia | button | Company | — | alterna menu/acordeão | — | implementado + testado |
| 109 | Menu em tela cheia | a | About us | /company | navega p/ página interna | /destino-pendente?ref=%2Fcompany | destino PENDENTE (rota local de pendência testada) |
| 110 | Menu em tela cheia | a | Leadership | /company/leadership | navega p/ página interna | /destino-pendente?ref=%2Fcompany%2Fleadership | destino PENDENTE (rota local de pendência testada) |
| 111 | Menu em tela cheia | a | Public benefit report | /public-benefit-report | navega p/ página interna | /destino-pendente?ref=%2Fpublic-benefit-report | destino PENDENTE (rota local de pendência testada) |
| 112 | Menu em tela cheia | a | Customers | https://claude.com/customers | link externo | /destino-pendente?ref=https%3A%2F%2Fclaude.com%2Fcustomers | destino PENDENTE (rota local de pendência testada) |
| 113 | Menu em tela cheia | a | Careers | /careers | navega p/ página interna | /destino-pendente?ref=%2Fcareers | destino PENDENTE (rota local de pendência testada) |
| 114 | Menu em tela cheia | a | Events | /events | navega p/ página interna | /destino-pendente?ref=%2Fevents | destino PENDENTE (rota local de pendência testada) |
| 115 | Menu em tela cheia | a | Claude Corps | /claude-corps | navega p/ página interna | /destino-pendente?ref=%2Fclaude-corps | destino PENDENTE (rota local de pendência testada) |
| 116 | Menu em tela cheia | a | Economic Futures | /economic-futures | navega p/ página interna | /destino-pendente?ref=%2Feconomic-futures | destino PENDENTE (rota local de pendência testada) |
| 117 | Menu em tela cheia | a | Press press@anthropic.com | mailto:press@anthropic.com | navega p/ página interna | /destino-pendente?ref=mailto%3Apress%40anthropic.com | destino PENDENTE (rota local de pendência testada) |
| 118 | Menu em tela cheia | a | Support support.claude.com | https://support.claude.com/en/articles/9015913-how-to-get-support | link externo | /destino-pendente?ref=https%3A%2F%2Fsupport.claude.com%2Fen%2Farticles%2F9015913-how-to-get-support | destino PENDENTE (rota local de pendência testada) |
| 119 | Menu em tela cheia | a | Media assets Download press kit | /press-kit | navega p/ página interna | /destino-pendente?ref=%2Fpress-kit | destino PENDENTE (rota local de pendência testada) |
| 120 | Menu em tela cheia | a | Nov 6, 2026 The components of agent memory | /research/components-of-agent-memory | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fcomponents-of-agent-memory | destino PENDENTE (rota local de pendência testada) |
| 121 | Menu em tela cheia | a | Nov 6, 2026 Teaching AI to build scientific models | /research/teaching-ai-to-build-scientific-models | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fteaching-ai-to-build-scientific-models | destino PENDENTE (rota local de pendência testada) |
| 122 | Menu em tela cheia | a | Nov 5, 2026 AI for scientific discovery: How researchers use Claude | /research/how-researchers-use-claude | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Fhow-researchers-use-claude | destino PENDENTE (rota local de pendência testada) |
| 123 | Menu em tela cheia | a | Nov 4, 2026 Investigating vault particles with Claude | /research/investigating-vault-particles-with-claude | navega p/ página interna | /destino-pendente?ref=%2Fresearch%2Finvestigating-vault-particles-with-claude | destino PENDENTE (rota local de pendência testada) |
| 124 | Menu em tela cheia | a | Announcements Oct 28, 2026 AI for Science expands to foundations and r | /news/ai-for-science-expands-foundations-research-institutions | navega p/ página interna | /destino-pendente?ref=%2Fnews%2Fai-for-science-expands-foundations-research-institutions | destino PENDENTE (rota local de pendência testada) |
| 125 | Menu em tela cheia | button | Previous article | — | botão (ação local) | — | implementado + testado |
| 126 | Menu em tela cheia | button | Next article | — | botão (ação local) | — | implementado + testado |
| 127 | Menu em tela cheia | button | Products | — | alterna menu/acordeão | — | implementado + testado |
| 128 | Menu em tela cheia | button | Models | — | alterna menu/acordeão | — | implementado + testado |
| 129 | Menu em tela cheia | a | Mythos | /claude/mythos | navega p/ página interna | /destino-pendente?ref=%2Fclaude%2Fmythos | destino PENDENTE (rota local de pendência testada) |
| 130 | Menu em tela cheia | a | Fable | /claude/fable | navega p/ página interna | /destino-pendente?ref=%2Fclaude%2Ffable | destino PENDENTE (rota local de pendência testada) |
| 131 | Menu em tela cheia | a | Opus | /claude/opus | navega p/ página interna | /destino-pendente?ref=%2Fclaude%2Fopus | destino PENDENTE (rota local de pendência testada) |
| 132 | Menu em tela cheia | a | Sonnet | /claude/sonnet | navega p/ página interna | /destino-pendente?ref=%2Fclaude%2Fsonnet | destino PENDENTE (rota local de pendência testada) |
| 133 | Menu em tela cheia | a | Haiku | /claude/haiku | navega p/ página interna | /destino-pendente?ref=%2Fclaude%2Fhaiku | destino PENDENTE (rota local de pendência testada) |
| 134 | Menu em tela cheia | button | Solutions | — | alterna menu/acordeão | — | implementado + testado |
| 135 | Menu em tela cheia | button | Help and security | — | alterna menu/acordeão | — | implementado + testado |
| 136 | Menu em tela cheia | button | Terms and policies | — | alterna menu/acordeão | — | implementado + testado |
| 137 | Menu em tela cheia | button | Try Claude | — | alterna menu/acordeão | — | implementado + testado |
| 138 | Menu em tela cheia | a | Contact Sales | https://claude.com/contact-sales | link externo | /destino-pendente?ref=https%3A%2F%2Fclaude.com%2Fcontact-sales | destino PENDENTE (rota local de pendência testada) |
| 139 | Menu em tela cheia | a | Download app | https://claude.com/download | link externo | /destino-pendente?ref=https%3A%2F%2Fclaude.com%2Fdownload | destino PENDENTE (rota local de pendência testada) |
| 140 | Menu em tela cheia | a | Link to Anthropic's youtube account | https://www.youtube.com/@anthropic-ai | link externo | /destino-pendente?ref=https%3A%2F%2Fwww.youtube.com%2F%40anthropic-ai | destino PENDENTE (rota local de pendência testada) |
| 141 | Menu em tela cheia | a | Link to Anthropic's x account | https://x.com/AnthropicAI | link externo | /destino-pendente?ref=https%3A%2F%2Fx.com%2FAnthropicAI | destino PENDENTE (rota local de pendência testada) |
| 142 | Menu em tela cheia | a | Link to Anthropic's linkedin account | https://www.linkedin.com/company/anthropicresearch | link externo | /destino-pendente?ref=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2Fanthropicresearch | destino PENDENTE (rota local de pendência testada) |
