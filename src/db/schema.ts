import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  titre: text("title").notNull(),
  auteur: text("author"),
  resume: text("summary"),
  addedAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Book = typeof books.$inferSelect;
export type NewBook = typeof books.$inferInsert;
