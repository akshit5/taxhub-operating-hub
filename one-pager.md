# TaxHub — Product One-Pager
### What We'd Build First & The First 30 Days

---

## The Real Product: TaxHub v1.0

### Vision in One Line
> **The AI brain and front desk for every German Steuerberater — grounded in real law, trained on your firm's knowledge, integrated into your daily workflow.**

---

## What We Build First: The Knowledge Brain (v1.0)

### Core Product

```
┌──────────────────────────────────────────────┐
│              TaxHub Knowledge Brain           │
│                                              │
│  ┌──────────────────────────────────────┐    │
│  │  📚 Regulatory Knowledge Layer       │    │
│  │  • Full EStG, UStG, KStG, AO, GewStG│    │
│  │  • Updated with each Jahressteuer-   │    │
│  │    gesetz and BMF-Schreiben          │    │
│  │  • Source-cited, §-referenced        │    │
│  └──────────────────────────────────────┘    │
│                    +                         │
│  ┌──────────────────────────────────────┐    │
│  │  🏢 Firm Knowledge Layer             │    │
│  │  • Upload your templates, SOPs,      │    │
│  │    past decisions, internal memos    │    │
│  │  • Auto-indexed and queryable        │    │
│  │  • "How did we handle X last year?"  │    │
│  └──────────────────────────────────────┘    │
│                    +                         │
│  ┌──────────────────────────────────────┐    │
│  │  📝 Smart Intake Forms               │    │
│  │  • Capture new client requests       │    │
│  │  • Auto-qualify (type, urgency,      │    │
│  │    documents needed)                 │    │
│  │  • Generate welcome email + checklist│    │
│  └──────────────────────────────────────┘    │
│                    =                         │
│  ┌──────────────────────────────────────┐    │
│  │  🎯 Output Layer                     │    │
│  │  • Draft client emails               │    │
│  │  • Document checklists               │    │
│  │  • Deadline alerts                   │    │
│  │  • Intake summaries for the advisor  │    │
│  └──────────────────────────────────────┘    │
└──────────────────────────────────────────────┘
```

### What Makes v1.0 Real (Not a Toy)

| Feature | Implementation |
|---|---|
| **Grounded answers** | RAG pipeline over verified German tax law texts. Every answer cites the specific § and Gesetz. |
| **Firm-specific context** | Upload PDFs, DOCX, or paste text. The system indexes and retrieves from your firm's own knowledge. |
| **Smart intake** | Multi-step form that captures client data, identifies the tax type, and generates a structured brief. |
| **Draft outputs** | Auto-generated welcome emails, document request lists, and deadline summaries based on intake data. |
| **Compliance-safe** | All outputs are drafts for advisor review. No auto-filing, no client-facing AI without human approval. DSGVO-compliant (German hosting, no cross-client data). |

---

## The First 30 Days: Three Moves

### Move 1: Ship the MVP & Get 10 Beta Firms (Days 1-10)

**What we do:**
- Deploy the Knowledge Brain with the full public regulatory base (EStG, UStG, KStG, AO, GewStG, StBVV)
- Add firm knowledge upload (drag & drop PDFs → auto-indexed)
- Include smart intake forms with email draft generation
- **Distribution:** Personal outreach to 50 Steuerberater via LinkedIn, StB Verband events, and the DATEV Marketplace community. Offer 3 months free.

**Success metric:** 10 firms actively querying the Knowledge Brain at least 3x/week.

**Why this works:** The "aha moment" happens on the first query. A Steuerberater types "What's the Homeoffice-Pauschale limit for 2025?" and gets: "€1,260/year (§4 Abs. 5 Nr. 6c EStG), max €6/day for 210 days. Source: EStG §4 Abs. 5 Nr. 6c, updated by JStG 2022." That's immediately more useful than Googling or digging through NWB/Haufe.

### Move 2: Learn & Iterate on Firm-Specific Knowledge (Days 10-20)

**What we do:**
- Sit with 3 beta firms (video calls or on-site) and watch them use TaxHub
- Identify the 5 most-asked question patterns (these become our "killer queries")
- Help firms upload their own templates and SOPs
- Build the "firm twin" — the moment a Steuerfachangestellte can ask "How did we handle the Betriebsprüfung for Client Müller?" and get a grounded answer, we have product-market fit

**Success metric:** At least 3 firms have uploaded their own documents. NPS > 50.

**Why this works:** The moat starts here. Once a firm's knowledge is in TaxHub, switching cost rises dramatically. And the queries we observe become the training data for better retrieval.

### Move 3: Launch Intake + Draft Outputs (Days 20-30)

**What we do:**
- Ship v1.1: Smart intake forms + auto-generated outputs
- A new client calls → receptionist fills in the TaxHub intake form → TaxHub generates:
  - Structured intake summary for the Steuerberater
  - Welcome email draft for the client
  - Document checklist (customised to the inquiry type)
  - Deadline alert if time-sensitive
- Begin building the Communication Hub spec (phone AI, email triage) based on beta feedback

**Success metric:** 5 firms using intake forms for real client onboarding. First paying customers (conversion from free trial).

**Why this works:** Intake is the bridge between Knowledge and Communication. It proves the workflow value beyond Q&A and sets up the Communication Hub as the natural next step.

---

## What Comes Next (Days 31-90)

| Week | Milestone |
|---|---|
| **Week 5-6** | Launch paid plans (€99/€249/€499). Convert beta firms. |
| **Week 7-8** | DATEV data import (CSV/DATEV XML). Deadline sync from DATEV Fristenkontrolle. |
| **Week 9-10** | Communication Hub alpha: email triage and auto-response drafts. |
| **Week 11-12** | Phone AI pilot (Twilio/Vonage integration). 3 firms testing AI phone reception. |
| **Month 4** | 100 paying firms. Begin Steuerberater community marketing (webinars, StB Verband partnerships). |

---

## The 12-Month Vision

```
Month 1-3:   Knowledge Brain + Intake           → 50 firms, €10K MRR
Month 4-6:   + Communication Hub (email/phone)   → 300 firms, €60K MRR
Month 7-9:   + Workflow Engine (deadline, docs)   → 800 firms, €160K MRR
Month 10-12: + DATEV deep integration             → 1,500 firms, €300K MRR
             + Second vertical exploration (CraftHub?)
```

---

## Why We Win

1. **We're not competing with DATEV** — we're the AI layer on top of it
2. **jupus proved the model** — we're applying it to a 3x larger market
3. **Knowledge is the wedge** — zero friction, immediate value, hard to commoditise
4. **The firm's own data is the moat** — once ingested, switching costs are real
5. **Timing is perfect** — Fachkräftemangel + e-invoicing + AI cost collapse

---

*TaxHub: Every Steuerberater deserves an AI colleague.*
