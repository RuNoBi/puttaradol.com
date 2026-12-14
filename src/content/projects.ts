// Case studies. Source: LinkedIn projects + experience, and each repo's README.

export type DiagramStage = {
  label: string;
  nodes: { name: string; note?: string }[];
};

export type Project = {
  slug: string;
  title: string;
  short: string;
  kind: string;
  context: string;
  period: string;
  role: string;
  stack: string[];
  metric: { value: string; label: string };
  repo?: string;
  /** A public, running deployment of the project. */
  live?: { url: string; label: string };
  /** A short screen recording of the running project (mp4 + poster in /public). */
  video?: { src: string; poster: string; caption: string };
  repoNote?: string;
  overview: string;
  problem: string;
  built: string[];
  /** Engineering practices — only what the public repo/README shows. */
  practices?: string[];
  results: { value: string; label: string }[];
  architecture: DiagramStage[];
  /** Trade-offs worth explaining, each backed by a written decision record. */
  decisions?: { title: string; chose: string; over: string; url?: string }[];
  /** Project documentation beyond the README. */
  docs?: { label: string; url: string }[];
  /** What comes next, stated plainly. */
  nextSteps?: string[];
  /** Résumé bullets; when set, the résumé shows these instead of `short`. */
  resumePoints?: string[];
};

export const projects: Project[] = [
  {
    slug: "ube-elt-platform",
    title: "Legacy-to-Warehouse ELT Platform",
    short: "Centralised fragmented legacy data into a warehouse and self-service data marts.",
    kind: "ELT platform",
    context: "UBE Group (Thailand) · Internship",
    period: "May – Jul 2026",
    role: "Data Engineer Intern",
    stack: ["MS SQL Server", "Airbyte", "PostgreSQL", "dbt", "Apache Airflow", "CKAN", "Gemini API", "Docker"],
    metric: { value: "10 min → 3 s", label: "data retrieval" },
    repo: "https://github.com/RuNoBi/elt-infra-bootstrap",
    repoNote:
      "The public repository contains only the infrastructure and setup layer. Business logic, production pipelines, company data, credentials and internal configuration are intentionally excluded for confidentiality.",
    overview:
      "An end-to-end ELT pipeline that moves fragmented legacy data from Microsoft SQL Server into a structured PostgreSQL data warehouse, models it with dbt, and serves it through self-service data marts that people can search, preview, download and query by API.",
    problem:
      "Operational data lived in a legacy system and was scattered across sources. Getting a usable dataset meant manual work, and a single retrieval could take around ten minutes.",
    built: [
      "Designed and implemented the end-to-end ELT pipeline, from the legacy MS SQL Server source to a structured data warehouse and data marts.",
      "Built ingestion and transformation workflows with Airbyte, PostgreSQL, dbt and Apache Airflow.",
      "Automated orchestration with pipeline monitoring and failure alerts, to improve reliability and cut manual intervention.",
      "Developed self-service data marts where users can search, preview, download and access data through APIs for downstream analytics.",
      "Added a RAG chatbot: warehouse data indexed in a vector database, retrieved and passed to the Gemini API to answer plain-language questions, so users get numbers without writing SQL.",
      "Packaged the platform as a reproducible Docker bootstrap — environment templates, deployment scripts, health checks and documented setup for dev, staging and production.",
    ],
    practices: [
      "Every component — warehouse, Airbyte, Airflow, dbt and CKAN — runs as its own Docker Compose stack on a shared network, so each can be started, upgraded or rolled back independently.",
      "Separate dev, staging and production environment templates; secrets are generated per machine and never committed.",
      "One-command first boot (bootstrap → build → start → health check), plus daily start/stop scripts that keep data volumes intact.",
      "A smoke-test health check that can be pointed at any host after a deploy.",
      "Operations docs for the people who run it next: getting started, deploy checklist, hand-off template and rollback procedures.",
      "Versioned, tagged infrastructure releases.",
    ],
    results: [
      { value: "~10 min → 0.1–3 s", label: "Data retrieval time after the redesign" },
      { value: "Self-service", label: "Search, preview, download and API access" },
      { value: "Automated", label: "Orchestration, monitoring and failure alerts" },
    ],
    architecture: [
      { label: "Source", nodes: [{ name: "MS SQL Server", note: "legacy data" }] },
      { label: "Ingest", nodes: [{ name: "Airbyte", note: "EL connectors" }] },
      { label: "Warehouse", nodes: [{ name: "PostgreSQL", note: "data warehouse" }] },
      {
        label: "Transform",
        nodes: [
          { name: "dbt", note: "staging → marts" },
          { name: "Apache Airflow", note: "schedule · alerts" },
        ],
      },
      {
        label: "Serve",
        nodes: [
          { name: "Data marts + API", note: "self-service" },
          { name: "CKAN", note: "catalogue" },
        ],
      },
    ],
  },
  {
    slug: "tickstream",
    title: "Tickstream: Crypto Market Data Pipeline",
    short: "Six years of minute-level prices and a live trade stream for 20 crypto markets, priced in USD and baht — batch and streaming, from lake to warehouse to dashboard.",
    kind: "Batch + streaming pipeline",
    context: "Personal project",
    period: "Dec 2026 — ongoing",
    role: "Design and build, end to end",
    stack: [
      "Python",
      "Apache Kafka",
      "BigQuery",
      "dbt",
      "Apache Airflow",
      "DuckDB",
      "Terraform",
      "Docker",
      "Streamlit",
      "GitHub Actions",
    ],
    metric: { value: "62M rows", label: "of market data" },
    resumePoints: [
      "Backfilled 62.2M one-minute candles for 20 markets from 1,398 checksum-verified archives in 4.3 minutes, rerunnable at any step.",
      "Streamed live trades through Kafka (Redpanda) into a Parquet lake at ~50 ms median latency, committing offsets only after each write.",
      "Modelled in dbt (11 models, 29 data-quality tests) on DuckDB in CI and BigQuery in production; a daily GitHub Actions batch on the free BigQuery sandbox, query cost cut from 22 GB to 6 GB per build.",
    ],
    repo: "https://github.com/RuNoBi/tickstream",
    live: { url: "https://tickstream.streamlit.app", label: "Open the live dashboard" },
    video: {
      src: "/media/tickstream-walkthrough.mp4",
      poster: "/media/tickstream-walkthrough.jpg",
      caption: "50-second walkthrough of the live dashboard: markets, prices in baht, candles with moving averages, comparison, the live stream and the pipeline.",
    },
    overview:
      "A data pipeline for crypto market data. A batch job backfills six years of one-minute candles from Binance's public archives; a streaming job captures every live trade through Kafka. Both land in a Parquet lake, are modelled with dbt in BigQuery, scheduled by Airflow and served to a dashboard.",
    problem:
      "Market data arrives two ways at once — years of history in thousands of archive files, and a live feed that never stops. I wanted one pipeline that handles both reliably, can be rerun safely at any point, and tells me when the data is wrong.",
    built: [
      "An async backfill that downloads and SHA-256-verifies 1,398 monthly archives — 62.2M one-minute candles for 20 markets — in 4.3 minutes, idempotent and resumable.",
      "A streaming pipeline: Binance WebSocket → Kafka (Redpanda, 6 partitions, keyed by symbol) → a micro-batch sink that writes Parquet and commits offsets only after each write.",
      "dbt models from staging to marts — hourly and daily candles, returns, 30-day volatility, drawdown, correlation with Bitcoin — with 29 data tests, run on DuckDB locally and on BigQuery in production.",
      "Airflow 3 DAGs: a daily batch (land → load → build → freshness check) that runs end to end in 48 seconds on BigQuery, and an hourly job that loads the live stream into BigQuery and rebuilds its models.",
      "A third source with its own rules: the Bank of Thailand API for daily USD/THB — fetched a month per request (the API's 31-day limit), merged into the warehouse, and carried over weekends and Thai holidays so every crypto day has a baht price.",
      "A public Streamlit dashboard, in USDT or THB, for market overview, candles, drawdown, Bitcoin correlation and stream health.",
      "Terraform for the BigQuery layers and least-privilege service accounts, and CI that lints, unit-tests, runs dbt end to end on a data slice and validates the Terraform.",
    ],
    practices: [
      "Idempotent by construction: every archive maps to one Parquet path and every warehouse shard is reloaded whole, so any step can simply be rerun.",
      "At-least-once streaming, exactly-once results: Kafka offsets are committed only after a file is written, and the warehouse deduplicates on (symbol, trade id).",
      "One set of SQL, two engines: engine differences live in small dbt macros, so the same models run on DuckDB in CI and on BigQuery in production.",
      "Bugs found by measuring: a stream drifting 8 s behind (gzip on the event loop, now ~50 ms) and days cut at UTC+7 (now pinned to UTC).",
      "Production on a zero-cost budget: built for the BigQuery sandbox — sharded raw tables instead of DML, and query cost per build cut from 22 GB to 6 GB.",
      "Every change goes through GitHub Actions: lint, unit tests, an end-to-end dbt build and terraform validate.",
    ],
    results: [
      { value: "62.2M", label: "One-minute candles, 20 markets, Jan 2021 to today" },
      { value: "~50 ms", label: "Median latency, exchange to lake buffer" },
      { value: "29 tests", label: "dbt data tests, passing on DuckDB and BigQuery" },
      { value: "22 → 6 GB", label: "Query cost per build after pruning" },
    ],
    decisions: [
      {
        title: "A free warehouse without DML",
        chose: "BigQuery sandbox with one raw table per month or day, reloaded whole (idempotent without MERGE) and pruned through a view.",
        over: "Partitioned tables with MERGE, which need a billing account.",
        url: "https://github.com/RuNoBi/tickstream/blob/main/docs/adr/0001-bigquery-sandbox-sharded-tables.md",
      },
      {
        title: "One dbt project, two engines",
        chose: "DuckDB over the local lake for development and CI, BigQuery in production; engine differences live in macros.",
        over: "Two copies of the SQL, or BigQuery for every test run.",
        url: "https://github.com/RuNoBi/tickstream/blob/main/docs/adr/0002-one-dbt-project-two-engines.md",
      },
      {
        title: "At-least-once stream, exactly-once results",
        chose: "Commit Kafka offsets only after a Parquet file is written, then deduplicate on (symbol, trade id) in the warehouse.",
        over: "Committing first, which loses data on a crash.",
        url: "https://github.com/RuNoBi/tickstream/blob/main/docs/adr/0003-at-least-once-stream-idempotent-files.md",
      },
      {
        title: "A batch that doesn't need my laptop",
        chose: "The daily batch on GitHub Actions as a least-privilege service account; it publishes its own status for this page.",
        over: "An always-on scheduler host, which costs money.",
        url: "https://github.com/RuNoBi/tickstream/blob/main/docs/adr/0004-daily-batch-on-github-actions.md",
      },
    ],
    docs: [
      { label: "dbt docs and lineage", url: "https://runobi.github.io/tickstream/" },
      { label: "Architecture decision records", url: "https://github.com/RuNoBi/tickstream/tree/main/docs/adr" },
      { label: "Runbook", url: "https://github.com/RuNoBi/tickstream/blob/main/docs/runbook.md" },
      { label: "Write-up: 62M rows on BigQuery's free tier", url: "/writing/62m-rows-on-bigquery-free-tier" },
    ],
    nextSteps: [
      "Run the stream on an always-on host, so the live data has no gaps when my machine is off.",
      "A schema registry and a dead-letter topic for the stream, and consumer lag on the dashboard.",
      "Reconcile one-minute bars built from the live stream against the exchange's own candles, and report the match rate.",
    ],
    architecture: [
      {
        label: "Sources",
        nodes: [
          { name: "Binance archives", note: "monthly + daily" },
          { name: "Binance WebSocket", note: "live trades" },
          { name: "Bank of Thailand API", note: "USD/THB" },
        ],
      },
      {
        label: "Ingest",
        nodes: [
          { name: "Async backfill", note: "checksum-verified" },
          { name: "Apache Kafka", note: "Redpanda · 6 partitions" },
        ],
      },
      { label: "Lake", nodes: [{ name: "Parquet", note: "bronze klines · trades" }] },
      {
        label: "Warehouse",
        nodes: [
          { name: "BigQuery", note: "raw → staging → marts" },
          { name: "dbt", note: "29 tests" },
        ],
      },
      {
        label: "Serve",
        nodes: [
          { name: "Dashboard", note: "Streamlit" },
          { name: "Apache Airflow", note: "daily + hourly" },
        ],
      },
    ],
  },
  {
    slug: "city-issue-breach-predictor",
    title: "City Issue Breach Predictor",
    short: "Flags Bangkok Traffy Fondue complaints that are likely to breach their SLA.",
    kind: "Data pipeline + ML",
    context: "Chulalongkorn University · Project",
    period: "University project",
    role: "Data engineering & modelling",
    stack: ["Python", "Pandas", "scikit-learn", "LightGBM", "XGBoost", "TF-IDF", "BeautifulSoup", "Power BI"],
    resumePoints: [
      "Processed 700,000+ Bangkok Traffy Fondue complaint records into a cleaned 150,000-row modelling dataset with SLA and risk features.",
      "Trained and compared four models (Logistic Regression, Random Forest, XGBoost, LightGBM); LightGBM performed best (ROC-AUC 0.75 on held-out data).",
      "Built dashboards for completed and pending complaints with risk scores and human-readable explanations.",
    ],
    metric: { value: "38.8K", label: "open cases scored" },
    repo: "https://github.com/RuNoBi/city-issue-breach-predictor",
    overview:
      "An end-to-end data pipeline and prediction system for Bangkok's Traffy Fondue citizen-complaint platform. It predicts which issues are at risk of breaching their SLA and explains why, so the riskiest cases can be prioritised first.",
    problem:
      "Bangkok receives hundreds of thousands of citizen-reported issues a year, from road repairs to public safety, but there was no data-driven way to flag the cases most likely to miss their SLA, and the open data does not include an SLA target at all.",
    built: [
      "Filtered 787K raw complaint records to Bangkok reports from 2024 onwards (320K), cleaned categories, locations and timestamps, and sampled 150K rows for modelling.",
      "With no official SLA in the data, derived one per category from historical resolution times (70th to 90th percentile, by urgency) and labelled closed cases as breached or not; about 1 in 4 breach.",
      "Scraped monthly Bangkok weather (temperature, humidity, pressure) with BeautifulSoup and merged it by month.",
      "Trained and compared Logistic Regression, Random Forest, XGBoost and LightGBM with class weights for the minority breach class; LightGBM scored best (ROC-AUC 0.75 on held-out data), just ahead of Random Forest.",
      "Built a rule-based reasoning layer: TF-IDF character n-grams from the Thai complaint text, plus urgency, category, time-of-day and humidity rules, give each case a risk score, a low / medium / high level and a plain-language reason.",
      "Scored the 38.8K still-open cases and built Power BI dashboards with district maps, breach rates and per-case risk reasons for completed and pending complaints.",
    ],
    results: [
      { value: "787K", label: "Raw complaint records filtered and cleaned" },
      { value: "150K", label: "Rows in the modelling dataset" },
      { value: "0.75", label: "ROC-AUC on held-out data (LightGBM)" },
      { value: "38.8K", label: "Open cases scored with a risk level and reason" },
    ],
    architecture: [
      {
        label: "Sources",
        nodes: [
          { name: "Traffy Fondue", note: "787K complaints" },
          { name: "Weather", note: "scraped · monthly" },
        ],
      },
      { label: "Prepare", nodes: [{ name: "Pandas", note: "clean · SLA labels" }] },
      { label: "Model", nodes: [{ name: "LightGBM + 3 more", note: "breach probability" }] },
      { label: "Explain", nodes: [{ name: "TF-IDF rules", note: "risk score + reason" }] },
      { label: "Serve", nodes: [{ name: "Power BI", note: "completed · pending" }] },
    ],
  },
  {
    slug: "retail-etl-databricks",
    title: "Retail ETL on Databricks",
    short: "A cloud ETL pipeline: Databricks Job orchestration, PySpark transforms, Delta Lake output.",
    kind: "Cloud ETL",
    context: "CP Axtra · Practice project",
    period: "Jul 2025",
    role: "Data Engineer Intern",
    stack: ["Databricks", "PySpark", "Delta Lake", "SQL", "Git"],
    metric: { value: "CSV → Delta", label: "end-to-end ETL" },
    repo: "https://github.com/RuNoBi/retail-etl-databricks",
    overview:
      "A hands-on project exploring cloud ETL on Databricks, with Extract, Transform and Load notebooks chained in a Databricks Job, using the public Online Retail II dataset.",
    problem:
      "Raw retail transactions arrive messy — missing customers, no totals, timestamps that need splitting — and aren't ready for analysis.",
    built: [
      "Built an ETL pipeline as three Databricks notebooks (Extract → Transform → Load) chained in a Databricks Job.",
      "Used PySpark to clean nulls, derive TotalAmount and extract dates from raw transaction data.",
      "Aggregated per customer to total spend and invoice count.",
      "Stored the results as Delta tables for downstream analysis.",
      "Practised modular pipeline development with Git-based version control.",
    ],
    results: [
      { value: "3 tasks", label: "Extract → Transform → Load in one Databricks Job" },
      { value: "Delta Lake", label: "Analysis-ready customer summary table" },
    ],
    architecture: [
      { label: "Source", nodes: [{ name: "Online Retail II", note: "CSV" }] },
      { label: "Orchestrate", nodes: [{ name: "Databricks Job", note: "3 tasks" }] },
      { label: "Transform", nodes: [{ name: "Databricks", note: "PySpark" }] },
      { label: "Load", nodes: [{ name: "Delta Lake", note: "customer summary" }] },
    ],
  },
  {
    slug: "olist-retail-analytics",
    title: "Retail Domain Analytics on Databricks",
    short: "Customer behaviour, spending and segmentation on the Olist e-commerce dataset.",
    kind: "Analytics",
    context: "CP Axtra · Practice project",
    period: "2025",
    role: "Data Engineer Intern",
    stack: ["Databricks", "PySpark", "SQL", "Delta Lake", "matplotlib"],
    metric: { value: "3 segments", label: "VIP · Loyal · Normal" },
    repo: "https://github.com/RuNoBi/retail-analytics-olist-databricks",
    overview:
      "An independent learning project during my CP Axtra internship, exploring analytics workflows on Databricks with the public Olist Brazilian e-commerce dataset.",
    problem:
      "Order, item, payment and customer data sit in separate tables. Answering simple business questions — who spends the most, and where — means joining and modelling them first.",
    built: [
      "Created Delta tables from raw customer, order, item and payment CSVs.",
      "Used PySpark and SQL to analyse customer distribution by state, order patterns and spending.",
      "Calculated per-customer order count, total spend and average item price.",
      "Built spend-based customer segments: VIP (> 1,000), Loyal (> 500) and Normal.",
      "Visualised the spread of spend, order count and average item price, plus the segment split.",
    ],
    results: [
      { value: "5 notebooks", label: "Load → analyse → visualise → segment" },
      { value: "3 segments", label: "VIP · Loyal · Normal" },
    ],
    architecture: [
      { label: "Source", nodes: [{ name: "Olist dataset", note: "orders · payments" }] },
      { label: "Load", nodes: [{ name: "Delta tables", note: "Databricks" }] },
      { label: "Analyse", nodes: [{ name: "PySpark + SQL", note: "state · spend · orders" }] },
      { label: "Segment", nodes: [{ name: "VIP / Loyal / Normal" }] },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
