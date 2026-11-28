export const profile = {
  name: "Raghav Khandelwal",
  role: "Data Quality and Applied AI Engineer",
  intro:
    "I build data pipelines and the quality checks around them, first for enterprise analytics and now for AI training data.",
  about: [
    "I studied Chemical Engineering at SVNIT Surat, with a minor in Computer Engineering, and moved into data engineering in 2023. At Deloitte I built ETL pipelines and reporting for Oil & Gas production revenue data. Since 2025 I've been at Syniti, working on Finance and Supply Chain data.",
    "The thread through all of it is data quality: making sure data is complete, unique and reconciled before anyone relies on it. My side project applies the same idea to AI training data.",
  ],
  now: [
    {
      label: "Job",
      title: "Data Consultant, Data Engineer at Syniti",
      detail: "Since March 2025 · Remote, India",
    },
    {
      label: "Side project",
      title: "Applied AI and Data Engineer",
      detail: "Agents and synthetic data generation for STEM · Since 2026",
      caseId: "agents",
    },
  ],
  email: "raghavrakh@gmail.com",
  linkedin: "https://www.linkedin.com/in/raghav-khandelwal-253489196/",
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
  "Python", "SQL", "PySpark", "Databricks", "Airflow", "dbt", "Claude Code", "Prompt engineering", "Agent orchestration",
];

export const caseStudies = [
  {
    id: "agents",
    short: "Agents and synthetic data",
    title: "Agents for training data quality and synthetic data generation",
    source: "Side project",
    highlight: "Agent orchestration",
    summary:
      "I build agents with Claude Code, custom skills and prompt engineering, and orchestrate them to check training data and generate synthetic data for STEM fields.",
    points: [
      "Validation code and agents catch data quality problems before the data is used to train a model.",
      "One example is packaging agentic tasks for life sciences.",
    ],
    flow: [
      { label: "Claude Code + skills", note: "Build the agents" },
      { label: "Orchestration", note: "Run agents together" },
      { label: "Quality checks", note: "Validate the data" },
      { label: "Synthetic data generation", note: "STEM, e.g. life sciences" },
      { label: "Model training", note: "Clean data in" },
    ],
    stack: ["Claude Code", "Agent skills", "Prompt engineering", "Agent orchestration"],
  },
  {
    id: "data-quality",
    short: "Data quality framework",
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
    id: "oil-gas",
    short: "Oil & Gas pipelines",
    title: "Oil & Gas production revenue pipelines",
    source: "Deloitte",
    highlight: "6 hrs to 4 hrs",
    summary:
      "High-volume Oil & Gas production revenue data came from multiple source systems. I designed and built the scalable ETL pipelines in Python and SQL that bring it together.",
    points: [
      "Tuned SQL queries, stored procedures, window functions and execution plans for the reporting layer.",
      "Built 20+ Power BI dashboards on optimized semantic models with DAX, row-level security and incremental refresh.",
      "Supported production deployments, release validation and cutover activities.",
    ],
    result:
      "Pipeline runtime cut from 6 hours to 4, weekly reporting from 4 hours to 20 minutes, and near real-time production revenue KPIs for executives.",
    flow: [
      { label: "Source systems", note: "Production revenue data" },
      { label: "Python + SQL ETL", note: "Integrate sources" },
      { label: "Optimized SQL", note: "Tuned queries and procedures" },
      { label: "Semantic models", note: "DAX, RLS, incremental refresh" },
      { label: "Power BI", note: "Executive revenue KPIs" },
    ],
    stack: ["Python", "SQL", "Power BI", "DAX", "Row-Level Security"],
  },
  {
    id: "platform",
    short: "Enterprise data platform",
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
    alongside: {
      label: "Alongside Syniti",
      title: "Side project: Applied AI and Data Engineer",
      period: "2026 to Present",
      text: "Agents built with Claude Code that check training data and generate synthetic data for STEM.",
      caseId: "agents",
    },
  },
  {
    company: "Deloitte Consulting USI",
    role: "Analyst, Data Engineering",
    period: "July 2023 to February 2025",
    location: "Bengaluru, India",
    points: [
      "Built ETL pipelines in Python and SQL for Oil & Gas production revenue data and cut pipeline runtime from 6 hours to 4.",
      "Tuned SQL queries, stored procedures and execution plans, taking weekly reporting from 4 hours to 20 minutes.",
      "Built 20+ Power BI dashboards with DAX, row-level security and incremental refresh for executive revenue KPIs.",
      "Designed an agentic workflow for data profiling, quality-rule analysis, exception investigation and root-cause identification.",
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
    items: ["Claude Code", "Agent skills", "Prompt engineering", "Agent orchestration", "Synthetic data generation", "Agentic workflows"],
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
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
];
