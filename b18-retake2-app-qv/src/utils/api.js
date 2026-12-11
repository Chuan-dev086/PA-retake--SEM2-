/*
  INSTRUCTION:
  - Create a constant API_URL that holds the base URL of the back-end.
    The Express server in the b18-retake2-api folder runs on http://localhost:5124

  - Create a function fetchBooks that calls GET /books.
    It must be able to send an optional `search` (matched against the title,
    the author and the language), an optional `genre` and an optional `sort`
    parameter ("title" or "price"),
    together with a `page` parameter and a `limit` parameter. Any of them can
    be sent at the same time.
    Remember: this endpoint returns an OBJECT, not an array. The books are in
    the `data` property, and `totalPages` tells you how many pages there are.

  - Create a function fetchBookById that calls GET /books/:id for one book,
    e.g. GET /books/13.
    Remember: for an id that does not exist the API responds with status 404
    and { "error": "Book not found" }. Check response.ok (or response.status)
    so the BookDetail page can show "Book not found".

  - Export both functions so the components can import them.

  Use the native fetch() function. Refer to the README.md file inside the
  b18-retake2-api folder for the full API documentation.
*/

const API_URL = "http://localhost:5124";

export async function fetchBooks({
  search = "",
  genre = "",
  sort = "",
  page = 1,
  limit = 10,
}) {
  const params = new URLSearchParams();
  if (search) {
    params.append("search", search);
  }
  if (genre) {
    params.append("genre", genre);
  }
  if (sort) {
    params.append("sort", sort);
  }

  params.append("page", page);
  params.append("limit", limit);

  const response = await fetch(`${API_URL}/books?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Could not load the books.");
  }
  return response.json();
}

export async function fetchBookById(id) {
  const response = await fetch(`${API_URL}/books/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok || response.status === 404) {
    throw new Error("Book not found");
  }

  const result = await response.json();

  return result;
}
