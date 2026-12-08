import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { books } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // const version = process.env.APP_VERSION ?? "local-dev";
  // let initialBooks: SerializedTask[] = [];
  // let dbConnected = true;

  // try {
  //   const db = getDb();
  //   const rows = await db.select().from(books).orderBy(desc(books.addedAt));

  //   initialBooks = rows.map((row) => ({
  //     id: row.id,
  //     title: row.titre,
  //     author: row.auteur,
  //     summary: row.resume,
  //     createdAt: row.addedAt.toISOString(),
  //   }));
  // } catch (err) {
  //   console.error("Failed to fetch books:", err);
  //   dbConnected = false;
  // }

  return (
    <div>
      <main className="container">
        <header className="header">
          <h1>Ma Bibliothèque</h1>
          <p className="subtitle">
            Next.js App Router + PostgreSQL 16 + Drizzle ORM + Docker + GitHub
            Actions
          </p>
          {/* <div className="badges">
            <span
              className={`badge ${dbConnected ? "badge-success" : "badge-danger"}`}
            >
              PostgreSQL : {dbConnected ? "Connecté" : "Indisponible"}
            </span>
          </div> */}
        </header>
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              {book.titre}
              {book.auteur && ` - ${book.auteur}`}
            </li>
          ))}
        </ul>
        <footer className="footer">
          Endpoint de santé : <code>GET /api/health</code> — Stockage persistant
          via volume Docker <code>pgdata</code>
        </footer>
      </main>
    </div>
  );
}
