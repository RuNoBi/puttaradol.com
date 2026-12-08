// Long-form write-ups. Text uses `backticks` for inline code; nothing else is parsed.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang: string; text: string }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "note"; text: string };

export type Article = {
  slug: string;
  title: string;
  dek: string;
  date: string; // ISO day
  readMinutes: number;
  tags: string[];
  /** The case study this article belongs to. */
  project?: string;
  blocks: Block[];
};

export const articles: Article[] = [
  {
    slug: "62m-rows-on-bigquery-free-tier",
    title: "62M rows on BigQuery's free tier",
    dek: "Running a production warehouse on the BigQuery sandbox — no billing account, no DML, tables that expire after 60 days — and why the first build read 22 GB.",
    date: "2026-12-09",
    readMinutes: 7,
    tags: ["BigQuery", "dbt", "Cost", "Data modelling"],
    project: "tickstream",
    blocks: [
      {
        type: "p",
        text: "Tickstream keeps six years of one-minute candles for 20 crypto markets — 62.2 million rows — plus a live trade stream, and rebuilds its models every day. I gave it one rule: it has to cost nothing and need no credit card. That rules out most of a normal warehouse design, and the constraints turned out to be the most interesting part of the project.",
      },
      { type: "h2", text: "The constraint" },
      {
        type: "p",
        text: "BigQuery's sandbox is a real BigQuery project without a billing account. It gives you 10 GB of storage and 1 TB of queries a month, and takes away three things a warehouse usually leans on:",
      },
      {
        type: "list",
        items: [
          "No DML. `MERGE`, `UPDATE` and `DELETE` are unavailable, so there is no upsert.",
          "No Cloud Storage, so there is no external lake to query from.",
          "Every table and partition expires 60 days after it is written.",
        ],
      },
      {
        type: "p",
        text: "The raw minute bars are about 6.6 GB. That fits under the cap once — not twice — and the usual answer to “load new data idempotently” is exactly the statement the sandbox forbids.",
      },
      { type: "h2", text: "Idempotent without MERGE" },
      {
        type: "p",
        text: "Instead of one partitioned table, raw data is sharded: one table per month for candles (`klines_YYYYMM`) and one per day for live trades (`trades_YYYYMMDD`). Every load replaces a whole shard with `WRITE_TRUNCATE`. Loading March twice gives the same March, so any step can be rerun after a failure without thinking about duplicates. Models read all shards through a wildcard table, and the shard's suffix comes along as a column:",
      },
      {
        type: "code",
        lang: "sql",
        text: `-- stg_klines (a view on BigQuery)
with source as (
    select *, _TABLE_SUFFIX as shard        -- '202403' for klines_202403
    from tickstream_raw.\`klines_*\`
)
select symbol, open_time, open, high, low, close, ..., shard
from source
qualify row_number() over (
    partition by shard, symbol, open_time   -- a minute only lives in its own month
    order by length(source_file) asc        -- the monthly archive wins over daily files
) = 1`,
      },
      {
        type: "p",
        text: "On BigQuery `stg_klines` is a view, so the minute bars are stored once. Everything downstream — hourly and daily candles, returns, volatility, drawdown, correlation — is a small aggregate table.",
      },
      { type: "h2", text: "The 22 GB surprise" },
      {
        type: "p",
        text: "The first full `dbt build` on BigQuery billed 22 GB. At one build a day that is two-thirds of the monthly quota for one job, before the live stream or the dashboard. Splitting bytes billed by node showed the models were fine; the data tests were the problem. Each test on the minute bars re-read the whole history through the view — about 2.1 GB a test.",
      },
      {
        type: "p",
        text: "BigQuery skips shards of a wildcard table only when it can see a filter on `_TABLE_SUFFIX`. Behind a view with a window function, that filter only gets pushed down if the column is part of the window's `partition by`. The first version deduplicated on `(symbol, open_time)`, so a filter on the month never reached the tables.",
      },
      {
        type: "p",
        text: "The fix was one column. Exposing the suffix as `shard` and adding it to the dedupe window is safe — a minute is only ever stored in its own month's shard — and it lets a filter on `shard` prune tables through the view. A test over the last week now reads 0.007 GB instead of 2.1 GB.",
      },
      {
        type: "stats",
        items: [
          { value: "22 → 6 GB", label: "billed per full build" },
          { value: "2.1 → 0.007 GB", label: "per minute-bar test" },
          { value: "36 s", label: "full build on BigQuery" },
        ],
      },
      { type: "h2", text: "Test what can change" },
      {
        type: "p",
        text: "History is immutable once a month is loaded, so re-testing 2021 every morning buys nothing. On BigQuery the minute-bar tests run on the shards touching the last seven days; the trade tests run on today's shard. DuckDB in CI still tests every row of its slice, with the same SQL:",
      },
      {
        type: "code",
        lang: "yaml",
        text: `# dbt_project.yml
vars:
  bq_test_window: "shard >= format_date('%Y%m', date_sub(current_date(), interval 7 day))"

# _staging.yml
data_tests:
  - dbt_utils.unique_combination_of_columns:
      arguments: { combination_of_columns: [symbol, open_time] }
      config:
        where: "{{ var('bq_test_window') if target.type == 'bigquery' else none }}"`,
      },
      {
        type: "p",
        text: "This is a deliberate trade-off, not a shortcut: a bad reload of an old month would not be caught by the daily tests. The loader is the guard there — each archive is SHA-256-verified against Binance's checksum before it is written.",
      },
      { type: "h2", text: "Keeping history alive" },
      {
        type: "p",
        text: "The 60-day expiry would quietly delete every month that is not reloaded. Updating a table's expiry is a metadata call and costs nothing, so the daily job pushes every raw table's expiry 59 days out. History never ages out as long as the job runs — and if it ever does, the history load is idempotent and can be rerun.",
      },
      { type: "h2", text: "The monthly budget" },
      {
        type: "p",
        text: "With the pruning in place, the steady state fits with room to spare. The hourly stream load replaces today's trade shard, rebuilds the stream models and tests only today; I measured about 0.28 GB for a run with 1.6M trades and plan for 0.6 GB on average.",
      },
      {
        type: "list",
        items: [
          "Daily batch: ~6 GB × 30 ≈ 180 GB.",
          "Hourly stream load: ~0.6 GB × 720 ≈ 430 GB.",
          "Public dashboard: every query capped at 2 GB billed and cached for ten minutes, so visitors share results; tabs query only when opened, and the freshness table reads metadata instead of scanning.",
        ],
      },
      {
        type: "p",
        text: "That is roughly 60% of the free terabyte, and the dashboard runs as a read-only identity that can see the marts and nothing else.",
      },
      { type: "h2", text: "What I'd change with a billing account" },
      {
        type: "p",
        text: "Partitioned and clustered tables with `MERGE`, a Cloud Storage lake instead of a local one, and slim CI that only builds what changed. None of that needs new models — the engine differences already live in a few dbt macros, and the lake bucket is one Terraform flag.",
      },
      {
        type: "note",
        text: "The lesson I'll keep: measure bytes per node before optimising anything. The expensive part was not where I expected, and the fix was a column, not a cluster.",
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
