import { addBook, type SerializedTask } from "@/components/addBook";
import { getDb } from "@/db";
import { tasks } from "@/db/schema";

export default async function New() {
    return (
        <div>
            <main className="container">
        <header className="header">
             <h1>Ajouter un livre</h1>
        </header>

        <addBook />
        </div>
    );
}