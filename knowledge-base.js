// TaxHub Knowledge Base — Real German Tax Regulations & Guidance
// Each entry contains verified legal references with source citations

const KNOWLEDGE_BASE = [
  // ═══════════════════════════════════════════
  // EINKOMMENSTEUERGESETZ (EStG)
  // ═══════════════════════════════════════════
  {
    id: "estg-1",
    title: "Einkommensteuer — Scope & Tax Liability (Steuerpflicht)",
    category: "Einkommensteuer",
    content: `The Einkommensteuergesetz (EStG) governs income tax for natural persons in Germany. Under §1 EStG, individuals with a residence (Wohnsitz) or habitual abode (gewöhnlicher Aufenthalt) in Germany are subject to unlimited tax liability (unbeschränkte Steuerpflicht) on their worldwide income. Non-residents are subject to limited tax liability (beschränkte Steuerpflicht, §1 Abs. 4 EStG) only on income sourced in Germany as defined in §49 EStG. The tax year (Veranlagungszeitraum) is the calendar year (§25 Abs. 1 EStG). Joint filing (Zusammenveranlagung) is available for married couples and registered life partners under §26 EStG, applying the income-splitting method (Ehegattensplitting, §32a Abs. 5 EStG).`,
    source: "§1, §25, §26, §32a EStG",
    section: "EStG",
    tags: ["steuerpflicht", "wohnsitz", "unbeschränkt", "beschränkt", "veranlagung", "zusammenveranlagung", "ehegattensplitting", "einkommensteuer", "scope"]
  },
  {
    id: "estg-2",
    title: "Seven Types of Income (Einkunftsarten)",
    category: "Einkommensteuer",
    content: `German income tax distinguishes seven types of income (§2 Abs. 1 EStG):

1. Income from agriculture and forestry (Land- und Forstwirtschaft, §§13-14a EStG)
2. Income from trade or business (Gewerbebetrieb, §§15-17 EStG)
3. Income from independent professional services (selbständige Arbeit, §18 EStG) — e.g., Steuerberater, lawyers, doctors, architects
4. Income from employment (nichtselbständige Arbeit, §§19-19a EStG)
5. Income from capital assets (Kapitalvermögen, §20 EStG) — subject to 25% flat tax (Abgeltungsteuer) plus Solidaritätszuschlag
6. Income from renting and leasing (Vermietung und Verpachtung, §21 EStG)
7. Other income (sonstige Einkünfte, §22 EStG) — including pensions, private sales (§23 EStG)

Income types 1-3 are profit income (Gewinneinkünfte), determined by comparison of business assets (Betriebsvermögensvergleich, §4 Abs. 1 EStG) or by simplified income-surplus method (Einnahmen-Überschuss-Rechnung / EÜR, §4 Abs. 3 EStG). Income types 4-7 are surplus income (Überschusseinkünfte), calculated as income minus income-related expenses (Werbungskosten, §9 EStG).`,
    source: "§2 Abs. 1, §§4, 9, 13-23 EStG",
    section: "EStG",
    tags: ["einkunftsarten", "gewerbebetrieb", "selbständige arbeit", "nichtselbständige arbeit", "kapitalvermögen", "vermietung", "verpachtung", "eür", "einnahmen-überschuss-rechnung"]
  },
  {
    id: "estg-3",
    title: "Werbungskosten — Income-Related Expenses",
    category: "Einkommensteuer",
    content: `Werbungskosten (§9 EStG) are expenses incurred to acquire, secure, and maintain income. They are deductible from the respective income category. Key provisions:

• Employee lump sum (Arbeitnehmer-Pauschbetrag): €1,230 per year (§9a Nr. 1a EStG, increased from €1,000 to €1,230 since 2023). If actual Werbungskosten exceed this amount, the higher figure is deducted.
• Commuter allowance (Entfernungspauschale / Pendlerpauschale): €0.30 per km for the first 20 km, €0.38 per km from the 21st km (§9 Abs. 1 Nr. 4 EStG). Only the one-way distance counts, using the shortest road route. Maximum: €4,500/year for public transport users; unlimited for car drivers.
• Work equipment (Arbeitsmittel): Costs for tools, computers, professional literature, work clothing are deductible. Items up to €800 net (GWG — geringwertige Wirtschaftsgüter, §6 Abs. 2 EStG) can be fully expensed in the year of purchase.
• Professional development (Fortbildungskosten): Costs for career-related training, courses, and qualifications.
• Double household (doppelte Haushaltsführung, §9 Abs. 1 Nr. 5 EStG): If maintaining a second home for work, costs up to €1,000/month for accommodation are deductible.
• Application costs (Bewerbungskosten): Costs for job applications including travel, materials, photos.`,
    source: "§9, §9a EStG",
    section: "EStG",
    tags: ["werbungskosten", "pauschbetrag", "pendlerpauschale", "entfernungspauschale", "arbeitsmittel", "doppelte haushaltsführung", "fortbildungskosten", "arbeitnehmer"]
  },
  {
    id: "estg-4",
    title: "Sonderausgaben — Special Expenses",
    category: "Einkommensteuer",
    content: `Sonderausgaben (§10 EStG) are private expenses that are tax-deductible by law. They include:

1. Pension contributions (Altersvorsorgeaufwendungen, §10 Abs. 1 Nr. 2 EStG):
   - Statutory pension insurance (gesetzliche Rentenversicherung): Fully deductible since 2023 (up to the maximum contribution ceiling: €26,528 in West / €25,767 in East for 2025)
   - Rürup/Basisrente: Same treatment as statutory pension

2. Other Vorsorgeaufwendungen (§10 Abs. 1 Nr. 3, 3a EStG):
   - Health insurance (Krankenversicherung) — basic coverage fully deductible
   - Long-term care insurance (Pflegeversicherung) — fully deductible
   - Maximum: €1,900/year for employees, €2,800/year for self-employed

3. Church tax (Kirchensteuer, §10 Abs. 1 Nr. 4 EStG): Fully deductible as Sonderausgaben

4. Donations (Spenden, §10b EStG): Up to 20% of total income (Gesamtbetrag der Einkünfte) deductible for donations to charitable, religious, or scientific organizations

5. Training costs (Ausbildungskosten, §10 Abs. 1 Nr. 7 EStG): Up to €6,000/year for initial professional training (Erstausbildung)

6. Riester-Rente (§10a EStG): Maximum deductible contribution of €2,100/year, with a base allowance (Grundzulage) of €175 and child allowance (Kinderzulage) of €185-€300 per child

Sonderausgaben-Pauschbetrag: If no higher expenses are claimed, a flat €36 (€72 for married couples) is automatically applied (§10c EStG).`,
    source: "§10, §10a, §10b, §10c EStG",
    section: "EStG",
    tags: ["sonderausgaben", "vorsorgeaufwendungen", "krankenversicherung", "rentenversicherung", "spenden", "kirchensteuer", "riester", "rürup", "altersvorsorge"]
  },
  {
    id: "estg-5",
    title: "Income Tax Brackets & Rates (Steuertarif)",
    category: "Einkommensteuer",
    content: `The German income tax tariff is progressive and defined in §32a EStG. For 2025:

• Basic tax-free allowance (Grundfreibetrag): €12,096 — income up to this amount is tax-free
• Progressive zone 1: €12,097 to €17,443 — marginal rate from 14% rising progressively
• Progressive zone 2: €17,444 to €68,480 — marginal rate rising from ~24% to 42%
• Proportional zone: €68,481 to €277,826 — flat 42% marginal rate (Spitzensteuersatz)
• Wealth tax zone: above €277,826 — 45% marginal rate (Reichensteuersatz)

Additional levies:
• Solidaritätszuschlag (Soli): 5.5% of income tax, but only if income tax exceeds €18,130 (single) / €36,260 (married). Most taxpayers no longer pay Soli since 2021 reform.
• Kirchensteuer: 8% (Bavaria, Baden-Württemberg) or 9% (all other states) of income tax

Effective tax rates:
• At €30,000 taxable income: ~16.5% effective rate
• At €60,000 taxable income: ~26.5% effective rate
• At €100,000 taxable income: ~33% effective rate

For married couples filing jointly (Zusammenveranlagung), the Splittingtarif applies: taxable income is halved, tax calculated, then doubled (§32a Abs. 5 EStG).`,
    source: "§32a EStG (2025)",
    section: "EStG",
    tags: ["steuertarif", "grundfreibetrag", "steuersatz", "spitzensteuersatz", "solidaritätszuschlag", "kirchensteuer", "splittingtarif", "progressive", "tax rate", "tax brackets"]
  },
  {
    id: "estg-6",
    title: "Homeoffice-Pauschale — Home Office Deduction",
    category: "Einkommensteuer",
    content: `Since 2023, Germany has a permanent Home Office Flat Rate (Homeoffice-Pauschale, §4 Abs. 5 Nr. 6c EStG):

• Amount: €6 per day worked from home
• Maximum: 210 days per year = €1,260 per year
• No separate room required (unlike the previous Arbeitszimmer rules)
• The Homeoffice-Pauschale is part of Werbungskosten and counts toward the Arbeitnehmer-Pauschbetrag of €1,230

Key rules:
• The deduction applies to any day where the taxpayer works predominantly from home (more than half the working day)
• It can be claimed alongside the Entfernungspauschale for the same day only if the taxpayer also commuted to the office on that day
• Self-employed persons can also claim the Homeoffice-Pauschale as Betriebsausgaben
• If a dedicated office room (häusliches Arbeitszimmer) is the center of professional activity, actual costs can be deducted instead (§4 Abs. 5 Nr. 6b EStG) — up to €1,260/year or unlimited if it is the only workspace

Documentation: Taxpayers should keep a log of home office days. While not legally required, the Finanzamt may request proof.`,
    source: "§4 Abs. 5 Nr. 6b, 6c EStG",
    section: "EStG",
    tags: ["homeoffice", "pauschale", "arbeitszimmer", "home office", "deduction", "working from home", "werbungskosten", "betriebsausgaben"]
  },
  {
    id: "estg-7",
    title: "Außergewöhnliche Belastungen — Extraordinary Expenses",
    category: "Einkommensteuer",
    content: `Außergewöhnliche Belastungen (§33 EStG) are unavoidable private expenses that exceed what is typical for comparable taxpayers. They are deductible above a reasonable personal burden (zumutbare Belastung).

Deductible expenses include:
• Medical costs not covered by insurance (Krankheitskosten): dental work, glasses, therapies, medication
• Disability-related expenses (Behinderung): Behinderten-Pauschbetrag from €384 (GdB 20) to €7,400 (GdB 100 with helplessness)
• Care costs (Pflegekosten) for dependent family members
• Funeral costs (Beerdigungskosten): up to ~€7,500 if exceeding the estate
• Natural disaster damage (Katastrophenschäden)

Zumutbare Belastung (§33 Abs. 3 EStG) — calculated in tiers:
• Up to €15,340 income: 5% (single) / 4% (married)
• €15,340-€51,130 income: 6% (single) / 5% (married)  
• Above €51,130: 7% (single) / 6% (married)
The percentage depends on whether the taxpayer has children.

§33a EStG allows deductions for maintenance payments to needy relatives (up to €11,784 in 2025) and for training allowances (Ausbildungsfreibetrag: €1,200/year for adult children in training living away from home).`,
    source: "§33, §33a EStG",
    section: "EStG",
    tags: ["außergewöhnliche belastungen", "krankheitskosten", "behinderung", "pauschbetrag", "zumutbare belastung", "pflegekosten", "unterhalt"]
  },
  {
    id: "estg-8",
    title: "Haushaltsnahe Dienstleistungen & Handwerkerleistungen",
    category: "Einkommensteuer",
    content: `§35a EStG provides direct tax reductions (Steuerermäßigung, not deductions) for household-related services:

1. Haushaltsnahe Beschäftigungsverhältnisse (§35a Abs. 1 EStG):
   - Mini-job household help: 20% of max. €2,550 = max. €510 tax reduction
   
2. Haushaltsnahe Dienstleistungen (§35a Abs. 2 EStG):
   - Cleaning, gardening, care services in the household
   - 20% of max. €20,000 = max. €4,000 tax reduction per year

3. Handwerkerleistungen (§35a Abs. 3 EStG):
   - Renovation, maintenance, and modernization of the home
   - 20% of max. €6,000 labor costs = max. €1,200 tax reduction per year
   - Only labor, travel, and machine costs — NOT material costs
   - The service must be performed in the taxpayer's household

Requirements:
• Payment must be made by bank transfer (Überweisung) — cash payments are NOT eligible
• An invoice itemizing labor and material costs separately is required
• The service must be performed within the EU/EEA

Common examples: painter, plumber, electrician, garden maintenance, chimney sweep, snow removal, elderly care at home.`,
    source: "§35a EStG",
    section: "EStG",
    tags: ["haushaltsnahe dienstleistungen", "handwerkerleistungen", "steuerermäßigung", "renovation", "haushalt", "craftsman", "household services"]
  },
  {
    id: "estg-9",
    title: "Kindergeld & Kinderfreibetrag — Child Benefits",
    category: "Einkommensteuer",
    content: `Germany provides two child benefit mechanisms (§31, §32, §66 EStG):

1. Kindergeld (§66 EStG, BKGG):
   - €255 per month per child (2025, unified amount for all children)
   - Paid monthly by the Familienkasse
   - Available for children up to 18 (or up to 25 if in education/training)
   
2. Kinderfreibetrag (§32 Abs. 6 EStG):
   - €6,672 per child (Kinderfreibetrag) + €2,928 (BEA-Freibetrag for care, education, training) = €9,600 total per child (2025)
   - These are per-parent amounts; for married couples filing jointly, they're doubled
   
The Finanzamt performs a Günstigerprüfung (§31 EStG): it automatically checks whether the Kindergeld received or the Kinderfreibetrag produces a better result for the taxpayer. Higher-income families typically benefit more from the Freibetrag.

Additional benefits:
• Kinderbetreuungskosten (childcare costs, §10 Abs. 1 Nr. 5 EStG): 2/3 of costs, max. €4,000 per child per year, deductible as Sonderausgaben for children up to age 14
• Entlastungsbetrag für Alleinerziehende (§24b EStG): €4,260 for single parents + €240 for each additional child`,
    source: "§31, §32, §66 EStG, BKGG",
    section: "EStG",
    tags: ["kindergeld", "kinderfreibetrag", "kinder", "children", "child benefit", "kinderbetreuung", "alleinerziehende", "günstigerprüfung", "familienkasse"]
  },
  {
    id: "estg-10",
    title: "Abgeltungsteuer — Flat Tax on Capital Income",
    category: "Einkommensteuer",
    content: `Capital income (Einkünfte aus Kapitalvermögen, §20 EStG) is subject to a flat withholding tax (Abgeltungsteuer, §32d EStG):

• Tax rate: 25% + 5.5% Solidaritätszuschlag (+ Kirchensteuer if applicable) = effective ~26.375%
• Withheld at source by banks and brokers (Kapitalertragsteuer, §43 EStG)
• Covers: interest, dividends, capital gains from securities, fund distributions

Sparerpauschbetrag (§20 Abs. 9 EStG):
• €1,000 per person (€2,000 for married couples filing jointly)
• Income below this threshold is tax-free
• Applied via Freistellungsauftrag filed with the bank

Exceptions where the flat tax does NOT apply:
• Loans between related parties (§32d Abs. 2 Nr. 1a EStG)
• Income from silent partnerships (stille Beteiligung) if >25% stake
• Taxpayer can opt for regular progressive taxation if beneficial (Günstigerprüfung, §32d Abs. 6 EStG) — useful if marginal rate < 25%

Private capital gains (§23 EStG — old rule for real estate):
• Real estate held less than 10 years: gains are taxable as sonstige Einkünfte
• Real estate held 10+ years: gains are tax-free (Spekulationsfrist)
• Self-occupied property: generally tax-free regardless of holding period`,
    source: "§20, §23, §32d, §43 EStG",
    section: "EStG",
    tags: ["abgeltungsteuer", "kapitalertragsteuer", "kapitalvermögen", "dividenden", "zinsen", "sparerpauschbetrag", "freistellungsauftrag", "capital gains", "flat tax"]
  },

  // ═══════════════════════════════════════════
  // UMSATZSTEUERGESETZ (UStG)
  // ═══════════════════════════════════════════
  {
    id: "ustg-1",
    title: "Umsatzsteuer — Scope & Taxable Transactions",
    category: "Umsatzsteuer",
    content: `The Umsatzsteuergesetz (UStG) governs value-added tax (VAT / Mehrwertsteuer) in Germany. Under §1 UStG, the following transactions are subject to Umsatzsteuer:

1. Lieferungen und sonstige Leistungen (supplies and services, §1 Abs. 1 Nr. 1 UStG): Performed by an entrepreneur (Unternehmer) within Germany, for consideration, in the course of business
2. Einfuhr (imports, §1 Abs. 1 Nr. 4 UStG): Goods imported into Germany from non-EU countries
3. Innergemeinschaftlicher Erwerb (intra-Community acquisition, §1 Abs. 1 Nr. 5 UStG): Goods acquired from other EU member states
4. Reverse-charge transactions (§13b UStG): Where the recipient owes the tax (e.g., construction services, certain cross-border services)

Entrepreneur definition (§2 UStG): Any person who independently carries on a commercial or professional activity. A single transaction can establish Unternehmereigenschaft if there is intent to repeat.

Place of supply rules:
• Goods: Generally where dispatch/transport begins (§3 Abs. 6 UStG)
• B2B services: Where the recipient is established (§3a Abs. 2 UStG)
• B2C services: Where the supplier is established (§3a Abs. 1 UStG), with exceptions for digital services, real estate, events`,
    source: "§1, §2, §3, §3a UStG",
    section: "UStG",
    tags: ["umsatzsteuer", "mehrwertsteuer", "vat", "unternehmer", "lieferung", "leistung", "reverse charge", "innergemeinschaftlich"]
  },
  {
    id: "ustg-2",
    title: "Umsatzsteuer Tax Rates — Standard & Reduced",
    category: "Umsatzsteuer",
    content: `Germany applies two VAT rates (§12 UStG):

Standard rate: 19% (§12 Abs. 1 UStG)
• Applies to most goods and services

Reduced rate: 7% (§12 Abs. 2 UStG, Anlage 2 zum UStG)
• Food (except restaurant meals prepared for consumption — 19%, and beverages — 19%)
• Books, newspapers, magazines (including e-books since 2020)
• Public transport (local, up to 50 km)
• Accommodation/hotel (short-term, up to 6 months) — but NOT additional services like breakfast, parking
• Cultural events (theater, concerts, museums)
• Agricultural products
• Medical aids (Hilfsmittel)
• Cut flowers and plants

Special cases:
• Restaurant and catering services: 19% (reverted from temporary 7% COVID reduction)
• Financial and insurance services: Exempt without credit (§4 Nr. 8, 10, 11 UStG)
• Medical services: Exempt (§4 Nr. 14 UStG)
• Education: Exempt (§4 Nr. 21 UStG)
• Real estate sales: Exempt (§4 Nr. 9a UStG), but option to tax possible for B2B (§9 UStG)
• Export deliveries: 0% / exempt with credit (§4 Nr. 1a, §6 UStG)`,
    source: "§4, §12 UStG, Anlage 2",
    section: "UStG",
    tags: ["umsatzsteuer", "steuersatz", "mehrwertsteuer", "19 prozent", "7 prozent", "ermäßigt", "steuerbefreiung", "vat rate", "reduced rate"]
  },
  {
    id: "ustg-3",
    title: "Kleinunternehmerregelung — Small Business VAT Exemption",
    category: "Umsatzsteuer",
    content: `The Kleinunternehmerregelung (§19 UStG) exempts small businesses from charging and remitting VAT:

Requirements (updated thresholds since January 2025):
• Prior year revenue (Vorjahr): did not exceed €25,000 (gross, including VAT)
• Current year revenue: expected not to exceed €100,000

If both conditions are met, the entrepreneur:
• Does NOT charge VAT on invoices
• Does NOT file Umsatzsteuer-Voranmeldungen (quarterly/monthly VAT returns)
• Does NOT deduct input VAT (Vorsteuer) on purchases
• Must include a note on invoices: "Kein Ausweis von Umsatzsteuer aufgrund der Kleinunternehmerregelung gemäß §19 UStG"

Important: The Kleinunternehmerregelung is optional. An entrepreneur can opt for regular taxation (Option zur Regelbesteuerung, §19 Abs. 2 UStG), which is binding for 5 calendar years. This makes sense when:
• The business has significant input VAT to reclaim (e.g., high startup costs)
• Clients are primarily B2B and prefer invoices with VAT
• The business wants to appear more professional

Annual USt-Jahreserklärung must still be filed even as Kleinunternehmer.`,
    source: "§19 UStG (2025 thresholds)",
    section: "UStG",
    tags: ["kleinunternehmer", "kleinunternehmerregelung", "small business", "vat exemption", "umsatzsteuer", "vorsteuer", "§19", "threshold", "umsatzgrenze"]
  },
  {
    id: "ustg-4",
    title: "Invoicing Requirements (Rechnungsstellung)",
    category: "Umsatzsteuer",
    content: `§14 UStG sets mandatory requirements for invoices (Rechnungen). A proper invoice must contain:

Mandatory fields (§14 Abs. 4 UStG):
1. Full name and address of supplier and recipient
2. Tax number (Steuernummer) or VAT ID (USt-IdNr.) of the supplier
3. Invoice date (Ausstellungsdatum)
4. Sequential invoice number (fortlaufende Rechnungsnummer)
5. Quantity and description of goods/services
6. Date of supply/service (Leistungszeitpunkt) or advance payment date
7. Net amount (Entgelt)
8. Applicable tax rate (19% or 7%) and tax amount, OR reference to tax exemption
9. Total gross amount

Simplified invoices (Kleinbetragsrechnungen, §33 UStDV):
• For invoices up to €250 gross, reduced requirements apply
• Only need: supplier name/address, date, description, gross amount, tax rate

Invoice retention: 10 years for businesses (§14b UStG, §147 AO)

Timing: Invoices for B2B transactions must be issued within 6 months of the supply (§14 Abs. 2 Satz 2 UStG)

Correction: Incorrect invoices can be corrected retroactively (§31 Abs. 5 UStDV). The correction relates back to the original invoice date for Vorsteuerabzug purposes (BFH ruling).`,
    source: "§14, §14b UStG, §33 UStDV",
    section: "UStG",
    tags: ["rechnung", "rechnungsstellung", "invoice", "pflichtangaben", "rechnungsnummer", "ust-idnr", "kleinbetragsrechnung", "invoicing"]
  },
  {
    id: "ustg-5",
    title: "Umsatzsteuer-Voranmeldung — VAT Return Filing",
    category: "Umsatzsteuer",
    content: `Entrepreneurs must file periodic VAT returns (Umsatzsteuer-Voranmeldungen, §18 UStG):

Filing frequency (§18 Abs. 2 UStG):
• Monthly: If prior year VAT liability exceeded €7,500
• Quarterly: If prior year VAT liability was between €1,000 and €7,500
• No Voranmeldung required: If prior year VAT liability was below €1,000 (only annual return)
• New businesses: Monthly filing required in the first calendar year and the following year

Deadlines:
• Due by the 10th day of the month following the reporting period
• Example: January Voranmeldung due February 10th
• Dauerfristverlängerung (§46 UStDV): Extends the deadline by one month; requires a 1/11 advance payment (Sondervorauszahlung) for monthly filers

Filing method: Electronically via ELSTER (§18 Abs. 1 UStG) — paper filing is no longer accepted

Content includes:
• Taxable revenues at 19% and 7%
• Tax-exempt revenues (with and without Vorsteuerabzug)
• Intra-Community acquisitions and supplies
• Reverse-charge amounts (§13b)
• Input VAT (Vorsteuer) claimed
• Resulting payment or refund

Annual USt-Jahreserklärung is due by July 31st (without Steuerberater) or by the end of February of the second following year (with Steuerberater).`,
    source: "§18 UStG, §46 UStDV",
    section: "UStG",
    tags: ["voranmeldung", "ust-voranmeldung", "umsatzsteuer", "elster", "dauerfristverlängerung", "filing", "vat return", "monthly", "quarterly"]
  },

  // ═══════════════════════════════════════════
  // KÖRPERSCHAFTSTEUERGESETZ (KStG)
  // ═══════════════════════════════════════════
  {
    id: "kstg-1",
    title: "Körperschaftsteuer — Corporate Income Tax Basics",
    category: "Körperschaftsteuer",
    content: `The Körperschaftsteuergesetz (KStG) governs corporate income tax for legal entities in Germany.

Subject to KStG (§1 KStG):
• Kapitalgesellschaften: GmbH, AG, UG (haftungsbeschränkt), KGaA
• Genossenschaften (cooperatives)
• Versicherungsvereine auf Gegenseitigkeit
• Stiftungen (foundations) with commercial activity
• Other legal entities, associations, and pools of assets

NOT subject to KStG (taxed via EStG instead):
• Einzelunternehmen (sole proprietorships)
• Personengesellschaften: GbR, OHG, KG — these are "transparent" for tax; income is taxed at the partner level

Tax rate (§23 KStG): Flat 15% on taxable income
• Plus 5.5% Solidaritätszuschlag on the KSt = 15.825% effective
• Plus Gewerbesteuer (municipal trade tax, typically 14-17%, depending on Hebesatz)
• Combined effective rate: typically 30-33% (KSt + Soli + GewSt)

Taxable income is determined according to EStG rules (§8 Abs. 1 KStG), with modifications:
• All income is treated as Einkünfte aus Gewerbebetrieb
• No personal deductions (Grundfreibetrag, Sonderausgaben)
• Specific rules for hidden profit distributions (verdeckte Gewinnausschüttung, vGA, §8 Abs. 3 KStG)`,
    source: "§1, §8, §23 KStG",
    section: "KStG",
    tags: ["körperschaftsteuer", "corporate tax", "gmbh", "ag", "ug", "steuersatz", "15 prozent", "verdeckte gewinnausschüttung", "vga"]
  },
  {
    id: "kstg-2",
    title: "GmbH Taxation — Profit Distribution & vGA",
    category: "Körperschaftsteuer",
    content: `For a GmbH (Gesellschaft mit beschränkter Haftung), the most common corporate form in Germany:

Profit taxation:
1. Corporate level: 15% KSt + 5.5% Soli + Gewerbesteuer ≈ 30% combined
2. Shareholder level (upon distribution):
   - 25% Abgeltungsteuer + 5.5% Soli = 26.375% on dividends
   - Alternative: Teileinkünfteverfahren (§3 Nr. 40 EStG) — only 60% of dividends taxable at personal rate (available for shareholders holding ≥25% or ≥1% with professional involvement)

Total tax burden on distributed profits: ~48-50% (corporate + personal level)

Verdeckte Gewinnausschüttung (vGA, §8 Abs. 3 Satz 2 KStG):
A hidden profit distribution occurs when a GmbH provides benefits to a shareholder that it would not have granted to an unrelated third party (Fremdvergleichsgrundsatz). Common examples:
• Excessive salary for Geschäftsführer-Gesellschafter (managing director who is also shareholder)
• Below-market rent for property owned by shareholder
• Private use of company car without proper documentation
• Interest-free loans to shareholders

Consequences of vGA: The benefit is reclassified as non-deductible at the corporate level and taxed as dividend income at the shareholder level.

Geschäftsführer salary benchmarks: The BFH has established that total compensation (salary + benefits + pension commitment) should generally not exceed 75% of the GmbH's profit before salary. Specific benchmarks depend on industry, company size, and region.`,
    source: "§8 Abs. 3 KStG, §3 Nr. 40 EStG",
    section: "KStG",
    tags: ["gmbh", "gewinnausschüttung", "vga", "verdeckte gewinnausschüttung", "teileinkünfteverfahren", "geschäftsführer", "gehalt", "dividende", "distribution"]
  },

  // ═══════════════════════════════════════════
  // GEWERBESTEUER (GewStG)
  // ═══════════════════════════════════════════
  {
    id: "gewst-1",
    title: "Gewerbesteuer — Trade Tax Basics",
    category: "Gewerbesteuer",
    content: `Gewerbesteuer (trade tax) is a municipal tax levied on business income (§2 GewStG):

Subject to Gewerbesteuer:
• All Gewerbebetriebe (commercial businesses) — §2 Abs. 1 GewStG
• GmbH, AG, UG are always considered gewerblich (§2 Abs. 2 GewStG)
• NOT: Freiberufler (§18 EStG) — Steuerberater, lawyers, doctors, architects, engineers are EXEMPT from Gewerbesteuer

Calculation:
1. Start with Gewinn (profit per §7 GewStG)
2. Add Hinzurechnungen (add-backs, §8 GewStG): 25% of financing costs (interest, rent, license fees) exceeding €200,000 Freibetrag
3. Subtract Kürzungen (reductions, §9 GewStG): e.g., 1.2% of Einheitswert for own real estate
4. Result: Gewerbeertrag
5. Freibetrag: €24,500 for individuals and Personengesellschaften (§11 Abs. 1 GewStG); none for Kapitalgesellschaften
6. Apply Steuermesszahl: 3.5% (§11 Abs. 2 GewStG)
7. Multiply by municipal Hebesatz (§16 GewStG): ranges from 200% (rural) to 900%+ (Munich ~490%, Frankfurt ~460%, Berlin ~410%)

Effective Gewerbesteuer rate: Messzahl (3.5%) × Hebesatz (e.g., 400%) = 14%

Credit against Einkommensteuer (§35 EStG):
For Einzelunternehmer and Personengesellschafter, up to 4.0× the Steuermessbetrag is credited against personal income tax. This effectively neutralizes Gewerbesteuer for Hebesätze up to ~400%.`,
    source: "§2, §7-11, §16 GewStG, §35 EStG",
    section: "GewStG",
    tags: ["gewerbesteuer", "trade tax", "hebesatz", "steuermesszahl", "hinzurechnung", "freibetrag", "gewerbebetrieb", "freiberufler", "gewerbeertrag"]
  },

  // ═══════════════════════════════════════════
  // ABGABENORDNUNG (AO)
  // ═══════════════════════════════════════════
  {
    id: "ao-1",
    title: "Filing Obligations & Deadlines (Abgabefristen)",
    category: "Abgabenordnung",
    content: `§149 AO sets the general rules for filing tax returns (Steuererklärungen):

Filing deadlines for annual returns (Einkommensteuer, Körperschaftsteuer, Gewerbesteuer, Umsatzsteuer-Jahreserklärung):

WITHOUT Steuerberater:
• Tax year 2024: Due July 31, 2025
• Tax year 2025: Due July 31, 2026
• Tax year 2026: Due July 31, 2027

WITH Steuerberater (§149 Abs. 3 AO):
• Tax year 2024: Due April 30, 2026 (extended deadline for advised taxpayers)
• Tax year 2025: Due March 1, 2027 (February 28 falls on a Sunday)
• Tax year 2026: Due February 28, 2028

Early filing request (Vorabanforderung): The Finanzamt can request earlier filing with at least 4 months notice.

Special deadlines:
• Lohnsteuer-Anmeldung: Monthly (by 10th), quarterly, or annually depending on prior year tax
• Umsatzsteuer-Voranmeldung: Monthly or quarterly (by 10th of following month)
• Kapitalertragsteuer-Anmeldung: By 10th of the month following payment

Electronic filing (§87a AO): All business tax returns must be filed electronically via ELSTER since 2011. Exceptions are rare and require Härtefallantrag.`,
    source: "§149 AO, §18 UStG, §41a EStG",
    section: "AO",
    tags: ["abgabefrist", "deadline", "frist", "steuererklärung", "steuerberater", "elster", "filing", "abgabenordnung", "voranmeldung", "jahreserklärung"]
  },
  {
    id: "ao-2",
    title: "Verspätungszuschlag — Late Filing Penalties",
    category: "Abgabenordnung",
    content: `§152 AO governs penalties for late filing of tax returns (Verspätungszuschlag):

Automatic penalty (§152 Abs. 2 AO):
Since 2019, a Verspätungszuschlag is automatically assessed (without discretion) if:
• A tax return requiring assessment is filed late
• The tax was not set to zero

Penalty calculation:
• 0.25% of the assessed tax (after credits/prepayments) per started month of delay
• Minimum: €25 per month of delay
• The higher of the two applies
• Maximum: 25% of the assessed tax, capped at €25,000

Discretionary penalty (§152 Abs. 1 AO):
For cases not subject to automatic penalty (e.g., refund returns, zero assessments), the Finanzamt MAY impose a penalty at its discretion.

Exemption: No penalty if the delay is excusable (entschuldbar). Typical excuses:
• Illness of the taxpayer or Steuerberater
• Exceptional personal circumstances
• Missing documents from third parties (if documented)
• NOT an excuse: High workload of the Steuerberater

Interaction with Zwangsgeld (§328 AO): The Finanzamt can also impose coercive fines (up to €25,000 per instance) to compel filing, independent of Verspätungszuschlag.`,
    source: "§152, §328 AO",
    section: "AO",
    tags: ["verspätungszuschlag", "late filing", "penalty", "strafe", "frist", "zwangsgeld", "verspätung", "säumnis"]
  },
  {
    id: "ao-3",
    title: "Schätzung — Tax Estimation by Finanzamt",
    category: "Abgabenordnung",
    content: `§162 AO allows the Finanzamt to estimate the tax base (Schätzung) if:

Grounds for estimation:
• Taxpayer fails to file a return or files incomplete returns
• Taxpayer does not comply with disclosure obligations
• Books and records are not in accordance with §§145-147 AO
• Actual tax base cannot be determined or calculated

Estimation methods:
• External comparison (Vergleich mit Branchenkennzahlen): Using industry benchmarks from the Richtsatzsammlung (published annually by the BMF)
• Internal comparison: Comparing with the taxpayer's own prior years
• Cash flow analysis (Geldverkehrsrechnung / Vermögenszuwachsrechnung)
• Markup calculation (Aufschlagkalkulation)

Key principles:
• Estimation must be reasonable and based on available information
• The Finanzamt typically estimates on the higher end ("Sicherheitszuschlag" — safety margin), which is legally permissible
• The taxpayer bears the burden of proof to demonstrate the estimation is too high
• Filing the actual return replaces the estimation (but penalties still apply)

Practice tip: Estimated assessments (Schätzungsbescheide) should be challenged promptly by filing the actual return and, if necessary, an objection (Einspruch, §347 AO) within one month.`,
    source: "§162, §145-147, §347 AO",
    section: "AO",
    tags: ["schätzung", "estimation", "finanzamt", "richtsatzsammlung", "steuerbescheid", "einspruch", "buchführung", "books"]
  },
  {
    id: "ao-4",
    title: "Änderung von Steuerbescheiden — Amending Tax Assessments",
    category: "Abgabenordnung",
    content: `German tax assessments can be amended under specific conditions (§§164, 165, 172-177 AO):

1. Vorbehalt der Nachprüfung (§164 AO):
   - Assessment is provisional and can be changed freely by either side
   - Expires with Festsetzungsverjährung (statute of limitations)
   - Commonly used for initial assessments

2. Vorläufige Festsetzung (§165 AO):
   - Assessment is preliminary regarding specific points
   - Common when awaiting BFH decisions or legislative changes
   - Can be amended once the uncertainty is resolved

3. Correction of errors (§§172-177 AO):
   - §173 Abs. 1 Nr. 1: New facts (neue Tatsachen) favoring the Finanzamt → amendment possible
   - §173 Abs. 1 Nr. 2: New facts favoring the taxpayer → only if taxpayer is not at fault (kein grobes Verschulden)
   - §175 Abs. 1 Nr. 1: Grundlagenbescheid changes → dependent assessment must follow
   - §175 Abs. 1 Nr. 2: Retroactive events (rückwirkendes Ereignis)
   - §129 AO: Obvious clerical errors (offenbare Unrichtigkeit) — can always be corrected

Statute of limitations (Festsetzungsverjährung, §§169-171 AO):
   - Regular: 4 years (§169 Abs. 2 Nr. 2 AO)
   - Tax evasion (Steuerhinterziehung): 10 years (§169 Abs. 2 Nr. 2 AO)
   - Negligent tax shortfall (leichtfertige Steuerverkürzung): 5 years
   - Period begins at end of the year in which the return was filed (§170 Abs. 2 Nr. 1 AO)`,
    source: "§§129, 164, 165, 169-177 AO",
    section: "AO",
    tags: ["änderung", "steuerbescheid", "amendment", "§173", "neue tatsachen", "verjährung", "festsetzungsverjährung", "vorbehalt", "vorläufig", "einspruch"]
  },

  // ═══════════════════════════════════════════
  // PRACTICAL TOPICS & FORMS
  // ═══════════════════════════════════════════
  {
    id: "forms-1",
    title: "Common Tax Forms & Anlagen Overview",
    category: "Tax Forms",
    content: `Key tax forms (Anlagen) for the Einkommensteuer declaration:

• Mantelbogen (ESt 1A): Main form with personal data, Sonderausgaben, außergewöhnliche Belastungen
• Anlage N: Employment income (Einkünfte aus nichtselbständiger Arbeit) — salary, Werbungskosten
• Anlage N-AUS: Foreign employment income
• Anlage V: Rental income (Vermietung und Verpachtung) — rental income minus expenses
• Anlage KAP: Capital income — only needed if opting out of Abgeltungsteuer or for foreign capital income
• Anlage R: Pension income (Renten) — statutory, private, and company pensions
• Anlage S: Income from self-employment (selbständige Arbeit, §18 EStG)
• Anlage G: Income from trade/business (Gewerbebetrieb, §15 EStG)
• Anlage L: Income from agriculture/forestry
• Anlage SO: Other income (sonstige Einkünfte) — private sales, alimony received
• Anlage Kind: Child-related data — Kindergeld, Kinderfreibetrag, childcare costs
• Anlage Vorsorgeaufwand: Insurance contributions — pension, health, disability, liability
• Anlage AV: Riester-Rente data
• Anlage Haushaltsnahe Aufwendungen: Household services and craftsman services
• EÜR (Einnahmen-Überschuss-Rechnung): Simplified profit determination for small businesses and Freiberufler
• Anlage EÜR: Standardized EÜR form (mandatory for profits >€22,000 or revenue >€600,000)
• Umsatzsteuererklärung (USt 2A): Annual VAT return
• USt-VA: VAT advance return (Voranmeldung)`,
    source: "BMF official form catalog, ELSTER",
    section: "Forms",
    tags: ["formulare", "anlage", "anlage n", "anlage v", "anlage kap", "anlage r", "anlage s", "anlage g", "eür", "mantelbogen", "forms", "elster"]
  },
  {
    id: "forms-2",
    title: "Einnahmen-Überschuss-Rechnung (EÜR) — Simplified Profit Calculation",
    category: "Tax Forms",
    content: `The EÜR (§4 Abs. 3 EStG) is the simplified method of determining business profit, available to:

Who can use EÜR:
• Freiberufler (always, regardless of revenue)
• Gewerbetreibende with revenue ≤ €600,000 AND profit ≤ €60,000 per year
• Land- und Forstwirte with specific thresholds

Principle: Cash basis accounting
• Revenue is recorded when received (Zufluss, §11 Abs. 1 EStG)
• Expenses are recorded when paid (Abfluss, §11 Abs. 2 EStG)
• Exception: Abschreibungen (depreciation) on capital assets are spread over useful life regardless of payment

Key components:
1. Betriebseinnahmen (business revenue): Fees, sales, other income
2. Betriebsausgaben (business expenses): Rent, supplies, travel, insurance, depreciation
3. Profit = Revenue - Expenses

Filing: Standardized Anlage EÜR must be filed electronically with ELSTER. The form follows a structured format covering:
• Revenue categories
• Expense categories (materials, personnel, premises, vehicle, travel, depreciation, other)
• Additions and corrections
• Final profit figure

Documentation requirements:
• Ordnungsgemäße Buchführung is NOT required (unlike Bilanzierung)
• But records must be organized, complete, and verifiable (§146 AO)
• All receipts (Belege) must be retained for 10 years (§147 AO)
• A Kassenbuch is required for cash transactions`,
    source: "§4 Abs. 3 EStG, §§146-147 AO",
    section: "Forms",
    tags: ["eür", "einnahmen-überschuss-rechnung", "simplified", "cash basis", "freiberufler", "betriebsausgaben", "betriebseinnahmen", "buchführung"]
  },
  {
    id: "pract-1",
    title: "Pendlerpauschale — Commuter Allowance Details",
    category: "Practical",
    content: `The Pendlerpauschale (Entfernungspauschale, §9 Abs. 1 Nr. 4 EStG) allows employees and self-employed persons to deduct commuting costs:

Rates (2024/2025):
• First 20 km: €0.30 per kilometer (one-way distance)
• From 21st km: €0.38 per kilometer (increased rate since 2022)
• Only the one-way distance counts (Entfernung, not round trip)
• Based on the shortest road route (kürzeste Straßenverbindung), unless a longer route is demonstrably faster

Maximum: €4,500 per year for public transport or carpool passengers
• No maximum for drivers of own car (actual distance × rate)

Calculation example:
• Distance: 35 km one-way, 220 working days
• First 20 km: 20 × €0.30 × 220 = €1,320
• Next 15 km: 15 × €0.38 × 220 = €1,254
• Total Pendlerpauschale: €2,574

Special cases:
• Mobilitätsprämie (§101 EStG): For taxpayers whose income is below the Grundfreibetrag — 14% of the Pendlerpauschale from the 21st km is paid as a cash premium
• Multiple workplaces: Pendlerpauschale only for the "erste Tätigkeitsstätte" (primary workplace, §9 Abs. 4 EStG)
• Disability (GdB ≥70 or GdB ≥50 with Merkzeichen G): Actual costs or €0.30/km for each driven km (round trip) can be claimed

The Pendlerpauschale is part of Werbungskosten and reduces taxable income.`,
    source: "§9 Abs. 1 Nr. 4, §9 Abs. 4, §101 EStG",
    section: "Practical",
    tags: ["pendlerpauschale", "entfernungspauschale", "commuter", "fahrtkosten", "arbeitsweg", "commuting", "distance", "werbungskosten", "mobilitätsprämie"]
  },
  {
    id: "pract-2",
    title: "Riester-Rente — State-Subsidized Pension",
    category: "Practical",
    content: `The Riester-Rente (§10a, §79 ff. EStG) is a state-subsidized private pension scheme:

Eligibility (§10a Abs. 1 EStG):
• Employees subject to statutory pension insurance (rentenversicherungspflichtig)
• Civil servants (Beamte)
• Recipients of Arbeitslosengeld I
• Self-employed persons who are voluntarily insured in statutory pension
• Spouses of eligible persons can qualify indirectly

Subsidies (Zulagen, §83-86 EStG):
• Grundzulage: €175 per year per eligible person
• Kinderzulage: €185 per child born before 2008, €300 per child born from 2008
• Berufseinsteigerbonus: €200 one-time for persons under 25 when first contributing

To receive full Zulagen, the minimum own contribution is 4% of prior year gross income minus Zulagen, minimum €60/year.

Tax deduction (§10a EStG):
• Contributions up to €2,100/year are deductible as Sonderausgaben
• The Finanzamt performs a Günstigerprüfung: the better option (Zulagen or tax deduction) is automatically applied

Taxation in retirement:
• Riester pension payments are fully taxable as sonstige Einkünfte (§22 Nr. 5 EStG) — nachgelagerte Besteuerung

Important: The Riester system is currently under political review. A "Riester-Reform" has been discussed since 2024, potentially replacing the current system with a publicly managed fund (Bürgerfonds). Current contracts remain valid.`,
    source: "§10a, §79-99 EStG",
    section: "Practical",
    tags: ["riester", "riester-rente", "zulage", "altersvorsorge", "pension", "grundzulage", "kinderzulage", "sonderausgaben", "rente"]
  },
  {
    id: "pract-3",
    title: "Betriebsausgaben — Business Expense Deductions",
    category: "Practical",
    content: `Betriebsausgaben (§4 Abs. 4 EStG) are expenses caused by the business (betrieblich veranlasst). They reduce taxable profit.

Fully deductible business expenses:
• Office rent and utilities (Mietaufwand)
• Employee salaries and social security contributions
• Professional insurance (Berufshaftpflicht, Rechtsschutz)
• Office supplies and equipment
• Professional literature and training
• Business travel (Reisekosten): Actual costs or Pauschalen
• Telephone and internet (business portion)
• Steuerberater fees for business matters
• Depreciation (AfA) on business assets

Partially or limited deductible (§4 Abs. 5 EStG):
• Business meals (Bewirtungskosten): 70% of reasonable costs, with proper documentation (§4 Abs. 5 Nr. 2 EStG)
• Gifts to business partners (Geschenke): Max. €50 net per person per year (§4 Abs. 5 Nr. 1 EStG, increased from €35 to €50 since 2024)
• Home office: See Homeoffice-Pauschale (€6/day, max. €1,260/year)
• Company car private use: 1%-Regelung or Fahrtenbuch method

Non-deductible expenses (§12 EStG):
• Private living expenses (Lebensführungskosten)
• Income tax and Solidaritätszuschlag (the taxes themselves are not deductible)
• Fines and penalties (Geldbußen, Geldstrafen)
• Donations (not Betriebsausgaben, but may be Sonderausgaben under §10b EStG)

Depreciation (AfA, §7 EStG):
• Linear depreciation over useful life (AfA-Tabelle published by BMF)
• Computer and peripherals: 1 year (since 2021 — full immediate deduction)
• Office furniture: 13 years
• Cars: 6 years
• Buildings: 3% (33 years) for new residential, 2% (50 years) for older commercial`,
    source: "§4 Abs. 4-5, §7, §12 EStG",
    section: "Practical",
    tags: ["betriebsausgaben", "business expenses", "afa", "abschreibung", "depreciation", "bewirtungskosten", "geschenke", "reisekosten", "firmenwagen"]
  },
  {
    id: "pract-4",
    title: "Firmenwagen — Company Car Taxation",
    category: "Practical",
    content: `When a company car (Firmenwagen/Dienstwagen) is used privately, the private use benefit must be taxed. Two methods (§6 Abs. 1 Nr. 4, §8 Abs. 2 EStG):

1. 1%-Regelung (flat rate method):
• Monthly taxable benefit: 1% of the car's gross list price (Bruttolistenpreis) at first registration
• Plus 0.03% per km of one-way commute distance per month for Fahrten Wohnung-Arbeit
• Reduced rates for electric vehicles:
  - BEV (battery electric, list price ≤€70,000): 0.25% per month
  - BEV (list price >€70,000): 0.5% per month
  - Plug-in hybrid (meeting range/emission criteria): 0.5% per month

Example: Car list price €50,000, 30 km commute
• Private use: 1% × €50,000 = €500/month
• Commute: 0.03% × €50,000 × 30 = €450/month
• Total geldwerter Vorteil: €950/month = €11,400/year

2. Fahrtenbuch method (logbook):
• Actual costs allocated based on documented km
• Requires a complete, contemporaneous logbook (Fahrtenbuch)
• Must record: date, destination, purpose, km reading for each trip
• Private share = (private km / total km) × total car costs
• Beneficial when private use is low (<30-40%)

The BFH and Finanzämter are strict about Fahrtenbuch requirements. Electronic logbooks are accepted if tamper-proof.`,
    source: "§6 Abs. 1 Nr. 4, §8 Abs. 2 EStG",
    section: "Practical",
    tags: ["firmenwagen", "dienstwagen", "company car", "1-prozent-regelung", "fahrtenbuch", "logbook", "geldwerter vorteil", "elektroauto", "electric vehicle"]
  },
  {
    id: "pract-5",
    title: "Reisekosten — Business Travel Expenses",
    category: "Practical",
    content: `Business travel expenses (Reisekosten) are deductible as Werbungskosten (employees) or Betriebsausgaben (self-employed) under §9 Abs. 1 Nr. 4a, §4 Abs. 5 EStG:

1. Verpflegungsmehraufwand (meal allowances, §9 Abs. 4a EStG):
Domestic travel:
• Absence >8 hours: €14 per day
• Absence 24 hours (full day): €28 per day
• Arrival/departure day of multi-day trip: €14 per day

International travel: Country-specific rates set annually by BMF (Auslandsreisekostentabelle)
• Example: USA €59/day, France €58/day, UK €52/day, Switzerland €64/day

Limitation: For the same destination, only for the first 3 months (Dreimonatsfrist)

2. Übernachtungskosten (accommodation):
• Actual costs (hotel receipts) — no flat rate for employees
• Self-employed: Actual costs
• Employer can reimburse tax-free up to €20/night without receipt (Übernachtungspauschale)

3. Fahrtkosten (travel costs):
• Car: €0.30/km for actual km driven (not Entfernungspauschale!)
• Train, plane: Actual costs
• Taxi: Actual costs

4. Reisenebenkosten (incidental costs):
• Parking, tolls, luggage, business calls, laundry — actual costs deductible`,
    source: "§9 Abs. 4a, §4 Abs. 5 EStG, BMF-Schreiben Reisekosten",
    section: "Practical",
    tags: ["reisekosten", "verpflegungsmehraufwand", "dienstreise", "travel", "übernachtung", "pauschale", "business travel", "accommodation"]
  },

  // ═══════════════════════════════════════════
  // E-INVOICING & DIGITAL COMPLIANCE
  // ═══════════════════════════════════════════
  {
    id: "digital-1",
    title: "E-Invoicing Requirements — XRechnung & ZUGFeRD",
    category: "Digital Compliance",
    content: `Germany is implementing mandatory e-invoicing (elektronische Rechnung) for B2B transactions, based on EU Directive 2014/55/EU and the Wachstumschancengesetz:

Timeline:
• Since 2020: E-invoices (XRechnung) mandatory for B2G (business-to-government) invoices above €1,000
• January 1, 2025: Obligation to RECEIVE structured e-invoices in B2B transactions
• January 1, 2027: Obligation to SEND e-invoices for businesses with >€800,000 prior year revenue
• January 1, 2028: Full mandate — all B2B transactions must use structured e-invoices

Accepted formats:
1. XRechnung: XML-based format complying with EN 16931. Pure machine-readable data, no visual representation.
2. ZUGFeRD (Zentraler User Guide des Forums elektronische Rechnung Deutschland): Hybrid format embedding structured XML data within a PDF/A-3 document. Human- and machine-readable. Current version: ZUGFeRD 2.2 / Factur-X.

What is NOT an e-invoice:
• A PDF sent by email (this is still a "sonstige Rechnung")
• A scanned paper invoice
• An image file

Key requirements:
• The structured data must comply with EN 16931
• E-invoices must be stored in their original electronic format for 10 years (§147 AO, GoBD)
• The recipient must be able to process the structured data
• EDI formats (EDIFACT) remain acceptable if they meet EN 16931 extraction requirements

Impact on Steuerberater:
• Clients will need guidance on implementing e-invoicing systems
• Integration with DATEV (DATEV supports XRechnung import)
• New advisory revenue opportunity
• Own firm invoicing must also comply`,
    source: "Wachstumschancengesetz 2024, EU Directive 2014/55/EU, §14 UStG",
    section: "Digital",
    tags: ["e-invoicing", "xrechnung", "zugferd", "elektronische rechnung", "digital", "factur-x", "en 16931", "pflicht", "mandate", "e-rechnung"]
  },
  {
    id: "digital-2",
    title: "GoBD — Compliance for Digital Bookkeeping",
    category: "Digital Compliance",
    content: `The GoBD (Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form sowie zum Datenzugriff) are the binding rules for digital bookkeeping in Germany:

Key principles:
1. Nachvollziehbarkeit und Nachprüfbarkeit: All bookkeeping entries must be traceable and verifiable
2. Vollständigkeit: All business transactions must be recorded completely
3. Richtigkeit: Entries must accurately reflect the underlying transactions
4. Zeitgerechte Buchung: Entries must be made in a timely manner (zeitnah — within 10 days for cash transactions, monthly for others)
5. Ordnung: Systematic and clear organization
6. Unveränderbarkeit: Once recorded, entries cannot be altered without a traceable audit trail

Digital document requirements:
• Electronic documents (invoices, receipts, contracts) must be stored in their original digital format
• Paper documents that are digitized must follow a documented scanning process (Verfahrensdokumentation)
• The original paper can be destroyed after scanning IF the scanning process is documented and the digital copy is complete and readable
• Storage period: 10 years for bookkeeping records and invoices, 6 years for business letters

Verfahrensdokumentation (process documentation):
Every business must maintain documentation describing:
• How digital documents are received, processed, and stored
• How the accounting system works
• How data backups and security are handled
• The document management process

Consequences of non-compliance:
• Finanzamt may reject bookkeeping and estimate taxes (§162 AO)
• Loss of Vorsteuerabzug if invoice storage rules are violated
• Potential criminal liability in severe cases (§370 AO — tax evasion)

DATEV compliance: DATEV systems are generally GoBD-compliant by design, but firms must still maintain their own Verfahrensdokumentation.`,
    source: "GoBD (BMF-Schreiben vom 28.11.2019), §§145-147 AO",
    section: "Digital",
    tags: ["gobd", "buchführung", "bookkeeping", "digital", "aufbewahrung", "verfahrensdokumentation", "compliance", "unveränderbarkeit", "scanning"]
  },

  // ═══════════════════════════════════════════
  // STEUERBERATER-SPECIFIC
  // ═══════════════════════════════════════════
  {
    id: "stb-1",
    title: "StBVV — Steuerberater Fee Schedule",
    category: "Steuerberater Practice",
    content: `The Steuerberatervergütungsverordnung (StBVV) regulates the fees Steuerberater may charge:

Structure:
• Fees are calculated based on the value of the matter (Gegenstandswert) and a fee rate (Zehntelsatz)
• The fee tables (Tabellen A-D) provide base amounts for different value ranges
• The Steuerberater applies a multiplier within a defined range (e.g., 1/10 to 6/10)
• The "middle fee" (Mittelgebühr) is the typical starting point

Common fee items:
• §24 StBVV: Einkommensteuer declaration — value = total income, typically 3.5/10 to 6/10 of Tabelle A
• §25 StBVV: Körperschaftsteuer declaration
• §27 StBVV: Umsatzsteuer-Voranmeldung — typically 1/10 to 6/10 of Tabelle A per Voranmeldung
• §33 StBVV: Buchführung (bookkeeping) — 2/10 to 12/10 of Tabelle C per month
• §35 StBVV: EÜR or Jahresabschluss — based on annual revenue

Fee agreements:
• Higher fees than StBVV: Only permitted with a written fee agreement (Vergütungsvereinbarung, §4 StBVV)
• Lower fees: Permitted with written agreement, but not below a minimum (Unterschreitung)
• Flat fees (Pauschalvergütung): Common in practice, must be in writing

Time-based billing:
• §13 StBVV: For advisory services not covered by specific fee items
• Typical hourly rates: €150-300/hour depending on experience and region
• Must be agreed in writing if exceeding StBVV rates

Practical tip: Many clients expect transparent, predictable pricing. Offering fixed-price packages for standard services (Einkommensteuer, Buchführung, Jahresabschluss) improves client satisfaction.`,
    source: "StBVV (Steuerberatervergütungsverordnung)",
    section: "Practice",
    tags: ["stbvv", "vergütung", "fee", "gebühr", "honorar", "gegenstandswert", "tabelle", "buchführung", "steuerberater", "pricing"]
  },
  {
    id: "stb-2",
    title: "Client Onboarding Checklist for Steuerberater",
    category: "Steuerberater Practice",
    content: `Standard client onboarding (Mandatsaufnahme) checklist for a Steuerberater practice:

1. Initial contact & qualification:
   □ Determine type of client (Privatperson, Freiberufler, GmbH, etc.)
   □ Identify required services (Einkommensteuer, Buchführung, Jahresabschluss, Lohn, etc.)
   □ Check for conflicts of interest (Kollisionsprüfung)
   □ Confirm engagement scope and fees (Vergütungsvereinbarung)

2. Personal / business data:
   □ Full name, address, date of birth
   □ Steuer-Identifikationsnummer (Steuer-ID, 11 digits)
   □ Steuernummer (issued by Finanzamt)
   □ Bank details (IBAN)
   □ Marital status, children (for Steuerklasse)
   □ For businesses: Handelsregisternummer, Gewerbeanmeldung, Gesellschaftsvertrag

3. Tax situation assessment:
   □ Prior year tax returns (last 2-3 years)
   □ Prior year Steuerbescheide
   □ Current Steuerklasse and Freibeträge
   □ Existing Vollmacht (power of attorney) with previous Steuerberater
   □ Outstanding Steuerschulden or Einsprüche

4. Required authorizations:
   □ Vollmacht for Finanzamt (submission via ELSTER)
   □ DATEV Mandantenanlage
   □ ELSTER-Zertifikat or Abrufberechtigung
   □ Letter to previous Steuerberater for file transfer (Aktenübergabe)

5. Ongoing service setup:
   □ Agree on communication preferences (email, portal, phone)
   □ Set up document exchange method (DATEV Unternehmen Online, email, upload portal)
   □ Create deadline tracking (Fristenkontrolle)
   □ Schedule regular review meetings (Besprechungstermine)

6. Initial document collection:
   □ Lohnsteuerbescheinigung(en)
   □ Rentenbescheide
   □ Insurance certificates (Versicherungsnachweise)
   □ Rental contracts and Nebenkostenabrechnung (for landlords)
   □ Business receipts and bank statements (for self-employed)`,
    source: "Best practice, StBerG, BRAO analog",
    section: "Practice",
    tags: ["onboarding", "mandatsaufnahme", "checklist", "client intake", "vollmacht", "steuer-id", "steuernummer", "document collection"]
  },
  {
    id: "stb-3",
    title: "Steuerberater Professional Obligations (Berufspflichten)",
    category: "Steuerberater Practice",
    content: `Steuerberater are governed by the Steuerberatungsgesetz (StBerG) and professional conduct rules:

Core professional duties:
• Verschwiegenheitspflicht (§57 Abs. 1 StBerG, §203 StGB): Absolute duty of confidentiality. Breach is a criminal offense (up to 1 year imprisonment). Extends to all employees.
• Gewissenhaftigkeit (§57 Abs. 1 StBerG): Duty of diligence and care in all professional activities
• Eigenverantwortlichkeit: Personal responsibility — cannot delegate professional judgment
• Unabhängigkeit: Independence from client interests that conflict with law
• Fortbildungspflicht: Obligation to maintain professional knowledge (typically 40 hours CPE/year recommended by BStBK)

Haftung (liability):
• Steuerberater are personally liable for professional errors (Beratungsfehler)
• Mandatory professional liability insurance (Berufshaftpflichtversicherung): Minimum coverage €250,000 per claim
• Typical coverage: €500,000 to €5M depending on practice size
• Statute of limitations for liability claims: 3 years from discovery, max 10 years from advice given

DSGVO obligations:
• Steuerberater are data controllers (Verantwortliche) for client data
• Must maintain a Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO)
• Must conduct Datenschutz-Folgenabschätzung for high-risk processing
• Should appoint a Datenschutzbeauftragter if >20 employees regularly process personal data
• Technical and organizational measures (TOMs) must be documented

Anti-money laundering (Geldwäschegesetz — GwG):
• Steuerberater are Verpflichtete under §2 Abs. 1 Nr. 12 GwG
• Must perform KYC (Know Your Customer) checks on clients
• Must report suspicious transactions to the FIU (Financial Intelligence Unit)
• Must maintain an internal Geldwäsche-Risikomanagement`,
    source: "StBerG, §203 StGB, DSGVO, GwG",
    section: "Practice",
    tags: ["berufspflichten", "verschwiegenheit", "haftung", "liability", "dsgvo", "datenschutz", "geldwäsche", "gwg", "fortbildung", "insurance"]
  },

  // ═══════════════════════════════════════════
  // FAQs — COMMON CLIENT QUESTIONS
  // ═══════════════════════════════════════════
  {
    id: "faq-1",
    title: "FAQ: When Do I Need to File a Tax Return?",
    category: "FAQ",
    content: `Not everyone in Germany is required to file a tax return. Here's who must file (Pflichtveranlagung):

You MUST file an Einkommensteuer return if:
• You are self-employed or have a Gewerbebetrieb
• You received Lohnersatzleistungen exceeding €410 (e.g., Arbeitslosengeld I, Kurzarbeitergeld, Elterngeld, Krankengeld)
• You have income from multiple employers simultaneously
• You or your spouse had Steuerklasse III/V or IV with Faktor
• You received income without tax withholding exceeding €410 (e.g., rental income, foreign income)
• You received a Freibetrag on your Lohnsteuerkarte
• You were asked to file by the Finanzamt (Aufforderung)
• You received capital income where Kirchensteuer was not properly withheld
• You are divorced and one partner remarried in the same year

You do NOT need to file (but should consider it — Antragsveranlagung) if:
• You are an employee with only one employer and Steuerklasse I or IV
• You had no additional income
• Voluntary filing: You have 4 years (e.g., until December 31, 2029 for tax year 2025)
• Approximately 90% of voluntary filers get a refund (average ~€1,000)

Tip: Even if not required, filing a voluntary return is almost always beneficial for employees.`,
    source: "§46 EStG, §149 AO",
    section: "FAQ",
    tags: ["pflichtveranlagung", "antragsveranlagung", "filing obligation", "steuererklärung", "pflicht", "freiwillig", "faq", "when to file"]
  },
  {
    id: "faq-2",
    title: "FAQ: What Can I Deduct as an Employee?",
    category: "FAQ",
    content: `Key deductions available for employees (Arbeitnehmer) in Germany:

Werbungskosten (income-related expenses, §9 EStG):
• Commuting: Pendlerpauschale (€0.30/km first 20km, €0.38/km from 21st km)
• Home office: €6/day, max. €1,260/year (Homeoffice-Pauschale)
• Work equipment: Computer (fully deductible in year 1), desk, professional literature
• Professional training: Course fees, travel to training, materials
• Application costs: €8.50 per written application, €2.50 per online application (estimate)
• Double household: Second home for work — up to €1,000/month rent + travel costs
• Work clothing: Only specific work clothes (uniform, safety gear), not regular business attire
• Professional association dues: Union membership (Gewerkschaftsbeitrag)
• Account management fee: Flat €16/year (pauschal)
• If total Werbungskosten < €1,230: The Pauschbetrag is applied automatically

Sonderausgaben (§10 EStG):
• Pension contributions (Rentenversicherung): Fully deductible
• Health and care insurance (basic coverage): Fully deductible
• Church tax: Fully deductible
• Donations: Up to 20% of income
• Riester contributions: Up to €2,100/year

Außergewöhnliche Belastungen (§33 EStG):
• Medical expenses not covered by insurance
• Disability-related costs (Behinderten-Pauschbetrag)

Steuerermäßigungen (§35a EStG):
• Household services: 20% of up to €20,000 = max. €4,000 tax reduction
• Craftsman services: 20% of up to €6,000 labor = max. €1,200 tax reduction

Tip: Keep all receipts. Even small amounts add up. Digital receipt management saves time during Steuererklärung.`,
    source: "§9, §10, §33, §35a EStG",
    section: "FAQ",
    tags: ["deduction", "absetzbar", "absetzen", "employee", "arbeitnehmer", "werbungskosten", "sonderausgaben", "faq", "what can i deduct"]
  },
  {
    id: "faq-3",
    title: "FAQ: GmbH vs. Einzelunternehmen — Which Legal Form?",
    category: "FAQ",
    content: `Choosing between a GmbH and Einzelunternehmen (sole proprietorship) involves tax, liability, and administrative considerations:

Einzelunternehmen:
• Tax: Einkommensteuer (progressive, up to 45%) + Gewerbesteuer (credited against ESt via §35 EStG)
• Liability: Unlimited personal liability
• Setup: No minimum capital, simple Gewerbeanmeldung
• Accounting: EÜR possible (if revenue ≤€600K, profit ≤€60K)
• Social security: For Freiberufler — no Gewerbesteuer, voluntary pension/health
• Best for: Low-risk businesses, freelancers, low-to-medium profits

GmbH:
• Tax: 15% KSt + 5.5% Soli + ~14% GewSt = ~30% corporate rate. Plus ~26.4% on dividends.
• Liability: Limited to company assets (Stammkapital min. €25,000)
• Setup: Notarized Gesellschaftsvertrag, Handelsregister entry, €25,000 Stammkapital (half at founding)
• Accounting: Full double-entry bookkeeping (Bilanzierung) mandatory
• Geschäftsführer salary: Deductible at corporate level, taxed as employment income
• Best for: Higher profits (typically >€80-100K), liability protection needed, multiple founders

UG (haftungsbeschränkt) — "Mini-GmbH":
• Same tax treatment as GmbH
• Minimum capital: €1 (but must retain 25% of annual profit until reaching €25,000)
• Higher risk perception from business partners
• Best for: Starting with limited capital, testing a business idea

Tax comparison at €100,000 profit (single, no children):
• Einzelunternehmer: ~€33,000 total tax (ESt + GewSt, after §35 credit)
• GmbH (profit retained): ~€30,000 KSt + GewSt
• GmbH (profit distributed): ~€30,000 + ~€18,500 Abgeltungsteuer on dividend = ~€48,500
• GmbH with Geschäftsführer salary: Optimize by splitting salary (ESt) and retained profit (KSt)

Rule of thumb: GmbH becomes tax-advantageous when profits consistently exceed €80-100K AND a significant portion can be retained in the company.`,
    source: "EStG, KStG, GewStG, GmbHG, HGB",
    section: "FAQ",
    tags: ["gmbh", "einzelunternehmen", "rechtsform", "legal form", "ug", "haftung", "liability", "comparison", "gründung", "startup"]
  },
  {
    id: "faq-4",
    title: "FAQ: Steuerklassen — Tax Classes Explained",
    category: "FAQ",
    content: `Germany uses six tax classes (Steuerklassen) for wage tax withholding (Lohnsteuer, §38b EStG):

• Steuerklasse I: Single, divorced, or widowed employees (standard)
• Steuerklasse II: Single parents (Alleinerziehende) — receives Entlastungsbetrag (€4,260 + €240 per additional child)
• Steuerklasse III: Married employee whose spouse has Class V or doesn't work — lowest withholding
• Steuerklasse IV: Married employees (both working, equal income) — standard for married couples
• Steuerklasse IV with Faktor: Married couples — more precise withholding based on expected income ratio
• Steuerklasse V: Married employee whose spouse has Class III — highest withholding
• Steuerklasse VI: Second or additional employment — highest withholding, no Freibeträge

Common combinations for married couples:
• III/V: Optimal when one spouse earns significantly more (~60%+). Risk: Pflichtveranlagung, potential tax payment if income ratio changes.
• IV/IV: Equal or similar incomes. No Pflichtveranlagung triggered by Steuerklasse alone.
• IV/IV with Faktor: Most accurate withholding. Requires Pflichtveranlagung.

Important: Steuerklasse affects only the monthly withholding (Lohnsteuer), NOT the final tax liability. The annual Steuererklärung calculates the actual tax due regardless of Steuerklasse.

Changing Steuerklasse: Can be changed once per calendar year (or more often in cases of marriage, separation, death). Application via ELSTER (Antrag auf Steuerklassenwechsel).

Since 2025 reform discussions: The government has proposed abolishing the III/V combination in favor of mandatory IV/IV with Faktor to reduce gender-based tax disadvantages (Ehegattensplitting debate).`,
    source: "§38b, §39 EStG",
    section: "FAQ",
    tags: ["steuerklasse", "tax class", "lohnsteuer", "steuerklassenwechsel", "married", "ehepaar", "alleinerziehend", "faktor", "combination"]
  },
  {
    id: "faq-5",
    title: "FAQ: Real Estate & Tax — Buying, Renting, Selling",
    category: "FAQ",
    content: `Overview of real estate taxation in Germany:

Buying property:
• Grunderwerbsteuer (real estate transfer tax, GrEStG): 3.5% to 6.5% of purchase price, depending on state (Bayern: 3.5%, NRW: 6.5%, Berlin: 6.0%)
• Grundsteuer (property tax, GrStG): Annual municipal tax, reformed since 2025 with new Grundsteuerwert calculation. Varies significantly by municipality.
• Notary and land registry fees: ~1.5-2% of purchase price

Rental income (Vermietung, §21 EStG):
• Rental income minus deductible expenses = Einkünfte aus V+V
• Deductible expenses include:
  - Mortgage interest (Schuldzinsen) — fully deductible for rented property
  - Depreciation (AfA): 2% of building cost (50 years) for buildings built before 2023, 3% (33 years) for buildings from 2023, in certain areas up to 5% (Sonderabschreibung §7b EStG)
  - Maintenance and repairs (Erhaltungsaufwand)
  - Property management costs
  - Insurance, Grundsteuer, Hausgeld (for condos)
  - Travel to property for inspection/management
• Reduced rent to relatives (§21 Abs. 2 EStG): If rent is at least 66% of market rent, full expense deduction is allowed. Below 66%, expenses are only proportionally deductible.

Selling property (§23 EStG):
• Spekulationsfrist: 10 years for non-owner-occupied property
• Gains from sales within 10 years are taxable as sonstige Einkünfte
• Owner-occupied property: Tax-free if lived in during the last 2 calendar years before sale (or continuously since purchase)
• Commercial real estate (>3 sales in 5 years): Potential classification as gewerblicher Grundstückshandel (§15 EStG) — fully taxable plus Gewerbesteuer

Tip: Real estate is one of the most tax-optimized investment classes in Germany due to depreciation, mortgage interest deduction, and the 10-year exemption.`,
    source: "§21, §23 EStG, GrEStG, GrStG, §7 EStG",
    section: "FAQ",
    tags: ["immobilien", "real estate", "vermietung", "rental", "grunderwerbsteuer", "grundsteuer", "afa", "abschreibung", "spekulationsfrist", "property"]
  },
  {
    id: "faq-6",
    title: "FAQ: Freelancer vs. Gewerbe — Key Differences",
    category: "FAQ",
    content: `German tax law distinguishes between Freiberufler (§18 EStG) and Gewerbetreibende (§15 EStG):

Freiberufler (freelancers / liberal professions):
• Defined in §18 Abs. 1 EStG: scientific, artistic, literary, educational, or similar independent activities
• Specific professions listed (Katalogberufe): doctors, lawyers, Steuerberater, architects, engineers, journalists, translators, IT consultants (if based on specific expertise), management consultants
• NO Gewerbesteuer
• NO Gewerbeanmeldung required (only Fragebogen zur steuerlichen Erfassung at Finanzamt)
• NO Handelsregister entry
• Can always use EÜR (no revenue/profit threshold)
• NO IHK membership required

Gewerbetreibende (commercial businesses):
• Any independent, sustained, for-profit activity not classified as Freiberufler
• Examples: Online shops, restaurants, construction firms, real estate agents, most trades
• Must pay Gewerbesteuer (with €24,500 Freibetrag for Einzelunternehmer)
• Must register at Gewerbeamt (Gewerbeanmeldung)
• IHK membership mandatory (with annual contribution)
• Must use Bilanzierung if revenue >€600K or profit >€60K

Gray areas and common disputes:
• IT consultants: Freiberufler if providing expert advice based on specific knowledge; Gewerbetreibender if primarily selling/implementing standard products
• Photographers: Usually Freiberufler if artistic; Gewerbetreibender if primarily commercial (product photos, events)
• Coaches/trainers: Freiberufler if educational/teaching; Gewerbetreibender if providing organizational services
• Mixed activities: Must be clearly separated (getrennte Buchführung) or the entire activity may be classified as Gewerbe (Abfärbung/Infizierung, §15 Abs. 3 Nr. 1 EStG)

Important: The classification is made by the Finanzamt, not by the taxpayer. If uncertain, apply for a verbindliche Auskunft (binding ruling).`,
    source: "§15, §18 EStG, §2 GewStG",
    section: "FAQ",
    tags: ["freiberufler", "gewerbe", "gewerbetreibender", "freelancer", "selbständig", "katalogberufe", "gewerbesteuer", "unterschied", "difference"]
  },

  // ═══════════════════════════════════════════
  // ADDITIONAL REGULATORY TOPICS
  // ═══════════════════════════════════════════
  {
    id: "reg-1",
    title: "Betriebsprüfung — Tax Audit by Finanzamt",
    category: "Tax Audit",
    content: `A Betriebsprüfung (Außenprüfung, §§193-207 AO) is a comprehensive tax audit conducted by the Finanzamt:

Who gets audited:
• Großbetriebe (large businesses): Audited continuously (Anschlussprüfung)
• Mittelbetriebe (medium): Audited approximately every 5-8 years
• Kleinbetriebe (small): Audited approximately every 15-30 years (or randomly)
• Classification based on revenue and profit thresholds (Betriebsgrößenklassen, BMF annual update)

Audit scope:
• Typically covers 3 tax years (sometimes more if irregularities found)
• Reviews: Einkommensteuer/Körperschaftsteuer, Umsatzsteuer, Gewerbesteuer, Lohnsteuer
• Focus areas: Revenue completeness, private use (Privatanteile), Vorsteuerabzug, inter-company pricing, cash transactions

Audit process:
1. Prüfungsanordnung (audit order): Formal notification, typically 2-4 weeks advance notice
2. Prüfungsbeginn: Auditor arrives (usually at the business premises or Steuerberater's office)
3. Prüfung: Review of books, records, invoices, bank statements. Duration: days to weeks.
4. Schlussbesprechung: Final meeting to discuss findings
5. Prüfungsbericht: Written audit report with proposed adjustments
6. Geänderte Steuerbescheide: Amended tax assessments based on findings

Steuerberater role:
• Represent the client during the audit (Vollmacht)
• Prepare records and respond to auditor questions
• Negotiate findings in Schlussbesprechung
• File Einspruch if disagreeing with amendments

Digital audit rights (§147 Abs. 6 AO):
• Z1: Datenträgerüberlassung — provide data on a medium (standard)
• Z2: Mittelbarer Datenzugriff — auditor requests specific reports
• Z3: Unmittelbarer Datenzugriff — auditor accesses the system directly (read-only)
• Must provide data in IDEA/AIS-compatible format (GDPdU → GoBD)`,
    source: "§§193-207 AO, §147 Abs. 6 AO",
    section: "Audit",
    tags: ["betriebsprüfung", "außenprüfung", "audit", "finanzamt", "prüfung", "prüfungsanordnung", "schlussbesprechung", "gdpdu", "steuerprüfung"]
  },
  {
    id: "reg-2",
    title: "Einspruch — Objecting to a Tax Assessment",
    category: "Tax Procedure",
    content: `The Einspruch (§347 AO) is the formal legal remedy against tax assessments (Steuerbescheide):

Deadline: One month from receipt of the Steuerbescheid (§355 AO)
• Drei-Tages-Fiktion (§122 Abs. 2 AO): A letter is deemed received 3 days after the postmark date
• If the deadline falls on a weekend or holiday, it extends to the next business day

Form: Written or electronic (via ELSTER). No specific form required, but must:
• Identify the taxpayer and the contested assessment
• State that an Einspruch is being filed
• Be addressed to the issuing Finanzamt

Grounds: Not strictly required at filing, but should be provided. Typical grounds:
• Incorrect facts (falsche Sachverhalte)
• Incorrect legal interpretation
• Mathematical errors
• Missing deductions or allowances
• Failure to consider submitted documents

Effect:
• The Einspruch suspends the finality (Bestandskraft) of the assessment
• Does NOT automatically suspend the payment obligation (Aussetzung der Vollziehung must be requested separately, §361 AO)
• The Finanzamt reviews the entire assessment (Verböserungsmöglichkeit — may also increase the tax!)

Process:
1. Finanzamt reviews the Einspruch (Abhilfe or Teilabhilfe if warranted)
2. If not resolved: Einspruchsentscheidung (formal rejection decision)
3. Next step: Klage (lawsuit) at the Finanzgericht within one month of Einspruchsentscheidung

Statistics: Approximately 60-65% of Einsprüche are fully or partially successful.

Tip: Always file Einspruch if there's any doubt. It preserves all rights and the Finanzamt's review is free (unlike court proceedings).`,
    source: "§§347-367 AO",
    section: "Procedure",
    tags: ["einspruch", "objection", "steuerbescheid", "remedy", "frist", "deadline", "klage", "finanzgericht", "rechtsbehelf"]
  },
  {
    id: "reg-3",
    title: "Lohnsteuer — Employer Payroll Tax Obligations",
    category: "Payroll",
    content: `Employers in Germany must withhold and remit Lohnsteuer (payroll income tax) on behalf of employees (§38 EStG):

Employer obligations:
• Monthly (or quarterly/annual) Lohnsteuer-Anmeldung (§41a EStG)
• Filing and payment by the 10th of the following month
• Electronic filing via ELSTER mandatory

Lohnsteuer calculation:
• Based on employee's Steuerklasse, Kinderfreibeträge, Freibeträge, Kirchensteuer
• ELStAM (Elektronische Lohnsteuerabzugsmerkmale): Retrieved electronically from the Finanzamt database
• Employer uses the Programmablaufplan (PAP) published annually by BMF for precise calculation

What's subject to Lohnsteuer:
• Gross salary (Bruttolohn)
• Bonuses and special payments (Sonderzahlungen)
• Benefits in kind (Sachbezüge) — company car, meals, employee discounts
• Severance payments (Abfindungen) — subject to Fünftelregelung for reduced taxation (§34 EStG)

Pauschalierung (flat-rate taxation, §§40-40b EStG):
• Mini-jobs (€538/month): 2% flat tax (paid by employer) or individual taxation
• Group benefits (Sachbezüge): 30% flat tax possible for certain items
• Job tickets (Deutschlandticket): Tax-free if employer pays in addition to salary

Social security contributions (not tax, but relevant):
• Employer + employee each pay ~20% of gross salary for pension, health, unemployment, care insurance
• Contribution ceilings apply (Beitragsbemessungsgrenze)
• Employer's share is a deductible Betriebsausgabe

Lohnsteuer-Außenprüfung: Specialized payroll audit by the Finanzamt (§42f EStG). Covers correct withholding, Sachbezüge, Pauschalierung, mini-job compliance.`,
    source: "§§38-42f EStG, ELStAM",
    section: "Payroll",
    tags: ["lohnsteuer", "payroll", "arbeitgeber", "employer", "lohnsteueranmeldung", "elstam", "mini-job", "sachbezüge", "pauschalierung", "gehalt"]
  },

  // ═══════════════════════════════════════════
  // DEADLINES QUICK REFERENCE
  // ═══════════════════════════════════════════
  {
    id: "deadlines-1",
    title: "2025/2026 Tax Deadline Calendar for Steuerberater",
    category: "Deadlines",
    content: `Quick reference: Key tax filing deadlines for Steuerberater practices (2025-2026):

ANNUAL RETURN DEADLINES:
┌────────────────────────────────────────────────────────┐
│ Tax Year 2024                                          │
│ • Without Steuerberater: July 31, 2025                │
│ • With Steuerberater:    April 30, 2026               │
├────────────────────────────────────────────────────────┤
│ Tax Year 2025                                          │
│ • Without Steuerberater: July 31, 2026                │
│ • With Steuerberater:    March 1, 2027                │
│   (Feb 28 = Sunday, so next business day)             │
├────────────────────────────────────────────────────────┤
│ Tax Year 2026                                          │
│ • Without Steuerberater: July 31, 2027                │
│ • With Steuerberater:    February 28, 2028            │
└────────────────────────────────────────────────────────┘

RECURRING MONTHLY/QUARTERLY DEADLINES:
• Umsatzsteuer-Voranmeldung: 10th of the following month (with Dauerfristverlängerung: 10th of the second following month)
• Lohnsteuer-Anmeldung: 10th of the following month
• Zusammenfassende Meldung (EU sales): 25th of the following month
• Sozialversicherungsbeiträge: 3rd-to-last business day of the current month (drittletzter Bankarbeitstag)

IMPORTANT ONE-OFF DEADLINES 2025/2026:
• January 10, 2026: LSt/USt for December 2025
• January 12, 2026: Sondervorauszahlung 1/11 (if Dauerfristverlängerung)
• February 10, 2026: LSt/USt for January 2026
• March 10, 2026: LSt/USt for February 2026 (or Q4 2025 quarterly)
• April 30, 2026: Tax Year 2024 annual returns (with Steuerberater)
• July 31, 2026: Tax Year 2025 annual returns (without Steuerberater)

STATUTE OF LIMITATIONS EXPIRY:
• December 31, 2025: Festsetzungsverjährung for tax year 2021 (if filed in 2021)
• Keep track of pending Einsprüche and Vorbehaltsbescheide before expiry!

Tip: Use Fristenkontrolle software (available in DATEV) and calendar alerts. Missing a deadline is one of the most common Steuerberater liability risks.`,
    source: "§149 AO, §18 UStG, §41a EStG, §169 AO",
    section: "Deadlines",
    tags: ["deadline", "frist", "abgabefrist", "kalender", "calendar", "2025", "2026", "voranmeldung", "jahreserklärung", "fristenkontrolle"]
  }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { KNOWLEDGE_BASE };
}
