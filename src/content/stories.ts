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
  | { type: "tiers"; title: string; tiers: { name: string; rule: string; size: number }[] }
  | {
      type: "candles";
      title: string;
      /** [open, high, low, close] per bar, oldest first. */
      bars: [number, number, number, number][];
      from: string;
      to: string;
      stats: { value: string; label: string }[];
    }
  | {
      type: "stream";
      title: string;
      trades: { symbol: string; price: string; qty: string; side: "buy" | "sell" }[];
      stages: { name: string; note: string }[];
      latency: { value: string; label: string };
    };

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

// Bitcoin monthly [open, high, low, close] in USDT, Jan 2021 – Dec 2026 (month to
// date), from Tickstream's own fct_candles_daily. Public Binance market data.
const BTC_MONTHLY: [number, number, number, number][] = [
  [28924, 41950, 28130, 33093], [33093, 58353, 32296, 45136], [45134, 61844, 44951, 58741], [58739, 64854, 46930, 57694],
  [57697, 59500, 30000, 37254], [37254, 41330, 28805, 35045], [35045, 42448, 29278, 41462], [41462, 50500, 37333, 47101],
  [47101, 52920, 39600, 43824], [43820, 67000, 43283, 61300], [61300, 69000, 53257, 56951], [56951, 59054, 42000, 46217],
  [46217, 47990, 32917, 38467], [38467, 45821, 34322, 43160], [43160, 48190, 37155, 45510], [45510, 47444, 37578, 37631],
  [37631, 40024, 26700, 31801], [31801, 31983, 17622, 19942], [19942, 24668, 18781, 23293], [23296, 25211, 19520, 20050],
  [20048, 22799, 18126, 19423], [19423, 21085, 18190, 20491], [20491, 21481, 15476, 17164], [17166, 18388, 16256, 16542],
  [16542, 23961, 16499, 23125], [23125, 25250, 21351, 23142], [23142, 29185, 19549, 28465], [28465, 31000, 26943, 29233],
  [29233, 29820, 25811, 27210], [27210, 31432, 24800, 30472], [30472, 31804, 28862, 29232], [29232, 30244, 25166, 25941],
  [25941, 27484, 24901, 26963], [26963, 35280, 26539, 34640], [34640, 38450, 34097, 37724], [37724, 44700, 37616, 42284],
  [42284, 48969, 38555, 42580], [42580, 64000, 41884, 61131], [61131, 73777, 59005, 71280], [71280, 72798, 59192, 60672],
  [60672, 71979, 56553, 67540], [67540, 71997, 58402, 62772], [62772, 70080, 53486, 64628], [64628, 65660, 49000, 58974],
  [58974, 66498, 52550, 63328], [63328, 73620, 58946, 70292], [70292, 99588, 66835, 96408], [96408, 108353, 90500, 93576],
  [93576, 109588, 89257, 102430], [102430, 102784, 78259, 84350], [84350, 95000, 76606, 82550], [82550, 95758, 74508, 94172],
  [94172, 111980, 93377, 104592], [104592, 110530, 98200, 107146], [107147, 123218, 105100, 115764], [115764, 124474, 107350, 108246],
  [108246, 117900, 107255, 114049], [114049, 126200, 102000, 109608], [109608, 111250, 80600, 90360], [90360, 94589, 83823, 87648],
  [87648, 97924, 75720, 78741], [78741, 79424, 60000, 66973], [66973, 76000, 65000, 68284], [68284, 79486, 65712, 76347],
  [76347, 82850, 72512, 73674], [73674, 74092, 58115, 58625], [58625, 66956, 57800, 62888], [62888, 81479, 62275, 78581],
  [78581, 87396, 74968, 83624], [83624, 87220, 76326, 77582], [77582, 81196, 55130, 59613], [59613, 61500, 40833, 47428],
];

export const stories: Record<string, Story> = {
  "ube-elt-platform": {
    cover: 7,
    slides: [
      {
        label: "Problem",
        title: "One report took five to ten minutes.",
        body: "Company data lived in a legacy MS SQL Server behind five or more layers of nested views. Queries stalled the system in business hours, and every data request had to go through IT.",
        visual: {
          type: "slow",
          title: "Legacy query",
          layers: ["View layer 5", "View layer 4", "View layer 3", "View layer 2", "Legacy tables"],
          wait: "5–10 min",
          note: "per retrieval",
        },
      },
      {
        label: "Idea",
        title: "Move the data once. Serve it fast.",
        body: "Airbyte copies the source data into a PostgreSQL warehouse, dbt rebuilds the reporting logic as tested models, and the finished marts are served to a data catalog and back to SQL Server. Airflow runs every step on schedule.",
        visual: {
          type: "flow",
          title: "Architecture",
          nodes: [
            { name: "Sources", note: "SAP · CRM · MSSQL" },
            { name: "Airbyte", note: "ingest" },
            { name: "PostgreSQL", note: "warehouse" },
            { name: "dbt", note: "bronze → gold" },
            { name: "Gold marts", note: "serve" },
          ],
          orchestrator: { name: "Apache Airflow", note: "schedules and watches every step" },
        },
      },
      {
        label: "Ingestion",
        title: "Files and tables, one way in.",
        body: "Three kinds of source come in through Airbyte: SAP reports exported as TXT files, CRM tables and the legacy SQL Server. The TXT exports reload every two hours, and a run is skipped when the export is empty.",
        visual: {
          type: "converge",
          title: "Data ingestion",
          inputs: ["SAP reports · TXT export", "CRM · sales orders", "Legacy SQL Server · billing"],
          output: { name: "Warehouse", note: "bronze layer, ready for dbt" },
        },
      },
      {
        label: "Rebuild",
        title: "Nested views, rebuilt as tested models.",
        body: "I rebuilt the legacy view chains step by step as dbt models, ending in two gold marts for sales orders and billing profit. At each step I compared row counts and sample keys with the old system, and checked profit figures against the existing Power BI report.",
        visual: {
          type: "flow",
          title: "dbt · 47 models",
          nodes: [
            { name: "Staging", note: "16 models · clean + rename" },
            { name: "Intermediate", note: "29 models · the legacy views" },
            { name: "Gold marts", note: "2 · sales orders · profit" },
          ],
          orchestrator: { name: "Parity checks", note: "row counts and keys vs the legacy system" },
        },
      },
      {
        label: "Monitoring",
        title: "Problems show up before the report breaks.",
        body: "Airflow runs four pipelines, from sales orders every two hours to billing profit every morning, and dbt tests run after every build. When a task fails, the team gets an email with the failing step and its log. It caught real issues during the internship.",
        visual: {
          type: "monitor",
          title: "Pipeline health",
          pipelines: [
            { name: "Sales orders · every 2 h", status: "ok" },
            { name: "Billing profit · daily", status: "ok" },
            { name: "dbt build", status: "run" },
            { name: "dbt tests", status: "fail" },
          ],
          alert: { title: "Alert sent", body: "A dbt test failed. Log attached." },
        },
      },
      {
        label: "Self-service",
        title: "Search, preview, download. No ticket needed.",
        body: "Each gold mart is published to a CKAN data catalog with a data dictionary. Users find it, preview it in the browser, then download a CSV or pull it by API. The marts are also written back to SQL Server, so existing Power BI reports keep working.",
        visual: {
          type: "catalog",
          title: "Data marts",
          query: "sales",
          datasets: [
            { name: "Sales order mart", meta: "CSV · API" },
            { name: "Billing profit mart", meta: "CSV · API" },
          ],
          columns: ["month", "product", "region", "amount"],
        },
      },
      {
        label: "Chatbot",
        title: "Or just ask.",
        body: "A chatbot in the catalog answers questions in Thai or English. A vector search over each mart's metadata finds the right mart, then the question becomes a checked SQL query on the published data. Every number in the answer comes from that result.",
        visual: {
          type: "chat",
          title: "Data assistant",
          question: "Which product line sold the most last month?",
          answer: "Here's last month's sales by product line, from the sales order mart. Want it as a CSV?",
        },
      },
      {
        label: "Result",
        title: "From minutes to a few seconds.",
        body: "Data retrieval dropped from 5–10 minutes to 0.1–3 seconds, with fully automated pipelines and alerts.",
        visual: {
          type: "compare",
          title: "Data retrieval time",
          rows: [
            { label: "Before · nested views", value: "5–10 min", size: 1 },
            { label: "After · warehouse + marts", value: "0.1–3 s", size: 0.02, good: true },
          ],
          headline: { value: "0.1–3 s", label: "data retrieval, down from 5–10 min" },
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
        body: "Bangkok's Traffy Fondue receives hundreds of thousands of citizen reports a year, from road repairs to public safety. The open data has no SLA target, and no data-driven way to spot the reports likely to run late.",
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
        title: "787K records in. A labelled modelling set out.",
        body: "I kept Bangkok reports from 2024 onwards, cleaned them and sampled 150K rows. With no official SLA, I set one per category from past resolution times, then labelled the closed cases and kept the open ones for scoring.",
        visual: {
          type: "funnel",
          title: "Data preparation",
          steps: [
            { value: "787K", label: "raw complaint records", size: 1 },
            { value: "320K", label: "Bangkok · 2024 onwards · cleaned", size: 0.72 },
            { value: "150K", label: "sampled · + monthly weather", size: 0.52 },
            { value: "111K", label: "closed, SLA-labelled · 39K open", size: 0.34 },
          ],
        },
      },
      {
        label: "Models",
        title: "Four models, compared fairly.",
        body: "About 1 in 4 closed cases breach, so each model uses class weights to keep that minority from being drowned out. LightGBM scored best on held-out data, just ahead of Random Forest.",
        visual: {
          type: "converge",
          title: "Model comparison",
          inputs: ["Logistic Regression", "Random Forest", "XGBoost", "LightGBM"],
          output: { name: "Breach probability", note: "LightGBM · AUC 0.75" },
        },
      },
      {
        label: "Explain",
        title: "Every score comes with a reason.",
        body: "A rule layer combines TF-IDF character patterns from the Thai complaint text with urgency, category, time and weather rules, then turns them into a risk level and a plain-language reason.",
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
        body: "Power BI dashboards score the 38.8K open cases, each with its risk level and reason, next to district maps and breach rates.",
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

  "retail-etl-databricks": {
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
        title: "Three notebooks, one Databricks Job.",
        body: "A Databricks Job runs the Extract, Transform and Load notebooks in order: PySpark does the work and writes Delta tables.",
        visual: {
          type: "flow",
          title: "Architecture",
          nodes: [
            { name: "Online Retail II", note: "CSV" },
            { name: "Databricks", note: "PySpark" },
            { name: "Delta Lake", note: "tables" },
          ],
          orchestrator: { name: "Databricks Job", note: "Extract → Transform → Load" },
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
            { name: "customers", cols: ["customer_id", "customer_unique_id", "state"] },
            { name: "orders", cols: ["order_id", "customer_id"] },
            { name: "order_items", cols: ["order_id", "price"] },
            { name: "payments", cols: ["order_id", "payment_value"] },
          ],
          output: { name: "customer_spend", cols: ["customer_unique_id", "orders", "total_spend", "avg_item_price"] },
        },
      },
      {
        label: "Analyse",
        title: "Spend and orders per customer.",
        body: "PySpark and SQL on Delta tables: customers by state, then order count, total spend and average item price for each customer.",
        visual: {
          type: "flow",
          title: "Workflow · 5 notebooks",
          nodes: [
            { name: "Raw CSVs", note: "4 tables" },
            { name: "Delta tables", note: "Databricks" },
            { name: "PySpark + SQL", note: "state · spend · orders" },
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
  tickstream: {
    cover: 0,
    slides: [
      {
        label: "Idea",
        title: "Six years of markets, one minute at a time.",
        body: "Tickstream collects every one-minute candle for 20 crypto markets since 2021 — 62 million rows — and every live trade as it happens, then models them into prices, returns and risk.",
        visual: {
          type: "candles",
          title: "BTC / USDT · monthly, from the warehouse",
          bars: BTC_MONTHLY,
          from: "Jan 2021",
          to: "Dec 2026",
          stats: [
            { value: "62.2M", label: "minute candles" },
            { value: "20", label: "markets" },
            { value: "−77%", label: "deepest BTC drawdown" },
          ],
        },
      },
      {
        label: "Architecture",
        title: "Batch and streaming, into one warehouse.",
        body: "History comes from Binance's public archives, live trades through a WebSocket into Kafka, and the baht rate from the Bank of Thailand API. All land as Parquet, then dbt models them in BigQuery. Airflow schedules every step.",
        visual: {
          type: "flow",
          title: "Architecture",
          nodes: [
            { name: "Binance + BOT API", note: "sources" },
            { name: "Kafka", note: "live trades" },
            { name: "Parquet lake", note: "bronze" },
            { name: "BigQuery + dbt", note: "staging → marts" },
            { name: "Dashboard", note: "serve" },
          ],
          orchestrator: { name: "Apache Airflow", note: "daily batch · hourly stream models" },
        },
      },
      {
        label: "Backfill",
        title: "1,398 archives in four minutes.",
        body: "An async downloader fetches the archives in parallel, checks every file against its SHA-256 checksum and writes one Parquet file per archive — so a rerun overwrites instead of duplicating.",
        visual: {
          type: "funnel",
          title: "Historical backfill",
          steps: [
            { value: "1,398", label: "monthly archives, 10 at a time", size: 1 },
            { value: "SHA-256", label: "every file verified", size: 0.8 },
            { value: "62.2M", label: "one-minute candles", size: 0.62 },
            { value: "0", label: "duplicates after load", size: 0.44 },
          ],
        },
      },
      {
        label: "Streaming",
        title: "Every trade, received about 50 ms later.",
        body: "Trades stream through Kafka, keyed by market so each stays in order. The first run drifted eight seconds behind — measuring each stage traced it to compression blocking the event loop. Now trades are received ~50 ms after they happen (median) and written to the lake every minute.",
        visual: {
          type: "stream",
          title: "trades.raw · live",
          trades: [
            { symbol: "BTCUSDT", price: "47,428.10", qty: "0.0310", side: "buy" },
            { symbol: "ETHUSDT", price: "2,512.44", qty: "1.2000", side: "sell" },
            { symbol: "SOLUSDT", price: "118.27", qty: "14.50", side: "buy" },
            { symbol: "BTCUSDT", price: "47,428.00", qty: "0.0042", side: "sell" },
            { symbol: "XRPUSDT", price: "0.6123", qty: "820", side: "buy" },
          ],
          stages: [
            { name: "WebSocket", note: "exchange" },
            { name: "Kafka", note: "6 partitions" },
            { name: "Sink", note: "Parquet" },
          ],
          latency: { value: "~50 ms", label: "median, exchange → ingest" },
        },
      },
      {
        label: "Quality",
        title: "Tests that know the data.",
        body: "29 dbt tests guard the models. A gap test compares each market with the rest: exchange-wide maintenance passes, a hole in one market fails. I proved it by deleting 30 minutes of data on purpose.",
        visual: {
          type: "monitor",
          title: "dbt build",
          pipelines: [
            { name: "Unique (symbol, minute)", status: "ok" },
            { name: "OHLC values consistent", status: "ok" },
            { name: "Source freshness", status: "ok" },
            { name: "Market-specific gaps", status: "fail" },
          ],
          alert: { title: "Test failed", body: "One market is missing 30 minutes that the others have." },
        },
      },
      {
        label: "Cost",
        title: "Production on a zero budget.",
        body: "The warehouse runs on BigQuery's free tier. The first build read 22 GB, mostly tests rescanning history. Letting BigQuery skip old monthly tables cut it to 6 GB — under a fifth of the free monthly quota.",
        visual: {
          type: "compare",
          title: "Query cost per dbt build",
          rows: [
            { label: "First build", value: "22 GB", size: 1 },
            { label: "After table pruning", value: "6 GB", size: 0.27, good: true },
          ],
          headline: { value: "−73%", label: "data scanned per build" },
        },
      },
    ],
  },
};
