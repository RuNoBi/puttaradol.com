// Source: LinkedIn experience, education and certifications.

export type Role = {
  company: string;
  title: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  tools: string[];
  project?: string; // slug of a related case study
  logo?: string; // path under /public
};

export const experience: Role[] = [
  {
    company: "UBE Group (Thailand)",
    title: "Data Engineer Intern",
    type: "Internship · On-site",
    period: "May – Jul 2026",
    location: "Rayong, Thailand",
    summary: "Built an end-to-end ELT platform that turned fragmented legacy data into a warehouse and self-service data marts.",
    points: [
      "Designed and implemented an end-to-end ELT pipeline to centralise fragmented legacy data into a structured data warehouse and data marts.",
      "Built ingestion and transformation workflows with Airbyte, PostgreSQL, dbt and Apache Airflow, with Microsoft SQL Server as the legacy source.",
      "Implemented automated orchestration, pipeline monitoring and failure alerts to improve reliability and reduce manual intervention.",
      "Developed self-service data marts that let users search, preview, download and access data through APIs, plus an LLM-powered RAG chatbot (Gemini API + vector database) that answers plain-language questions using warehouse data.",
      "Improved data retrieval from about 10 minutes to 0.1–3 seconds through the redesigned architecture.",
    ],
    tools: ["SQL", "Airbyte", "PostgreSQL", "dbt", "Airflow", "MS SQL Server", "Docker"],
    project: "ube-elt-platform",
    logo: "/logos/ube.png",
  },
  {
    company: "CP Axtra",
    title: "Data Engineer Intern",
    type: "Internship · Hybrid · BI Technology Trainee Program",
    period: "May – Jul 2025",
    location: "Bangkok, Thailand",
    summary: "A trainee programme where I learned cloud data engineering hands-on, building practice ETL workflows on Databricks and Tencent WeData with public retail datasets.",
    points: [
      "Learned cloud data engineering through guided practice: built sample ETL workflows on Databricks (notebooks chained in a Databricks Job) with public retail data.",
      "Explored Tencent WeData by building a sample ETL workflow with DLC SQL nodes, from a raw TDSQL table to a TCHouse customer summary.",
      "Wrote PySpark transformations for cleaning, aggregation and customer spend summaries, stored as Delta Lake tables.",
      "Documented the practice work as three public projects on GitHub.",
    ],
    tools: ["Python", "SQL", "PySpark", "Databricks", "Delta Lake", "Tencent WeData"],
    project: "retail-etl-databricks",
    logo: "/logos/cp-axtra.png",
  },
];

export const education = {
  school: "Chulalongkorn University",
  degree: "Bachelor of Engineering (B.Eng.)",
  field: "Computer Engineering & Digital Technology (CEDT)",
  period: "2024 – 2027",
  note: "2024 – 2027",
  logo: "/logos/chula.png",
  gpax: "3.06",
};

export const awards = [
  {
    name: "Finalist (top 6 teams) — CEDT Sandbox Hackathon",
    date: "2025",
    project: "Smart Food Waste Assistant",
    points: [
      "An AI-assisted app concept that helps households cut food waste by tracking expiry dates, with reminders and AI-suggested recipes.",
      "Designed the system workflow and user experience, and pitched a working concept as a team under competition time limits.",
    ],
  },
];

export const certifications = [
  {
    name: "Certificate of Internship — Data Engineering",
    issuer: "UBE Group (Thailand)",
    date: "Jul 2026",
    image: "/certificates/ube-internship.jpg",
    width: 1100,
    height: 756,
  },
  {
    name: "Business Intelligence Technology Trainee Program",
    issuer: "CP Axtra",
    date: "Aug 2025",
    // Cropped to the certifying paragraph (no signatures or contact details).
    image: "/certificates/cp-axtra-trainee.jpg",
    width: 1000,
    height: 495,
  },
];
