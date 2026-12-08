import { getDb } from "@/db";
import { getBooks } from "@/lib/task";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = getDb();
  const libraryBooks = await getBooks();

  return (
    <div>
      <main className="container">
        <header className="header">
          <h1>Ma Bibliothèque</h1>
          <p className="subtitle">
            Retrouvez les livres de votre bibliothèque.
          </p>
          <a className="btn btn-primary book-add-link" href="/Books/New">
            Ajouter un livre
          </a>
        </header>

        {libraryBooks.length > 0 ? (
          <ul className="book-list">
            {libraryBooks.map((book) => (
              <li className="book-card" key={book.id}>
                <article>
                  <h2 className="book-title">{book.titre}</h2>
                  {book.auteur && <p className="book-author">{book.auteur}</p>}
                  {book.resume && <p className="book-summary">{book.resume}</p>}
                  <p className="book-date">
                    Ajouté le{" "}
                    <time dateTime={book.addedAt.toISOString()}>
                      {new Intl.DateTimeFormat("fr-FR", {
                        dateStyle: "long",
                      }).format(book.addedAt)}
                    </time>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">
            Aucun livre pour le moment. Ajoutez-en un pour commencer votre
            bibliothèque.
          </p>
        )}

        <footer className="footer">
          {libraryBooks.length}{" "}
          {libraryBooks.length === 1
            ? "livre enregistré"
            : "livres enregistrés"}
        </footer>
      </main>
    </div>
  );
}
