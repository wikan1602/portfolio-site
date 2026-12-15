import { notFound } from "next/navigation";
import type { Metadata } from "next";

type CaseStudy = {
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

// Full technical write-ups for the projects that don't live on GitHub.
const caseStudies: Record<string, CaseStudy> = {
  "healthcare-device-cloud-backend": {
    title: "Secure Cloud Backend & Dashboard for a Networked Healthcare Device",
    category: "Backend & Security",
    context: "Production system, designed and built solo",
    tags: ["Go", "PostgreSQL", "Row-Level Security", "React", "TypeScript", "Docker"],
    problem:
      "A healthcare device used in clinics produces examination results that need to be collected centrally, monitored by administrators and distributors who should each see different data, and delivered to patients as readable summaries. The data includes patient identity, so access control and encryption had to be part of the design from the first table, not added later.",
    contributions: [
      {
        label: "API & Ingestion",
        text: "Built a Go REST API on the standard library router. Devices authenticate with hashed tokens and send results over HTTPS. Ingestion is idempotent: a resent result is recognized from the device and local result ID and is not stored twice, while a different payload under the same ID is rejected. Each result is written in a single database transaction.",
      },
      {
        label: "Data Layer & Access Control",
        text: "Modeled the schema in PostgreSQL 16 with versioned SQL migrations. Row-level security gives administrators full visibility, gives distributors read-only access to their own organization without patient data, and limits each device to its own rows. An append-only audit log is protected by a database trigger.",
      },
      {
        label: "Security",
        text: "Required TOTP multi-factor authentication, Argon2id password hashing, account lockout, and login rate limiting. Patient identity fields and stored report files are encrypted with AES-256-GCM before they are written. Session cookies are HttpOnly, Secure, and SameSite Strict.",
      },
      {
        label: "Asynchronous Notifications",
        text: "Built a Postgres-backed queue with a separate worker that retries temporary failures and marks permanent ones. Result category and urgency are computed by plain code. The LLM only phrases the explanation, urgent results skip it entirely, and the patient name is added after generation so it is never sent to the model.",
      },
      {
        label: "Dashboard & Deployment",
        text: "Built the monitoring dashboard in React and TypeScript. The system runs as Docker Compose services behind Caddy with automatic HTTPS, and also serves device update downloads with resumable transfers.",
      },
    ],
    stack: ["Go", "PostgreSQL 16", "Row-Level Security", "React", "TypeScript", "Vite", "Docker Compose", "Caddy", "LLM integration"],
    results: [
      "Running in production use.",
      "Resent device data cannot create duplicate records.",
      "Distributor accounts are blocked from patient data by database policy, not only by application code.",
      "LLM output is limited to wording, with urgency and safety decisions kept in deterministic code.",
    ],
  },
  "device-desktop-app-and-firmware": {
    title: "Windows Desktop Application & Embedded Firmware for a Healthcare Device",
    category: "Desktop & Embedded Systems",
    context: "Ongoing product, I maintain and extend both codebases",
    tags: ["C#", ".NET 10", "Windows Forms", "SQLite", "C++", "ESP32", "FreeRTOS"],
    problem:
      "The device is operated from a Windows PC. Operators need a guided workflow that talks to the hardware, collects the signals, rejects bad measurements, and produces a report. The hardware side needs reliable acquisition and actuator control, and both sides need update paths that work in the field.",
    contributions: [
      {
        label: "Desktop Application",
        text: "Maintain and extend a C# / .NET 10 Windows Forms application that walks the operator through each measurement stage. Each stage sends a command to the device over serial, collects the signal, closes the port, computes the result, and decides whether to continue, repeat, or stop.",
      },
      {
        label: "Signal Processing",
        text: "Work on the calculation pipeline, which runs R from .NET. It includes validity checks for loose or leaking cuffs, noise counting, and operator-adjustable segment boundaries.",
      },
      {
        label: "Local Data, Reports & Sync",
        text: "Results are stored in SQLite through Entity Framework Core, with raw signal files kept alongside. PDF reports are generated from templates, and a retrying outbox syncs results to the cloud backend.",
      },
      {
        label: "Installer & Updates",
        text: "Work on the WiX-based MSI installer and the application update mechanism.",
      },
      {
        label: "Embedded Firmware",
        text: "Maintain and extend ESP32 firmware written in C++ with Arduino-ESP32, PlatformIO, and FreeRTOS. It reads a 24-bit SPI ADC (ADS1256) with timer and data-ready interrupts, drives pumps and valves through shift registers, and runs a command-driven state machine for the measurement sequences. Firmware can be updated over WiFi or serial.",
      },
    ],
    stack: ["C#", ".NET 10", "Windows Forms", "Entity Framework Core", "SQLite", "R.NET", "WiX", "C++", "ESP32", "FreeRTOS", "PlatformIO", "SPI"],
    results: [
      "Covers the full device side: serial protocol, signal processing, local storage, reports, installer, and firmware.",
      "Bad measurements are detected and repeated instead of silently producing a report.",
      "Results reach the cloud backend even when the connection drops, through the retrying outbox.",
    ],
  },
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

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return { title: "Case Study Not Found | Wikan" };
  return {
    title: `${study.title} | Wikan`,
    description: study.problem.slice(0, 155),
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) notFound();

  return (
    <>
      {/* Header */}
      <section className="border-b border-border px-[clamp(18px,4vw,40px)] pt-[clamp(36px,5vw,64px)] pb-[clamp(28px,3vw,44px)]">
        <a href="/portfolio" className="font-mono text-[12px] text-accent hover:opacity-80 transition-opacity inline-flex items-center gap-1.5 min-h-11 mb-3">
          ← Back to work
        </a>
        <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-accent mb-3">{study.category}</div>
        <h1 className="text-[clamp(28px,4vw,52px)] font-extrabold tracking-[-0.03em] leading-[1.02] m-0 max-w-[22ch]">{study.title}</h1>
        <div className="inline-flex items-center gap-2 border border-border-strong text-live font-mono text-[11px] px-3 py-1.5 rounded-[2px] mt-5">
          {study.context}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-5">
          {study.tags.map((tag) => (
            <span key={tag} className="font-mono text-[10px] text-subtle border border-border px-[7px] py-[3px] rounded-[2px]">{tag}</span>
          ))}
        </div>
      </section>

      <div className="max-w-[74ch] mx-auto px-[clamp(18px,4vw,40px)] py-[clamp(36px,4vw,56px)] flex flex-col gap-12">
        {/* Problem */}
        <section className="flex flex-col gap-3">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">Problem statement</h2>
          <p className="text-[16px] text-fg leading-[1.7] m-0">{study.problem}</p>
        </section>

        {/* Contribution */}
        <section className="flex flex-col gap-4">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">My contribution</h2>
          <div className="flex flex-col gap-px bg-border border border-border">
            {study.contributions.map((c) => (
              <div key={c.label} className="bg-bg p-5">
                <h3 className="text-sm font-bold text-accent mb-1.5">{c.label}</h3>
                <p className="text-sm text-muted leading-[1.6] m-0">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section className="flex flex-col gap-3">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">Technical stack</h2>
          <div className="flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <span key={tech} className="font-mono text-[11px] text-muted border border-border-strong px-[9px] py-[5px] rounded-[2px]">{tech}</span>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="flex flex-col gap-3">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">Results &amp; impact</h2>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            {study.results.map((r, i) => (
              <li key={i} className="text-[14.5px] text-fg leading-[1.6] flex gap-3">
                <span className="text-live font-bold shrink-0">✓</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        {study.externalLink && (
          <a href={study.externalLink.url} target="_blank" rel="noopener noreferrer" className="font-mono text-[13px] text-accent hover:opacity-80 transition-opacity">
            {study.externalLink.label} ↗
          </a>
        )}
      </div>

      {/* CTA */}
      <section className="border-t border-border px-[clamp(18px,4vw,40px)] py-[clamp(40px,5vw,64px)] text-center">
        <p className="text-muted text-[15px] mb-5">Have a similar challenge you want to solve?</p>
        <a href="/contact" className="inline-flex items-center gap-2.5 bg-fg text-bg text-[15px] font-semibold px-[26px] py-3.5 rounded-[2px] hover:opacity-90 transition-opacity">
          Start a project discussion <span className="font-mono">→</span>
        </a>
      </section>
    </>
  );
}
