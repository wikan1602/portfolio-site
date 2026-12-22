import {
  boolean,
  date,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const projectGroup = pgEnum("project_group", ["ai", "data", "ml", "cv", "sw"]);

export type Contribution = { label: string; text: string };

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  group: projectGroup("group").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  impact: text("impact").notNull(),
  tags: text("tags").array().notNull().default([]),
  // When the project was done (month precision, e.g. 2026-07-01). Newest shows first;
  // rows without a date come last.
  projectDate: date("project_date", { mode: "string" }),
  // Tie-breaker when dates are equal or missing: lower number shows first.
  sortOrder: integer("sort_order").notNull().default(0),
  // Set to false to hide a project without deleting it.
  published: boolean("published").notNull().default(true),
  // Set for projects that live on GitHub; leave empty when there is a case study.
  externalUrl: text("external_url"),

  // Case study fields. If `problem` is filled, /portfolio/<slug> becomes a page.
  context: text("context"),
  problem: text("problem"),
  contributions: jsonb("contributions").$type<Contribution[]>(),
  stack: text("stack").array(),
  results: text("results").array(),

  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type Project = typeof projects.$inferSelect;
