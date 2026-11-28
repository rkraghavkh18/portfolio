export const profile = {
  name: "Raghav Khandelwal",
  role: "Data & AI Engineer",
  tagline:
    "I build enterprise-scale data pipelines, data quality frameworks and AI-enabled data solutions.",
  summary:
    "Data Engineer with 3+ years of experience building enterprise-scale data pipelines, data quality frameworks, and AI-enabled data solutions across Finance and Supply Chain domains. Experienced in Python, PySpark, SQL, Databricks, Delta Lake, Airflow, and Azure, with hands-on work in data quality, reconciliation, and agentic AI workflows. Built and governed pipelines processing 100 GB per cycle while maintaining a 99.7%+ data quality SLA, and developed AI-driven automation to improve data validation, analysis, and operational efficiency.",
  location: "India — open to remote",
  email: "raghavrakh@gmail.com",
  linkedin: "https://linkedin.com/in/raghav-khandelwal",
  github: "https://github.com/rkraghavkh18",
  resume: "Raghav_Khandelwal_Resume.pdf",
};

export const metrics = [
  { value: "3+", label: "Years in data engineering" },
  { value: "100 GB", label: "Processed per pipeline cycle" },
  { value: "99.7%", label: "Data quality SLA sustained" },
  { value: "25 hrs", label: "Manual effort removed weekly" },
];

export const experience = [
  {
    company: "Syniti",
    role: "Data Consultant — Data Engineer",
    period: "March 2025 — Present",
    location: "Remote, India",
    current: true,
    stack: ["Databricks", "PySpark", "Delta Lake", "Airflow", "dbt", "Azure Data Factory", "Kafka"],
    points: [
      "Designed and implemented scalable ETL/ELT pipelines using Databricks, PySpark, Apache Spark, SQL, Delta Lake and cloud storage to process ~100 GB of enterprise Finance and Supply Chain data from multiple source systems.",
      "Optimized distributed PySpark workloads with partition pruning, broadcast joins, caching and Delta Lake optimization, cutting execution time on large-scale Finance datasets.",
      "Built and maintained Apache Airflow DAGs orchestrating batch pipelines and Kafka streaming ingestion with automated scheduling, dependency management, monitoring and failure recovery — removing 25+ hours of manual effort per week.",
      "Implemented an enterprise data quality framework with dbt and Great Expectations covering schema validation, reconciliation, uniqueness and audit checks, consistently holding a 99.7% data quality SLA.",
      "Developed parameterized ingestion pipelines in Azure Data Factory, orchestrating Databricks notebooks and cloud storage workflows across dev, test and production.",
      "Partnered with business analysts and functional teams to design integration workflows, improve pipeline reliability and deliver analytics-ready datasets for enterprise reporting.",
    ],
  },
  {
    company: "Deloitte Consulting USI",
    role: "Analyst — Data Engineering",
    period: "July 2023 — February 2025",
    location: "Bengaluru, Karnataka, India",
    current: false,
    stack: ["Python", "SQL", "Power BI", "DAX", "Agentic AI", "Agile"],
    points: [
      "Designed and developed scalable ETL pipelines in Python and SQL over high-volume Oil & Gas production revenue datasets, integrating multiple source systems and reducing pipeline runtime from 6 hours to 4.",
      "Designed an agentic workflow where specialized agents perform data profiling, quality-rule analysis, exception investigation and root-cause identification using SQL and metadata.",
      "Developed 20+ enterprise Power BI dashboards on optimized semantic models with DAX, row-level security and incremental refresh, giving executives near real-time revenue KPI visibility.",
      "Optimized complex SQL queries, stored procedures, window functions and execution plans — weekly reporting runtime dropped from 4 hours to 20 minutes.",
      "Delivered 20+ Agile sprint stories while supporting production deployments, release validation, cutover activities and defect resolution with cross-functional teams.",
    ],
  },
];

export const coreStack = [
  "Python", "PySpark", "SQL", "Databricks", "Delta Lake", "Airflow", "dbt", "Kafka", "Azure Data Factory",
];

export const caseStudies = [
  {
    title: "Enterprise Data Platform Pipeline",
    source: "Project",
    highlight: "~40% faster pipeline runtime",
    problem:
      "REST API and flat-file sources needed to land in one centralized analytical platform, with ingestion that scales to new sources without a new pipeline for each one.",
    approach: [
      "Metadata-driven ingestion framework: parameterized Azure Data Factory pipelines read source definitions and handle automated ingestion, incremental loading and error handling.",
      "Bronze-Silver-Gold (Medallion) architecture on Delta Lake, so data quality improves layer by layer and transformations are reusable.",
      "Distributed PySpark transformations tuned with broadcast joins, partition pruning and caching.",
    ],
    result:
      "Pipeline runtime reduced by roughly 40%, with analytics-ready Gold tables feeding downstream Power BI reporting.",
    flow: [
      { label: "REST APIs + flat files", note: "Sources" },
      { label: "Azure Data Factory", note: "Metadata-driven ingestion" },
      { label: "Bronze", note: "Raw, Delta Lake" },
      { label: "Silver", note: "Validated, conformed" },
      { label: "Gold", note: "Analytics-ready" },
      { label: "Power BI", note: "Reporting" },
    ],
    stack: ["Databricks", "PySpark", "Delta Lake", "Azure Data Factory", "Power BI", "SQL"],
  },
  {
    title: "Data Quality Framework at 100 GB per Cycle",
    source: "Syniti",
    highlight: "99.7% data quality SLA",
    problem:
      "Roughly 100 GB of enterprise Finance and Supply Chain data arrives from multiple source systems each cycle, and it has to meet a measurable quality bar before it reaches reporting and downstream applications.",
    approach: [
      "Enterprise data quality framework built on dbt and Great Expectations: schema validation, reconciliation, uniqueness and audit checks run as part of the pipeline.",
      "Apache Airflow DAGs orchestrate batch pipelines and Kafka streaming ingestion with scheduling, dependency management, monitoring and failure recovery.",
      "PySpark workloads optimized with partition pruning, broadcast joins, caching and Delta Lake optimization.",
    ],
    result:
      "A 99.7% data quality SLA held consistently, and more than 25 hours of manual operational effort removed every week.",
    flow: [
      { label: "Source systems + Kafka", note: "Batch and streaming" },
      { label: "Airflow DAGs", note: "Orchestration, recovery" },
      { label: "Databricks + PySpark", note: "Transform on Delta Lake" },
      { label: "dbt + Great Expectations", note: "Validate, reconcile, audit" },
      { label: "Analytics-ready data", note: "Enterprise reporting" },
    ],
    stack: ["Databricks", "PySpark", "Airflow", "Kafka", "dbt", "Great Expectations", "Delta Lake"],
  },
  {
    title: "Agentic Workflow for Data Quality Investigation",
    source: "Deloitte",
    highlight: "Agentic AI",
    problem:
      "Investigating a data quality exception means profiling the data, checking it against quality rules and tracing the failure to its cause, step by step, by hand.",
    approach: [
      "Designed an agentic workflow in which specialized agents each own one step: data profiling, quality-rule analysis, exception investigation and root-cause identification.",
      "Agents work from SQL and metadata, so every finding is grounded in the data itself.",
    ],
    result:
      "A workflow that takes an exception from detection to an identified root cause using SQL and metadata.",
    flow: [
      { label: "Profiling agent", note: "Data profiling" },
      { label: "Rule agent", note: "Quality-rule analysis" },
      { label: "Investigation agent", note: "Exception investigation" },
      { label: "Root-cause agent", note: "Root-cause identification" },
    ],
    stack: ["Agentic AI", "SQL", "Metadata", "Python"],
  },
  {
    title: "Reporting Performance for Production Revenue Data",
    source: "Deloitte",
    highlight: "4 hours to 20 minutes",
    problem:
      "Weekly reporting on high-volume Oil & Gas production revenue data took 4 hours to run, and the ETL pipelines feeding it took 6.",
    approach: [
      "Optimized complex SQL queries, stored procedures, window functions and execution plans.",
      "Rebuilt the ETL pipelines in Python and SQL to integrate data from multiple source systems.",
      "Delivered 20+ Power BI dashboards on optimized semantic models with DAX, row-level security and incremental refresh.",
    ],
    result:
      "Weekly reporting runtime cut from 4 hours to 20 minutes and pipeline runtime from 6 hours to 4, with near real-time revenue KPIs for executive stakeholders.",
    stack: ["SQL", "Python", "Power BI", "DAX", "Row-Level Security"],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "PySpark", "SQL (T-SQL)", "Bash / Shell"],
  },
  {
    group: "AI & Automation",
    items: ["Agentic AI workflows", "Automated data profiling", "Quality-rule analysis", "Root-cause analysis"],
  },
  {
    group: "Cloud & Data Platform",
    items: ["Databricks", "Delta Lake", "Azure Blob Storage", "Unity Catalog", "Syniti Cloud", "AWS / GCP (exposure)"],
  },
  {
    group: "Big Data & Processing",
    items: ["Apache Spark", "ETL / ELT", "Apache Airflow", "dbt", "Kafka", "Data Modeling", "Batch & Streaming"],
  },
  {
    group: "Data Quality & Governance",
    items: ["Great Expectations", "Schema validation", "Reconciliation", "Anomaly detection", "Audit controls", "SLA monitoring", "Data lineage"],
  },
  {
    group: "Databases & Warehousing",
    items: ["PostgreSQL", "MySQL", "SQL Server", "Snowflake"],
  },
  {
    group: "Migration & ETL Tools",
    items: ["SAP BODS", "Syniti ADMM", "Azure Data Factory"],
  },
  {
    group: "Analytics",
    items: ["Power BI", "DAX", "Row-Level Security", "Incremental Refresh"],
  },
  {
    group: "DevOps & Tooling",
    items: ["Git", "Docker", "Kubernetes", "Azure DevOps (CI/CD)", "Jira / Confluence"],
  },
];

export const achievements = [
  {
    title: "Student General Secretary, SVNIT",
    meta: "2022 — 2023",
    body:
      "Represented 5,000+ students, led institute-wide technical and leadership initiatives, organized the first SVNIT Ideathon, and coordinated workshops, placement talks and AI/ML learning sessions.",
  },
  {
    title: "Recognized by Syniti leadership",
    meta: "Syniti",
    body:
      "Acknowledged for consistently delivering enterprise cloud data migration solutions, meeting aggressive timelines and contributing to successful client delivery.",
  },
  {
    title: "Deloitte Spot Award",
    meta: "Deloitte Consulting USI",
    body:
      "Awarded for high-impact data engineering solutions, meeting critical project milestones and driving successful production deployments.",
  },
  {
    title: "400+ problems solved",
    meta: "LeetCode & GeeksforGeeks",
    body:
      "Sustained practice across algorithms and SQL optimization, sharpening query performance and problem-solving instincts.",
  },
];

export const education = {
  school: "Sardar Vallabhbhai National Institute of Technology, Surat",
  degree: "B.Tech — Chemical Engineering (Major), Computer Engineering (Minor)",
  period: "July 2019 — May 2023",
  location: "Surat, Gujarat, India",
  detail: "CGPA 8.28",
};

export const sections = [
  { id: "about", label: "About" },
  { id: "work", label: "Case studies" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
