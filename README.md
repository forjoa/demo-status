# Live demo status

[![check](https://github.com/forjoa/demo-status/actions/workflows/check.yml/badge.svg)](https://github.com/forjoa/demo-status/actions/workflows/check.yml)

**16/17 up** · last checked 2026-12-22 14:00 (UTC) · checked every 6 hours by a GitHub Action.

| Demo | Status | Response |
| --- | --- | --- |
| [LLM toolkit playground](https://llm-toolkit-playground.vercel.app) · [code](https://github.com/forjoa/llm-toolkit-playground) | 🟢 up | 421 ms |
| [Grounded](https://grounded-citations.vercel.app) · [code](https://github.com/forjoa/grounded) | 🟢 up | 421 ms |
| [Pocket Agent (web)](https://pocket-agent-demo.vercel.app) · [code](https://github.com/forjoa/pocket-agent) | 🟢 up | 473 ms |
| [Pocket Agent API](https://pocket-agent-api.vercel.app/health) · [code](https://github.com/forjoa/pocket-agent) | 🟢 up | 1399 ms |
| [Portfolio](https://joaquin-trujillo-portfolio.vercel.app) · [code](https://github.com/forjoa/new-portfolio) | 🟢 up | 452 ms |
| [LearnLoop (web)](https://learn-loop-platform.vercel.app) · [code](https://github.com/forjoa/learn-loop) | 🟢 up | 359 ms |
| [LearnLoop API](https://learn-loop-backend.onrender.com/public/topics/status-check) · [code](https://github.com/forjoa/learn-loop-backend) | 🔴 down (HTTP 429) | 67 ms |
| [AI Receptionist](https://chatbots-lemon.vercel.app) · [code](https://github.com/forjoa/chatbots) | 🟢 up | 463 ms |
| [Intelligent Document Processing](https://intelligent-document-processing-eosin.vercel.app) · [code](https://github.com/forjoa/intelligent-document-processing) | 🟢 up | 476 ms |
| [DataForge](https://dataforge-beta.vercel.app) · [code](https://github.com/forjoa/dataforge) | 🟢 up | 867 ms |
| [Spendly](https://spendly.vercel.app) · [code](https://github.com/forjoa/spendly) | 🟢 up | 215 ms |
| [n8n dashboard](https://n8n-dashboard-forjoas-projects.vercel.app) · [code](https://github.com/forjoa/n8n-dashboard) | 🟢 up | 368 ms |
| [Trackshare](https://trackshare.vercel.app) · [code](https://github.com/forjoa/trackshare) | 🟢 up | 416 ms |
| [FlexiStore](https://flexistore.vercel.app/home) · [code](https://github.com/forjoa/flexistore) | 🟢 up | 510 ms |
| [Hours Counter](https://hours-counter.vercel.app/login) · [code](https://github.com/forjoa/hours-counter) | 🟢 up | 1760 ms |
| [Study helpers](https://study-helpers-forjoas-projects.vercel.app) · [code](https://github.com/forjoa/study-helpers) | 🟢 up | 541 ms |
| [Vita](https://vita-neon.vercel.app) · [code](https://github.com/forjoa/vita) | 🟢 up | 2053 ms |

Each check follows redirects, accepts the expected status codes, can require a piece of content
(so a blank error page doesn't count as up) and retries once before reporting a failure. The run fails
when anything is down, which sends a notification. The README is only committed when a status changes.

Add a demo: edit [`sites.json`](sites.json). Run locally: `node check.mjs`. Tests: `node --test`.
