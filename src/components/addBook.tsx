import { AddBook } from "@/lib/task";

export async function addBook() {
  return (
    <section className="card">
      <form className="form" action={AddBook}>
        <input
          className="title-input"
          type="text"
          name="title"
          placeholder="Ajouter un titre..."
          id="title"
          maxLength={100}
        />
        <input
          className="author-input"
          type="text"
          name="author"
          placeholder="Ajouter un/des auteur(s)..."
          id="author"
          maxLength={200}
        />
        <input
          className="summary-input"
          type="text"
          name="summary"
          placeholder="Ajouter un résumé..."
          id="summary"
          maxLength={1000}
        />
        <button className="btn btn-primary" type="submit">
          Ajouter
        </button>
      </form>
    </section>
  );
}
