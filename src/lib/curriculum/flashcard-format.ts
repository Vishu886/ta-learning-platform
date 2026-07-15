import { cite, type BookPageCite } from "./book-library";

/** Build a teen-clear study-aid back: explanation + optional Why TAs care + book cite. */
export function studyBack(
  explanation: string,
  why?: string,
  book?: { bookId: BookPageCite["bookId"]; page: number; pageEnd?: number },
): string {
  const parts = [explanation.trim()];
  if (why?.trim()) {
    parts.push(`Why TAs care: ${why.trim()}`);
  }
  if (book) {
    parts.push(cite(book.bookId, book.page, book.pageEnd));
  }
  return parts.join("\n\n");
}
