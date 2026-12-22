import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";
import { projects } from "../lib/db/schema";
import { seedCaseStudies, seedProjects } from "./seed-data";

config({ path: ".env.local" });

function rows() {
  return seedProjects.map((p, i) => {
    const isInternal = p.link.startsWith("/portfolio/");
    const slug = isInternal ? p.link.replace("/portfolio/", "") : p.link.split("/").pop()!;
    const study = isInternal ? seedCaseStudies[slug] : undefined;
    if (isInternal && !study) throw new Error(`Missing case study for ${slug}`);
    return {
      slug,
      title: p.title,
      group: p.group,
      category: p.category,
      description: p.description,
      impact: p.impact,
      tags: p.tags,
      sortOrder: i + 1,
      published: true,
      externalUrl: isInternal ? null : p.link,
      context: study?.context ?? null,
      problem: study?.problem ?? null,
      contributions: study?.contributions ?? null,
      stack: study?.stack ?? null,
      results: study?.results ?? null,
    };
  });
}

async function main() {
  const data = rows();
  if (process.argv.includes("--dry-run")) {
    for (const r of data) {
      console.log(`${String(r.sortOrder).padStart(2, "0")} ${r.slug} ${r.problem ? "[case study]" : "[github]"}`);
    }
    console.log(`${data.length} rows (dry run, nothing written)`);
    return;
  }

  const url = process.env.PORTFOLIO_POSTGRES_URL;
  if (!url) throw new Error("Set PORTFOLIO_POSTGRES_URL in .env.local");
  const db = drizzle(neon(url));

  // Refuse to overwrite data you may have edited in Drizzle Studio.
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(projects);
  if (count > 0 && !process.argv.includes("--force")) {
    throw new Error(`The projects table already has ${count} rows. Re-run with --force to upsert by slug.`);
  }

  for (const r of data) {
    await db
      .insert(projects)
      .values(r)
      .onConflictDoUpdate({ target: projects.slug, set: r });
  }
  console.log(`Seeded ${data.length} projects.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
