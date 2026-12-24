import type { ReactNode } from "react";
import { CohortFigure, LatencyFigure, NetworkFigure, PulseFigure, WarehouseFigure } from "@/components/figures";

// How a case study is presented: a one-sentence summary and a figure drawn from its
// own facts. The content itself lives in the database; a case study without an entry
// here falls back to its database description and shows no figure.
type Presentation = { summary: string; proof?: string; figure: ReactNode };

export const presentation: Record<string, Presentation> = {
  "cloud-api-to-local-inference": {
    summary:
      "Medical records were going to an external LLM API, which was slow and sent patient data outside the network. I moved the work to a Qwen model on private infrastructure.",
    figure: <LatencyFigure />,
  },
  "on-premise-clinical-rag-system": {
    summary:
      "Summaries of medical records and billing documents, produced entirely inside the hospital's own network and wired into the system staff already use.",
    figure: <NetworkFigure />,
  },
  "pah-detection-bi-lstm": {
    summary:
      "Screening for pulmonary arterial hypertension with a low-cost pulse sensor. I led the machine learning, from raw signal to classifier.",
    proof: "1st place, West Java Health Tech Innovation Competition 2025",
    figure: <PulseFigure />,
  },
  "hospital-data-warehouse-cdc": {
    summary:
      "One analytics warehouse for a hospital's disconnected systems, kept in sync by change data capture instead of heavy batch reloads.",
    proof: "In pre-production, preparing for go-live",
    figure: <WarehouseFigure />,
  },
  "diabetes-prediction-hemodynamic": {
    summary:
      "Can artery stiffness flag type 2 diabetes without a blood test? Four models compared on a small clinical dataset. Random Forest did best, with a 0.921 AUC.",
    proof: "Presented at ISPACS 2025",
    figure: <CohortFigure />,
  },
};

// Strongest evidence first. Anything not listed follows in database order.
const ORDER = Object.keys(presentation);
const rank = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);
export const byStrength = (a: { slug: string }, b: { slug: string }) => rank(a.slug) - rank(b.slug);
