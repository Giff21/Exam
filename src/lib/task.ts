"use server";

export interface SerializedTask {
  id: number;
  title: string;
  author: string;
  summary: string;
  createdAt: string;
}

const [items, setItems] = useState<SerializedTask[]>(initialTasks);
const [title, setTitle] = useState("");
const [author, setAuthor] = useState("");
const [summary, setSummary] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

async function handleAdd(e: FormEvent) {
  e.preventDefault();
  const trimmed = title.trim();
  if (!trimmed) return;

  setLoading(true);
  setError(null);
  try {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: trimmed }),
    });
    if (!res.ok) throw new Error("Impossible d'ajouter la tâche.");
    const created: SerializedTask = await res.json();
    setItems((prev) => [created, ...prev]);
    setTitle("");
    setAuthor("");
    setSummary("");
  } catch (err) {
    setError(err instanceof Error ? err.message : "Erreur inconnue");
  } finally {
    setLoading(false);
  }
}

async function handleDelete(id: number) {
  setError(null);
  try {
    const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Impossible de supprimer la tâche.");
    setItems((prev) => prev.filter((t) => t.id !== id));
  } catch (err) {
    setError(err instanceof Error ? err.message : "Erreur inconnue");
  }
}
