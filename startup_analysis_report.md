# Startup Marketplace Analysis Report

**Generated:** 2025-12-26 14:09:36
**Data Sources:** TrustMRR.com (535 startups), Acquire.com (618 startups)
**Analysis Model:** GPT-5.2 (Multi-Pass Enhanced)
**Total Startups Analyzed:** 1153

---

## Executive Summary

## Executive Summary — TrustMRR vs. Acquire.com Listings (1,153 startups)

### 1) Overview
- **Total analyzed**
  - **TrustMRR:** **535** listings (**535 fully scraped**)
  - **Acquire.com:** **618** listings (**618 fully scraped**)
- **Data quality assessment**
  - **TrustMRR:** Revenue coverage is complete (**535/535**), but **asking price is missing for ~7%** (**497/535**) and **profit data is unavailable** (limits ROI underwriting). Multiples exist for **320** deals, but the dataset includes **extreme outliers** (multiples up to **416.7x** and even larger “highest multiple” artifacts), suggesting inconsistent seller inputs/formatting.
  - **Acquire.com:** Stronger underwriting fields—**asking price for 611/618**, **revenue for 618/618**, and **profit for 618/618**—enabling profit-based valuation and payback modeling. Multiples are expressed mainly as **profit multiples**.

---

### 2) Key Findings (for buyers)
1. **TrustMRR is “long-tail, low-revenue” heavy.** Median **TTM revenue is just $478** (mean **$70.5K**, indicating a few big outliers). This is closer to a “micro-acqui / early-product” marketplace than a mature cash-flow one.
2. **Acquire.com skews toward established, profitable businesses.** Median **TTM revenue is $153K** and median **TTM profit is $63K**, making it materially easier to value and finance acquisitions.
3. **Valuation dispersion is huge—especially on TrustMRR.** TrustMRR’s median multiple is **3.6x** (mean **8.65x**) with a range **0.20x–416.70x**, plus clearly unrealistic outliers (e.g., listings priced in the tens/hundreds of millions on tiny revenue).
4. **Category mix differs sharply.**
   - **TrustMRR:** dominated by **AI (158)** plus Dev Tools (49), Content Creation (44), SaaS (38).
   - **Acquire.com:** dominated by **SaaS startups (280)** and **Ecommerce (87)**, with AI relatively small (**19**).
5. **Growth notes on Acquire.com are highly templated.** “Increase digital marketing” appears in **452** listings, “Expand to new markets” in **401**, etc.—useful for scanning but not strong evidence of real upside without supporting unit economics.

---

### 3) Market Snapshot (quick stats)
**TrustMRR**
- **Asking price:** **$18 – $300.00M**, median **$100K**, mean **$2.66M** (skewed by outliers)
- **TTM revenue:** **$0 – $7.92M**, median **$478**, mean **$70.5K**
- **Valuation multiples (n=320):** median **3.60x**, mean **8.65x**

**Acquire.com**
- **Asking price:** **$4.5K – $36.00M**, median **$229.1K**, mean **$1.04M**
- **TTM revenue:** **$15K – $20.20M**, median **$153.0K**, mean **$735.7K**
- **TTM profit:** **$2.0K – $7.50M**, median **$63.0K**, mean **$211.0K**
- **Dominant categories:** SaaS (280) and Ecommerce (87)

---

### 4) Top Opportunities (standout acquisition targets)
**1) TrustMRR — Editee.com (AI)**
- **$7.08M TTM revenue**, **$12.0M asking**, **~3.1x multiple**, **34% growth**
- Why it stands out: At TrustMRR’s scale, this is both **large and relatively efficiently priced** versus many AI listings; the **3.1x revenue multiple** is near/below the platform’s median multiple **(3.6x)** despite multi‑million revenue.

**2) TrustMRR — Interactive Video SaaS (SaaS)**
- **$1.96M TTM revenue**, **$2.5M asking**, **~4.8x multiple**, **40% growth**
- Why it stands out: Clear product positioning (education/training/marketing), meaningful revenue base, and operational leverage (“one full-time employee”, “owner 3–5 hrs/week”). Reads like a **scale-ready asset** rather than a concept listing.

**3) Acquire.com — QR Code Reader (Mobile)**
- **$10.8M revenue**, **$7.5M profit**, **$30M asking**, **4x profit multiple**
- Why it stands out: Exceptionally strong **profitability** and clear paid growth playbook (Apple Search Ads + strong organic). A **4x profit** deal at this scale is rare relative to many profit-multiple norms.

(If you want an additional “lower mid-market” option on Acquire.com, the **Scalable Design Subscription Service** shows **$359K profit** on **$390K asking (~1.1x profit)**, but it’s services-heavy and should be diligence-led on retention and delivery capacity.)

---

### 5) Critical Warnings / Red Flags
- **TrustMRR: extreme valuation and data integrity issues.** Examples include listings with **tiny revenue** paired with **massive asking prices** (e.g., “Hypello” at **$85 revenue** with a **$100M** ask; “MacGlow” **$17 revenue** with **$20M** ask). Treat TrustMRR as requiring **aggressive filtering** (minimum revenue, verified Stripe, cohort retention) before serious review.
- **Missing profit on TrustMRR prevents true ROI underwriting.** Without profit, multiples are revenue-based (and sometimes unreliable), increasing the risk of buying “revenue without margin.”
- **Acquire.com: “best value” list contains implausible bargains.** Deals like **$800K revenue for $10K asking (0.01x)** are likely distressed, misreported, or structurally encumbered (legal, platform bans, ad account dependency, one-time revenue). Flag for verification before spending diligence time.
- **Templated growth opportunities on Acquire.com reduce signal.** High frequency of generic suggestions (e.g., digital marketing appears **452** times) suggests many sellers are not providing differentiated growth plans—buyers must validate channels, CAC, and payback directly.

If you share your target budget, preferred category (AI/SaaS/ecom), and risk tolerance (cash-flow vs. turnaround), I can shortlist a tighter set using the metrics above (e.g., “<3x multiple + >$100K revenue + stable customers”).

## Market Overview & Segmentation

## Market map (TrustMRR vs Acquire.com)

You’re looking at two noticeably different “markets”:
- **TrustMRR** skews heavily to **very early-stage microtools (often AI)** with **tiny/near-zero revenue**, and a long tail of unrealistic asking prices (median revenue is **$478**).
- **Acquire.com** is more “traditional acquisition marketplace”: **real operating businesses**, with **meaningful profit data** and higher central tendency (median revenue **$153K**, median profit **$63K**).

Below is a structured landscape view using the distributions you provided.

---

## 1) Category analysis (dominant vs underrepresented)

### TrustMRR (Top categories, n=535)
Top 10 categories sum to **419 listings = 78.3%** of all listings → concentrated.

| Category | Count | Share of total |
|---|---:|---:|
| AI | 158 | **29.5%** |
| Developer Tools | 49 | 9.2% |
| Content Creation | 44 | 8.2% |
| SaaS | 38 | 7.1% |
| Marketing | 31 | 5.8% |
| Productivity | 24 | 4.5% |
| Design Tools | 23 | 4.3% |
| Education | 21 | 3.9% |
| Analytics | 16 | 3.0% |
| E-commerce | 15 | 2.8% |
| **All other categories** | 116 | **21.7%** |

**Dominant:**  
- **AI (29.5%)** is the clear center of gravity; combined with **Content Creation** and **Developer Tools**, the “AI-adjacent builder ecosystem” is the majority of supply.

**Underrepresented:**  
- **E-commerce (2.8%)** and **Analytics (3.0%)** are small.
- “Traditional” cash-flow categories (agencies, content sites, ecommerce stores) appear relatively rare vs. tool-style products.

---

### Acquire.com (Top categories, n=618)
Top 10 categories sum to **613 listings = 99.2%** → extremely standardized taxonomy.

| Category | Count | Share of total |
|---|---:|---:|
| SaaS startup | 280 | **45.3%** |
| Ecommerce startup | 87 | 14.1% |
| Agency startup | 78 | 12.6% |
| Mobile startup | 56 | 9.1% |
| Other startup | 26 | 4.2% |
| Shopify App startup | 25 | 4.0% |
| AI startup | 19 | 3.1% |
| Marketplace startup | 18 | 2.9% |
| Digital startup | 16 | 2.6% |
| Content startup | 10 | 1.6% |
| **All other categories** | 5 | 0.8% |

**Dominant:**  
- **SaaS (45.3%)** dominates.  
- A large “operator/business” share exists: **Ecommerce + Agency = 26.7%**.

**Underrepresented:**  
- **AI startup (3.1%)** is surprisingly small (especially compared with TrustMRR’s 29.5% AI). This is likely taxonomy + listing-quality differences: Acquire’s AI supply exists but is not the main bucket.

---

## 2) Geographic distribution + any pricing trend signals

### TrustMRR countries (top 10, n=535)
Top 10 countries sum to **343 listings = 64.1%**.

| Country | Count | Share |
|---|---:|---:|
| United States | 104 | **19.4%** |
| India | 56 | 10.5% |
| United Kingdom | 51 | 9.5% |
| France | 47 | 8.8% |
| Germany | 19 | 3.6% |
| Canada | 16 | 3.0% |
| Spain | 14 | 2.6% |
| Netherlands | 13 | 2.4% |
| Brazil | 12 | 2.2% |
| Estonia | 11 | 2.1% |
| **Other** | 192 | **35.9%** |

**Signal:** TrustMRR is globally distributed, but with meaningful density in **US + India + UK (39.4%)**.

**Pricing trend evidence (limited):**  
Your TrustMRR dataset doesn’t provide price-by-country aggregates, so we can’t compute true “geographic pricing trends.” But the **sample listings** suggest a plausible pattern: many **very-low-revenue** tools originate from **India/Spain/Netherlands/Vietnam**, while some of the largest revenue listings in the sample are **US-based** (e.g., Rezi, Based Labs AI). Treat this as directional, not proven from the aggregates.

---

### Acquire.com countries (top 10, n=618)
Top 10 countries sum to **496 listings = 80.3%**.

| Country | Count | Share |
|---|---:|---:|
| United States | 284 | **45.9%** |
| United Kingdom | 57 | 9.2% |
| India | 38 | 6.1% |
| Canada | 26 | 4.2% |
| United Arab Emirates | 16 | 2.6% |
| Germany | 13 | 2.1% |
| Turkey | 13 | 2.1% |
| Hong Kong | 13 | 2.1% |
| Spain | 12 | 1.9% |
| France | 11 | 1.8% |
| **Other** | 122 | **19.7%** |

**Signal:** Acquire.com is **US-heavy (45.9%)** relative to TrustMRR (US 19.4%), consistent with bigger deals and more “financeable” assets.

**Pricing trend evidence (again limited):**  
No country-by-price table is provided. But given the concentration of US listings and the presence of many $1M+ businesses in the “Top by revenue” list, Acquire likely has a higher US-weighted price distribution.

---

## 3) Price tier segmentation (what each tier “looks like”)

You asked for tiers like **<$50K, $50–200K, $200K–$1M, $1M+**, but the data you provided **doesn’t include full tier counts**, only overall asking price mean/median/range. So below is a **market map characterization** anchored to your summary stats and “Top 10” examples (directional, not count-accurate).

### TrustMRR price tiers (based on median $100K; mean $2.66M due to huge outliers)
- **<$50K (“micro-acquihire / side project” tier)**  
  - Commonly **tiny revenue ($0–$1K/yr-ish)** or inconsistent.  
  - Multiples can be meaningless or extreme because revenue is near zero.  
  - Example signals: listings at **$18, $105, $800, $2,000**.
- **$50K–$200K (“small bet” tier)**  
  - Likely aligns with TrustMRR’s **median asking price ~$100K**.  
  - Often early traction products; valuation often expressed as a revenue multiple (median multiple in dataset: **3.6x**, n=320).
- **$200K–$1M (“real product, still small org” tier)**  
  - More likely to have clearer revenue history and identifiable growth.  
  - Still can be multiple-driven rather than profit-driven (profit data absent in TrustMRR).
- **$1M+ (“platform story / big ask” tier)**  
  - Split into (a) legitimate higher-revenue assets (e.g., Rezi) and (b) **story-driven, over-optimistic asks**.  
  - The **mean asking price $2.66M** vs median $100K indicates a heavy tail here.

**A key TrustMRR structural fact:** median revenue is **$478** while median multiple is **3.6x** (for 320 listings with multiples). That combination implies many listings are either:
- priced on something other than revenue (strategic value, “potential”), or  
- have noisy/incorrect data, or  
- are extremely early and not priced like cash-flow assets.

---

### Acquire.com price tiers (based on median ask $229.1K; mean $1.04M)
- **<$50K (“starter acquisition”)**
  - Often small apps, small content properties, or small ecommerce.  
  - Typically **some profit** exists (Acquire has profit for all 618; median profit $63K overall suggests many are above this tier, but cheap listings do exist—range starts at **$4.5K**).
- **$50K–$200K (“operator entry”)**
  - A dense part of the market given median ask **$229.1K** sits just above this band.
  - Often solo/few-person operations; clearer unit economics.
- **$200K–$1M (“core SMB acquisition”)**
  - Where many SaaS/Shopify apps/Agencies with real financials live.  
  - Financing becomes more plausible with stable profit.
- **$1M+ (“institutional / larger SMB”)**
  - Includes high-scale ecommerce, apps, and established agencies.  
  - “Top by revenue” shows asks up to **$36M**.

**Acquire’s defining feature:** valuation is frequently framed as **profit multiples** (your examples include “3.3x profit”, “4x profit”, etc.), and the dataset includes profit stats (median **$63K**).

---

## 4) Business model breakdown (SaaS vs other) + pricing differences

### What we can state from your data
- **TrustMRR:** “Business Models” section is empty, and profit data is absent. So we can’t compute SaaS vs non-SaaS pricing quantitatively. We *can* use category as a proxy:
  - SaaS-like categories (AI, Dev Tools, SaaS, Productivity, Marketing, Analytics, Design Tools) dominate. For example, **AI + Dev Tools + SaaS = 245 listings = 45.8%**.
- **Acquire.com:** categories act as strong business-model proxies:
  - **SaaS startup (45.3%)**
  - **Ecommerce startup (14.1%)**
  - **Agency startup (12.6%)**
  - **Mobile startup (9.1%)**
  - **Shopify App startup (4.0%)** (SaaS-ish)
  - Marketplace/digital/content make up the rest.

### Pricing difference (directional, based on how the marketplace prices)
- **Acquire.com:**
  - Tends to price **SaaS/apps** on **profit multiples** (or ARR multiples), enabled by having profit data (median profit **$63K**).
  - **Ecommerce** and **agencies** also price on profit multiples, but with more variability due to inventory/working capital (ecom) and owner-dependency (agencies).
- **TrustMRR:**
  - With **no profit data** and very low median revenue (**$478**), many listings are effectively priced on **narrative + product + growth %** rather than cash flow.
  - This explains extreme “highest multiple” outliers (e.g., multiples in the tens of thousands+), and why the mean ask is massively inflated.

---

## Clear “market landscape” summary (one-page map)

### TrustMRR market map
- **Dominant supply:** AI micro-SaaS and tool ecosystem (**AI 29.5%**; top 3 categories **46.9%**).
- **Economics:** very early stage (median revenue **$478**); valuations swing wildly (multiple range **0.20x–416.70x**, plus extreme outliers listed separately).
- **Geography:** less US-centric (US **19.4%**); meaningful India/UK/France presence.

### Acquire.com market map
- **Dominant supply:** **SaaS (45.3%)**, plus meaningful **Ecommerce (14.1%)** and **Agencies (12.6%)**.
- **Economics:** much more “acquirable” (median revenue **$153K**, median profit **$63K**).
- **Geography:** heavily US (**45.9%**), then UK (**9.2%**) and India (**6.1%**).

---

If you want, I can produce a *true* price-tier table (counts + % in each tier) and *country-vs-price* heatmap—but I’d need either (a) the raw listing-level asking_price data for each marketplace, or (b) a histogram of prices by tier/country exported from your dataset.

## Valuation Analysis

## 1) Revenue multiples (distribution + what drives high vs low)

### TrustMRR (revenue-based multiples available)
- **Count:** 320 listings with a stated revenue multiple  
- **Range:** **0.20x → 416.70x** (but your “highest multiples” section also shows extreme outliers in the **tens of thousands to millions of x**, which suggests *either parsing issues* or listings where “TTM revenue” is near-zero and the ask is not grounded in current financials).
- **Central tendency:** **Median 3.60x**, **Mean 8.65x**  
  - The **mean >> median** implies a **heavy right tail** (a small number of very high-multiple listings pull the average up).

**Implication:** “Typical” TrustMRR pricing is roughly **~3–4x TTM revenue**, but the market contains many listings that are *aspirationally priced* (high multiple because revenue is tiny but the ask is large).

### What drives **high** revenue multiples (observed in your samples)
High multiples usually appear when **TTM revenue is low** (denominator effect) and the seller prices on:
- **Narrative / TAM / “only one in category” claims**, rather than cashflow
- **Very high reported growth rates** on small bases
- **Strategic value** (brand, distribution, enterprise foothold), or
- **Mispricing / unrealistic asks**

**Example (TrustMRR):**
- *Anonymous Startup (id:1)*: Asking **$3,000,000**, revenue **$34,795**, multiple **46.1x**  
  - This is classic **“story priced”**: “fast-growing, only one in its industry, $0 marketing spend.” Even if true, 46.1x revenue is far above the **3.6x median**.

**Example (TrustMRR, extreme):**
- *Hypello (id:4)*: Asking **$100,000**, revenue **$85**, multiple shown **123.8x**  
  - Again, the denominator is near-zero. Even with “290% growth,” the current revenue base cannot support the ask by market norms.

### What drives **low** revenue multiples
Low multiples usually show up when:
- **Operational risk** is high (dependence on platforms, churn, paid ads volatility)
- **Revenue quality** is weak (one-time, non-recurring, unclear retention)
- **Low defensibility / commodity feature set**
- **Neglect / under-marketing** (good asset but no growth engine)
- **Seller urgency / small deal size**

**Example (TrustMRR best value list):**
- **APPTRENDS.IO:** Asking **$18.0K**, revenue **$61.2K** → **0.29x revenue**
- **WP CRITIQUE:** Asking **$60.0K**, revenue **$108.7K** → **0.55x revenue**
- **Blue Ocean Records LLC:** Asking **$100.0K**, revenue **$125.5K** → **0.80x revenue**
- **TikMatiz:** Asking **$100.0K**, revenue **$98.2K** → **1.02x revenue**

These are dramatically below the **~3.6x median** TrustMRR multiple—either genuine bargains, or they carry issues the listing doesn’t show (retention, concentration, seasonality, platform dependence, etc.).

---

## 2) Profit multiples (for profitable startups, what multiples are we seeing?)

### Acquire.com (profit data available; many listings include “x profit”)
From the sample set, profit multiples range from **<1x profit** to very high outliers.

**Lower / value-like profit multiples (examples):**
- **Scalable Design Subscription Service** (id:25): Asking **$390k**, profit **$359k**  
  - Multiple: **1.1x profit** (listed)  
  - That’s extremely low for a stable, high-margin service business (but may reflect client concentration, churn risk, or delivery dependency).
- **Simple time tracking software** (id:12): Asking **$15k**, profit **$11k**  
  - Multiple: **1.4x profit** (listed)
- **SAAS Automated Token Generation** (id:30): Asking **$157.5k**, profit **$94k**  
  - Multiple: **1.7x profit** (listed)
- **28-year-old IT services firm** (id:3): Asking **$20.5M**, profit **$6.2M**  
  - Multiple: **3.3x profit** (listed)
- **QR Code Reader – iOS App** (id:2): Asking **$30M**, profit **$7.5M**  
  - Multiple: **4.0x profit** (listed)

**Higher / expensive profit multiples (examples):**
- **Market-Leading Secondary Ticket Marketplace** (id:8): Asking **$12.3M**, profit **$1.2M**  
  - Multiple: **10.2x profit** (listed)
- **Running goods retailer** (id:9): Asking **$10.4M**, profit **$639k**  
  - Multiple: **16.3x profit** (listed)
- **Portable charging ecom brand** (id:4): Asking **$19.8M**, profit **$1M**  
  - Multiple: **19.3x profit** (listed)
- **Credit-building subscription app** (id:23): Asking **$3M**, profit **$130k**  
  - Multiple: **23.1x profit** (listed)
- **CFD Trading Platform** (id:27): Asking **$1M**, profit **$6k**  
  - Multiple: **166.7x profit** (listed) → this is a red flag (see section 5)

**Takeaway:** On Acquire.com in your sample, “normal-ish” profitable assets often cluster around **~3–6x profit** for many real businesses, while **10–25x** appears when sellers price in growth/optionality or strategic value. **100x+ profit** is typically “profit is not meaningful / sustainable” or the business is priced on revenue/growth instead.

---

## 3) Category-specific valuations (how multiples vary by business type)

Because your aggregates don’t break multiples by category directly, the best we can do rigorously is infer patterns from the samples + typical deal logic:

### (A) SaaS / subscription software
- Tends to support **higher multiples** when:
  - revenue is **recurring**, churn is low, growth is steady
  - product has **sticky workflows**, integrations, or switching costs
- Examples:
  - **Interactive Video SaaS (TrustMRR id:5): 4.8x revenue** (asking $2.5M, rev $1.961M)  
    - This looks like a “reasonable SaaS multiple” relative to TrustMRR median 3.6x, especially with **40% growth** and “rebuilt in 2025.”
  - **Last-Mile logistics SaaS (Acquire id:1): 23.2x profit**  
    - High multiple because it’s a platform business with expansion narrative (but also execution risk).

### (B) Mobile apps (consumer)
- Often valued on **profit** and channel durability (ASA, organic rank, retention).
- Example:
  - **QR Code Reader (Acquire id:2): 4x profit**  
    - Despite huge scale, multiple is not insane—likely because consumer app revenue can be fragile (ad pricing, store policy risk).

### (C) Agencies / services
- Usually lower multiples than SaaS unless “productized,” sticky retainers, or strong brand.
- Example:
  - **Web3 marketing agency (Acquire id:5): 3.5x profit**
  - **Design subscription service (Acquire id:25): 1.1x profit** (very low, could reflect delivery/key-person risk)

### (D) E-commerce / DTC
- Frequently valued on **profit** with discounts for inventory risk, paid-ads dependence, seasonality.
- Examples:
  - **Portable charging brand (Acquire id:4): 19.3x profit** (high—likely priced for brand/IP/product pipeline)
  - **Running goods retailer (Acquire id:9): 16.3x profit** (high—might be “strategic buyer” pricing, but margins are thin)

### (E) Marketplaces
- Can command higher multiples if liquidity/network effects are real; otherwise discounted.
- Example:
  - **Secondary ticket marketplace (Acquire id:8): 10.2x profit**

### (F) “AI tools” on TrustMRR
TrustMRR is heavily **AI-category** skewed (158/535). In many micro-AI tools:
- multiples can be **bimodal**:
  - reasonable (3–6x) if real distribution + retention exists
  - absurdly high if revenue is tiny but the “AI” label is used to justify venture-like pricing

---

## 4) Undervalued opportunities (below market rates) + why they might be undervalued

Using TrustMRR’s **median 3.60x revenue** as a baseline, anything **<~2x** is “cheap” *if revenue quality is real*.

### Clear “below-market” on TrustMRR best-value list
1. **APPTRENDS.IO — 0.29x revenue**  
   - Ask $18.0K / Rev $61.2K = **0.29x**  
   - Why could be undervalued:
     - could be a “boring” analytics/tool with weak growth story
     - could have high churn, low moat, or heavy dependence on one channel
   - Why it’s interesting:
     - at 0.29x, even modest stabilization can generate strong buyer ROI.

2. **WP CRITIQUE — 0.55x revenue**  
   - Ask $60.0K / Rev $108.7K = **0.55x**  
   - Possible undervaluation drivers:
     - WordPress/plugin/content-adjacent businesses can be discounted due to platform/SEO volatility
     - may have inconsistent revenue mix (ads/affiliates)

3. **Blue Ocean Records LLC — 0.80x revenue**  
   - Ask $100.0K / Rev $125.5K = **0.80x**  
   - Potential reasons:
     - niche business model, unclear scalability, or non-recurring revenue quality
   - Still: sub-1x revenue is rare if revenue is stable.

4. **TikMatiz — 1.02x revenue**
   - Ask $100.0K / Rev $98.2K = **1.02x**
   - If revenue is recurring and not concentrated, 1x is typically cheap.

### “Looks undervalued but verify denominator / data”
- **Blupry — 1.19x revenue** (Ask $105 / Rev $88)  
  - This is micro-scale; transaction costs/time may dominate. But purely on multiple, it’s cheap.

### Acquire.com “best value” list caveat
Your Acquire “best value” list includes items like:
- “AI Voice NFT” **0.01x revenue** (Ask $10k / Rev $800k)

These are so extreme that they likely reflect:
- distressed sale, missing liabilities, revenue that’s not collectible/sustainable, or listing/data issues. Treat as **requires deep diligence** rather than “obvious arbitrage.”

---

## 5) Overvalued warnings (concerning valuation multiples)

### TrustMRR: extreme revenue-multiple outliers
Your “highest multiples” list is dominated by near-zero revenue businesses with huge asks:

- **ChatFaster.app — 5,000,208.35x** (as listed)
- **MacGlow — 1,176,484.32x** (as listed)
- **Hypello — 1,176,472.04x** (as listed)
- **Ainfographic.com — 45,460.85x** (as listed)
- **Promptzone — 33,335.00x** (as listed)

Even if some of these are parsing artifacts, the underlying reality is consistent: **ask is being set independently of current revenue**. That’s a valuation risk unless a strategic buyer has a very specific synergy thesis.

### Acquire.com: profit-multiple red flags
- **CFD Trading Platform (Acquire id:27): 166.7x profit**
  - Ask $1M / Profit $6k = **166.7x profit** (listed)
  - That usually means one of:
    - profit is artificially depressed by reinvestment (then show normalized EBITDA)
    - profit is unstable / regulatory risk
    - listing priced on revenue story, not earnings
  - For many buyers, this is a **walk-away** multiple unless there’s clear, provable near-term profit expansion.

Also note businesses at **20x+ profit** (e.g., credit-building app at 23.1x profit) can be legitimate, but they require:
- proven retention/LTV
- compliant/regulatory moat
- scalable acquisition with predictable CAC

---

## 6) Valuation drivers (what correlates with higher valuations?)

Across your datasets, higher valuation multiples correlate most with:

1. **Recurring revenue quality & retention**
   - SaaS with low churn > one-off sales/ad revenue.
   - Example: **Interactive Video SaaS (4.8x revenue)** is plausibly supported by subscription MRR ($48k MRR mentioned).

2. **Profitability and margin stability**
   - On Acquire, strong profit can still sell at modest multiples if risk is high (agency), but stable profit supports financing and higher closes.

3. **Growth rate (but only when credible and on meaningful base)**
   - TrustMRR shows many high growth % numbers on tiny revenue bases (e.g., Hypello). Those tend to inflate multiples without de-risking the business.

4. **Defensibility / moat**
   - Enterprise customers, compliance licenses, proprietary datasets, network effects.
   - Example: **Rezi** (TrustMRR) has enterprise adoption (“300 organizations”)—that kind of distribution can justify premium pricing even at **~9.0x revenue**.

5. **Distribution strength**
   - Organic rankings, app store dominance, SEO moats, strong brand.
   - Example: **QR Code Reader app**: massive downloads + retention allows significant profit ($7.5M) and a still-reasonable **4x profit**.

6. **Operational simplicity / low owner involvement**
   - “Owner works 3–5 hours/week” can support higher multiple if verified (reduces key-person risk).
   - Example: Interactive Video SaaS explicitly claims low owner hours and one employee.

7. **Regulatory/platform risk discounts**
   - Fintech/credit, crypto, marketplace policy dependence, paid-ads dependence → lower multiples unless the moat is strong.
   - Example: **CFD trading** is typically high regulatory and trust-risk; a 166.7x profit multiple is especially hard to justify without a clear normalization story.

---

### If you want this to be even more rigorous (next step)
If you can share the underlying per-listing table (category, revenue, profit, ask, growth, business model), I can compute:
- multiples by category (median/percentiles),
- regression/feature importance for drivers (growth, margin, country, age),
- outlier detection to separate “data errors” vs genuine extremes.

## Business Quality Assessment

## Platform 1: TrustMRR (535 listings)

### 1) Revenue quality
**What the metrics say**
- **TTM revenue range:** $0 – $7.92M  
- **Mean vs median:** mean **$70.5K** vs median **$478** → extremely right‑skewed.
- This implies **a long tail of near-zero revenue projects** plus a small handful of meaningful businesses.

**MRR/ARR pattern inference**
- The dataset looks **closer to “indie projects / micro-SaaS / side projects”** than established businesses:
  - Median revenue ($478 TTM) suggests many listings are **pre-revenue or effectively pre‑traction**.
- **Revenue concentration risk is high**: “Top 10 by revenue” contains businesses doing hundreds of thousands to millions, but they’re clearly outliers compared to the typical listing.

**Pricing vs reality**
- **Asking price median $100K** while median revenue is ~$478 TTM. Even allowing for missing/incorrect asks, this suggests a lot of **aspirational pricing** or **asset-sales priced like venture options** rather than cash-flow deals.

**Multiples (where available)**
- Multiples show **extreme dispersion** (0.2x to 416x; and your “highest multiples” examples are orders of magnitude bigger, implying many revenue figures are tiny).
- **Median multiple 3.6x** sounds reasonable on paper, but the presence of massive-multiple outliers plus very low revenues means many “multiples” are **not meaningful valuation anchors**.

---

### 2) Profitability analysis
- **No profit data available**, which materially reduces buyer ability to underwrite quality.
- Given typical profiles (very low revenue, early products, solo builders), many are likely:
  - **Unprofitable**, or
  - **“Profitable” only because there are no salaries counted** (owner-operator economics).
- Net: profitability quality is **opaque** and likely **weak-to-mixed**.

---

### 3) Growth trajectories
- In the sample, growth rates are often shown (e.g., 10–300%+), but on tiny bases (e.g., $17 revenue).
- This is a common early-stage artifact: **high percentage growth with low absolute dollars**.
- Without platform-wide growth distribution, the safer conclusion from median revenue is:
  - Many are **too early for growth to be predictive**
  - Growth metrics are **noisy** and susceptible to one-time spikes.

---

### 4) Customer health (churn, counts, ARPU)
- TrustMRR summary provides **no churn, customer counts, or ARPU fields**.
- Given median revenue is extremely low, customer health risk is typically:
  - **Few customers** (high concentration: top 1–5 customers matter)
  - **High churn vulnerability** (product not yet “sticky”)
  - **ARPU unknown**; often low-ticket B2C or micro-B2B.

---

### 5) Team & operations
- Not summarized, but the sample repeatedly implies **solo/very small teams** and “<10 hours/week” operations.
- Operational complexity is often low (good), but “bus factor” is high:
  - Founder-built systems
  - Thin documentation
  - Customer support and marketing often underdeveloped

---

### 6) Technical quality
- No platform-level tech stack trends provided for TrustMRR.
- Category skew is heavy to **AI (158/535)** and dev tools/content tools—these often:
  - Depend on **third-party APIs (LLM costs, policy risk)**
  - Are relatively quick to build → more clones → weaker defensibility
- Maintenance burden risk: unknown, but likely mixed; many projects are new and simple, but may be **fragile** (auth/billing/infra/observability immature).

---

### TrustMRR overall listing quality grade: **D**
**Justification**
- The **median business is essentially pre‑traction** (median TTM revenue ~$478).
- **Profitability is not available**, making underwriting difficult.
- **Revenue and multiple outliers** indicate a marketplace with a few real businesses and a large volume of “projects for sale”.
- Good for: buyers seeking **cheap optionality / acqui-hire / assets / small experiments**.
- Weak for: buyers seeking **repeatable, underwritable cash-flow businesses**.

---

---

## Platform 2: Acquire.com (618 listings)

### 1) Revenue quality
**What the metrics say**
- **TTM revenue range:** $15K – $20.20M (note: no $0s in the provided summary)
- **Mean vs median:** mean **$735.7K** vs median **$153K** → still skewed, but far healthier than TrustMRR.
- This indicates a marketplace where the “typical” listing has **meaningful revenue**.

**Revenue concentration risk**
- Still present (big outliers), but the **median being $153K** suggests many listings have:
  - Established acquisition channels
  - Ongoing demand
  - More stable revenue histories than “launch this week” projects

**Asking prices**
- Median ask **$229.1K** vs median revenue **$153K** implies many deals could price at ~1–3x revenue *if margins are decent*, or at profit multiples when profit is strong.

---

### 2) Profitability analysis
- Profit data exists: **range $2K – $7.50M**, median **$63K**, mean **$211K**.
- Because profit is present in the majority of listings, you can infer:
  - A significant share are at least **nominally profitable** (profit > 0), though we can’t compute the exact percent from the summary alone.

**Margin patterns (approximate from medians)**
- Median profit **$63K** on median revenue **$153K** ⇒ ~**41%** implied margin at the median (very healthy).
- Mean profit **$211K** on mean revenue **$735.7K** ⇒ ~**29%** implied margin.
- This aligns with a mix of:
  - High-margin SaaS/content/software
  - Lower-margin ecommerce and agencies (which also appear heavily in category distribution)

Net: profitability visibility and typical margins are **good**.

---

### 3) Growth trajectories
- Acquire.com summary shows a *lot* of listings stating growth opportunities (marketing/SEO/etc.), but that’s not the same as actual growth.
- In the sample listings, you do get “customers stable/downwards” labels, which is valuable:
  - There are clearly both growing and declining assets.
- Expectation: a meaningful subset are flat/declining but profitable (classic acquisition targets), plus a subset with real growth.

Net: **mixed but measurable**, and better instrumented than TrustMRR.

---

### 4) Customer health (churn, customer counts, ARPU)
Acquire has partial indicators:
- Some listings include **customer stability bands** (“10%+ Stable”, “0–1% Downwards”, etc.). While not standardized churn, it’s at least a health signal.
- Some include **MAU/downloads** (e.g., mobile apps) and customer counts (e.g., “350+ teams”).
- Because categories include **ecommerce (87)** and **agencies (78)**:
  - Ecommerce: customer concentration usually lower but CAC/paid traffic risk higher
  - Agencies: concentration risk often higher (few large clients), but high margins possible if productized

ARPU is not consistently computable from the summary, but the presence of profit and revenue enables much better unit-economics diligence than TrustMRR.

Net: **moderate-to-good customer health transparency**, varying by category.

---

### 5) Team & operations
- Team size is present in samples (Just me, 2–20, 21–100, 101–250).
- Acquire supports listings that are:
  - Solo/lean (common in SaaS, content, small apps)
  - Larger operational businesses (ecommerce brands, logistics platforms)
- This means operational complexity varies widely, but you can **screen explicitly** for your capacity.

Net: **better operational disclosure** and more “real companies”.

---

### 6) Technical quality
**Tech stack trends**
- Common stacks: **AWS, Shopify, React, Firebase, PHP, WordPress, Python, Laravel**
- Interpretation:
  - A lot of **modern-enough** web stacks (React, Firebase, AWS).
  - Also plenty of **legacy-but-serviceable** stacks (PHP/WordPress), which can be fine if economics are strong.
  - Shopify presence reflects ecommerce and Shopify apps (often stable ecosystems but platform risk).

Maintenance burden indicators
- Firebase can mean speed + low ops, but risk of:
  - tight coupling
  - scaling/permission complexity
- WordPress/PHP: faster hiring pool, but plugin/security/tech-debt risk depending on build quality.

Net: **generally acceptable-to-strong**, with variance by listing.

---

### Acquire.com overall listing quality grade: **B**
**Justification**
- **Median revenue and profit are real** (not near-zero).
- **Profitability is visible**, enabling underwriting.
- Better disclosure of **assets, competitors, growth opportunities**, and sometimes customer stability.
- Still has issues:
  - Category mix includes ecommerce/agencies where quality varies dramatically.
  - “Growth opportunities” fields are often boilerplate.
  - Some listings show extreme multiples or strange pricing (as in any marketplace).

---

## Summary comparison (why the grades differ)
- **TrustMRR = D:** dominated by extremely low revenue listings; missing profit data; high noise in multiples; looks more like a project marketplace with a few standout businesses.
- **Acquire.com = B:** far higher typical revenue/profit; better diligence fields; more underwritable cash-flow opportunities across multiple business models.

If you want, I can propose **screening thresholds** (e.g., minimum profit, maximum revenue concentration, stack preferences) and produce a “buyable subset estimate” for each platform based on those criteria.

## Growth Opportunities & Value Creation

## 1) Common growth levers sellers highlight most (and how realistic they are)

### Acquire.com: sellers heavily over-index on “marketing fixes”
From the aggregate you provided, the most-mentioned levers are:

1) **Increase digital marketing (452 listings)**  
2) **Expand to new markets (401)**  
3) **Social media marketing (396)**  
4) **Increase content marketing (389)**  
5) **Focus on SEO (324)**  
6) **Improve conversion rates (310)**  
7) **New product features (279)**  
8) **Hire a sales team (242)**  
9) **Increase pricing (232)**

**Realism assessment**
- **“Increase digital marketing / social / content / SEO”**: *Sometimes real, often generic.* These are plausible only when unit economics and attribution are demonstrably workable. For businesses already reliant on paid acquisition, the lever is not “spend more,” it’s “unlock a channel with positive CAC:LTV.”  
  - Example where it’s believable: **QR Code Reader – Market-Leading iOS App** (Acquire #2). They explicitly describe a functioning acquisition machine (Apple Search Ads + strong ASO) and monetization levers (ads + subs). Here, “expand to new markets / new features / pricing” is realistic because distribution already works.
  - Example where it’s more hand-wavy: many eCommerce listings that simply say “social media marketing” without showing creative velocity, CAC, contribution margin, or inventory constraints.

- **“Improve conversion rates”**: *Often real and measurable.* This is one of the few levers that can work even without changing the channel mix—especially for Shopify apps/eCommerce where funnel instrumentation is straightforward.

- **“Hire a sales team”**: *Real only if ICP, ACV, and sales motion are already proven.* Otherwise it’s a costly experiment.  
  - Example where it might work: **Last-Mile logistics Platform for DTC in LATAM** (Acquire #1) with enterprise/logistics motion and meaningful revenue/profit—sales capacity is a real scaling constraint.
  - Example where it’s usually not right: very low-ARPA micro-SaaS tools (you’d want self-serve + partners before a sales team).

- **“Increase pricing”**: *Real if paired with packaging + positioning.* Most sellers mention it but rarely include price elasticity evidence (cohorts, churn response). Still, it’s often one of the fastest value-creation moves for subscription products.

### TrustMRR: growth levers are less structured, valuations are noisier
TrustMRR has a very low median revenue (median ~$478 TTM) and a long tail of tiny projects. Sellers often imply growth via “huge TAM” narratives more than operational plans.
- Example: **Anonymous Startup** (TrustMRR #1) claiming “only one in its industry,” “$0 marketing,” “entire TAM can be realized,” but priced at ~**46x** revenue. The lever implied is “start marketing / scale,” but the multiple assumes execution is trivial—rarely realistic.
- Counter-example: **Interactive Video SaaS** (TrustMRR #5) gives operational detail (rebuilt product, $48k MRR, low tech debt, one employee). Here, standard SaaS levers (pricing, sales capacity, partnerships) are much more credible.

---

## 2) Underexploited opportunities sellers are NOT mentioning (but likely exist)

These show up repeatedly across the profiles, even when not stated explicitly:

### A) Monetization + packaging (especially for high-usage consumer apps)
Sellers often say “increase pricing” but don’t mention:
- **tiering/packaging (good/better/best)**  
- **annual plans default**, prepaid incentives  
- **bundles**, family/team plans  
- **usage-based add-ons**

Where it’s clearly available:
- **QR Code Reader iOS App** (Acquire #2): huge MAU base + existing subs + ads. Underexploited: regional price localization, winback flows, paywall experimentation, ad waterfall optimization, subscription bundles.
- **Rezi** (TrustMRR #2): has both B2C and Enterprise. Underexploited: packaging around job-seeker outcomes (ATS scoring, coaching, interview pipelines), and enterprise expansion (seat-based, HR integrations).

### B) Lifecycle + retention work (CRM is absent from most seller narratives)
Most sellers talk acquisition, not retention:
- onboarding, activation, habit loops  
- churn reduction and win-back  
- email/push automation  
- cohort-based paywall tuning (apps)

Where it’s clearly available:
- **Interactive Video SaaS** (TrustMRR #5): for education/training/marketing, expansion revenue can come from templates, team seats, and usage-based hosting—retention is the core value driver.
- **Event photo-sharing SaaS (7000+ US customers)** (Acquire #29): even though they mention “new features/content marketing,” the big hidden lever is lifecycle: repeat events, referrals (weddings → friends), and B2B partnerships (venues/photographers).

### C) Partnerships / channel deals (rarely mentioned explicitly)
Common missing lever:
- integrations marketplaces (Shopify, Slack, Linear, HubSpot, Notion, Zapier)
- affiliate/reseller deals
- vertical partnerships

Where it’s obvious:
- **Integration platform extending Linear** (Acquire #28): distribution via Linear ecosystem, agencies, and implementation partners is the natural wedge.
- **Shopify bundle app** (Acquire #10): Shopify App Store ranking, agency partners, “built-for-Shopify” co-marketing, and bundling with complementary apps are key levers (often bigger than generic paid ads).

### D) Operational optimization (especially in eCommerce and agencies)
Many listings pitch “scale marketing,” but not:
- SKU rationalization, contribution-margin gating
- supply chain terms, payment terms, logistics
- service delivery standardization (agencies/productized services)

Where it’s obvious:
- **Running goods retailer** (Acquire #9): conversion and new markets are mentioned, but margin expansion via supplier terms, private label, and channel mix is typically a major value driver.
- **Productized design subscription service** (Acquire #25): already high margin; underexploited lever is process automation + upsells (motion, webflow/dev add-ons) and enterprise packaging.

---

## 3) Expansion patterns (geo, product, channels)

### Geographic expansion
- **Apps with strong ASO/paid UA** expand internationally well:
  - **QR Code Reader** (Acquire #2): multi-format utility apps translate well; pricing localization and localized ASO are classic growth paths.
- **B2B SaaS with clear vertical** expands by language + compliance:
  - **Rezi** (TrustMRR #2): resume formats and hiring workflows vary by country; expansion requires localization + templates + partnerships with universities/career centers.
  - **Editee.com** (TrustMRR #3): #1 in Czech Republic; expansion path is language packs + localized marketing claims + agency partnerships.

### Product expansion
- Many businesses can grow faster via **adjacent SKUs/features** than new channels:
  - **Interactive Video SaaS** (TrustMRR #5): expand from “interactive video” into LMS-lite, assessments, certifications, SCORM/xAPI packaging, or team collaboration.
  - **VPN / cybersecurity suite** (Acquire #6): upsell additional protection modules (password manager, breach monitoring tiers), and introduce B2B plans.

### Channel expansion
Common channel “next steps” that aren’t always stated:
- **marketplace channels**: Shopify App Store, Apple Search Ads/ASO, Chrome Web Store
- **B2B partner channels**: agencies, consultants, SIs
- **affiliate programs** (especially for consumer subscription / utilities)

Where it’s most obvious:
- **LinkedIn Outreach SaaS + Managed Service** (Acquire #24): channel expansion via advisor/coach ecosystems, CRM agencies, and white-label partnerships.
- **Linear integration portals** (Acquire #28): channel via agencies already using Linear; co-selling with Linear-focused consultancies.

---

## 4) Quick wins (low-hanging fruit for a new owner)

### TrustMRR quick wins (often “cleanup + basic growth hygiene”)
Because many are tiny, quick wins tend to be:
- fix pricing, add annual plan
- install analytics + attribution
- improve landing page + onboarding
- add 1–2 distribution channels

Specific examples from your sample:
- **GetMany.com** (TrustMRR #10, 3.7x multiple, $414k revenue): likely quick wins in sales execution—tighten ICP (Upwork agencies), add case studies, partner with agency communities, improve conversion + churn.
- **LegesGPT** (TrustMRR #29, 5.1x multiple, $18k revenue, 65% growth): quick win is packaging + trust (disclaimers, jurisdictions, templates) and distribution via founder/legal communities; likely underpriced relative to growth if retention is decent.
- **Memori-App.com** (TrustMRR #24, 0.3x multiple, $2.4k revenue): extremely low multiple suggests listing inefficiency. Quick wins: tighten offer (gift flows), seasonal campaigns, partnerships with print/photobook vendors.

### Acquire.com quick wins (more “professionalize and scale what’s working”)
- **Simple time tracking software** (Acquire #12): they already changed pricing upward (old vs new model). Quick win: migrate more users to the new pricing, improve activation, and push annual plans.
- **Integration platform extending Linear** (Acquire #28, $18k rev / $13k profit): quick win: ship 1–2 killer integrations, publish templates, and ride Linear community/agency distribution (low CAC).
- **Event photo-sharing platform** (Acquire #29, $190k rev / $165k profit): quick win: referral loops (host rewards), venue/photographer affiliate program, and SEO for “wedding photo QR upload” type queries.

A special note: several Acquire “best value” listings show extreme multiples (e.g., 0.01x revenue). Those often indicate **data quality issues, one-time revenue, or high risk** rather than true arbitrage—treat as diligence-heavy, not “quick win.”

---

## 5) Synergy opportunities (what a serial acquirer can combine)

### A) “Creator/Content tooling” roll-up
Combine tools that serve the same buyer (creators/marketers) into a suite:
- **Based Labs AI** (TrustMRR #7: AI video tools + community)
- **Editee.com** (TrustMRR #3: AI marketing content generation)
- **Transcription & content repurposing tool** (Acquire #17)

Synergies:
- shared audience + bundled plans
- unified credit system for AI usage
- cross-sell: transcript → posts → thumbnails → video edits

### B) “Job-seeker / career outcomes” platform
- **Rezi** (TrustMRR #2) + smaller job-search AI utilities like **CVora** (TrustMRR #16) or **Interview Lab** (TrustMRR #15)

Synergies:
- end-to-end funnel: resume → ATS optimization → interview coaching → job tracking
- stronger LTV, easier paid acquisition, and enterprise upsell (universities/career services)

### C) “Agency enablement” bundle
For buyers who own agencies or sell to agencies:
- **GetMany.com** (TrustMRR #10: Upwork lead gen automation for agencies)
- **LinkedIn Outreach SaaS + Managed Service** (Acquire #24)
- Potentially **Linear client portal integration** (Acquire #28) for delivery transparency

Synergies:
- combine acquisition (Upwork + LinkedIn) + client servicing/reporting
- shared playbooks, shared ops staff, and a cleaner “agency growth OS” positioning

### D) Shopify ecosystem consolidation
- **Shopify bundle app** (Acquire #10) + other Shopify apps (not listed in your samples, but your category data shows Shopify App startups exist)

Synergies:
- shared app store optimization know-how
- shared support team and billing
- bundled “conversion toolkit” with higher ARPA and lower churn

### E) Mobile utility app portfolio
- **QR Code Reader iOS App** (Acquire #2) plus other utility apps (scanner/VPN/security adjacent like **VPN/cybersecurity suite** (Acquire #6) if product/brand fit is handled carefully)

Synergies:
- shared UA team (Apple Search Ads), ASO experimentation framework
- shared subscription infrastructure (paywalls, pricing tests, winbacks)

---

### If you want, I can turn this into an “acquirer’s playbook”
If you tell me your target acquisition size (e.g., <$100k, $100k–$1M, $1M+), preferred model (SaaS vs apps vs eCom), and whether you’re a portfolio buyer, I’ll rank the top 10 most actionable opportunities and the best bundle/roll-up clusters from the startups you provided.

## Risk Analysis & Red Flags

## 1) Seller Motivation Analysis (what it signals, what’s benign vs concerning)

### Benign / normal motivations (usually *not* a red flag, but still verify)
- **“Lifestyle change / focus on new venture”** (e.g., Acquire #20 “Lifestyle and career changes.”)  
  Often fine if: the business runs without the founder, documentation exists, and performance is stable.
- **“Owner seeks new challenges / reduce risk exposure”** (e.g., Acquire #9 running goods retailer)  
  Common for ecom operators who want liquidity and less inventory/cashflow risk.

### Concerning motivations (need sharper scrutiny)
- **“Well-funded competitors outbidding us on acquisition”** (Acquire #6 VPN/cybersecurity).  
  This is a *strategic headwind*: the seller is telling you CAC inflation is squeezing growth. If paid acquisition is the engine, a buyer may inherit a deteriorating unit economics problem.
- **“Don’t have a marketer / BD person to exploit growth opportunities”** (Acquire #18 AI Voice NFT).  
  Sometimes true; often it masks that “growth opportunities” aren’t working or are too expensive. Also implies the business may be *marketing-dependent* and the seller couldn’t make it work.
- **“Stealth / anonymous / only one in industry / entire TAM can be realized”** (TrustMRR #1).  
  This reads like promotional positioning without hard proof (TAM capture claims, “only one”). Treat as high narrative risk: validate defensibility, market size, and why marketing has been “$0” (sometimes because paid doesn’t work).
- **YC acceptance / founders leaving** (Acquire #23).  
  Not automatically bad, but it’s a *continuity risk*—founders likely won’t be around long. You need a tight transition plan and strong process documentation.

### “Motivation” inferred from pricing behavior (very important here)
- On **TrustMRR**, you have extreme valuation outliers driven by tiny revenue (e.g., “Hypello” $85 revenue vs very high ask; “MacGlow” $17 revenue vs huge ask; and your “Highest Multiples” list shows absurd multiples like 5,000,208x).  
  That pattern often signals: seller is fishing, doesn’t know how to value, or the listing is not a serious sell. Not fraud by itself—but it’s a time-waster risk and often correlates with weak data quality.

---

## 2) Financial Red Flags (what shows up in your data + examples)

### A) Multiples disconnected from revenue reality (TrustMRR)
- TrustMRR multiples range includes extreme values; your “Highest Multiples” list includes **near-zero revenue with massive asks** (e.g., Hypello; MacGlow; and the “ChatFaster.app $10M ask on $2 revenue”-type cases).
- **Interpretation:** either the “revenue” is wrong (tracking error), the “ask” is wrong, or seller is anchoring to fantasy.  
- **Buyer risk:** you may not be negotiating on fundamentals; due diligence must first establish *what the revenue actually is* and whether it’s recurring, net of refunds/chargebacks.

### B) “Revenue exists” but profit is unknown (TrustMRR)
- TrustMRR has **no profit data** across the dataset. That’s a red flag at the marketplace level: you can’t tell if revenue is actually worth anything after infra/API/support costs.
- For AI products especially, revenue can be low-quality if:
  - heavy discounting / lifetime deals,
  - high refunds,
  - high inference costs that scale with usage.

### C) Churn / stability signals (Acquire.com fields)
- Acquire provides “customers stability” signals like **“10%+ Downwards”** (Acquire #24 LinkedIn Outreach SaaS + managed service).  
  That’s a clear retention warning: you may be buying a leaky bucket that requires constant selling to stand still.

### D) Unprofitable or low-profit at scale
- Acquire #27 “CFD Trading Platform — $1M revenue, $6k profit” at **166.7x profit**.  
  That’s not “profitable”; it’s effectively break-even and could flip negative with modest increases in compliance, support, hosting, fraud, or chargebacks. Profit multiple looks insane because profit is too thin.
- Many ecom listings show large revenue with modest profit (common), but risk increases if the model depends on ads or volatile supply costs.

### E) Suspicious “best value” (Acquire)
- Your “Top 10 Best Value (Lowest Multiples)” on Acquire includes **implausibly low ask vs revenue/profit** (e.g., $10k ask on $800k revenue / $400k profit NFT project).  
  Sometimes it’s distressed, sometimes data is wrong, sometimes there are legal/ownership issues. Treat as “assume missing liability until proven otherwise.”

---

## 3) Operational Risks (key person, tech debt, team, platform dependence)

### A) Key-person dependency (very common in both markets)
- Many listings are “Just me” or small teams (e.g., Acquire #12, #13, #16, #21, #27, #29).  
  **Risk:** undocumented processes, fragile ops, slow support, and a steep handover curve.
- TrustMRR listings also often look like small indie projects; combine that with missing profit data and you have high execution risk post-close.

**Mitigation:** require transition support + documentation deliverables + an earnout tied to successful handover.

### B) Technical debt & rebuild risk
- Some listings explicitly mention rebuilds (TrustMRR #5 “editor rebuilt from the ground up in 2025”).  
  That can be good (fresh code) or bad (regressions, missing edge-case functionality, new bugs, incomplete monitoring).
- Others provide no stack or no codebase clarity; on Acquire, “custom platform” claims (e.g., VPN business says proprietary platform).  
  **Risk:** “custom” can mean clean engineering—or unmaintainable legacy with no tests and tribal knowledge.

**Signals to watch:**
- no CI/CD, no automated tests, no error monitoring, no infra-as-code,
- lots of production “hot fixes,”
- critical dependencies tied to founder accounts (Apple/Google dev accounts, Stripe, AWS root, domain registrar).

### C) Platform / policy dependency
- **Mobile apps** (Acquire #2 QR Code Reader) depend on App Store policy, ad network CPMs, and Apple Search Ads efficiency.
- **Instagram automation** (TrustMRR Hypello) faces chronic enforcement risk (Meta API/policy changes, account bans).
- **LinkedIn outreach** (Acquire #24) faces Terms-of-Service enforcement risk and deliverability/sequence degradation.
- **Shopify apps** (Acquire #10) depend on Shopify ecosystem rules, app store ranking, review health.

### D) Compliance-heavy operations (high hidden cost)
- **Fintech/credit** (Acquire #23 FCA-authorised credit product): compliance, complaints handling, audits, regulatory reporting—huge key-person + legal risk.
- **Trading platform (CFD)** (Acquire #27): regulatory exposure, KYC/AML, chargebacks, fraud, jurisdictional licensing.

---

## 4) Market Risks (categories with headwinds + competitive pressure)

### A) AI “wrapper” saturation (TrustMRR skew to AI: 158/535)
- Many AI tools are easy to replicate, hard to defend, and face:
  - model commoditization,
  - distribution advantages shifting to incumbents,
  - rising ad competition.
- High multiples for small AI revenue is especially risky if differentiation is thin.

### B) High-competition, high-CAC categories
- **VPN/cybersecurity** (Acquire #6): brutally competitive, expensive keywords, heavy affiliate competition. Seller explicitly notes this.
- **Resume builders** (TrustMRR Rezi): large market but crowded; defensibility comes from brand + SEO + enterprise distribution. If traffic sources are concentrated, risk rises.

### C) Automation / engagement tools in social platforms
- Instagram automation (TrustMRR Hypello) and outreach tooling (Acquire #24) are exposed to:
  - enforcement, API restrictions, account bans,
  - reputation risk (spam classification),
  - sudden performance drops.

### D) E-commerce volatility
- Inventory, returns, ad platform volatility, supplier risk, and seasonality are core risks.  
  Some high revenue ecom deals can still be fragile if margins depend on a single channel (Meta ads / TikTok) or a single hero product.

---

## 5) Due Diligence Priorities (what to investigate *first* to avoid landmines)

### Priority 1 — Revenue quality and *proof*
- Stripe/Shopify/App Store/Ad network primary statements (not screenshots).
- Cohort retention, refunds/chargebacks, disputes, couponing.
- Revenue concentration: top customers, top channels, top geos.

### Priority 2 — Unit economics and scaling reality
- Gross margin after COGS (including AI inference, API calls, hosting, contractor costs).
- CAC by channel and payback; what happens when you increase spend?
- For “ads + subscriptions” mobile apps: ARPDAU, ad fill rate, CPM sensitivity.

### Priority 3 — Platform/policy compliance
- For automation/outreach: explicit ToS risk assessment, historical bans/warnings, account health.
- For fintech/trading: licenses, audits, legal opinions, KYC/AML program, complaints log, regulator correspondence.

### Priority 4 — Transferability (can you actually take control)
- Domain/email, app store accounts, ad accounts, analytics, cloud, repos, DNS, vendor contracts.
- Any non-transferable vendor relationships (payment processors, affiliate accounts).
- Employee/contractor agreements and IP assignment.

### Priority 5 — Codebase + operational resilience
- Bus factor, documentation, onboarding runbooks.
- Security posture (secrets management, access logs), incident history.
- For “rebuilt in 2025” products: regression tests and parity checklist vs old version.

---

## 6) Deal Structure Recommendations (how to protect buyers)

### Use earnouts when…
- **Revenue is small or recently spiked** (common on TrustMRR AI/B2C tools).  
  Structure: upfront + earnout based on *net revenue* or *gross profit* (not vanity metrics).
- **Founder-driven distribution** (SEO content they write, partnerships they run, paid ads they manage).  
  Earnout tied to retention of traffic/rankings or maintaining CAC thresholds.

### Use seller financing when…
- Cashflows are stable but buyer wants downside protection (common in ecom or agencies).  
  Seller note forces seller to stand behind the quality of earnings; include clawbacks for misrepresentation.

### Use holdbacks / escrow when…
- There’s meaningful risk of post-close adjustments: refunds, disputes, chargebacks, or pending platform enforcement.
- Any uncertainty on ownership/IP or contractor IP assignments.

### Use “performance-based price adjustment” when…
- Profit is thin or unclear (TrustMRR generally).  
  Price off *verified SDE/EBITDA* after normalizing owner add-backs, and adjust after 60–90 days of verified operation.

### Require transition services when…
- “Just me” operators, stealth listings, regulated businesses, or custom infra.
- Include specific deliverables: documentation, account transfer checklist, introductions to contractors/suppliers, and a minimum support schedule.

### Avoid (or heavily haircut) deals when…
- Multiples are extreme with tiny revenue and no credible proof (TrustMRR outliers like Hypello/MacGlow-type patterns).
- The seller explicitly states structural CAC disadvantage (VPN case) unless you’re a strategic buyer with distribution advantages.

---

### Cross-market pattern to be blunt about
- **TrustMRR dataset shows a long tail of ultra-low revenue projects with sometimes nonsensical asks/multiples and missing profit data.** Buyer risk is primarily *data quality + economic viability*. You need strict verification and hard gating criteria.
- **Acquire.com listings generally have better financial fields (profit, stability), but you still see “too good to be true” low multiples and regulated/platform-dependent businesses where liabilities can dwarf purchase price.**

If you tell me your target budget, preferred category (AI/SaaS/ecom/mobile), and whether you want “hands-off” vs “operator-led,” I can translate this into a diligence checklist + recommended deal template (earnout %, holdback %, and key reps/warranties) tailored to your buying profile.

## Competitive Landscape

## 1) Common competitors (who shows up most) & what it signals

### Acquire.com (explicit “Competitors Mentioned” rollup)
Most-mentioned competitor names in your metrics snapshot:
- **Jasper.ai (4)** and **copy.ai (3)** → AI copy/content tooling cluster.
- **Quizlet (3), Udemy (3)** → education/learning content platforms.
- **Webflow (3), Framer (3)** → no-code/design-to-site builders.

**What this tells us**
- The most repeatedly cited competitors are **category-defining platforms** (Jasper/Copy.ai, Quizlet/Udemy, Webflow/Framer), not long-tail niche tools. Sellers commonly benchmark against *the brand buyers already know*.
- These mentions indicate where buyers should expect **mature distribution channels + strong incumbents** (e.g., Webflow/Framer ecosystems; AI copy tools with heavy paid acquisition).
- It also suggests a **lot of listings are “feature-level substitutes”** to platform incumbents, rather than competing with a narrowly defined peer set.

### Acquire.com sample startups (additional competitor lists)
Across the sample set, competitors are usually:
- **Large category leaders**: NordVPN, ExpressVPN, Surfshark; Anker/Belkin; StubHub/Viagogo/SeatGeek; Descript.
- **Adjacent point solutions**: Podsqueeze, Castmagic; BOGO upsell apps; ticket resale alternatives; other QR scanners.

**Signal**
- In higher-revenue categories (VPN, ticket marketplaces, consumer apps), competitive sets look like **winner-take-most brands**.
- In Shopify apps / creator tools, competitive sets are **crowded with near-substitutes**.

### TrustMRR
Your TrustMRR section doesn’t include a filled “Competitors Mentioned” rollup (and the sample objects mostly don’t list explicit competitors). That itself is informative: many micro/SaaS listings there appear to be **light on formal competitive analysis** or simply don’t disclose it.

---

## 2) Market concentration: fragmented vs consolidated

A useful way to read this dataset is by *category archetype*:

### More consolidated / platform-dominated markets
- **VPN / consumer cybersecurity** (NordVPN, ExpressVPN, Surfshark): concentrated distribution (affiliates, paid search), brand trust, and scale economics → tends to consolidate.
- **Ticket marketplaces** (StubHub/Viagogo/SeatGeek): strong liquidity/network effects and trust mechanisms → tends toward oligopoly.
- **Website builders** (Webflow/Framer): strong platform/network effects (templates, ecosystem, mindshare) → consolidated.
- **General AI copy tools** (Jasper/copy.ai): not necessarily “consolidated” in number of tools, but **concentrated in mindshare and distribution**—the leaders absorb demand via marketing budgets and partnerships.

### More fragmented markets
- **Shopify apps**: huge long-tail, many point solutions. Even when a few leaders exist, niches remain fragmented by vertical and feature set.
- **Agencies/productized services**: typically fragmented; differentiation via positioning, specialization, and operations more than tech.
- **Small B2B workflow tools**: fragmented unless they become a standard inside a platform ecosystem.

**Overall read:** the listing universe is **mostly fragmented**, but it sits adjacent to a smaller number of **consolidated “gravity wells”** (platforms and brands) that shape buyer expectations and CAC.

---

## 3) Competitive positioning patterns (how sellers claim they win)

From the sample descriptions + competitor framing, common positioning themes:

1. **“Category-leading / best-in-class” claim**
   - Example: Rezi (“best resume builder”).
   - Typical when product has strong brand/usage and wants to justify higher multiple.

2. **Operational leverage / low-effort business**
   - “Owner works X hours/week”, “one employee”, “fully automated”.
   - Positioning is against alternatives that require more services/support.

3. **Unique mechanism / feature wedge**
   - Ticket marketplace: “Guaranteed Ticket system” (trust/escrow mechanic).
   - QR scanner: breadth of formats, retention, Apple Search Ads competence.
   - Logistics: “AI-optimized routes + embedded fintech”.

4. **Vertical/niche focus**
   - “Built for SMEs and contractors”, “for agencies using Linear”, “for creators”.
   - Competes by being *more specific* than generalist incumbents.

5. **Distribution advantage**
   - Organic App Store presence, high ratings, influencer/affiliate engines.
   - Less common in small TrustMRR-style listings; more common in larger Acquire listings.

---

## 4) Competitive moats (defensibility indicators present in the data)

Moats that show up explicitly or implicitly:

### Strongest moats (harder to copy)
- **Network effects / liquidity**: ticket marketplace (buyers + sellers + inventory).
- **Regulatory moat**: FCA authorization (credit-building subscription app).
- **Brand + trust + reviews**: QR Code Reader (70M downloads, 663k reviews); VPN brand presence.
- **Data assets**: logistics with historical purchase database; route/operations data.
- **Enterprise adoption / contracts**: Rezi Enterprise (300+ orgs), universities/enterprise logos.

### Medium-strength moats
- **Ecosystem lock-in / integrations**: “extends Linear to external clients”.
- **Switching costs via workflow**: time tracking embedded in SMB processes.
- **Proprietary tech stack claims**: “custom platform built for security/scalability”.

### Weaker moats (common, easier to replicate)
- **Feature differentiation in crowded AI tool categories** unless paired with distribution or brand.
- **“AI-enabled” positioning** without unique data, workflow lock-in, or channel advantage.

**Moat takeaway:** the dataset shows a bimodal world:
- a minority of listings have real structural moats (regulation, network effects, app-store brand, enterprise contracts),
- many are **feature businesses** competing in crowded markets.

---

## 5) Market share implications for top-revenue startups (estimates)

Because you don’t provide TAM or category revenue totals, these are **directional position estimates** based on typical category size and the signals in the listing text (users, enterprise penetration, geography). Treat them as rough tiers, not precise shares.

### TrustMRR top revenue (from your list)

1) **Rezi — $7.92M revenue (resume builder)**
- Resume builders are a crowded global category (multiple large incumbents + templates + LinkedIn adjacency).
- With **~1M new users/year** and **300+ orgs** enterprise, Rezi likely sits as a **meaningful niche leader / top-tier independent**, but not the overall market leader.
- **Estimated position:** *Top 5–15 brand in resume builders globally*; possibly **leading among “AI-first resume builders”** depending on definition.

2) **Editee.com — $7.08M revenue (AI content creation; Czech #1 claim)**
- If the “#1 in Czech Republic” claim is accurate, it implies **high local share** in a smaller geography but still competing with global tools (Jasper/copy.ai, etc.).
- **Estimated position:** *Local leader (Czech language market), modest global presence.*

3) **Interactive Video SaaS — $1.96M revenue**
- Interactive video for training/marketing is typically fragmented (many vendors, some enterprise suites).
- **$2M** suggests a **solid SMB/MMM foothold**, not category dominance.
- **Estimated position:** *Long-tail vendor; meaningful within a sub-niche (education/training interactive video).*

4) **1Capture — $1.93M revenue**
- Without competitor context, hard to size. Revenue suggests **established product-market fit**, likely in a crowded SaaS niche.
- **Estimated position:** *Established niche player; not market leader.*

5) **Parakeet Chat — $1.44M revenue (AI)**
- “Chat”/AI assistant markets are extremely crowded and consolidated around platform players.
- **$1.4M** indicates traction but likely **small relative share** of a very large space.
- **Estimated position:** *Niche player; competes via specialization/workflow.*

6) **Plutio — $1.31M revenue (productivity/work management)**
- Productivity/work OS is consolidated at the top (Notion/Asana/Monday), but fragmented in the long tail.
- **Estimated position:** *Long-tail established tool; defensibility likely via workflow + customer base rather than category share.*

7) **Based Labs AI — $1.25M revenue (AI video tools)**
- AI video is crowded and moving fast; leaders are often distribution-heavy.
- **Estimated position:** *Emerging niche brand; small global share but could be strong in a sub-community.*

8) **Rankr — $1.12M revenue (e-commerce)**
- Ranking/reviews/SEO tooling in ecom is fragmented.
- **Estimated position:** *Niche meaningful share (depending on micro-category).*

9) **Advise.so — $838K revenue (community)**
- Community platforms are fragmented; moats typically come from audience/channel.
- **Estimated position:** *Community-led niche; share depends on segment.*

10) **RTMP.IN — $678K revenue (social media/streaming)**
- Streaming infra has both big incumbents and niche tools.
- **Estimated position:** *Small specialist; likely competes on simplicity/price.*

### Acquire.com top revenue examples (for concentration contrast)
- **Running goods retailer ($20.2M rev)**: likely tiny share of global running retail; could be meaningful regionally.
- **QR Code Reader ($10.8M rev, $7.5M profit)**: given 70M downloads + 2.9M MAU, this is plausibly a **top app in its category**, i.e., **high category share** within iOS scanning apps.
- **Ticket marketplace ($3.7M rev)**: against StubHub/Viagogo/SeatGeek, likely **small share globally**, potentially meaningful in a region or event niche.

---

## Landscape summary (what the competitor mentions paint)
- The ecosystem is **long-tail and fragmented**, but many startups are pulled into competition with a small set of **high-gravity incumbents** (Jasper/copy.ai, Webflow/Framer, Quizlet/Udemy, NordVPN/ExpressVPN/Surfshark, StubHub/Viagogo/SeatGeek).
- Sellers most often position on **niche focus, simplicity, or operational leverage**; only some have durable moats like **network effects, regulation, brand reviews, or proprietary data**.
- For buyers, the main diligence question is: **is this a “feature in a crowded market” or does it have a compounding advantage (distribution, data, contracts, ecosystem lock-in)?**

If you want, I can quantify competitor frequency more rigorously from the *full* competitor lists (not just the rollup + samples) and produce a ranked table + co-occurrence map by category.

## Platform Comparison: TrustMRR vs Acquire.com

## 1) Listing quality: which platform is higher quality (and why)?

**Acquire.com has materially higher “investment-grade” listing quality on average.**  
Evidence from your metrics:

- **Revenue floor is much higher on Acquire.com**: revenue ranges from **$15K to $20.2M** and the **median TTM revenue is $153K**. That implies most listings are operating businesses with meaningful traction.
- **TrustMRR has a very long tail of tiny/near-zero businesses**: revenue ranges **$0 to $7.92M**, but the **median TTM revenue is only $478**. That’s consistent with many micro-projects, side-projects, and very early products.
- TrustMRR also shows extreme “nonsense” valuations/multiples in the high-multiple list (e.g., **hundreds of thousands to millions of x**) which is a common symptom of low-quality pricing discipline and/or very early assets being listed at aspirational prices.

**TrustMRR still contains some high-quality outliers** (e.g., Rezi, Editee.com, Interactive Video SaaS), but the distribution suggests the typical listing is earlier, smaller, and priced less rationally.

## 2) Price ranges: how do typical prices compare?

**Asking price medians differ a lot: Acquire.com is “higher typical ticket,” TrustMRR is “lower typical ticket” but with more extreme outliers.**

- **Acquire.com**
  - Asking price range: **$4.5K – $36.0M**
  - **Median asking: $229.1K**
  - Mean asking: **$1.04M** (pulled up by larger deals)
- **TrustMRR**
  - Asking price range: **$18 – $300.00M**
  - **Median asking: $100.0K**
  - Mean asking: **$2.66M** (heavily distorted by huge outliers, including the $300M max)

**Typical deal:** Acquire.com listings skew more toward established businesses priced in the **hundreds of thousands**; TrustMRR’s typical listing is closer to **low six figures or below**, but it also includes some extremely large “headline” asks that inflate the mean.

## 3) Valuation multiples: are multiples different between platforms?

**Yes—TrustMRR’s revenue multiples are much more volatile and often less credible; Acquire.com’s shown multiples (profit-based in your sample) look more anchored to fundamentals.**

- **TrustMRR (revenue multiples available)**
  - Count: **320**
  - Range: **0.20x – 416.70x**
  - **Median: 3.60x**, Mean: **8.65x**
  - Also shows absurd outliers in the “highest multiples” table (e.g., **5000208x**), suggesting frequent mismatch between revenue and asking or bad inputs.
- **Acquire.com**
  - You don’t have marketplace-wide multiple stats, but your sample shows many **profit multiples** (e.g., **3.3x profit**, **4x profit**, **5.2x profit**, etc.).
  - The “highest multiples” list tops out around **~9.04x (revenue multiple)** in your excerpt, which is dramatically more restrained than TrustMRR’s outliers.

**Important nuance:** you’re not comparing identical multiples:
- TrustMRR is mostly **asking / revenue** (revenue multiple).
- Acquire.com often displays **asking / profit** in listings (“x profit”), which typically produces different numeric ranges.
Still, the key takeaway from the provided data is that **TrustMRR exhibits extreme dispersion and implausible highs**, while Acquire.com’s multiples in the sample appear **more standardized and sanity-checked**.

## 4) Business types: what does each platform attract?

**TrustMRR skews to micro-SaaS + AI tools and “builder economy” products; Acquire.com skews to mainstream acquisition targets (SaaS, eCommerce, agencies, mobile).**

- **TrustMRR category concentration (top categories):**
  - **AI (158)** dominates
  - Developer Tools (49), Content Creation (44), SaaS (38), Marketing (31), Productivity (24), etc.
  - This reads like: small software utilities, AI wrappers/tools, early SaaS experiments, creator tooling.
- **Acquire.com category concentration:**
  - **SaaS startup (280)** is the core
  - Ecommerce startup (87), Agency startup (78), Mobile startup (56), Shopify App (25), AI startup (19)
  - This reads like: established SaaS/eCom/agency deals, often with teams, ops, CAC channels, and financials.

**Geography differs too** (based on your country counts):
- Acquire.com is more US-heavy (**284 US** vs TrustMRR **104 US**) and generally more scaled-up.
- TrustMRR has more representation in countries like **India (56)** relative to its total size and many very new projects (several “founded Oct/Nov/Dec 2025” in the sample), reinforcing the “early/indie” vibe.

## 5) Data completeness: which platform provides better information?

**Acquire.com provides substantially better completeness and operational detail in the provided metrics.**

Evidence:
- Acquire.com has **profit data for all 618 listings** (count = 618) with a clear range and median (**$63K**), enabling true cashflow valuation.
- TrustMRR has **no profit data available** at the aggregate level.
- Acquire.com also has rich structured fields captured at scale:
  - **Tech stack trends** (AWS 22, Shopify 15, React 14, etc.)
  - **Growth opportunities mentioned** (hundreds of listings mention marketing/SEO/conversion/etc.)
  - **Competitors mentioned**
  - **Key assets** prevalence (Website 490, Customers 480, Domain 475, etc.)
- TrustMRR shows blanks for:
  - Business Models, Tech Stack Trends, Growth Opportunities, Competitors, Key Assets (in your “pre-computed metrics” section)

So from a buyer’s diligence workflow perspective, **Acquire.com is far more underwriteable from listing data alone**; TrustMRR likely requires more off-platform validation.

## 6) Buyer recommendations: who should focus on which marketplace?

### Buy-side profile: “Traditional acquirer / PE-style / cashflow buyer”
**Focus: Acquire.com**
- Reasons:
  - Higher median revenue (**$153K**) and meaningful median profit (**$63K**)
  - Better data completeness for underwriting
  - More mature categories (SaaS/eCom/agency/mobile) with clearer operations
- Typical goals: buy profitable assets, finance with cashflow, integrate teams, scale marketing.

### Buy-side profile: “Indie hacker / solo operator / <$250K budget”
**Focus: TrustMRR first, then Acquire.com for selective deals**
- Reasons:
  - Lower median asking (**$100K**) and many very small projects
  - More “buildable” products in AI/devtools/content categories
- Caveat: pricing quality is noisy—expect to negotiate hard and validate revenue claims.

### Buy-side profile: “Strategic buyer (product-led acquisition)”
**Split approach**
- If you want **features/engineering assets/talent-built product** in AI/devtools: **TrustMRR** can be a hunting ground.
- If you want **customers + proven channels + defensible ops**: **Acquire.com** is better.

### Buy-side profile: “High-risk/high-upside growth investor”
**Depends on what ‘upside’ means**
- For very early bets where you want optionality and cheap entry: **TrustMRR** (but beware extreme/irrational asks; filter by real revenue and reasonable multiple).
- For growth-with-evidence (already strong revenue/profit, clear levers): **Acquire.com**.

---

### Bottom line
- **Higher typical listing quality & better diligence data:** **Acquire.com**
- **Cheaper median pricing + more indie/AI micro-tools + more noise:** **TrustMRR**
- **Multiples:** TrustMRR shows **wider dispersion and extreme outliers**; Acquire.com’s displayed multiples (often profit-based) appear **more grounded** from the samples provided.

If you share your target budget, preferred business model (SaaS/eCom/agency), and whether you require profitability, I can propose a concrete screening rubric for each marketplace using the medians/ranges above.

## Top 15 Investment Recommendations

## Top 15 acquisition recommendations (ranked)

### #1) **QR Code Reader – Market-Leading iOS App (Acquire)**
- **Asking / Multiple:** **$30M** | **4.0x profit** (revenue multiple ≈ **2.8x** on $10.8M rev)
- **Key metrics:** **$10.8M revenue**, **$7.5M profit**, **2.9M MAU**, **70M+ downloads**, **663K reviews (4.7★)**, retention ~**40% (90D)**, conversion **4.2% (US)**, growth: n/a
- **Investment thesis:** Rare mix of massive distribution + very high profitability. Clear, data-driven UA engine (Apple Search Ads) plus strong organic flywheel from ratings/reviews creates defensible cashflow that can be extended into adjacent utilities (authenticator, privacy tools, scanner bundles).
- **Key risks:** Platform risk (Apple policy/ASA costs) and monetization concentration (subscriptions/IAP + ads). Ongoing ASO/UA competence is required to maintain rank.
- **Recommended offer:** **$25M–$27M** total consideration; structure **70% cash / 30% earnout** tied to 12-month profit retention and ASA efficiency (CPI/ROAS). Request reps around attribution + review integrity.

---

### #2) **Rezi (TrustMRR) – Resume builder + growing enterprise**
- **Asking / Multiple:** **$23.0M** | **~9.0x revenue**
- **Key metrics:** **$7.92M revenue**, **11% growth**, ~**1M new users/year**, **300+ orgs** on Enterprise
- **Investment thesis:** Large top-of-funnel user inflow plus credible enterprise foothold (universities + Fortune 500) supports a dual-engine model (B2C subscription + B2B). A buyer with sales/partnership strength can expand enterprise adoption and increase ARPA via bundles (ATS integrations, interview coaching).
- **Key risks:** Competitive pressure in resume/AI-writing and potential CAC creep if organic slows. Quality moat is hard to defend without continuous product iteration.
- **Recommended offer:** **$18M–$20M**; **cash + seller note + performance earnout** (e.g., 60% cash, 20% seller note, 20% earnout tied to enterprise ARR growth).

---

### #3) **Interactive Video SaaS (TrustMRR) – Interactive video for education/training/marketing**
- **Asking / Multiple:** **$2.5M** | **4.8x revenue**
- **Key metrics:** **$1.96M revenue**, **40% growth**, ~$48k MRR (+ services), **1 FTE**, owner runs **3–5 hrs/week**
- **Investment thesis:** Strong growth with operational leverage and a modernized 2025 rebuild (“clean, documented, low tech debt”) reduces integration risk. Ideal platform for a strategic buyer in LMS/enablement/video hosting to cross-sell into existing customer bases.
- **Key risks:** Revenue mix includes services (potentially lower multiple quality) and churn sensitivity if customers are SMB. Video infrastructure costs can compress margins if not managed.
- **Recommended offer:** **$2.0M–$2.2M**; **80% cash / 20% earnout** tied to MRR retention and services-to-SaaS mix improvement over 12 months.

---

### #4) **Editee.com (TrustMRR) – AI content creation (Czech #1 claim)**
- **Asking / Multiple:** **$12.0M** | **3.1x revenue**
- **Key metrics:** **$7.08M revenue**, **34% growth**, profit: n/a, customers: n/a
- **Investment thesis:** Low revenue multiple for a fast-growing AI content tool suggests pricing inefficiency and a potential “buy growth cheaply” opportunity. If revenue quality is subscription-heavy, a buyer can professionalize retention, broaden languages/regions, and add B2B team workflows.
- **Key risks:** Needs validation of revenue quality (subscription vs one-time), churn, and AI/LLM dependency costs. Competitive landscape is intense (Jasper/copy.ai-like).
- **Recommended offer:** **$8.5M–$9.5M**; **cash + 15–25% earnout** contingent on gross margin floor and churn thresholds.

---

### #5) **Shopify bundle app (Acquire) – gifting/BOGO promotions**
- **Asking / Multiple:** **$9.8M** | **8.5x profit** (revenue multiple ≈ **6.1x** on $1.6M rev)
- **Key metrics:** **$1.6M revenue**, **$1.1M profit**, team **2–20**, competitors named, growth: n/a
- **Investment thesis:** Exceptional profitability for a Shopify ecosystem product suggests strong product-market fit and efficient support/ops. A portfolio app operator can expand via partnerships, Shopify Plus focus, and additional monetization (tiers, usage-based, upsells).
- **Key risks:** Shopify platform policy risk and competitive cloning. Growth can stall without new channels beyond the Shopify App Store.
- **Recommended offer:** **$8.0M–$8.7M**; structure **asset deal** with **10–15% holdback** for policy/chargeback contingencies.

---

### #6) **LinkedIn Outreach SaaS + Managed Service (Acquire)**
- **Asking / Multiple:** **$660k** | **3.7x profit** (revenue multiple ≈ **1.9x**)
- **Key metrics:** **$351k revenue**, **$178k profit**, customers trend **10%+ downwards**
- **Investment thesis:** Attractive cashflow multiple and a clear value prop for a well-known buyer persona (financial advisors/B2B). A buyer can standardize delivery, reduce service dependency, and shift mix toward pure SaaS to lift multiple.
- **Key risks:** LinkedIn policy enforcement risk and customer decline signal (could be churn/market saturation). Service component may be key to outcomes, limiting scalability.
- **Recommended offer:** **$500k–$560k**; **60% cash / 40% seller-financed note** with covenants tied to LinkedIn account health + client retention.

---

### #7) **Scalable Design Subscription Service (Acquire) – productized design**
- **Asking / Multiple:** **$390k** | **1.1x profit** (revenue multiple ≈ **0.77x**)
- **Key metrics:** **$507k revenue**, **$359k profit**, customers **10%+ stable**
- **Investment thesis:** Very low profit multiple for a stable, productized service indicates immediate payback potential. With better packaging (niche vertical plans, async workflow tooling, referral engine), this can scale without proportional headcount.
- **Key risks:** Owner/operator dependency and talent supply risk (design capacity, QA). Service businesses can face margin erosion if fulfillment isn’t systematized.
- **Recommended offer:** **$330k–$360k**; **asset purchase** with **earnout** tied to client retention (e.g., 20% paid after 6 months if churn < threshold).

---

### #8) **A platform powering eCommerce/site builders with 200+ micro-SaaS tools (Acquire)**
- **Asking / Multiple:** **$2.2M** | **~5.0x profit** (revenue multiple ≈ **4.9x**)
- **Key metrics:** **$445k revenue**, **$433k profit**, **250k+ users**, team: **just me**
- **Investment thesis:** Extremely high margin and broad distribution suggest a “toolbox” product with strong SEO/long-tail usage. A buyer can repackage into bundles, introduce higher tiers/enterprise, and improve defensibility via better onboarding and paid acquisition.
- **Key risks:** “Just me” risk (bus factor) and potential revenue concentration across a few tools/traffic sources. Needs diligence on how “users” convert to paying customers.
- **Recommended offer:** **$1.8M–$2.0M**; **70% cash / 30% seller note** plus a short transition agreement (60–90 days).

---

### #9) **Integration platform extending Linear to external clients (Acquire)**
- **Asking / Multiple:** **$86.8k** | **6.9x profit** (revenue multiple ≈ **4.8x**)
- **Key metrics:** **$18k revenue**, **$13k profit**, **350+ teams**
- **Investment thesis:** Clear niche integration with a defined ICP (agencies/teams on Linear) and verified adoption. A buyer can expand integrations (Jira, Notion, Slack), add templates, and raise pricing as value becomes embedded in workflow.
- **Key risks:** Platform dependency on Linear APIs/terms and potential native feature replication by Linear. Small revenue base means volatility.
- **Recommended offer:** **$65k–$75k**; structure **cash + small earnout** tied to maintaining 350+ teams and API continuity.

---

### #10) **User-friendly event photo-sharing platform (Acquire) – QR upload, no app**
- **Asking / Multiple:** **$150k** | **<1x profit** (revenue multiple ≈ **0.79x**)
- **Key metrics:** **$190k revenue**, **$165k profit**, **7000+ US customers**, customers trend **0–1% downwards**
- **Investment thesis:** Very strong margins and a simple viral loop (events → guests) can drive organic growth. A buyer can add upsells (prints, albums, branded galleries), partnerships (venues/photographers), and seasonal pricing.
- **Key risks:** Downward customer trend suggests saturation or retention issues. Feature parity risk from larger photo platforms.
- **Recommended offer:** **$120k–$135k**; **all-cash asset deal** with **10% holdback** for refund/chargeback tail.

---

### #11) **Based Labs AI (TrustMRR) – AI video tools + community**
- **Asking / Multiple:** **$2.18M** | **4.9x revenue**
- **Key metrics:** **$1.25M revenue**, **28% growth**, founded **Dec 2023**
- **Investment thesis:** AI video + community can create retention through creator identity and shared workflows (templates, models, prompts). A buyer can monetize community deeper (marketplace, credits, team plans) and cross-sell to influencer/SMB marketing segments.
- **Key risks:** AI compute costs and dependency on third-party model providers can squeeze margins. Competitive churn is high in AI video.
- **Recommended offer:** **$1.6M–$1.9M**; **cash + earnout** based on gross margin and net revenue retention (NRR) over 12 months.

---

### #12) **GetMany.com (TrustMRR) – Upwork lead-gen automation for agencies**
- **Asking / Multiple:** **$1.92M** | **3.7x revenue**
- **Key metrics:** **$414.5k revenue**, **10% growth**, founded **Mar 2024**
- **Investment thesis:** Clear ROI use case (agencies want pipeline) and a focused channel (Upwork) makes messaging and product iteration straightforward. A buyer can expand to other marketplaces (Fiverr, LinkedIn, Contra) and add analytics + CRM integrations to increase stickiness.
- **Key risks:** Platform policy risk (Upwork anti-automation enforcement) and potential account bans harming customers. Growth rate is modest relative to platform risk.
- **Recommended offer:** **$1.3M–$1.5M**; **50% cash / 50% earnout** contingent on low policy incidents and revenue retention.

---

### #13) **LegesGPT (TrustMRR) – AI legal assistant**
- **Asking / Multiple:** **$250k** | **5.1x revenue**
- **Key metrics:** **$18.1k revenue**, **65% growth**, founded **Apr 2025**
- **Investment thesis:** Legal is willingness-to-pay if accuracy + workflow fit are strong; early growth suggests demand. A buyer with legal distribution (law firms, templates, compliance tools) can accelerate via partnerships and higher-value plans.
- **Key risks:** High liability/reliance risk (incorrect legal outputs) and regulatory considerations. Needs proof of defensible differentiation beyond generic LLM wrappers.
- **Recommended offer:** **$150k–$190k**; **asset deal + milestone earnout** tied to paid subscribers and reduced churn, plus strict disclaimers/compliance review.

---

### #14) **Memori-App.com (TrustMRR) – AI “memories to life” gifting**
- **Asking / Multiple:** **$9,999** | **0.3x revenue**
- **Key metrics:** **$2,412 revenue**, growth: n/a, founded **Jun 2025**
- **Investment thesis:** Extremely cheap for a shipped product with revenue; ideal bolt-on for a buyer with gift/print/photo distribution. Potential to reposition as a seasonal gifting SKU with strong creative/UGC marketing.
- **Key risks:** May be novelty-driven with weak repeat usage and unclear IP moat. Revenue base is tiny; acquisition is essentially a “build+optionality” purchase.
- **Recommended offer:** **$6k–$8k**; **all-cash**, fast close, include domain, code, creatives, and any ad accounts/UGC rights.

---

### #15) **WhisperBuddy (TrustMRR) – Lemon Squeezy subscription service**
- **Asking / Multiple:** **$2,000** | **3.6x revenue**
- **Key metrics:** **$412 revenue**, **54% growth**, founded **May 2025**
- **Investment thesis:** Low-cost acquisition for a working subscription setup and payment infrastructure. Good as a micro-acqui-hire / portfolio add-on if you already run creator tools or small SaaS and can cross-promote.
- **Key risks:** Very small scale; might be a single-customer or short-lived trend. Unknown churn and product differentiation.
- **Recommended offer:** **$1,200–$1,500**; **all-cash** with a 30-day transition and transfer of Lemon Squeezy assets.

---

## Notes on why some high-revenue items weren’t ranked higher
- A few listings show **extreme multiples vs tiny revenue** (e.g., Hypello/MacGlow-type patterns). Those can be interesting as “product-only” acquihires, but they’re **not** attractive on a risk-adjusted basis versus similarly priced assets with proven cashflow.

If you tell me your buyer profile (budget range, preferred category, and whether you want cashflow vs growth), I can re-rank these 15 into a tighter short-list and adjust offer structures accordingly.

## Actionable Insights & Next Steps

## 1) For First-Time Buyers (buy something you can *operate* week 1)

### Best “starter” acquisition types (lowest operational risk)
1. **B2B SaaS with real profit + low owner time** (best if you have basic ops + customer success skills).
2. **Mobile apps with stable paid acquisition + strong organic moat** (best if you can manage ASO/ASA and subscription pricing).
3. **Simple utilities / micro-SaaS with proven demand + clear SEO channel** (best if you can do content + product iteration).

### Realistic budgets (based on your market data)
- **TrustMRR reality check:** median TTM revenue is **$478** and multiples are noisy (many “dream prices”). For first-time buyers, use **$5k–$75k** and target *verifiable* revenue (Stripe) + simple product.
- **Acquire.com reality check:** median asking **~$229k**, median TTM revenue **~$153k**, median profit **~$63k**. Practical first acquisition budgets:
  - **$25k–$75k:** small profitable SaaS/ecom with clean ops.
  - **$75k–$250k:** solid “operator” deals with meaningful profit and room to grow.
  - **$250k–$750k:** requires real diligence + transition plan + working capital.

### Concrete “starter” targets from your samples (why they’re starter-friendly)
- **Acquire #12: Time tracking SaaS (NZ)** — Asking **$15k**, Profit **$11k**, multiple **1.4x profit**  
  *Why:* cheap, B2B SaaS, pricing already raised, clear levers (SEO, outbound, upsell seats).  
  *What to check:* churn, payment failures, top customer concentration, app store/web funnel split.
- **Acquire #29: Event photo-sharing SaaS (DE)** — Asking **$150k**, Profit **$165k**, “<1x profit”  
  *Why:* unusual “cheap for profit” signal; if numbers verify, this is an immediate cashflow buy.  
  *What to check:* why downwards customers, refunds, seasonality (weddings/events), support burden, chargeback risk.
- **Acquire #25: Productized design subscription (US)** — Asking **$390k**, Profit **$359k**, multiple **1.1x profit**  
  *Why:* strong margins; operationally straightforward if delivery team is stable.  
  *What to check:* fulfillment capacity, contractor agreements, churn/cohort retention, sales pipeline quality.

### What to look for (first-time buyer filter)
- **Proof of revenue + profit:** Stripe/Shopify/App Store Connect exports; bank statements matching.
- **One primary acquisition channel you understand** (SEO, Apple Search Ads, partnerships, outbound).
- **Documented operations:** SOPs for support, billing issues, deployments, refunds.
- **Low platform risk:** not “one API change away” from dying; not violating platform TOS.
- **Clean transferability:** domain, code repo, analytics, ad accounts, email sending reputation.

---

## 2) For Portfolio Builders (roll-ups + repeatable playbooks)

### Roll-up opportunities visible in your data
**A) AI / Creator tools clusters (TrustMRR heavy in AI: 158 listings)**
- Build a portfolio around a single distribution channel: **YouTube creators, agencies, or recruiters**.
- Roll-up thesis: buy 3–6 small tools with similar users; unify billing + auth + templates; cross-sell bundles.

**B) Shopify/App ecosystem (Acquire has Shopify App category + ecommerce-heavy listings)**
- Bundle apps or micro-tools that touch the same KPI (AOV, conversion, retention).
- Centralize: support, app store optimization, pricing tests, lifecycle email.

**C) “Utilities / directories / SEO assets” (common on TrustMRR)**
- Buy cheap, stabilize, then route traffic to higher-LTV SaaS in your portfolio.
- Use one shared playbook: technical SEO, programmatic pages, affiliate deals.

### Synergy plays that actually compound
- **Shared acquisition channel:** If 2 products both grow via SEO, your team gets better each month.
- **Shared ICP:** e.g., “agencies” → sell lead gen tool + proposal generator + reporting dashboard.
- **Shared infra:** one billing stack, one support desk, one analytics standard, one experimentation process.

### Diversification strategy (so one platform change doesn’t wipe you out)
- Keep a mix across:
  - **Platform-dependent** (Shopify apps, iOS apps) and **platform-independent** (B2B SaaS with direct traffic).
  - **Recurring** (subscriptions) and **transactional** (marketplaces, services).
- Cap any single dependency:
  - No more than **30–40% of portfolio revenue from one platform/channel** (e.g., Google SEO or Apple Search Ads).

---

## 3) For Strategic Acquirers (tech, acqui-hire, market entry)

### Technology acquisitions (buy “capability”, not just revenue)
- **Interactive Video SaaS (TrustMRR #5)** — rebuilt editor in 2025, documentation, low tech debt; **$1.96M revenue** asking **$2.5M**  
  *Strategic use:* integrate interactive video into LMS/enablement/marketing suite; upsell to existing customer base.
- **Acquire #28: Linear external portal integration SaaS (AU)** — niche extension product  
  *Strategic use:* if you sell to agencies or product teams, this is a feature-add that reduces churn and expands seats.

### Acqui-hire / team capability buys
Look for:
- Clean codebase + tests + CI + docs (even at low revenue).
- Founder willing to stay **60–90 days** post-close for knowledge transfer.
Use cases:
- Add AI video/community (e.g., **Based Labs AI**) if you already have distribution into creators.
- Add compliance/licensing footholds (e.g., **FCA-authorized credit app** in Acquire #23) for regulated market entry.

### Market entry plays
- **Buy regulated access + brand + existing customers** rather than starting from scratch (finance/credit, security, healthcare).
- Ensure licenses are transferable (some aren’t; you may need asset purchase + re-application).

---

## 4) Negotiation Tactics (grounded in your marketplace signals)

### Use data to anchor hard (especially on TrustMRR)
TrustMRR has:
- Median revenue **$478** and extreme multiples (many listings are aspirational).  
**Tactic:** treat TrustMRR asking prices as *opening statements*, not market-clearing prices.

**Concrete moves**
1. **Normalize price to verified TTM profit**, not “potential.”
   - If no profit data, price as:  
     **(TTM Revenue × conservative margin assumption) × multiple**  
     Example: assume 20–40% margin depending on support + infra; apply **2–4x profit** for small tools unless growth is truly strong.
2. **Demand “proof pack” before serious calls**  
   - Stripe screenshots are not enough—ask for exports + bank matching.
3. **Offer structured terms to de-risk**  
   - **Earn-out** tied to revenue retention (e.g., 20–40% of price over 6–12 months).  
   - **Seller financing** (already appears in listings) with a performance covenant.
4. **Exploit “downward customers” / “founder leaving” flags**
   - If customer trend is down, propose: lower cash at close + higher earn-out for turnaround.
5. **Use “platform risk” as a discount lever**
   - Instagram automation, scraping, questionable ToS areas: require reps/warranties + price cut + escrow.

### Seller motivation cues (how to convert them into terms)
- “Focusing on new venture / YC / lifestyle change” → push for **fast close**, lower price, cleaner deal.
- “Outbid on ads by competitors” (your VPN example) → propose **strategic buyer premium only if** CAC/LTV is verified and you can out-distribute; otherwise negotiate down.
- “No marketer / needs growth” → propose **seller financing/earn-out** (they believe upside; you pay when it materializes).

---

## 5) Timing Considerations (what to do *this month*)

### Practical timing guidance (without assuming perfect seasonality)
- **Event/photo products:** verify **Q4–Q2** seasonality (holidays + weddings). If buying now, bake seasonality into working capital and pricing tests.
- **Ecommerce:** Q4 can inflate revenue; insist on **trailing 12 months by month** and compare to last year’s same months.
- **B2B SaaS:** budgets often reset in **January**; if buying in December, push to lock renewals and pipeline handoff.

### Urgency indicators to act on immediately
- **Under-1x profit listings (Acquire)**: these disappear fast if real. Request proof within 24 hours and move to LOI quickly.
- **Founder time <5 hrs/week + documented ops**: easier transitions—move faster.
- **Downward trends**: move slower unless price is deeply discounted and you have a turnaround plan.

---

## 6) Due Diligence Checklist (Top 10, non-negotiable)
1. **Revenue proof:** Stripe/Shopify/App Store Connect exports + bank statements matching deposits.
2. **Profit proof:** P&L + expense receipts; confirm add-backs; verify tools, contractors, ads.
3. **Cohort retention & churn:** logo churn, revenue churn, net revenue retention; for apps: 30/90/180-day retention.
4. **Customer concentration:** top 10 customers % of revenue; any single customer >10–15% is a risk.
5. **Traffic & attribution integrity:** GA4/GSC access; ad accounts; validate that “organic” isn’t branded-only or bot-driven.
6. **Platform/ToS risk:** Instagram automation, scraping, affiliate policies, app store guideline compliance.
7. **Codebase & security:** repo access, deployment process, dependency risks, secrets handling, pentest or at least vuln scan.
8. **IP ownership:** assignment agreements, contractor IP, licenses for fonts/images/models, open-source compliance.
9. **Operational SOPs:** support workflows, refund policy, incident handling, uptime history.
10. **Transfer plan:** domain/DNS, email sending (SPF/DKIM), payment processors, app store ownership transfer, key vendor contracts.

---

## 7) Post-Acquisition Playbook (first 30 days = value capture)

### Week 1: Stabilize + instrument
- Lock down access: DNS, registrar, Stripe, cloud, repos, analytics, app stores.
- Implement a single metrics dashboard: MRR/ARR, churn, CAC, LTV, activation, refund rate.
- Add operational safety: backups, uptime monitoring, error tracking, billing failure alerts.

### Week 2: Pricing + packaging quick wins
- Run 2–3 controlled tests:
  - Annual plan upsell (default annual with discount).
  - Price increase for new users only (10–25%).
  - Reduce plan complexity (fewer tiers; clearer value metric).
- Fix the checkout funnel: fewer steps, better proof, stronger guarantee/refund language.

### Week 3: Growth channels that tend to work fastest
- **Lifecycle email:** onboarding sequence, “aha moment” nudges, winback, payment failure recovery.
- **SEO low-hanging fruit:** optimize top 10 pages, ship 20–50 programmatic pages if applicable, refresh titles/meta for CTR.
- **Partnerships:** 10 outreach messages/day to complementary tools; offer rev share.

### Week 4: Product + retention compounding
- Add 1–2 retention features: templates, integrations, export formats, team sharing—whatever maps to daily/weekly usage.
- Improve support speed: canned replies, in-app help, ticket tagging, reduce refund triggers.
- Build a 90-day roadmap focused on **one** growth loop and **one** retention lever.

---

## What to do in the next 72 hours (if buying this month)
1. Pick **one** acquisition thesis (cashflow SaaS / mobile subscription / Shopify app / SEO asset).
2. Shortlist **10 listings**: 5 “safe cashflow”, 5 “high upside but discounted.”
3. Send a standardized “proof pack” request (revenue exports + bank match + churn + traffic sources).
4. Move the top 2 into LOI with:
   - 10–20% held in escrow
   - 20–40% earn-out on retention
   - 30–90 day seller transition requirement
5. Schedule diligence in parallel: financial + technical + ToS/platform review.

If you tell me your target budget, whether you want cashflow vs growth, and what skills you have (SEO/ads/sales/engineering), I can propose a concrete shortlist profile and the exact offer structure you should use.



---

## Appendix: Raw Metrics

# PRE-COMPUTED METRICS

## TrustMRR
Total Listings: 535
Fully Scraped: 535

### Asking Prices
Count: 497
Range: $18 - $300.00M
Mean: $2.66M
Median: $100.0K

### Revenue (TTM)
Count: 535
Range: $0 - $7.92M
Mean: $70.5K
Median: $478

### Profit (TTM)
No data available

### Valuation Multiples
Count: 320
Range: 0.20x - 416.70x
Mean: 8.65x
Median: 3.60x

### Category Distribution
- AI: 158
- Developer Tools: 49
- Content Creation: 44
- SaaS: 38
- Marketing: 31
- Productivity: 24
- Design Tools: 23
- Education: 21
- Analytics: 16
- E-commerce: 15

### Country Distribution
- United States: 104
- India: 56
- United Kingdom: 51
- France: 47
- Germany: 19
- Canada: 16
- Spain: 14
- Netherlands: 13
- Brazil: 12
- Estonia: 11

### Business Models

### Tech Stack Trends

### Growth Opportunities Mentioned

### Competitors Mentioned

### Key Assets

### Top 10 by Revenue
1. Rezi - $7.92M revenue, asking $23,000,0008.9 (AI)
2. Editee.com - $7.08M revenue, asking $12,000,0003.1 (AI)
3. Interactive Video SaaS - $1.96M revenue, asking $2,500,0004.8 (SaaS)
4. 1Capture - $1.93M revenue, asking $1,000,0000.5 (SaaS)
5. Parakeet Chat - $1.44M revenue, asking $1,200,0004.6 (AI)
6. Plutio (Super Work AI) - $1.31M revenue, asking $1,000,0004.8 (Productivity)
7. Based Labs AI - $1.25M revenue, asking $2,180,0004.9 (AI)
8. Rankr - $1.12M revenue, asking Open (E-commerce)
9. Advise.so - $838.1K revenue, asking $469,6900.6 (Community)
10. RTMP.IN - $677.6K revenue, asking $420,0003.2 (Social Media)

### Top 10 Best Value (Lowest Multiples)
1. APPTRENDS.IO - 0.29x multiple, $61.2K revenue, asking $18.0K
2. WP CRITIQUE - 0.55x multiple, $108.7K revenue, asking $60.0K
3. Blue Ocean Records LLC - 0.80x multiple, $125.5K revenue, asking $100.0K
4. TikMatiz - 1.02x multiple, $98.2K revenue, asking $100.0K
5. Blupry - 1.19x multiple, $88 revenue, asking $105
6. AiStudios - 2.19x multiple, $36.5K revenue, asking $80.0K
7. Aprende Hebreo - 2.50x multiple, $267.5K revenue, asking $670.0K
8. QuizWhizzer - 2.62x multiple, $114.4K revenue, asking $300.0K
9. Easy Folders - 2.66x multiple, $94.1K revenue, asking $250.0K
10. WordGenie - 2.79x multiple, $8.9K revenue, asking $24.9K

### Top 10 Highest Multiples (Potentially Overvalued)
1. ChatFaster.app - 5000208.35x multiple, $2 revenue, asking $10.00M
2. MacGlow - 1176484.32x multiple, $17 revenue, asking $20.00M
3. Hypello - 1176472.04x multiple, $85 revenue, asking $100.00M
4. Ainfographic.com - 45460.85x multiple, $11 revenue, asking $500.1K
5. ViralBatch - 35004.00x multiple, $1 revenue, asking $35.0K
6. Promptzone - 33335.00x multiple, $3 revenue, asking $100.0K
7. Ats Pass -resume builder - 30002.51x multiple, $10 revenue, asking $300.0K
8. Airticler - 26954.30x multiple, $371 revenue, asking $10.00M
9. Wifi Menu - 20002.50x multiple, $2 revenue, asking $40.0K
10. HelloCheck – AI Receipt Scanner - 18125.69x multiple, $16 revenue, asking $290.0K

---

## Acquire.com
Total Listings: 618
Fully Scraped: 618

### Asking Prices
Count: 611
Range: $4.5K - $36.00M
Mean: $1.04M
Median: $229.1K

### Revenue (TTM)
Count: 618
Range: $15.0K - $20.20M
Mean: $735.7K
Median: $153.0K

### Profit (TTM)
Count: 618
Range: $2.0K - $7.50M
Mean: $211.0K
Median: $63.0K

### Valuation Multiples
No data available

### Category Distribution
- SaaS startup: 280
- Ecommerce startup: 87
- Agency startup: 78
- Mobile startup: 56
- Other startup: 26
- Shopify App startup: 25
- AI startup: 19
- Marketplace startup: 18
- Digital startup: 16
- Content startup: 10

### Country Distribution
- United States: 284
- United Kingdom: 57
- India: 38
- Canada: 26
- United Arab Emirates: 16
- Germany: 13
- Turkey: 13
- Hong Kong: 13
- Spain: 12
- France: 11

### Business Models
- SaaS: 5
- eCommerce: 3
- B2B SaaS charging a monthly recurring fee of $50/property and 3% transaction fee on marketplace transactions.: 1
- ~50% of MRR comes from newsletter subscriptions
~50% of MRR comes from software as a service

We sell primarily B2B to investors/analysts at VC firms. The newsletter subscriptions are for business use and are usually expensed.See more: 1
- Pricing Plans
🕒 1 Month: $5
📅 12 Months: $49
🗓️ 36 Months: $99See more: 1
- We are earning money by selling its licenses on Envato Market. The regular License price is $49 and the Extended License price is $499. 5 add-ons regular License prices are $89, $99, $69, $49, and $19. On the other hand, the Extended License prices are $885, $990, $580, $449, and $190. Also, it can be sold as a SaaS.See more: 1
- Subscription: 1
- AaaS platform aimed at transforming how users interact with academic research, multimedia content and information visualization, by leveraging AI, Currently licensed to 2 universities, proving both real-world demand and institutional trust in its capabilities.See more: 1
- $20/month or $45/quarter subscriptions. Premium upsell ($20/month).: 1
- We charge a monthly subscription (B2B SaaS): $19/119/Enterprise: 1

### Tech Stack Trends
- AWS: 22
- Shopify: 15
- React: 14
- Firebase: 12
- PHP: 10
- WordPress: 6
- Python: 5
- HTML: 4
- CSS: 4
- JS: 4
- Wordpress: 4
- React Native: 4
- Swift: 4
- Laravel: 4
- CSS3: 4

### Growth Opportunities Mentioned
- Increase digital marketing: 452
- Expand to new markets: 401
- Social media marketing: 396
- Increase content marketing: 389
- Focus on SEO: 324
- Improve conversion rates: 310
- New product features: 279
- Hire a sales team: 242
- Increase pricing: 232
- Add new product features: 46

### Competitors Mentioned
- None: 6
- Jasper.ai: 4
- N/A: 4
- NA: 4
- Quizlet: 3
- Unfold: 3
- Udemy: 3
- Webflow: 3
- Framer: 3
- copy.ai: 3

### Key Assets
- Website: 490
- Customers: 480
- Domain: 475
- Brand: 452
- Social media accounts: 386
- Marketing materials: 347
- Codebase: 326
- Intellectual property: 291
- Copyright: 153
- Trademarks: 152

### Top 10 by Revenue
1. Growing EU-based running goods retailer doing $18.4M+ in sales from 2
e-commerce platforms - $20.20M revenue, asking $10.4M (Ecommerce startup)
2. 28-year-old IT services and consulting firm with 14M+ yearly revenue, priced at 14.29x profit. - $20.00M revenue, asking $20.5M (Other startup)
3. Diversified 15 Year Old Viral Custom Computer Brand for Nordic Gaming Market - $18.00M revenue, asking $14M (Ecommerce startup)
4. Brand disrupting the portable charging industry with ultra-slim, high-performance power banks - $16.80M revenue, asking $19.8M (Ecommerce startup)
5. Business that makes it easy for style-conscious global shoppers to discover and buy trending fashion - $15.70M revenue, asking $3M (Ecommerce startup)
6. Leading Marketing, Advertising, and Consulting Agency | Web3 - $13.00M revenue, asking $18M (Agency startup)
7. Last-Mile logistics Platform for DTC Consumer Product brands in LATAM - $12.40M revenue, asking $36M (SaaS startup)
8. QR Code Reader – Market-Leading iOS App - $10.80M revenue, asking $30M (Mobile startup)
9. Combining elegance and therapeutic benefits with gold-plated healing rings for wellness and beauty. - $10.50M revenue, asking $1.3M (Ecommerce startup)
10. Funding & Consulting for Start-Up Entrepreneurs - $10.00M revenue, asking $2.5M (Other startup)

### Top 10 Best Value (Lowest Multiples)
1. The world's first and only AI Voice NFT powering all Web2 & Web3 projects on the Metaverse and more! - 0.01x multiple, $800.0K revenue, asking $10.0K
2. Online Store with tested winning items, ready to be scaled. - 0.04x multiple, $200.0K revenue, asking $7.5K
3. Profitable Pheromone-infused fragrances brand for women - 0.06x multiple, $1.30M revenue, asking $79.0K
4. Buy-Now-Pay-Later eCommerce Software Plug-In w/ 1,600+ Registered Merchants and 56,000 end clients! - 0.06x multiple, $2.70M revenue, asking $175.0K
5. Dropshipping store that sells specially designed mops that deep clean - 0.08x multiple, $664.0K revenue, asking $50.0K
6. Established Brand Personalized Gifts - Shopify - 0.10x multiple, $947.0K revenue, asking $95.0K
7. Magical fireball wand for captivating entertainment experiences - 0.11x multiple, $137.0K revenue, asking $15.0K
8. Combining elegance and therapeutic benefits with gold-plated healing rings for wellness and beauty. - 0.12x multiple, $10.50M revenue, asking $1.30M
9. Profitable Indian D2C brand with $361,768 revenue selling customized health kits. - 0.14x multiple, $362.0K revenue, asking $49.0K
10. All-in-one SaaS booking solution for travel agencies and suppliers - 0.14x multiple, $997.0K revenue, asking $144.1K

### Top 10 Highest Multiples (Potentially Overvalued)
1. AI coding copilot that helps developers move faster - 9.04x multiple, $83.0K revenue, asking $750.0K
2. Simple financial planning tools for expert-level business forecasting - 8.00x multiple, $15.0K revenue, asking $120.0K
3. Shopify checkout customization tool for store owners to enhance checkout process efficiency - 7.50x multiple, $20.0K revenue, asking $150.0K
4. AI ROAS Optimization SaaS — $1.15M ARR, 997% YoY Growth, $678K TTM Profit - 6.77x multiple, $798.0K revenue, asking $5.40M
5. Anti-Recession AI Clinical Automation Platform - 6.67x multiple, $600.0K revenue, asking $4.00M
6. Shopify bundle app that transforms visitors into customers with customizable gifting solutions - 6.12x multiple, $1.60M revenue, asking $9.80M
7. No-code website builder and popular Figma plugin that turns any design into a live website. - 6.07x multiple, $61.0K revenue, asking $370.0K
8. Digital Mail B2B delivery service for Swedish businesses to save time and money. - 5.70x multiple, $39.0K revenue, asking $222.2K
9. Turnkey AI Agent B2B Outreach SaaS - 5.68x multiple, $66.0K revenue, asking $375.0K
10. Viral marketing tool for marketers to increase customer engagement and lead generation - 5.68x multiple, $440.0K revenue, asking $2.50M

---



---

*This report was generated using multi-pass AI analysis with pre-computed statistics for accuracy. Individual startup recommendations should be verified through proper due diligence.*

*Generated with GPT-5.2 | 2025-12-26*
