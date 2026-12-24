import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// The Neon integration on Vercel provides this variable (prefix PORTFOLIO).
const url = process.env.PORTFOLIO_POSTGRES_URL;
if (!url) {
  throw new Error("PORTFOLIO_POSTGRES_URL is not set");
}

export const db = drizzle(neon(url), { schema });
