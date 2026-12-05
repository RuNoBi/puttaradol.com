// Each case study told as a short slide deck: one idea per slide, with an
// illustrated visual. Facts come from the internship decks, LinkedIn and each
// repo's README. Mock-ups are illustrations only — no company data.

export type Level = "High" | "Medium" | "Low";

export type Visual =
  | { type: "slow"; title: string; layers: string[]; wait: string; note: string }
  | {
      type: "flow";
      title: string;
      nodes: { name: string; note?: string }[];
      orchestrator?: { name: string; note: string };
    }
  | { type: "converge"; title: string; inputs: string[]; output: { name: string; note: string } }
  | {
      type: "monitor";
      title: string;
      pipelines: { name: string; status: "ok" | "run" | "fail" }[];
      alert: { title: string; body: string };
    }
  | { type: "catalog"; title: string; query: string; datasets: { name: string; meta: string }[]; columns: string[] }
  | { type: "chat"; title: string; question: string; answer: string }
  | {
      type: "compare";
      title: string;
      rows: { label: string; value: string; size: number; good?: boolean }[];
      headline: { value: string; label: string };
    }
  | { type: "queue"; title: string; items: { category: string; text: string }[] }
  | { type: "funnel"; title: string; steps: { value: string; label: string; size: number }[] }
  | { type: "explain"; title: string; text: string; highlights: string[]; level: Level; reason: string }
  | {
      type: "board";
      title: string;
      columns: { title: string; rows: { id: string; label: string; level: Level }[] }[];
    }
  | {
      type: "table";
      title: string;
      columns: string[];
      rows: (string | null)[][];
      /** Column indexes to highlight as newly derived. */
      fresh?: number[];
    }
  | { type: "joins"; title: string; tables: { name: string; cols: string[] }[]; output: { name: string; cols: string[] } }
  | { type: "tiers"; title: string; tiers: { name: string; rule: string; size: number }[] };

export type Slide = {
  /** Short chapter name, shown in the deck's progress rail. */
  label: string;
  title: string;
  body: string;
  visual: Visual;
};

export type Story = {
  slides: Slide[];
  /** Which slide's visual stands in for the project on the home page. */
  cover: number;
};

export const stories: Record<string, Story> = {
  "ube-elt-platform": {
    cover: 6,
    slides: [
      {
        label: "Problem",
        title: "One report took over ten minutes.",
        body: "Company data lived in a legacy MS SQL Server behind five or more layers of nested views. Queries stalled the system in business hours, and every data request had to go through IT.",
        visual: {
          type: "slow",
          title: "Legacy query",
          layers: ["View layer 5", "View layer 4", "View layer 3", "View layer 2", "Legacy tables"],
          wait: "10+ min",
          note: "per retrieval",
        },
      },
      {
        label: "Idea",
        title: "Move the data once. Serve it fast.",
        body: "An automated ELT pipeline copies legacy data into a PostgreSQL warehouse, models it with dbt and serves clean data marts. Airflow runs every step on schedule.",
        visual: {
          type: "flow",
          title: "Architecture",
          nodes: [
            { name: "MS SQL Server", note: "legacy source" },
            { name: "Airbyte", note: "ingest" },
            { name: "PostgreSQL", note: "warehouse" },
            { name: "dbt", note: "staging → marts" },
            { name: "Data marts", note: "serve" },
          ],
          orchestrator: { name: "Apache Airflow", note: "schedules and watches every step" },
        },
      },
      {
        label: "Ingestion",
        title: "Files and APIs, one way in.",
        body: "I built ingestion pipelines for two kinds of source — exported TXT reports and an API feed. Both land in the warehouse the same way, so adding the next source is routine.",
        visual: {
          type: "converge",
          title: "Data ingestion",
          inputs: ["Sales report · TXT export", "Profit report · API feed", "Next source · same pattern"],
          output: { name: "Warehouse", note: "raw layer, ready for dbt" },
        },
      },
      {
        label: "Monitoring",
        title: "Problems show up before the report breaks.",
        body: "A central dashboard tracks every pipeline. Data-quality checks raise an alert the moment a load looks wrong — it caught real issues during the internship.",
        visual: {
          type: "monitor",
          title: "Pipeline health",
          pipelines: [
            { name: "Sales report · TXT", status: "ok" },
            { name: "Profit report · API", status: "ok" },
            { name: "dbt models", status: "run" },
            { name: "Data-quality checks", status: "fail" },
          ],
          alert: { title: "Alert sent", body: "Data-quality check failed on the latest load." },
        },
      },
      {
        label: "Self-service",
        title: "Search, preview, download. No ticket needed.",
        body: "Business users find a data mart, preview it in the browser, then download it or pull it by API — without waiting on IT.",
        visual: {
          type: "catalog",
          title: "Data marts",
          query: "sales",
          datasets: [
            { name: "Sales report mart", meta: "CSV · API" },
            { name: "Profit report mart", meta: "CSV · API" },
          ],
          columns: ["month", "product", "region", "amount"],
        },
      },
      {
        label: "Chatbot",
        title: "Or just ask.",
        body: "A chatbot on top of the marts answers questions in plain language, so people get numbers without writing SQL.",
        visual: {
          type: "chat",
          title: "Data assistant",
          question: "Which product line sold the most last month?",
          answer: "Here's last month's sales by product line, from the sales mart. Want it as a CSV?",
        },
      },
      {
        label: "Result",
        title: "From ten minutes to about a second.",
        body: "Data retrieval dropped from ~10 minutes to 0.1–3 seconds — around 600× faster — with fully automated pipelines and alerts.",
        visual: {
          type: "compare",
          title: "Data retrieval time",
          rows: [
            { label: "Before · nested views", value: "~10 min", size: 1 },
            { label: "After · warehouse + marts", value: "0.1–3 s", size: 0.02, good: true },
          ],
          headline: { value: "600×", label: "faster data retrieval" },
        },
      },
    ],
  },

  "city-issue-breach-predictor": {
    cover: 3,
    slides: [
      {
        label: "Problem",
        title: "Which complaints will miss their deadline?",
        body: "Bangkok's Traffy Fondue receives hundreds of thousands of citizen reports a year, from road repairs to public safety. There was no data-driven way to spot the ones likely to breach their SLA.",
        visual: {
          type: "queue",
          title: "Incoming reports",
          items: [
            { category: "Road", text: "Pothole on the main road" },
            { category: "Flooding", text: "Water won't drain after rain" },
            { category: "Lighting", text: "Street lights out on soi" },
            { category: "Waste", text: "Rubbish not collected" },
          ],
        },
      },
      {
        label: "Data",
        title: "700K records in. A clean modelling set out.",
        body: "I cleaned and standardised 700,000+ complaints, extracted time features and merged in weather data to build a 150,000-row modelling dataset.",
        visual: {
          type: "funnel",
          title: "Data preparation",
          steps: [
            { value: "700K+", label: "raw complaint records", size: 1 },
            { value: "Cleaned", label: "timestamps · categories · time features", size: 0.72 },
            { value: "+ Weather", label: "temperature · humidity · pressure", size: 0.52 },
            { value: "150K", label: "rows in the modelling set", size: 0.34 },
          ],
        },
      },
      {
        label: "Models",
        title: "Five models, compared fairly.",
        body: "Trained with class-imbalance control and calibrated probabilities, so risk scores can be read as real likelihoods.",
        visual: {
          type: "converge",
          title: "Model comparison",
          inputs: ["Logistic Regression", "Random Forest", "XGBoost", "LightGBM", "HistGradientBoosting"],
          output: { name: "Breach probability", note: "calibrated" },
        },
      },
      {
        label: "Explain",
        title: "Every score comes with a reason.",
        body: "A rule layer reads risky phrases in the complaint text (TF-IDF n-grams) and turns them into a risk level and a plain-language explanation.",
        visual: {
          type: "explain",
          title: "Risk explanation",
          text: "Deep pothole on the main road keeps flooding after rain — motorbikes have already fallen.",
          highlights: ["pothole", "flooding after rain", "fallen"],
          level: "High",
          reason: "Road damage and flooding terms are linked with late resolution.",
        },
      },
      {
        label: "Dashboard",
        title: "Work the riskiest cases first.",
        body: "Interactive dashboards list completed and pending complaints with their risk score, level and explanation.",
        visual: {
          type: "board",
          title: "Breach risk dashboard",
          columns: [
            {
              title: "Pending",
              rows: [
                { id: "#1042", label: "Road · pothole", level: "High" },
                { id: "#1057", label: "Flooding", level: "High" },
                { id: "#1063", label: "Lighting", level: "Medium" },
              ],
            },
            {
              title: "Completed",
              rows: [
                { id: "#0981", label: "Waste", level: "Low" },
                { id: "#0994", label: "Footpath", level: "Medium" },
                { id: "#1003", label: "Noise", level: "Low" },
              ],
            },
          ],
        },
      },
    ],
  },

  "retail-etl-azure-databricks": {
    cover: 2,
    slides: [
      {
        label: "Problem",
        title: "Raw sales data isn't ready to use.",
        body: "Online Retail II transactions arrive with missing customers, no order totals and timestamps that need splitting.",
        visual: {
          type: "table",
          title: "raw_transactions.csv",
          columns: ["Invoice", "Qty", "Price", "Customer ID", "InvoiceDate"],
          rows: [
            ["489434", "6", "2.55", "13085", "2009-12-01 07:45"],
            ["489436", "10", "1.95", null, "2009-12-01 09:06"],
            ["489437", "4", "4.25", "15362", "2009-12-01 09:08"],
            ["489438", "12", "0.85", null, "2009-12-01 09:24"],
          ],
        },
      },
      {
        label: "Pipeline",
        title: "Data Factory runs it. Databricks does the work.",
        body: "Azure Data Factory orchestrates a Databricks job that transforms the data with PySpark and writes Delta tables.",
        visual: {
          type: "flow",
          title: "Architecture",
          nodes: [
            { name: "Online Retail II", note: "CSV" },
            { name: "Databricks", note: "PySpark" },
            { name: "Delta Lake", note: "tables" },
          ],
          orchestrator: { name: "Azure Data Factory", note: "orchestrates the job" },
        },
      },
      {
        label: "Transform",
        title: "Clean, compute, then summarise.",
        body: "PySpark drops rows without a customer, derives TotalAmount = Qty × Price, splits out the date and aggregates per customer.",
        visual: {
          type: "table",
          title: "PySpark transform",
          columns: ["Customer ID", "Qty", "Price", "TotalAmount", "Date"],
          rows: [
            ["13085", "6", "2.55", "15.30", "2009-12-01"],
            ["15362", "4", "4.25", "17.00", "2009-12-01"],
            ["13085", "8", "1.65", "13.20", "2009-12-02"],
          ],
          fresh: [3, 4],
        },
      },
      {
        label: "Result",
        title: "One analysis-ready table.",
        body: "Total spend and invoice count for every customer, stored as a Delta table for downstream analysis.",
        visual: {
          type: "table",
          title: "customer_summary · Delta",
          columns: ["Customer ID", "TotalSpent", "InvoiceCount"],
          rows: [
            ["13085", "28.50", "2"],
            ["15362", "17.00", "1"],
            ["17850", "41.10", "3"],
          ],
          fresh: [1, 2],
        },
      },
    ],
  },

  "olist-retail-analytics": {
    cover: 2,
    slides: [
      {
        label: "Problem",
        title: "The answers were split across tables.",
        body: "Customers, orders, order items and payments live in separate files. Questions like “who spends the most, and where?” need joins first.",
        visual: {
          type: "joins",
          title: "Olist e-commerce dataset",
          tables: [
            { name: "customers", cols: ["customer_id", "state"] },
            { name: "orders", cols: ["order_id", "customer_id"] },
            { name: "order_items", cols: ["order_id", "price"] },
            { name: "payments", cols: ["order_id", "payment_value"] },
          ],
          output: { name: "customer_spend", cols: ["customer_id", "state", "orders", "total_spend", "aov"] },
        },
      },
      {
        label: "Analyse",
        title: "Spend, orders and AOV per customer.",
        body: "PySpark and SQL on Delta tables: customer distribution by state, order patterns, total spend and average order value.",
        visual: {
          type: "flow",
          title: "Workflow · 5 notebooks",
          nodes: [
            { name: "Raw CSVs", note: "4 tables" },
            { name: "Delta tables", note: "Databricks" },
            { name: "PySpark + SQL", note: "state · spend · AOV" },
            { name: "Charts", note: "matplotlib" },
          ],
        },
      },
      {
        label: "Segment",
        title: "Three segments marketing can act on.",
        body: "Customers grouped by total spend: VIP above 1,000, Loyal above 500, everyone else Normal.",
        visual: {
          type: "tiers",
          title: "Customer segments",
          tiers: [
            { name: "VIP", rule: "total spend > 1,000", size: 0.34 },
            { name: "Loyal", rule: "total spend > 500", size: 0.62 },
            { name: "Normal", rule: "everyone else", size: 1 },
          ],
        },
      },
    ],
  },
};
