"use server";

import { db } from "@/db";
import { books } from "@/db/schema";
import { cacheTag } from "../../next/cache";
import { updateTag } from "../../next/cache";
import { eq } from "drizzle-orm/sql/expressions/index";

export interface SerializedTask {
  id: number;
  title: string;
  author: string;
  summary: string;
  createdAt: string;
}

// const [items, setItems] = useState<SerializedTask[]>(initialTasks);
// const [title, setTitle] = useState("");
// const [author, setAuthor] = useState("");
// const [summary, setSummary] = useState("");
// const [loading, setLoading] = useState(false);
// const [error, setError] = useState<string | null>(null);

export async function getBooks() {
  "use cache";
  cacheTag("book");
  const result = await db.select().from(books);
  return result;
}

export async function AddBook(form: FormData) {
  const bookTitle = form.get("title")?.toString();
  const bookAuthor = form.get("author")?.toString();
  const bookSummary = form.get("summary")?.toString();

  if (bookTitle) {
    await db.insert(books).values({
      titre: bookTitle,
      auteur: bookAuthor,
      resume: bookSummary,
    });
  }
  updateTag("book");
}

// async function handleAdd(e: FormEvent) {
//   e.preventDefault();
//   const trimmed = title.trim();
//   if (!trimmed) return;

//   setLoading(true);
//   setError(null);
//   try {
//     const res = await fetch("/api/tasks", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title: trimmed }),
//     });
//     if (!res.ok) throw new Error("Impossible d'ajouter la tâche.");
//     const created: SerializedTask = await res.json();
//     setItems((prev) => [created, ...prev]);
//     setTitle("");
//     setAuthor("");
//     setSummary("");
//   } catch (err) {
//     setError(err instanceof Error ? err.message : "Erreur inconnue");
//   } finally {
//     setLoading(false);
//   }
// }

// async function handleDelete(id: number) {
//   setError(null);
//   try {
//     const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
//     if (!res.ok) throw new Error("Impossible de supprimer la tâche.");
//     setItems((prev) => prev.filter((t) => t.id !== id));
//   } catch (err) {
//     setError(err instanceof Error ? err.message : "Erreur inconnue");
//   }
// }

export async function deleteBook(form: FormData) {
  const task = form.get("taskId");
  if (task) {
    await db.delete(books).where(eq(books.id, task.toString())); // eq --> compare book.id avec task.toString() (car task est un FormData donc pas string)
  }
  updateTag("book");
}
