import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq, isNull } from "drizzle-orm";
import { projects } from "../lib/db/schema";

config({ path: ".env.local" });

// Safe to re-run: new rows are inserted only if the slug does not exist yet (nothing you
// edited in Drizzle Studio is overwritten), and dates are only filled where project_date is empty.

// Dates for the projects that already exist. These come from each GitHub repo's last push
// (approximate, month precision). Correct them in Drizzle Studio if you remember better.
// The 5 case studies are not listed here: set their project_date yourself.
const existingDates: Record<string, string> = {
  "autonomous-finance-analyst": "2026-07-01",
  "document-intelligence-system": "2026-06-01",
  "clinical-mlops-pipeline": "2026-05-01",
  "mrscraper-price-intelligence": "2026-06-01",
  "thesis-chatbot": "2025-11-01",
  "brain-tumor-mri-classification": "2026-01-01",
  "ada-mata-mle-test": "2025-11-01",
};

type NewProject = typeof projects.$inferInsert;

const newProjects: NewProject[] = [
  {
    slug: "clinical-rag-azure",
    title: "Clinical Knowledge Assistant: Production RAG on Azure",
    group: "ai",
    category: "Generative AI & Cloud",
    description:
      "A Retrieval-Augmented Generation service on Azure that answers questions from public clinical guideline documents, with citations. Covers ingestion (PDF parsing, fixed-size and semantic chunking), a FastAPI service with a query router, a Streamlit test UI, and infrastructure defined as code.",
    impact:
      "Ships through a CI/CD pipeline with an evaluation gate (RAGAS-style golden dataset) before deploying to Azure Container Apps.",
    tags: ["Azure OpenAI", "Azure AI Search", "FastAPI", "Bicep", "GitHub Actions"],
    projectDate: "2026-07-01",
    sortOrder: 13,
    externalUrl: "https://github.com/wikan1602/clinical-rag-azure",
  },
  {
    slug: "smart-inbox-assistant",
    title: "Smart Inbox Assistant: AI Triage for Incoming Messages",
    group: "ai",
    category: "Generative AI & Full-Stack",
    description:
      "A full-stack app that sorts incoming messages into urgent, general, spam and inquiry with an LLM, scores urgency, and builds a daily briefing. The data model covers WhatsApp, email and Telegram channels.",
    impact:
      "Includes an evaluation script that runs the real categorizer against hand-labeled messages and reports how often the model agrees.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI API"],
    projectDate: "2026-07-01",
    sortOrder: 14,
    externalUrl: "https://github.com/wikan1602/smart-inbox-assistant",
  },
  {
    slug: "book-watch-tracker",
    title: "Book & Watch Tracker: Go API with Next.js Web App",
    group: "sw",
    category: "Full-Stack Web",
    description:
      "A tracker for movies, shows and books. A Go (Gin) API with Postgres and sqlc, email and Google sign-in with JWT, catalog search (TMDB, Google Books), and Trakt OAuth with write-through sync. Tokens are encrypted at rest (AES-256-GCM). The Next.js frontend is deployed on Vercel.",
    impact:
      "Live end to end: real Google sign-in, real Trakt connection and working catalog search.",
    tags: ["Go", "Gin", "PostgreSQL", "sqlc", "Next.js", "OAuth"],
    projectDate: "2026-08-01",
    sortOrder: 15,
    externalUrl: "https://github.com/wikan1602/book-watch-tracker",
  },
  {
    slug: "photobooth",
    title: "PhotoBooth: Self-Service Photo Booth Kiosk for Windows",
    group: "sw",
    category: "Desktop & Peripherals",
    description:
      "A Windows kiosk app (.NET 8, WPF, MVVM) that takes a webcam photo strip with filters and templates, then prints it. A pure core layer holds the session state machine, layout and filters, with the camera, printer and payment behind interfaces so they can be faked in tests. A PIN-protected admin dashboard shows sessions and revenue.",
    impact:
      "Every failure path returns to the start screen, so the booth is never stuck. A portfolio project: printing was verified only with Microsoft Print to PDF.",
    tags: [".NET 8", "WPF", "OpenCvSharp", "SkiaSharp", "SQLite"],
    projectDate: "2026-12-01",
    sortOrder: 16,
    externalUrl: "https://github.com/wikan1602/photobooth",
  },
  {
    slug: "mj-kasir",
    title: "Toserba MVP: Offline-First Point of Sale for a Small Store",
    group: "sw",
    category: "Full-Stack Web",
    description:
      "A lightweight transaction system for a small retail store. Staff enter multi-item sales without pre-registering products, with autocomplete from past prices and a prompt when a price changes. Includes transaction history and a daily sales summary.",
    impact:
      "Runs locally on a laptop with SQLite, and staff record sales from a phone over local WiFi, with no internet needed.",
    tags: ["Node.js", "Express", "SQLite"],
    projectDate: "2026-07-01",
    sortOrder: 17,
    externalUrl: "https://github.com/wikan1602/mj-kasir",
  },
  {
    slug: "worktimer",
    title: "WorkTimer: Android Work-Hour Tracker",
    group: "sw",
    category: "Mobile",
    description:
      "An Android app for logging clock-in and clock-out times, with daily and weekly hour targets, notifications and recaps. My first Android app, built to learn Kotlin and the Android SDK.",
    impact: "Personal-use project; kept as a record of the first steps into Android development.",
    tags: ["Kotlin", "Android SDK", "Gradle"],
    projectDate: "2026-07-01",
    sortOrder: 18,
    // Hidden by default: set published to true in Drizzle Studio if you want it on the site.
    published: false,
    externalUrl: "https://github.com/wikan1602/worktimer",
  },
];

async function main() {
  const dry = process.argv.includes("--dry-run");
  if (dry) {
    for (const p of newProjects) {
      console.log(`+ ${p.projectDate} ${p.slug} [${p.group}]${p.published === false ? " (hidden)" : ""}`);
    }
    for (const [slug, d] of Object.entries(existingDates)) console.log(`~ ${d} ${slug} (only if empty)`);
    console.log("Dry run, nothing written.");
    return;
  }

  const url = process.env.PORTFOLIO_POSTGRES_URL;
  if (!url) throw new Error("Set PORTFOLIO_POSTGRES_URL in .env.local");
  const db = drizzle(neon(url));

  for (const p of newProjects) {
    await db.insert(projects).values(p).onConflictDoNothing({ target: projects.slug });
  }
  for (const [slug, d] of Object.entries(existingDates)) {
    await db
      .update(projects)
      .set({ projectDate: d })
      .where(and(eq(projects.slug, slug), isNull(projects.projectDate)));
  }
  console.log("Done: new projects added and empty dates filled.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
