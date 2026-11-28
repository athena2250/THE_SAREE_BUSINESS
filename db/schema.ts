import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const enquiries = sqliteTable("enquiries", {
  id: text("id").primaryKey(),
  email: text("email").notNull(),
  collection: text("collection", { enum: ["evening", "bridal"] }).notNull(),
  name: text("name"),
  occasionDate: text("occasion_date"),
  budget: integer("budget_inr"),
  note: text("personal_note"),
  updates: integer("collection_updates", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull(),
});
