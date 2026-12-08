export function addBook() {
  return (
    <section className="card">
      {error && <div className="error-banner">{error}</div>}

      <form className="form" action={handleAdd}>
        <input
          className="input"
          type="text"
          placeholder="Ajouter un titre..."
          value={title}
          maxLength={200}
        />
        <input
          className="input"
          type="text"
          placeholder="Ajouter un/des auteur(s)..."
          value={author}
          maxLength={200}
        />
        <input
          className="input"
          type="text"
          placeholder="Ajouter un résumé..."
          value={summary}
          maxLength={1000}
        />
        <button className="btn btn-primary" type="post" disabled={loading}>
          {loading ? "Ajout..." : "Ajouter"}
        </button>
      </form>
    </section>
  );
}
