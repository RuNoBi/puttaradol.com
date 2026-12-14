// Tools and where each was actually used — no made-up proficiency bars.

export const categories = [
  "Languages",
  "Processing",
  "Ingestion & orchestration",
  "Storage & platforms",
  "Infrastructure",
  "Machine learning & BI",
] as const;

export type Category = (typeof categories)[number];

/** `learning: true` = only tried in a learning project; shown on the site (with where), left off the résumé's skills list. */
export const stack: { name: string; category: Category; usedIn: string[]; learning?: boolean; /** Longer label for the résumé, with the plain-words term recruiters search for. */ resumeName?: string }[] = [
  { name: "Python", category: "Languages", usedIn: ["UBE Group", "Tickstream", "CP Axtra", "Breach Predictor"] },
  { name: "SQL", category: "Languages", usedIn: ["UBE Group", "Tickstream", "CP Axtra", "Olist Analytics"] },

  { name: "dbt", resumeName: "dbt (data modeling)", category: "Processing", usedIn: ["UBE Group", "Tickstream"] },
  { name: "PySpark", category: "Processing", usedIn: ["CP Axtra", "Retail ETL", "Olist Analytics"] },
  { name: "Pandas", category: "Processing", usedIn: ["Breach Predictor"] },
  { name: "Spark SQL", category: "Processing", usedIn: ["CP Axtra"] },

  { name: "Apache Airflow", category: "Ingestion & orchestration", usedIn: ["UBE Group", "Tickstream"] },
  { name: "Apache Kafka", category: "Ingestion & orchestration", usedIn: ["Tickstream"], learning: true },
  { name: "Airbyte", category: "Ingestion & orchestration", usedIn: ["UBE Group"] },

  { name: "PostgreSQL", category: "Storage & platforms", usedIn: ["UBE Group"] },
  { name: "BigQuery", resumeName: "BigQuery (GCP)", category: "Storage & platforms", usedIn: ["Tickstream"] },
  { name: "DuckDB", category: "Storage & platforms", usedIn: ["Tickstream"] },
  { name: "MS SQL Server", category: "Storage & platforms", usedIn: ["UBE Group"] },
  { name: "Databricks", category: "Storage & platforms", usedIn: ["CP Axtra", "Retail ETL", "Olist Analytics"] },
  { name: "Delta Lake", category: "Storage & platforms", usedIn: ["Retail ETL", "Olist Analytics"] },
  { name: "Tencent WeData", category: "Storage & platforms", usedIn: ["CP Axtra"] },

  { name: "Docker", category: "Infrastructure", usedIn: ["UBE Group", "Tickstream"] },
  { name: "Terraform", category: "Infrastructure", usedIn: ["Tickstream"] },
  { name: "GitHub Actions", resumeName: "GitHub Actions (CI/CD)", category: "Infrastructure", usedIn: ["Tickstream"] },
  { name: "CKAN", resumeName: "CKAN (data catalog)", category: "Infrastructure", usedIn: ["UBE Group"] },
  { name: "Git / GitHub", category: "Infrastructure", usedIn: ["All projects"] },

  { name: "scikit-learn", category: "Machine learning & BI", usedIn: ["Breach Predictor"] },
  { name: "LightGBM / XGBoost", category: "Machine learning & BI", usedIn: ["Breach Predictor"] },
  { name: "Power BI", category: "Machine learning & BI", usedIn: ["Breach Predictor"] },
  { name: "matplotlib", category: "Machine learning & BI", usedIn: ["Olist Analytics"] },
];
