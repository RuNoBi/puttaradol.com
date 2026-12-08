import { brandPaths } from "./brandPaths";

/**
 * A one-colour mark for a tool: its brand logo where a public mark exists,
 * otherwise a simple glyph for what the tool is (database, cloud, chart…).
 * Inherits the text colour, so it stays quiet until hovered.
 */

type Glyph = "database" | "cloud" | "chart" | "tree" | "text" | "layers" | "catalog" | "transform" | "stream" | "check";

// Outline glyphs on a 24px grid (stroke = currentColor).
const glyphs: Record<Glyph, string> = {
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  cloud: "M7 18h10.5a4.5 4.5 0 0 0 .6-8.96A6 6 0 0 0 6.4 10.1 4 4 0 0 0 7 18Z",
  chart: "M4 20V4m0 16h16M8 16v-4m4 4V8m4 8v-6",
  tree: "M12 3v4m0 0-5 5m5-5 5 5M7 12v3m10-3v3M5 15h4v4H5zm10 0h4v4h-4z",
  text: "M5 6h14M5 10h14M5 14h9M5 18h6",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5",
  catalog: "M5 4h11l3 3v13H5zM9 10h6m-6 4h6m-6 4h3",
  transform: "M4 7h13m0 0-3-3m3 3-3 3M20 17H7m0 0 3-3m-3 3 3 3",
  stream: "M3 8c3 0 3-3 6-3s3 3 6 3 3-3 6-3M3 14c3 0 3-3 6-3s3 3 6 3 3-3 6-3M3 20c3 0 3-3 6-3s3 3 6 3 3-3 6-3",
  check: "M4 4h16v16H4zM8 12l3 3 5-6",
};

const lookup: Record<string, { brand: string } | { glyph: Glyph }> = {
  python: { brand: "python" },
  postgresql: { brand: "postgresql" },
  pyspark: { brand: "spark" },
  "spark sql": { brand: "spark" },
  "apache spark": { brand: "spark" },
  pandas: { brand: "pandas" },
  "apache airflow": { brand: "airflow" },
  airflow: { brand: "airflow" },
  airbyte: { brand: "airbyte" },
  databricks: { brand: "databricks" },
  docker: { brand: "docker" },
  git: { brand: "git" },
  "git / github": { brand: "git" },
  "scikit-learn": { brand: "scikitlearn" },
  sql: { glyph: "database" },
  "ms sql server": { glyph: "database" },
  "delta lake": { glyph: "layers" },
  dbt: { glyph: "transform" },
  "azure data factory": { glyph: "cloud" },
  "tencent wedata": { glyph: "cloud" },
  ckan: { glyph: "catalog" },
  "power bi": { glyph: "chart" },
  matplotlib: { glyph: "chart" },
  lightgbm: { glyph: "tree" },
  xgboost: { glyph: "tree" },
  "lightgbm / xgboost": { glyph: "tree" },
  "tf-idf": { glyph: "text" },
  "apache kafka": { glyph: "stream" },
  kafka: { glyph: "stream" },
  bigquery: { glyph: "database" },
  duckdb: { glyph: "database" },
  terraform: { glyph: "cloud" },
  streamlit: { glyph: "chart" },
  "github actions": { glyph: "check" },
};

export function ToolIcon({ name, className = "size-3.5" }: { name: string; className?: string }) {
  const hit = lookup[name.trim().toLowerCase()];
  if (!hit) return null;
  if ("brand" in hit) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor">
        <path d={brandPaths[hit.brand]} />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={glyphs[hit.glyph]} />
    </svg>
  );
}

/** A tool chip: mark + name. */
export function ToolTag({ name }: { name: string }) {
  return (
    <span className="group/tool inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[0.72rem] leading-none text-muted transition-colors duration-300 hover:border-accent/50 hover:text-text">
      <span className="text-muted transition-colors duration-300 group-hover/tool:text-accent">
        <ToolIcon name={name} className="size-3" />
      </span>
      {name}
    </span>
  );
}
