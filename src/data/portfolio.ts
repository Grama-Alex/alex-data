export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ChartBar {
  label: string;
  value: number;
  display: string;
  accent?: 'brand' | 'brand2';
}

export interface ProjectItem {
  id: string;
  tool: 'Excel' | 'SQL' | 'R' | 'Tableau';
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  tags: string[];
  bullets: string[];
  links: ProjectLink[];
  caseStudy: {
    problem: string;
    methodology: string;
    impact: string;
    codeTitle?: string;
    codeLang?: string;
    codeSnippet?: string;
    chartTitle?: string;
    chartNote?: string;
    chartBars?: ChartBar[];
  };
}

export const profile = {
  name: 'Grama Alex',
  firstName: 'Alex',
  role: 'Data Analyst',
  tagline: 'Microsoft Certified Power BI Analyst • Engineering Student',
  availability: 'Open to Junior Data Analyst Roles',
  featuredCert: {
    shortLabel: 'Microsoft Certified: Power BI Data Analyst Associate',
    href: '#certifications',
  },
  headline: 'Solving real-world problems using data.',
  bio: 'Microsoft Certified Power BI Data Analyst Associate with a technical background in computer systems and electrical engineering. I transform raw, messy datasets into clean SQL models, statistical insights, and decision-ready BI dashboards.',
  email: 'alex.grama.stefan@gmail.com',
  phone: '+40 750 487 171',
  location: 'Hunedoara / Timișoara, Romania',
  github: 'https://github.com/Grama-Alex',
  linkedin: 'https://www.linkedin.com/in/alex-grama-189843293/',
  portfolioUrl: 'https://grama-alex.github.io/alex-data/',
  /**
   * Optional: Paste your real Formspree endpoint here (e.g. 'https://formspree.io/f/abcd1234')
   * When left empty, the contact form cleanly opens a pre-filled email draft via mailto:.
   */
  formspreeEndpoint: '',
};

export const heroKpis = [
  {
    value: 15,
    prefix: '-',
    suffix: '%',
    label: 'Holding Costs',
    detail: 'SAP inventory analysis',
    accent: 'brand' as const,
  },
  {
    value: 25,
    prefix: '+',
    suffix: '%',
    label: 'Peak Revenue',
    detail: 'Data-driven placement',
    accent: 'brand2' as const,
  },
  {
    value: 15,
    prefix: '+',
    suffix: '%',
    label: 'Avg Transaction',
    detail: 'Customer segmentation',
    accent: 'brand' as const,
  },
  {
    value: 95,
    prefix: '',
    suffix: '%',
    label: 'CSAT Score',
    detail: 'Retail analytics ops',
    accent: 'brand2' as const,
  },
];

export const toolStack = [
  {
    id: 'powerbi',
    name: 'Power BI',
    filter: null,
    href: '#certifications',
    status: 'certified' as const,
    subtitle: 'Microsoft Certified • DAX & Modeling',
    accent: 'amber' as const,
  },
  {
    id: 'sql',
    name: 'SQL',
    filter: 'SQL',
    href: '#projects',
    status: 'active' as const,
    subtitle: 'CTEs, Window Funcs, Cleaning',
    accent: 'brand' as const,
  },
  {
    id: 'excel',
    name: 'Excel',
    filter: 'Excel',
    href: '#projects',
    status: 'active' as const,
    subtitle: 'PivotTables, Slicers, Formulas',
    accent: 'brand2' as const,
  },
  {
    id: 'tableau',
    name: 'Tableau',
    filter: 'Tableau',
    href: '#projects',
    status: 'active' as const,
    subtitle: 'Interactive BI Dashboards',
    accent: 'brand' as const,
  },
  {
    id: 'r',
    name: 'R',
    filter: 'R',
    href: '#projects',
    status: 'active' as const,
    subtitle: 'dplyr, ggplot2, Stats Tests',
    accent: 'brand2' as const,
  },
  {
    id: 'python',
    name: 'Python',
    filter: null,
    href: null,
    status: 'upcoming' as const,
    subtitle: 'In Progress • Next Project',
    accent: 'brand' as const,
  },
];

export const skillGroups = [
  {
    category: 'BI & Visualization',
    accent: 'brand2' as const,
    skills: ['Power BI (Certified)', 'DAX & Data Modeling', 'Power Query', 'Tableau Public', 'Excel Pivot & Slicers'],
  },
  {
    category: 'Data & Querying',
    accent: 'brand' as const,
    skills: ['SQL (MySQL)', 'CTEs & Window Functions', 'Regex Validation', 'Data Cleaning & ETL', 'CASE Logic'],
  },
  {
    category: 'Analytics & Code',
    accent: 'brand' as const,
    skills: ['R (dplyr, ggplot2)', 'T-Tests & Chi-Square', 'Exploratory Analysis', 'Python (Learning)', 'Git & GitHub'],
  },
  {
    category: 'Business & ERP Tools',
    accent: 'brand2' as const,
    skills: ['SAP Inventory', 'Microsoft Dynamics NAV', 'JIRA Workflow Tracking', 'Retail KPIs & ATV', 'Power BI Governance'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'excel',
    tool: 'Excel',
    title: 'Car Sales Dashboard',
    subtitle: 'Sales Classification & Dynamic Pivot Reporting',
    summary:
      'Cleaned and structured raw vehicle sales data using advanced Excel functions, PivotTables, and interactive charts to surface top-performing brands and vehicle conditions.',
    image:
      'https://github.com/Grama-Alex/Data-Analytics-Project/blob/main/Excel%20Dashboard.png?raw=true',
    tags: ['Excel', 'Pivot Tables', 'Slicers', 'Data Cleaning'],
    bullets: [
      'Data filtering: removed blanks, corrected typos, and standardized date formats.',
      'Sales classification using nested IF statements to evaluate top-selling car brands and vehicle conditions.',
      'Built an interactive PivotChart dashboard with Slicers for dynamic executive filtering.',
    ],
    links: [
      {
        label: 'Kaggle Dataset',
        href: 'https://www.kaggle.com/datasets/syedanwarafridi/vehicle-sales-data',
        primary: true,
      },
      {
        label: 'Download Workbook',
        href: 'https://drive.google.com/drive/folders/1_6Mq3ApDWzaHQvygdVvlPebiaj-6l71a',
      },
    ],
    caseStudy: {
      problem:
        'Raw vehicle sales records contained missing values, inconsistent brand spellings, unformatted dates, and no quick way for stakeholders to compare brand volume against vehicle condition.',
      methodology:
        'Applied structured cleaning rules (blank removal, typo normalization, date parsing), engineered conditional tiers with IF formulas, and wired multi-dimensional PivotTables to synchronized Slicers.',
      impact:
        'Delivered a self-service Excel dashboard that lets reviewers slice revenue and volume by brand, condition, and timeframe in a single click.',
      chartTitle: 'Analytical Pipeline Focus (Workbook Breakdown)',
      chartNote: 'Structured workflow stages implemented in the Car Sales Excel model',
      chartBars: [
        { label: 'Data Cleaning & Standardization', value: 92, display: 'Stage 1', accent: 'brand2' },
        { label: 'IF Logic & Feature Classification', value: 84, display: 'Stage 2', accent: 'brand' },
        { label: 'PivotTable Aggregations', value: 96, display: 'Stage 3', accent: 'brand2' },
        { label: 'Interactive Slicers & Charts', value: 100, display: 'Stage 4', accent: 'brand' },
      ],
    },
  },
  {
    id: 'sql',
    tool: 'SQL',
    title: 'Data Cleaning & Exploratory Analysis',
    subtitle: 'End-to-End SQL Preprocessing on Shark Attacks Dataset',
    summary:
      'Cleaned and standardized a raw incident dataset in MySQL by eliminating duplicates, inconsistencies, and missing values before extracting insights and exporting an analysis-ready CSV.',
    image:
      'https://github.com/Grama-Alex/Data-Analytics-Project/blob/main/MySQL.png?raw=true',
    tags: ['SQL', 'MySQL', 'CTEs', 'Window Functions', 'Regex'],
    bullets: [
      'Identified and removed duplicate records using CTEs and ROW_NUMBER() window ranking.',
      'Standardized messy columns via date formatting, regex validation, and CASE conditional conversions.',
      'Exported the cleaned dataset into a structured CSV ready for Tableau visualization.',
    ],
    links: [
      {
        label: 'Cleaning Script',
        href: 'https://github.com/Grama-Alex/Data-Analytics-Project/blob/main/Shark%20Attacks%20-%20Data%20Cleaning.sql',
        primary: true,
      },
      {
        label: 'Exploration SQL',
        href: 'https://github.com/Grama-Alex/Data-Analytics-Project/blob/main/Shark%20Attacks%20-%20Data%20Exploration.sql',
      },
      {
        label: 'Dataset',
        href: 'https://mavenanalytics.io/data-playground?',
      },
      {
        label: 'Download',
        href: 'https://drive.google.com/drive/folders/1bjOLflJotxf7aFrv1WpunOhC-MhOapx8?usp=sharing',
      },
    ],
    caseStudy: {
      problem:
        'Historical shark incident logs contained duplicate rows, inconsistent country/activity labels, mixed date strings, and null outcome values that skewed exploratory metrics.',
      methodology:
        'Built reproducible SQL cleaning scripts using staging tables, CTEs with ROW_NUMBER() deduplication, regex pattern checks, and CASE normalization before running grouped EDA queries.',
      impact:
        'Produced a clean, trustworthy analytical table exported directly to CSV and consumed downstream in the Tableau Shark Attacks dashboard.',
      codeTitle: 'Representative SQL Cleaning Pattern (CTEs + CASE)',
      codeLang: 'sql',
      codeSnippet: `WITH ranked_incidents AS (
  SELECT *,
    ROW_NUMBER() OVER (
      PARTITION BY incident_date, country, location, activity
      ORDER BY case_number
    ) AS row_num
  FROM shark_attacks_staging
)
SELECT
  STR_TO_DATE(clean_date, '%Y-%m-%d') AS incident_date,
  UPPER(TRIM(country))                AS country,
  CASE
    WHEN fatal_yn IN ('Y', 'YES') THEN 'Fatal'
    WHEN fatal_yn IN ('N', 'NO')  THEN 'Non-Fatal'
    ELSE 'Unknown'
  END AS outcome
FROM ranked_incidents
WHERE row_num = 1
  AND country REGEXP '^[A-Za-z ]+$';`,
    },
  },
  {
    id: 'r',
    tool: 'R',
    title: 'Video Game Sales Analysis',
    subtitle: 'Data Piping & Statistical Hypothesis Testing',
    summary:
      'Analyzed global video game sales in R by cleaning records, piping transformations with dplyr, visualizing trends in ggplot2, and running regional statistical tests.',
    image:
      'https://github.com/Grama-Alex/Data-Analytics-Project/blob/main/R.png?raw=true',
    tags: ['R', 'dplyr', 'ggplot2', 'T-Tests', 'Chi-Square'],
    bullets: [
      'Aggregated and visualized key metrics: best-selling titles, peak sales years, and genre preferences.',
      'Compared regional sales performance statistically using t-tests and chi-square tests.',
      'Exported structured analytical outputs and publication-ready charts for final reporting.',
    ],
    links: [
      {
        label: 'View R Script',
        href: 'https://github.com/Grama-Alex/Data-Analytics-Project/blob/main/Video%20Games%20Charts%202024.R',
        primary: true,
      },
      {
        label: 'Dataset',
        href: 'https://mavenanalytics.io/data-playground?accessType=open&dataStructure=Single%20table&order=date_added%2Cdesc',
      },
      {
        label: 'Download',
        href: 'https://drive.google.com/drive/folders/1RtHwHwga3bUgX90FrlWSNQDqPDtDPY7F?usp=sharing',
      },
    ],
    caseStudy: {
      problem:
        'Raw global video game sales span decades, publishers, and genres — descriptive charts alone cannot confirm whether regional sales differences are statistically significant.',
      methodology:
        'Used tidyverse/dplyr piping to clean and aggregate sales by year, genre, and region, visualized distributions with ggplot2, and validated regional patterns via t-tests and chi-square tests.',
      impact:
        'Identified peak sales eras, top-performing genres by region, and statistically backed differences between North American, European, and Japanese markets.',
      codeTitle: 'Representative R Piping & Statistical Testing Workflow',
      codeLang: 'r',
      codeSnippet: `library(dplyr)
library(ggplot2)

genre_summary <- vg_sales %>%
  filter(!is.na(Year), Global_Sales > 0) %>%
  group_by(Genre) %>%
  summarise(
    total_global = sum(Global_Sales),
    avg_na       = mean(NA_Sales),
    avg_eu       = mean(EU_Sales),
    .groups      = "drop"
  ) %>%
  arrange(desc(total_global))

# Regional significance test (NA vs EU sales)
t.test(vg_sales$NA_Sales, vg_sales$EU_Sales, paired = TRUE)`,
    },
  },
  {
    id: 'tableau',
    tool: 'Tableau',
    title: 'Shark Attacks Analysis & Visualisation',
    subtitle: 'Interactive Risk Pattern & Regional BI Dashboard',
    summary:
      'Published an interactive Tableau Public dashboard transforming the SQL-cleaned shark attacks dataset into intuitive geographic and risk-factor visualizations.',
    image:
      'https://github.com/Grama-Alex/Data-Analytics-Project/blob/main/Tableau.jpeg.png?raw=true',
    tags: ['Tableau', 'Data Storytelling', 'Geospatial Viz', 'BI'],
    bullets: [
      'Filtered and classified incident data by geographic location, attack type, and fatality outcome.',
      'Designed dynamic visual views highlighting high-risk coastal regions and historical trends.',
      'Published an optimized Tableau Public dashboard focused on clarity and rapid exploration.',
    ],
    links: [
      {
        label: 'Live Tableau Dashboard',
        href: 'https://public.tableau.com/app/profile/alex.stefan.grama/viz/SharkAttacksAnalysis_17331584084850/Dashboard1',
        primary: true,
      },
      {
        label: 'Dataset',
        href: 'https://mavenanalytics.io/data-playground?',
      },
      {
        label: 'SQL Cleaned Files',
        href: 'https://drive.google.com/drive/folders/1bjOLflJotxf7aFrv1WpunOhC-MhOapx8?usp=sharing',
      },
    ],
    caseStudy: {
      problem:
        'Thousands of cleaned incident rows still needed an executive-friendly visual layer to quickly spot high-risk regions, seasonal activity spikes, and provoked vs. unprovoked patterns.',
      methodology:
        'Connected the SQL-cleaned CSV to Tableau, structured calculated fields for outcome & risk groupings, and arranged coordinated filters and geographic views for effortless drill-down.',
      impact:
        'Published an interactive public dashboard that pairs directly with the SQL cleaning repository — demonstrating a full raw-data-to-BI-storytelling pipeline.',
      chartTitle: 'Dashboard Analytical Dimensions',
      chartNote: 'Interactive lenses available in the live Tableau Public workbook',
      chartBars: [
        { label: 'Geographic Hotspots & Country Breakdown', value: 98, display: 'Geo Map', accent: 'brand' },
        { label: 'Attack Type (Unprovoked / Provoked)', value: 88, display: 'Category', accent: 'brand2' },
        { label: 'Outcome Severity & Survival Rate', value: 92, display: 'Risk KPI', accent: 'brand' },
        { label: 'Multi-Year Incident Trendline', value: 95, display: 'Time Series', accent: 'brand2' },
      ],
    },
  },
];

export const workExperience = [
  {
    role: 'Salesperson',
    company: 'Office Shoes',
    period: 'Aug 2022 – Present',
    tools: ['SAP', 'Inventory Analytics', 'Sales KPIs'],
    highlights: [
      { metric: '-15%', label: 'Holding Costs' },
      { metric: '+15%', label: 'Avg Transaction Value' },
      { metric: '+25%', label: 'Peak Revenue' },
      { metric: '90%', label: 'CSAT' },
    ],
    bullets: [
      'Utilized SAP data to analyze inventory levels and turnover, achieving a 15% reduction in holding costs.',
      'Analyzed customer purchasing preferences to deliver tailored recommendations, driving a 15% increase in Average Transaction Value (ATV).',
      'Contributed to a 25% revenue boost during peak seasons through strategic product placement and sales targets.',
      'Maintained a 90% customer satisfaction rate by resolving inquiries quickly and accurately.',
    ],
  },
  {
    role: 'Sales Consultant',
    company: 'Flanco',
    period: 'Aug 2021 – Mar 2024',
    tools: ['Microsoft Dynamics NAV', 'JIRA', 'KPI Tracking'],
    highlights: [
      { metric: '+20%', label: 'Team Efficiency' },
      { metric: '95%', label: 'CSAT' },
    ],
    bullets: [
      'Utilized Microsoft Dynamics NAV to monitor sales performance, stock availability, and replenishment priorities.',
      'Managed workflow and issue tracking using JIRA, improving team operational efficiency by 20%.',
      'Achieved a 95% customer satisfaction rate in the electronics and appliances sector.',
      'Consistently met monthly sales KPIs through proactive, data-informed customer engagement.',
    ],
  },
];

export const education = [
  {
    institution: 'Universitatea Politehnica Timișoara — Facultatea de Inginerie Hunedoara',
    degree: 'Electrical Engineering – Electrical & Computer Engineering',
    period: '2025 – 2029',
  },
  {
    institution: 'Colegiul Tehnic Transilvania Deva',
    degree: 'Computing Technician Operator – Computer Networking & Telecommunications Systems',
    period: '2013 – 2017',
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  validUntil?: string;
  credentialId: string;
  certificationNumber?: string;
  url: string;
  verifyLabel: string;
  featured?: boolean;
  skillsMeasured?: string[];
}

export const certifications: CertificationItem[] = [
  {
    title: 'Microsoft Certified: Power BI Data Analyst Associate',
    issuer: 'Microsoft',
    date: 'Sep 2026',
    validUntil: 'Sep 2027',
    credentialId: '3C904BA66BC79CBB',
    certificationNumber: 'A5230C-3FBCD4',
    url: 'https://learn.microsoft.com/en-us/users/gramaalex-9592/credentials/3c904ba66bc79cbb',
    verifyLabel: 'Verify on Microsoft Learn',
    featured: true,
    skillsMeasured: [
      'Prepare the data',
      'Model the data',
      'Visualize & analyze data',
      'Manage & secure Power BI',
    ],
  },
  {
    title: 'Google Data Analytics Specialisation',
    issuer: 'Coursera / Google',
    date: 'Oct 2023',
    credentialId: 'J452V97G9K7T',
    url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/J452V97G9K7T',
    verifyLabel: 'Verify on Coursera',
    skillsMeasured: ['Data Cleaning', 'SQL & Spreadsheets', 'R Programming', 'Tableau Visualization'],
  },
];

export const languages = [
  { name: 'Romanian', level: 'Native', percent: 100 },
  { name: 'English', level: 'CEFR B2', percent: 80 },
  { name: 'French', level: 'A1', percent: 25 },
];
