export const profile = {
  name: "Raghav Khandelwal",
  role: "Data Quality and Applied AI Engineer",
  intro:
    "I build data pipelines and the quality checks around them. These days I also build agents and prepare synthetic data for STEM fields like life sciences, so AI models learn from better data.",
  about: [
    "I'm a data quality engineer with 3+ years in data engineering. I started on enterprise pipelines for Finance and Supply Chain data, running about 100 GB per cycle on Databricks, PySpark and Airflow while keeping a 99.7% data quality SLA.",
    "Now I work as an applied AI engineer. I build agents and get them to work reliably, and I prepare synthetic data for STEM domains. One example is packaging agentic tasks for life sciences. The goal is the same as before: data you can trust, this time for training and testing models.",
  ],
  email: "raghavrakh@gmail.com",
  linkedin: "https://linkedin.com/in/raghav-khandelwal",
  github: "https://github.com/rkraghavkh18",
  resume: "Raghav_Khandelwal_Resume.pdf",
};

export const metrics = [
  { value: "3+", label: "Years in data engineering" },
  { value: "100 GB", label: "Processed per pipeline cycle" },
  { value: "99.7%", label: "Data quality SLA" },
  { value: "25 hrs", label: "Manual work saved per week" },
];

export const coreStack = [
  "Python", "PySpark", "SQL", "Databricks", "Delta Lake", "Airflow", "dbt", "Kafka", "Agentic AI",
];

export const caseStudies = [
  {
    title: "Data quality framework for 100 GB per cycle",
    source: "Syniti",
    highlight: "99.7% data quality SLA",
    summary:
      "Finance and Supply Chain data comes in from multiple source systems, about 100 GB each cycle. I built the checks that decide whether it is fit for reporting.",
    points: [
      "dbt and Great Expectations run schema validation, reconciliation, uniqueness and audit checks inside the pipeline.",
      "Airflow DAGs run the batch pipelines and Kafka streaming ingestion, with monitoring and failure recovery.",
    ],
    result: "99.7% data quality SLA held consistently. Over 25 hours of manual work saved every week.",
    flow: [
      { label: "Source systems + Kafka", note: "Batch and streaming" },
      { label: "Airflow", note: "Orchestration" },
      { label: "Databricks + PySpark", note: "Transform on Delta Lake" },
      { label: "dbt + Great Expectations", note: "Quality checks" },
      { label: "Reporting", note: "Analytics-ready data" },
    ],
    stack: ["Databricks", "PySpark", "Airflow", "Kafka", "dbt", "Great Expectations"],
  },
  {
    title: "Agentic workflow for data quality investigation",
    source: "Deloitte",
    highlight: "Agentic AI",
    summary:
      "I designed a workflow where each agent owns one step of a data quality investigation and works from SQL and metadata.",
    points: [
      "Separate agents for data profiling, quality-rule analysis, exception investigation and root-cause identification.",
    ],
    result: "An exception goes from detection to an identified root cause using SQL and metadata.",
    flow: [
      { label: "Profiling agent", note: "Data profiling" },
      { label: "Rule agent", note: "Quality-rule analysis" },
      { label: "Investigation agent", note: "Exception investigation" },
      { label: "Root-cause agent", note: "Root cause" },
    ],
    stack: ["Agentic AI", "SQL", "Metadata"],
  },
  {
    title: "Enterprise data platform pipeline",
    source: "Project",
    highlight: "About 40% faster",
    summary:
      "An end-to-end pipeline that brings REST API and flat-file data into one analytical platform.",
    points: [
      "Metadata-driven Azure Data Factory pipelines handle ingestion, incremental loading and error handling.",
      "Bronze, Silver and Gold layers on Delta Lake feed Power BI reporting.",
      "PySpark jobs tuned with broadcast joins, partition pruning and caching.",
    ],
    result: "Pipeline runtime down by about 40%.",
    flow: [
      { label: "REST APIs + flat files", note: "Sources" },
      { label: "Azure Data Factory", note: "Ingestion" },
      { label: "Bronze", note: "Raw" },
      { label: "Silver", note: "Validated" },
      { label: "Gold", note: "Analytics-ready" },
      { label: "Power BI", note: "Reporting" },
    ],
    stack: ["Databricks", "PySpark", "Delta Lake", "Azure Data Factory", "Power BI"],
  },
];

export const experience = [
  {
    company: "Syniti",
    role: "Data Consultant, Data Engineer",
    period: "March 2025 to Present",
    location: "Remote, India",
    current: true,
    points: [
      "Built ETL/ELT pipelines on Databricks, PySpark and Delta Lake that process about 100 GB of Finance and Supply Chain data from multiple source systems.",
      "Set up a data quality framework with dbt and Great Expectations that holds a 99.7% data quality SLA.",
      "Built Airflow DAGs for batch pipelines and Kafka streaming ingestion, which cut manual work by over 25 hours a week.",
      "Built parameterized Azure Data Factory pipelines that run Databricks notebooks across dev, test and production.",
    ],
  },
  {
    company: "Deloitte Consulting USI",
    role: "Analyst, Data Engineering",
    period: "July 2023 to February 2025",
    location: "Bengaluru, India",
    current: false,
    points: [
      "Built ETL pipelines in Python and SQL for Oil & Gas production revenue data and cut pipeline runtime from 6 hours to 4.",
      "Designed an agentic workflow for data profiling, quality-rule analysis, exception investigation and root-cause identification.",
      "Tuned SQL queries, stored procedures and execution plans, taking weekly reporting from 4 hours to 20 minutes.",
      "Built 20+ Power BI dashboards with DAX, row-level security and incremental refresh for executive revenue KPIs.",
    ],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "PySpark", "SQL (T-SQL)", "Bash"],
  },
  {
    group: "AI and agents",
    items: ["Agentic workflows", "Synthetic data preparation", "Automated data profiling", "Root-cause analysis"],
  },
  {
    group: "Data platform",
    items: ["Databricks", "Delta Lake", "Apache Spark", "Unity Catalog", "Azure Data Factory", "Snowflake"],
  },
  {
    group: "Pipelines",
    items: ["Airflow", "dbt", "Kafka", "ETL / ELT", "Batch and streaming"],
  },
  {
    group: "Data quality",
    items: ["Great Expectations", "Schema validation", "Reconciliation", "Anomaly detection", "Audit controls", "Data lineage"],
  },
  {
    group: "Databases and tools",
    items: ["PostgreSQL", "MySQL", "SQL Server", "Power BI", "Git", "Docker", "Azure DevOps"],
  },
];

export const awards = [
  {
    title: "Deloitte Spot Award",
    body: "For high-impact data engineering work and successful production deployments.",
  },
  {
    title: "Recognized by Syniti leadership",
    body: "For delivering enterprise cloud data migration work on tight timelines.",
  },
  {
    title: "Student General Secretary, SVNIT (2022 to 2023)",
    body: "Represented 5,000+ students and organized the first SVNIT Ideathon.",
  },
];

export const education = {
  school: "Sardar Vallabhbhai National Institute of Technology, Surat",
  degree: "B.Tech, Chemical Engineering with a minor in Computer Engineering",
  period: "2019 to 2023",
  detail: "CGPA 8.28",
};

export const sections = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
