import { and, asc, eq, isNotNull, sql } from "drizzle-orm";
import { db } from "./db";
import { projects } from "./db/schema";

export async function getPublishedProjects() {
  return db
    .select()
    .from(projects)
    .where(eq(projects.published, true))
    .orderBy(sql`${projects.projectDate} desc nulls last`, asc(projects.sortOrder), asc(projects.id));
}

// Only projects that have a case study (problem filled in) get a detail page.
export async function getCaseStudy(slug: string) {
  const rows = await db
    .select()
    .from(projects)
    .where(
      and(eq(projects.slug, slug), eq(projects.published, true), isNotNull(projects.problem)),
    )
    .limit(1);
  return rows[0] ?? null;
}
