// One-time seed data: the projects and case studies that used to be hardcoded in
// app/portfolio/page.tsx and app/portfolio/[slug]/page.tsx. After seeding, the
// database is the source of truth and this file is no longer used by the site.

type SeedProject = {
  idx: string;
  group: "ai" | "data" | "ml" | "cv";
  title: string;
  description: string;
  category: string;
  tags: string[];
  impact: string;
  link: string;
};

type SeedCaseStudy = {
  title: string;
  category: string;
  context: string;
  tags: string[];
  problem: string;
  contributions: { label: string; text: string }[];
  stack: string[];
  results: string[];
  externalLink?: { url: string; label: string };
};

export const seedProjects: SeedProject[] = [
  {
    idx: "01",
    group: "data",
    title: "Hospital Data Warehouse & CDC-Driven BI Pipeline",
    description: "Designed and built a centralized data warehouse and BI pipeline for a healthcare provider, consolidating fragmented operational systems into a single source of truth and keeping it continuously synchronized via Change Data Capture (CDC).",
    category: "Data Engineering & BI",
    tags: ["Data Warehouse", "ETL Pipeline", "CDC", "Star / Snowflake"],
    impact: "Unified scattered hospital systems into one analytics-ready warehouse; CDC keeps it in near-real-time sync. Pre-production, preparing for go-live.",
    link: "/portfolio/hospital-data-warehouse-cdc",
  },
  {
    idx: "02",
    group: "ai",
    title: "Autonomous Finance Analyst Agent",
    description: "An agentic system that autonomously composes and delivers daily financial briefings: fetching stock quotes and news for a watchlist, analyzing them, and sending to Telegram on a schedule with no human in the loop.",
    category: "Agentic AI & Automation",
    tags: ["LangGraph", "FastAPI", "n8n", "GPT-4o-mini", "Docker"],
    impact: "End-to-end agentic pipeline (planner → agent ⇄ tools → finalize) with per-run cost tracking; read-only by design for safe unattended runs.",
    link: "https://github.com/wikan1602/autonomous-finance-analyst",
  },
  {
    idx: "03",
    group: "ai",
    title: "Enterprise Multi-Format Document Intelligence & RAG Pipeline",
    description: "A production-grade document processing and insight extraction engine featuring custom multi-format parsing, context-aware semantic chunking, vector search, and cross-encoder reranking.",
    category: "Generative AI & Data Eng",
    tags: ["FastAPI", "Python", "Vector Search", "Reranker", "PostgreSQL"],
    impact: "Automated structured text/table extraction from complex assets (PDF, DOCX, XLSX, PPTX) via modular microservices, minimizing retrieval noise.",
    link: "https://github.com/wikan1602/document-intelligence-system",
  },
  {
    idx: "04",
    group: "ai",
    title: "Cloud API to Local Inference Migration",
    description: "Eliminated reliance on external third-party APIs by deploying a localized open-source model (Qwen) on private cloud infrastructure to securely process medical records.",
    category: "Enterprise AI & Infra",
    tags: ["Qwen", "Ollama", "vLLM", "HPE PCAI", "Python"],
    impact: "Slashed response latency from 3.6s to 1.1s (69% lift) while ensuring 100% compliance with strict data-privacy regulations.",
    link: "/portfolio/cloud-api-to-local-inference",
  },
  {
    idx: "05",
    group: "ai",
    title: "On-Premise RAG Architecture & Clinical Document Analysis",
    description: "A secure Retrieval-Augmented Generation pipeline for automated EMR summarization and billing analysis without exposing sensitive patient data to external networks.",
    category: "Generative AI & Architecture",
    tags: ["LangChain", "n8n", "PostgreSQL", "C# / .NET Core"],
    impact: "Enabled 100% secure, fully on-premise processing of highly confidential hospital documents.",
    link: "/portfolio/on-premise-clinical-rag-system",
  },
  {
    idx: "06",
    group: "data",
    title: "Multimodal MLOps Pipeline for Clinical Risk Assessment",
    description: "A 10-container microservices topology using Apache Airflow chunked DAGs and MLflow to process multimodal clinical data and prevent out-of-memory failures.",
    category: "MLOps & Data Engineering",
    tags: ["Docker Compose", "Airflow", "MLflow", "FastAPI", "XGBoost"],
    impact: "Elevated predictive performance from a 0.73 tabular baseline to a 0.9198 multimodal fusion AUC, achieving an elite 90.9% recall.",
    link: "https://github.com/wikan1602/clinical-mlops-pipeline",
  },
  {
    idx: "07",
    group: "data",
    title: "Production-Grade Price Intelligence & Anomaly Detection",
    description: "A multi-stage pricing recovery system that accurately reconstructs missing e-commerce data during scraping outages using cyclical temporal encodings and historical value ratios.",
    category: "Data Science & Pipelines",
    tags: ["LightGBM", "Optuna", "Python", "Feature Engineering"],
    impact: "Reconstructed missing product prices during scraping outages with multilevel fallback defenses, maintaining 100% mathematical stability in production.",
    link: "https://github.com/wikan1602/mrscraper-price-intelligence",
  },
  {
    idx: "08",
    group: "ml",
    title: "Pulmonary Arterial Hypertension Detection from PPG Signals",
    description: "Led an end-to-end signal processing and classification pipeline using Wavelet Scattering Transform and a Bidirectional LSTM for non-invasive PAH screening.",
    category: "Biosignal & Deep Learning",
    tags: ["Python", "TensorFlow", "Bi-LSTM", "Wavelet Transform"],
    impact: "Awarded 1st Place at the West Java Health Tech Innovation Competition 2025. Potential to push survival rates past 80-90%.",
    link: "/portfolio/pah-detection-bi-lstm",
  },
  {
    idx: "09",
    group: "ai",
    title: "End-to-End RAG Chatbot for Academic Thesis QA",
    description: "An interactive, full-stack chatbot that uses natural-language queries to extract insights and methodologies from a multi-page biomedical thesis.",
    category: "Generative AI & Full-Stack",
    tags: ["LangChain", "ChromaDB", "Groq API", "Streamlit", "Docker"],
    impact: "Automated targeted knowledge extraction; fully containerized and publicly hosted on Hugging Face Spaces.",
    link: "https://github.com/wikan1602/thesis-chatbot",
  },
  {
    idx: "10",
    group: "ml",
    title: "Type 2 Diabetes Prediction Using Vascular Stiffness Parameters",
    description: "A comparative machine-learning study using a Leave-One-Out Cross-Validation strategy to identify T2DM from non-invasive vascular and hemodynamic parameters.",
    category: "ML & Clinical Research",
    tags: ["Random Forest", "XGBoost", "SVM", "Scikit-Learn", "LOOCV"],
    impact: "Presented at ISPACS 2025. Random Forest achieved 85.5% overall accuracy and a 0.921 AUC.",
    link: "/portfolio/diabetes-prediction-hemodynamic",
  },
  {
    idx: "11",
    group: "cv",
    title: "Brain Tumor MRI Classification via Optimized 3-Layer CNN",
    description: "A deep-learning CNN architecture to classify over 7,000 high-resolution brain MRI scans across varied clinical points of view.",
    category: "Computer Vision & Imaging",
    tags: ["Python", "TensorFlow", "Keras", "CNN", "Matplotlib"],
    impact: "Achieved 96.01% validation accuracy while maintaining high model generalization across distinct anatomical planes.",
    link: "https://github.com/wikan1602/brain-tumor-mri-classification",
  },
  {
    idx: "12",
    group: "cv",
    title: "Industrial Color Detection & Quality Control System",
    description: "An automated computer-vision pipeline for color segmentation and cap classification on an industrial manufacturing line.",
    category: "Computer Vision & Automation",
    tags: ["Python", "OpenCV", "Poetry", "Docker", "CLI"],
    impact: "Boosted accuracy from 75.2% to 92.7% by identifying and disabling destructive color-jittering augmentations.",
    link: "https://github.com/wikan1602/ada-mata-mle-test",
  },
];

export const seedCaseStudies: Record<string, SeedCaseStudy> = {
  "hospital-data-warehouse-cdc": {
    title: "Hospital Data Warehouse & CDC-Driven BI Pipeline",
    category: "Data Engineering & Business Intelligence",
    context: "Enterprise Data Platform Project: in active development, pre-go-live",
    tags: ["Data Warehouse", "ETL Pipeline", "CDC", "Star / Snowflake Schema", "BI"],
    problem:
      "A healthcare provider ran on multiple disconnected operational systems, with no single source of truth for analytics. Reporting was slow and inconsistent, and pulling numbers across systems meant manual, error-prone work. They needed a centralized, analytics-ready data platform that stays continuously up to date without hammering the production systems with heavy batch reloads.",
    contributions: [
      {
        label: "Data Warehouse Design",
        text: "Designed the warehouse architecture and dimensional models, transforming normalized operational data into analytics-ready star and snowflake schemas built for fast, consistent reporting.",
      },
      {
        label: "Pipeline Engineering",
        text: "Built the ingestion and transformation pipeline that moves data from the source systems into the warehouse reliably and repeatably.",
      },
      {
        label: "Change Data Capture (CDC)",
        text: "Implemented CDC so the warehouse stays continuously synchronized with the operational systems in near-real-time, replacing heavy periodic batch loads and keeping analytics fresh.",
      },
      {
        label: "Standalone AI Layer (Next Phase)",
        text: "Currently engineering a standalone AI system on top of the warehouse to turn the consolidated clinical/operational data into automated insight.",
      },
    ],
    stack: ["Data Warehouse", "ETL / ELT Pipeline", "Change Data Capture (CDC)", "Dimensional Modeling", "Star / Snowflake Schema", "Business Intelligence"],
    results: [
      "Consolidated fragmented hospital systems into a single, analytics-ready source of truth.",
      "Dimensional (star/snowflake) modeling makes BI reporting fast and consistent instead of manual.",
      "CDC keeps the warehouse in near-real-time sync with operational systems, without heavy batch reloads.",
      "Status: engineered and running in pre-production, preparing for go-live.",
    ],
  },
  "cloud-api-to-local-inference": {
    title: "Cloud API to Local Inference Migration for Cost & Latency Optimization",
    category: "Enterprise AI & Infrastructure",
    context: "Enterprise AI Infrastructure Project",
    tags: ["Qwen", "Ollama", "vLLM", "HPE PCAI", "Python"],
    problem:
      "Processing sensitive medical records through external, third-party LLM APIs created three compounding problems: exposure of confidential patient data to networks outside the organization's control, unpredictable per-token cost that scaled with usage, and network round-trip latency that made interactive workflows feel sluggish.",
    contributions: [
      {
        label: "Model Localization",
        text: "Deployed a quantized open-source model (Qwen) onto private cloud infrastructure (HPE PCAI), removing any dependency on external inference providers.",
      },
      {
        label: "Serving Optimization",
        text: "Benchmarked and tuned local serving runtimes (Ollama and vLLM) to squeeze maximum throughput and minimum latency out of the available hardware.",
      },
      {
        label: "Privacy Compliance",
        text: "Re-architected the inference path so that no record ever leaves the internal network, satisfying strict data-privacy requirements for medical data.",
      },
    ],
    stack: ["Qwen", "Ollama", "vLLM", "HPE PCAI", "Python", "Quantization"],
    results: [
      "Slashed response latency from 3.6s to 1.1s, a 69% performance lift.",
      "Achieved 100% compliance with data-privacy regulations by keeping all inference on-premise.",
      "Eliminated recurring per-token API costs, converting a variable expense into fixed infrastructure.",
    ],
  },
  "on-premise-clinical-rag-system": {
    title: "On-Premise RAG Architecture & Automated Clinical Document Analysis",
    category: "Generative AI & Architecture",
    context: "Enterprise Generative AI Project",
    tags: ["LangChain", "n8n", "PostgreSQL", "C# / .NET Core", "Python"],
    problem:
      "Hospitals sit on large volumes of Electronic Medical Records (EMR) and billing documents, but the highly confidential nature of that data makes it impossible to send to public cloud AI services. They needed automated summarization and billing analysis that never exposes patient information to external networks.",
    contributions: [
      {
        label: "Secure RAG Pipeline",
        text: "Engineered a Retrieval-Augmented Generation pipeline with LangChain that retrieves and reasons over clinical documents entirely within the hospital's own infrastructure.",
      },
      {
        label: "Workflow Automation",
        text: "Used n8n to orchestrate the ingestion, processing, and routing of documents, connecting the AI layer to the existing C# / .NET Core management system.",
      },
      {
        label: "Data Layer",
        text: "Implemented a PostgreSQL-backed store for document context and retrieval, tuned for on-premise performance.",
      },
    ],
    stack: ["LangChain", "n8n", "PostgreSQL", "C# / .NET Core", "Python", "RAG"],
    results: [
      "Enabled 100% secure, fully on-premise processing of confidential hospital documents.",
      "Automated EMR summarization and billing analysis that previously required manual review.",
      "Integrated cleanly into the hospital's existing corporate management system.",
    ],
  },
  "pah-detection-bi-lstm": {
    title: "Pulmonary Arterial Hypertension Detection from PPG Signals",
    category: "Biosignal & Deep Learning",
    context: "🏆 Winner (1st Place), West Java Health Tech Innovation Competition 2025",
    tags: ["Python", "TensorFlow", "Keras", "Bi-LSTM", "Wavelet Transform"],
    problem:
      "Cardiovascular diseases are a leading cause of mortality worldwide. Early detection of Pulmonary Arterial Hypertension (PAH), a severe condition, is critical, as it can improve the 3-to-5-year patient survival rate to over 80–90%. The goal was to build an accessible, non-invasive screening tool using common, low-cost PPG sensors.",
    contributions: [
      {
        label: "ML Division Lead",
        text: "Led the design and implementation of the end-to-end signal processing and classification pipeline as head of the machine learning division.",
      },
      {
        label: "Signal Pre-processing",
        text: "Developed pre-processing algorithms to clean raw PPG signals and extract relevant physiological features using Wavelet Scattering Transform.",
      },
      {
        label: "Model Engineering",
        text: "Engineered, trained, and validated a Bidirectional LSTM (Bi-LSTM) classification model in Python with TensorFlow/Keras, then ran performance analysis to confirm diagnostic-grade reliability.",
      },
    ],
    stack: ["Python", "TensorFlow", "Keras", "Bi-LSTM", "Wavelet Scattering Transform", "Signal Processing"],
    results: [
      "Awarded 1st Place at the West Java Health Tech Innovation Competition 2025.",
      "Delivered a non-invasive screening approach with potential to push PAH survival rates past 80–90% through earlier detection.",
      "Built entirely around low-cost, widely available PPG sensors to maximize accessibility.",
    ],
  },
  "diabetes-prediction-hemodynamic": {
    title: "Type 2 Diabetes Prediction Using Vascular Stiffness Parameters",
    category: "Machine Learning & Clinical Research",
    context: "📄 Presented at ISPACS 2025 (International Symposium on Intelligent Signal Processing and Communication Systems)",
    tags: ["Random Forest", "XGBoost", "SVM", "Scikit-Learn", "LOOCV"],
    problem:
      "Type 2 Diabetes Mellitus (T2DM) is a major global health concern associated with severe cardiovascular complications, including increased arterial stiffness. An effective, non-invasive screening method is critical for early risk assessment before complications develop.",
    contributions: [
      {
        label: "Comparative Study",
        text: "Trained and validated four models (Logistic Regression, SVM, Random Forest, and XGBoost) on a dataset of 69 Indonesian subjects (21 diagnosed with diabetes).",
      },
      {
        label: "Robust Validation",
        text: "Applied a Leave-One-Out Cross-Validation (LOOCV) strategy to get reliable performance estimates on a small clinical dataset.",
      },
      {
        label: "Feature Engineering",
        text: "Used 13 non-invasive predictors spanning demographic/anthropometric (Age, BMI, Vascular Age) and hemodynamic/vascular parameters (ABI, baPWV, Aortic & Peripheral Compliance).",
      },
    ],
    stack: ["Random Forest", "XGBoost", "SVM", "Logistic Regression", "Scikit-Learn", "LOOCV"],
    results: [
      "Random Forest achieved the best performance: 85.5% overall accuracy, 0.921 AUC, and a 0.74 F1-score for the diabetic class.",
      "Demonstrated that non-invasive vascular parameters are a viable basis for early diabetes screening.",
      "Positioned the approach as a potential clinical decision support tool.",
    ],
  },
};
