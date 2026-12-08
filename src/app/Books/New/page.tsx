import { addBook } from "../../../components/addBook";

export default async function New() {
  return (
    <div>
      <main className="container">
        <header className="header">
          <h1>Ajouter un livre</h1>
        </header>

        {await addBook()}
      </main>
    </div>
  );
}
