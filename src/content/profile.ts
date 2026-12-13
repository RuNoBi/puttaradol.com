// All personal info lives here. Edit this file — not the components.
// Source: LinkedIn (linkedin.com/in/puttaradol) and GitHub (github.com/RuNoBi).

export const profile = {
  name: "Puttaradol",
  fullName: "Puttaradol Pongpanich",
  nickname: "Run",
  role: "Computer Engineering Student",
  headline: "I build pipelines that turn scattered data into something people can actually use.",
  summary:
    "Computer Engineering & Digital Technology student at Chulalongkorn University, with a data engineering internship at UBE Group and a BI technology traineeship at CP Axtra behind me.",
  /**
   * The one switch for "I'm looking". While `open` is true the hero, the "In 30 seconds"
   * card, the contact section and the résumé header show the co-op details below.
   * Set it to false after placement and every mention disappears at once.
   */
  availability: {
    open: true as boolean,
    label: "Data & Analytics Engineering co-op",
    period: "May – Jul 2027",
    detail: "Year 4, Term 1 · Bangkok · on-site or hybrid",
  },
  location: "Bangkok, TH",
  timezone: "Asia/Bangkok",
  siteUrl: "https://puttaradol.com",
  /** Google Search Console HTML-tag verification code (content="…"), if used. */
  googleVerification: "" as string,
  university: "Chulalongkorn University",
  program: "B.Eng. Computer Engineering & Digital Technology (CEDT)",
  focus: "ELT pipelines · data warehousing · orchestration",
  links: {
    // Leave empty to hide email everywhere on the site.
    email: "hello@puttaradol.com",
    /** Hidden on screen, printed on the PDF résumé (still in the /resume page source). */
    phone: "061-564-3043",
    github: "https://github.com/RuNoBi",
    linkedin: "https://www.linkedin.com/in/puttaradol/",
    instagram: "https://www.instagram.com/run_ptrd/",
  },
} as const;

/** "In 30 seconds" — the recruiter summary right under the hero. */
const lookingFor = {
  label: "Looking for",
  value: profile.availability.label,
  detail: `${profile.availability.period} · Bangkok · on-site or hybrid`,
  accent: false,
};

export const glance = [
  ...(profile.availability.open ? [lookingFor] : []),
  {
    label: "Experience",
    value: "2 internships",
    detail: "UBE Group (2026) · CP Axtra (2025)",
    accent: false,
  },
  {
    label: "Strongest at",
    value: "ELT pipelines & warehousing",
    detail: "SQL · Python · dbt · Airflow · Spark / Databricks",
    accent: false,
  },
  {
    label: "Proof",
    value: "~10 min → 0.1–3 s",
    detail: "Data retrieval time at UBE, after the new warehouse and marts",
    accent: true,
  },
];

/** Big numbers for the About section. Every figure comes from real work. */
export const stats = [
  { key: "internships", value: "2", label: "Internships", detail: "UBE Group · CP Axtra" },
  { key: "records_processed", value: "700K+", label: "Complaint records processed", detail: "City Issue Breach Predictor" },
  { key: "query_latency", value: "0.1–3 s", label: "Data retrieval, down from ~10 minutes", detail: "UBE warehouse & marts" },
  { key: "models_compared", value: "5", label: "ML models trained & compared", detail: "SLA breach prediction" },
] as const;

/** "How I work" — pipeline stages with the tools actually used at each. */
export const pipeline = [
  {
    id: "ingest",
    title: "Ingest",
    text: "Pull data out of the systems that own it — legacy databases, files, APIs — without breaking them.",
    tools: ["Airbyte", "Azure Data Factory", "MS SQL Server"],
  },
  {
    id: "store",
    title: "Store",
    text: "Land it somewhere structured and queryable, with a clear home for raw, cleaned and modelled data.",
    tools: ["PostgreSQL", "Delta Lake", "Databricks"],
  },
  {
    id: "transform",
    title: "Transform",
    text: "Model it into tables people understand — staging, warehouse, then marts built for real questions.",
    tools: ["dbt", "PySpark", "SQL"],
  },
  {
    id: "orchestrate",
    title: "Orchestrate",
    text: "Schedule, monitor and alert, so the pipeline runs itself and failures surface before users notice.",
    tools: ["Apache Airflow", "Docker"],
  },
  {
    id: "serve",
    title: "Serve",
    text: "Put the data where it's used — self-service marts, APIs, catalogues and dashboards.",
    tools: ["Data marts + API", "CKAN", "Power BI"],
  },
] as const;
