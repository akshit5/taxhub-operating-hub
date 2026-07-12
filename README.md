# 🧠 TaxHub — AI-Powered Operating Hub for German Tax Advisors

## 🌐 Live Demo

https://akshit5.github.io/taxhub-operating-hub/

## 💻 GitHub Repository

https://github.com/akshit5/taxhub-operating-hub

> **Vertical AI Hub Case Study** — Investment memo, live MVP, and go-to-market one-pager for an AI knowledge brain and intake assistant purpose-built for German Steuerberater.

[![Status](https://img.shields.io/badge/Status-MVP%20Live-brightgreen)]()
[![Vertical](https://img.shields.io/badge/Vertical-TaxHub%20(Steuerberater)-764ba2)]()
[![Knowledge%20Base](https://img.shields.io/badge/Knowledge%20Base-45%2B%20Regulations-667eea)]()
[![License](https://img.shields.io/badge/License-Case%20Study-lightgrey)]()

---

## 🎯 The Idea

An **AI-native operating hub** for small, fragmented professional trades — starting with German tax advisors (Steuerberater). One modular platform, three building blocks:

| Block | What It Does |
|---|---|
| **🧠 Knowledge Brain** | The firm's regulations, templates, and past cases turned into a grounded, source-cited Q&A layer |
| **📋 Communication Hub** | AI front desk — handles inbound calls, emails, captures and qualifies requests, books appointments |
| **⚙️ Workflow Engine** | Takes a captured request through the trade's core workflow to a first useful output |

**Why Steuerberater?** 90,000+ licensed tax advisors in Germany, the vast majority in small owner-run practices. DATEV dominates compliance tooling (€1.5B revenue) but leaves communication, intake, and knowledge **completely unserved**. [jupus.de](https://jupus.de) proved the model works for law firms (€13M Series A, 2,000+ firms). TaxHub applies it to a 3× larger market.

---

## 📦 Deliverables

### 1. Investment & Strategy Memo

📄 [`investment-memo.pdf`](investment-memo.pdf)

A VC-style investment memo covering:
- **Beachhead selection** — TaxHub vs. CraftHub vs. LogHub (TaxHub wins on every dimension)
- **Market size** — 90K+ Steuerberater, $1.29B tax software market, 440K employees
- **ICP** — The "Overwhelmed Solo/Small Practice" (1–10 employees, DATEV + phone + paper)
- **Incumbent analysis** — DATEV's canyon-sized gap in AI/knowledge/communication
- **Wedge strategy** — Lead with Knowledge Brain (zero friction, immediate value, hardest moat)
- **Moat** — Firm-specific data + regulatory ground truth + workflow embedding + professional trust
- **Unit economics** — €200 ARPU, €400 CAC, 16.5× LTV:CAC, 80%+ gross margin
- **Verdict** — **GO ✅** with high conviction

### 2. Live MVP — TaxHub Knowledge Brain + Intake

🌐 **Open [`taxhub-mvp/index.html`](taxhub-mvp/index.html) in any browser** — no server, no dependencies, no install.

A fully functional single-page web application with three modules:

#### 🧠 Knowledge Q&A
- **45+ real German tax regulation entries** covering EStG, UStG, KStG, AO, GewStG, StBVV
- **BM25/TF-IDF search engine** with German NLP (umlaut normalization, stemming, prefix matching)
- **Source-cited answers** — every response shows the exact § and Gesetz
- **Relevance scoring** with confidence indicators
- **Follow-up suggestions** linking to related regulations

#### 📋 Smart Client Intake
- **4-step guided form**: Personal Info → Tax Details → Documents → Review
- **Service multi-select** (Einkommensteuer, Buchführung, Jahresabschluss, etc.)
- **Auto-generated intake summary** with structured client data
- **Draft welcome email** with customized document checklist based on inquiry type and client type

#### 📊 Practice Dashboard
- **Live deadline tracker** with countdown for all 2025/2026 Abgabefristen
- **Activity feed** tracking queries and intakes in real time
- **Stats overview** — queries answered, intakes processed, regulations indexed

### 3. Product One-Pager

📄 [`one-pager.pdf`](one-pager.pdf)

What to build first as the real product, and the first three moves in the first 30 days:
- **Move 1 (Days 1–10):** Ship Knowledge Brain + get 10 beta firms
- **Move 2 (Days 10–20):** Learn from beta firms, build the "firm twin"
- **Move 3 (Days 20–30):** Launch intake + draft outputs, spec Communication Hub
- **12-month vision:** Knowledge → Communication → Workflow → DATEV integration → 1,500 firms

---

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/akshit5/taxhub-operating-hub.git
cd taxhub-operating-hub

# Open the MVP — no install needed
open taxhub-mvp/index.html        # macOS
start taxhub-mvp/index.html       # Windows
xdg-open taxhub-mvp/index.html    # Linux
```

That's it. The MVP is a static site — pure HTML, CSS, and JavaScript with zero external dependencies.

### Try These Queries

| Query | What You'll See |
|---|---|
| `What is the Homeoffice-Pauschale?` | €6/day, max €1,260/year with full § citation |
| `Filing deadlines 2025 Steuerberater` | Complete Abgabefristen calendar with/without StB |
| `Kleinunternehmerregelung thresholds` | €25K/€100K limits, opt-out rules, invoice requirements |
| `GmbH vs Einzelunternehmen` | Side-by-side tax comparison with break-even analysis |
| `What are the VAT rates?` | 19% standard, 7% reduced with full list of items |
| `Pendlerpauschale commuter` | €0.30/€0.38 per km with calculation example |
| `E-invoicing XRechnung` | 2025–2028 mandate timeline, formats, requirements |
| `Betriebsprüfung tax audit` | Full audit process, triggers, Steuerberater role |

---

## 📁 Project Structure

```
taxhub-operating-hub/
├── README.md                     # ← You are here
├── investment-memo.pdf            # VC-style investment & strategy memo
├── one-pager.pdf                  # Product one-pager & 30-day roadmap
│
└── taxhub-mvp/                   # Live MVP (open index.html in browser)
    ├── index.html                # Main application (19 KB)
    ├── style.css                 # Premium dark theme + glassmorphism (29 KB)
    ├── knowledge-base.js         # 45+ real German tax regulations (82 KB)
    ├── search-engine.js          # BM25/TF-IDF search with German NLP (9 KB)
    └── app.js                    # Application logic — chat, intake, dashboard (24 KB)
```

---

## 🏗️ Technical Architecture

### Knowledge Base ([`knowledge-base.js`](taxhub-mvp/knowledge-base.js))

45+ structured entries, each containing:

```javascript
{
  id: "estg-6",
  title: "Homeoffice-Pauschale — Home Office Deduction",
  category: "Einkommensteuer",
  content: "Since 2023, Germany has a permanent Home Office Flat Rate...",
  source: "§4 Abs. 5 Nr. 6b, 6c EStG",   // ← Real legal reference
  section: "EStG",
  tags: ["homeoffice", "pauschale", "arbeitszimmer", ...]
}
```

**Coverage:**

| Area | Entries | Topics |
|---|---|---|
| Einkommensteuergesetz (EStG) | 10 | Tax liability, 7 income types, Werbungskosten, Sonderausgaben, tax brackets, Homeoffice, Kindergeld, Abgeltungsteuer, haushaltsnahe Dienstleistungen, außergewöhnliche Belastungen |
| Umsatzsteuergesetz (UStG) | 5 | Scope, rates (19%/7%), Kleinunternehmerregelung, invoicing (§14), Voranmeldung |
| Körperschaftsteuergesetz (KStG) | 2 | Corporate tax basics, GmbH taxation & vGA |
| Gewerbesteuergesetz (GewStG) | 1 | Trade tax calculation, Hebesatz, Freiberufler exemption |
| Abgabenordnung (AO) | 4 | Filing deadlines, late penalties, Schätzung, assessment amendments |
| Practical Topics | 5 | Pendlerpauschale, Riester-Rente, Betriebsausgaben, Firmenwagen, Reisekosten |
| Digital Compliance | 2 | E-invoicing (XRechnung/ZUGFeRD), GoBD |
| Steuerberater Practice | 3 | StBVV fees, client onboarding checklist, professional obligations |
| FAQs | 6 | Filing obligations, employee deductions, GmbH vs. Einzelunternehmen, Steuerklassen, real estate, freelancer vs. Gewerbe |
| Deadlines | 1 | Complete 2025/2026 deadline calendar |
| Tax Procedures | 2 | Betriebsprüfung, Einspruch |
| Payroll | 1 | Lohnsteuer employer obligations |

### Search Engine ([`search-engine.js`](taxhub-mvp/search-engine.js))

- **Algorithm:** BM25 (enhanced TF-IDF) with configurable k1 and b parameters
- **German NLP:** Umlaut normalization (ä→ae, ö→oe, ü→ue, ß→ss), symbol handling (§, €, %)
- **Stemming:** Basic German suffix removal (ung, heit, keit, lich, isch, etc.)
- **Matching:** Exact match + prefix matching (with penalty) + multi-term coverage boost
- **Indexing:** Inverted index with weighted fields (title 3×, tags 2×, content 1×)
- **Stop words:** Bilingual (German + English) stop word removal

### Design ([`style.css`](taxhub-mvp/style.css))

- **Theme:** Premium dark mode (`#06060f` base) with purple/teal gradients
- **Effects:** Glassmorphism cards, animated gradient borders, backdrop blur
- **Typography:** Inter (Google Fonts), carefully tuned weights and spacing
- **Animations:** Message slide-in, typing indicator, hover micro-interactions, background parallax
- **Responsive:** Mobile-first with breakpoints at 768px and 480px
- **Details:** Custom scrollbar, animated pulse dots, progress step indicators

---

## 🧭 Strategic Context

### Why TaxHub Wins as the Beachhead

| Criterion | TaxHub | CraftHub | LogHub |
|---|---|---|---|
| Market size | 90K+ practitioners | 1M+ but fragmented by trade | ~60K firms |
| Willingness to pay | ✅ Very high (already pay for DATEV) | ❌ Price-sensitive | ⚠️ Medium |
| Knowledge density | ✅ Extreme (tax law changes yearly) | ❌ Low | ⚠️ Medium |
| ICP homogeneity | ✅ Very high (same tools, same pain) | ❌ Low | ⚠️ Medium |
| Incumbent gap | ✅ Canyon-sized (DATEV ≠ AI) | ⚠️ Fragmented | ⚠️ Some coverage |
| Proof point | ✅ jupus (law, same model) | ❌ None | ❌ None |

### The Wedge: Knowledge Brain First

| Factor | Knowledge Brain | Communication Hub |
|---|---|---|
| Time to ship | Days | Months |
| Adoption friction | Zero (open browser) | High (change phone routing) |
| Immediate value | First query = "aha" | First call = anxiety |
| Moat potential | Very high (firm data) | Medium |

---

## 🔮 Roadmap (If This Were Real)

```
Month 1-3:   Knowledge Brain + Intake             → 50 firms, €10K MRR
Month 4-6:   + Communication Hub (email/phone AI)  → 300 firms, €60K MRR
Month 7-9:   + Workflow Engine (deadlines, docs)    → 800 firms, €160K MRR
Month 10-12: + DATEV deep integration               → 1,500 firms, €300K MRR
```

---

## 🔗 Sources & Inspiration

| Source | Relevance |
|---|---|
| [jupus.de](https://jupus.de) | Proof point — AI secretary for law firms (€13M Series A, 2,000+ firms) |
| [DATEV](https://datev.de) | Market leader in tax software with €1.65B revenue (2025), ~927,900 customers, and over 40,000 cooperative members.  |
| [godemi.com](https://godemi.com) | Inspiration — grounded knowledge brain pattern |
| Bundessteuerberaterkammer | Market data — 90K+ Steuerberater, professional obligations |
| EStG, UStG, KStG, AO, GewStG | Real German tax law used in the knowledge base |

---

## ⚖️ Disclaimer

This is a **case study and proof of concept**. The knowledge base contains real German tax regulations for demonstration purposes but:
- This is **not legal or tax advice**
- Always consult a qualified Steuerberater for actual tax matters
- Regulations may have been updated since the knowledge base was compiled
- The MVP is a static demo — it does not use AI inference or connect to external services

---

## 🛠️ Built With

- **HTML5** + **Vanilla CSS** + **Vanilla JavaScript** — zero dependencies
- **BM25 Search Algorithm** — custom implementation with German NLP
- **Design:** Glassmorphism, CSS gradients, CSS animations, Google Fonts (Inter)
- **AI Assistance:** Developed using AI-assisted workflows with Claude Code (Anthropic) to rapidly prototype and validate the product concept

---

<p align="center">
  <strong>TaxHub: Every Steuerberater deserves an AI colleague.</strong>
</p>
