# Scam Shield

Explainable Kenyan job-scam checker: paste a recruiter message, get risk 0–100, reasons, and safe next steps. Core logic in `src/` (patterns/score/checklist), 12 fixtures, tests.

## Disclosure
Base: Tri-Mind Inbox Claw is pre-existing (submitted OpenClaw 17 Dec 2026). Scam Shield is new work built during ForgeHacks 20–27 Dec 2026 on that base concept: new Kenyan job-scam patterns, scoring, checklist, fixtures and tests in this repo.

## Run
`npm test`

## Perks plan
ProjectAAL (405 credits) dashboard export, Momen intake shell, Adaption dataset expansion — core logic stays in repo. DevSwarm parked (16 GB RAM minimum, Dell unsuitable).

By Odiwuor Zacharia Omollo, Lordgrim Labs credited.

## Demo
```bash
node src/cli.js "Pay training fee via M-Pesa till today, WhatsApp only recruiter, recruiter@gmail.com"
# score 65, level high, with reasons + safe next steps
node src/cli.js "Interview invite from hr@safaricom.co.ke, apply via official portal, we do not charge any fee"
# score 0, level low
```
