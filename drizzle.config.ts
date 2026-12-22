import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: ".env.local" });

// Prefer the direct (non-pooled) connection for schema changes, if present.
const url = process.env.PORTFOLIO_POSTGRES_URL_NON_POOLING ?? process.env.PORTFOLIO_POSTGRES_URL;
if (!url) {
  throw new Error("Set PORTFOLIO_POSTGRES_URL in .env.local");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url },
});
