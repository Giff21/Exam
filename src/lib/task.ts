"use server";

import { db } from "@/db";
import { books } from "@/db/schema";
import { revalidateTag } from "next/cache";
import { eq } from "drizzle-orm";
import { desc } from "drizzle-orm";

export interface SerializedTask {
  id: number;
  title: string;
  author: string;
  summary: string;
  createdAt: string;
}

export async function getBooks() {
  //   "use cache";
  const result = await db.select().from(books).orderBy(desc(books.addedAt));
  return result;
}

export async function AddBook(form: FormData) {
  const bookTitle = form.get("title")?.toString();
  const bookAuthor = form.get("author")?.toString();
  const bookSummary = form.get("summary")?.toString();

  const knownBook = await db
    .select()
    .from(books)
    .where(eq(books.titre, bookTitle ?? ""))
    .limit(1);

  if (bookTitle && !knownBook.length) {
    await db.insert(books).values({
      titre: bookTitle,
      auteur: bookAuthor,
      resume: bookSummary,
    });
  } else {
    throw new Error("Le livre existe déjà dans la bibliothèque.");
  }
  revalidateTag("book");
}

export async function updateBook(form: FormData) {
  const bookId = form.get("bookId")?.toString();
  const bookTitle = form.get("title")?.toString();
  const bookAuthor = form.get("author")?.toString();
  const bookSummary = form.get("summary")?.toString();
}

export async function deleteBook(form: FormData) {
  const bookId = form.get("Id")?.toString();
  if (bookId) {
    await db.delete(books).where(eq(books.id, Number(bookId)));
  }
  revalidateTag("book");
}
