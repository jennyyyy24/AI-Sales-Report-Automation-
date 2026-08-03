# AI-Automated Sales Analytics Pipeline

An end-to-end system that automates weekly sales reporting — combining **n8n automation**, **AI-generated insights (Gemini)**, and a **Power BI dashboard** — built as a zero-cost, production-style pipeline.

## Business Problem

Sales and ops teams often rely on someone manually pulling numbers, writing a summary, and emailing stakeholders every week. This is slow, inconsistent, and doesn't scale. This project automates that entire loop: raw sales data goes in, a designed executive report with AI-written insights comes out automatically, and a connected BI dashboard tracks performance over time — no manual work after setup.

## Architecture

```
Schedule Trigger (weekly)
        │
        ▼
Google Sheets (raw sales data)
        │
        ▼
Code Node — calculates KPIs
(total sales, profit, margin, orders,
 avg order value, region/category breakdown)
        │
        ▼
Gemini API — generates a written
executive summary from the KPIs
        │
        ▼
Code Node — builds a styled HTML report
(KPI cards, region bar chart, category donut
 chart via QuickChart, AI summary)
        │
        ├──▶ Email — delivers the report
        └──▶ Google Sheets — logs history
                    │
                    ▼
          Power BI — reads the same sheet,
          visualizes trends over time
```

## Tech Stack

| Layer | Tool |
|---|---|
| Automation / orchestration | n8n |
| Data storage | Google Sheets |
| AI insight generation | Google Gemini API (`gemini-3.5-flash-lite`) |
| Chart image generation | QuickChart.io |
| Report delivery | Email (SMTP / Gmail) |
| Dashboard & data modeling | Power BI Desktop, DAX |

Every tool in this stack is free-tier. The one intentional tradeoff: Power BI's cloud **Scheduled Refresh** requires a Pro license, so the dashboard is refreshed manually — noted as a production upgrade path below.

## What It Does

1. Reads raw sales transaction data on a weekly schedule
2. Calculates real business KPIs in code (mirrors standard SQL `GROUP BY`/aggregate logic): total sales, total profit, profit margin %, order count, average order value, average discount %, and ranked region/category breakdowns
3. Sends those KPIs to Gemini, which writes a 4-5 sentence executive summary highlighting performance and one concrete recommendation
4. Assembles a fully designed HTML report — KPI cards, a horizontal region bar chart, a category donut chart, and the AI summary — and emails it automatically
5. Logs every run's results to a history sheet
6. Power BI connects to that same history sheet as a second dashboard page, tracking sales/profit trend and surfacing the AI-written insights alongside the numbers

## Power BI Dashboard

- Built from raw sales data, cleaned and typed in Power Query
- 6 DAX measures (`Total Sales`, `Total Profit`, `Profit Margin %`, `Total Orders`, `Avg Order Value`, `Avg Discount %`), using `DIVIDE()` for safe division instead of `/`
- KPI cards, filled area trend chart, category donut, region bar chart
- Second page ("Automation Trend") pulls directly from the automation's own output, visualizing performance over time and displaying the latest AI-generated summary next to the chart

## Key Technical Decisions

- **Google Sheets as the bridge**, not a direct API push — keeps the architecture simple and free, while still giving Power BI a live, refreshable data source
- **KPI calculation done in code**, not left to the AI — the LLM only writes narrative from pre-computed, verifiable numbers, so the report's facts can't hallucinate
- **HTML email built with table-based layout**, not flexbox/grid — ensures it renders correctly across email clients including Outlook

## Future Improvements

- Migrate n8n from Cloud trial to self-hosted (Community Edition) for permanent zero-cost hosting
- Upgrade to Power BI Pro for automated cloud scheduled refresh instead of manual refresh
- Replace the Google Sheets bridge with a direct push to a Power BI streaming dataset via the Power BI REST API for real-time updates
- Add anomaly detection (e.g., alert via Slack/Discord if profit margin drops below a threshold)

## Setup

1. Import `ai-sales-report-automation.json` into n8n
2. Connect a Google Sheets credential and point it at your sales data sheet + an empty history log sheet
3. Get a free Gemini API key from [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
4. Connect an email credential (SMTP or Gmail OAuth)
5. Run once manually to test, then activate the schedule
6. In Power BI, connect to the same history sheet (published as a web CSV) for the trend dashboard page

---

*Built as part of a self-directed Data Analyst + AI Automation portfolio.*
