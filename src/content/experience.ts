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
      "Developed self-service data marts that let users search, preview, download and access data through APIs.",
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
    summary: "Built scheduled retail ETL pipelines on two cloud platforms — Databricks and Tencent WeData — using PySpark, SQL and a Medallion architecture.",
    points: [
      "Built and scheduled hourly ETL jobs on Databricks that clean, transform and aggregate retail sales data with PySpark and SQL into Delta Lake tables.",
      "Built multi-node pipeline DAGs in Tencent WeData (SQL, PySpark, Python shell and branch nodes) on COS object storage and the DLC SQL engine, with scheduling.",
      "Applied a Medallion architecture from raw to cleaned to Gold tables, including customer spend summaries and segmentation logic.",
      "Joined a multi-table retail dataset (orders, customers, products, payments) to analyse customer and product trends, delivered as three documented projects on GitHub.",
    ],
    tools: ["Python", "SQL", "PySpark", "Databricks", "Delta Lake", "Tencent WeData", "Azure Data Factory"],
    project: "retail-etl-azure-databricks",
    logo: "/logos/cp-axtra.png",
  },
];

export const education = {
  school: "Chulalongkorn University",
  degree: "Bachelor of Engineering (B.Eng.)",
  field: "Computer Engineering & Digital Technology (CEDT)",
  period: "2024 – 2027",
  note: "Year 3",
  logo: "/logos/chula.png",
  gpax: "3.06",
};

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
