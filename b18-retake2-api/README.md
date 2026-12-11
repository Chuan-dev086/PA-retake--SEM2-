# Halaman Books — Bookshop Catalogue API

Back-end for **J620-002-4:2020-C02 Practical Assessment (B18)**.

> **DO NOT MODIFY the contents of this folder.** Your work is done entirely in
> the `b18-retake2-app-qv` folder.

## Running the server

```
npm install
npm start
```

The server starts on **http://localhost:5124**.

All endpoints are `GET`, return JSON, and have CORS enabled, so your React app
running on `http://localhost:5173` can call them directly.

---

## Endpoints

### 1. `GET /books`

Returns the Halaman Books catalogue: 60 books in six genres and three
languages. Supports search, filtering, sorting and pagination.

**Query parameters** — all optional

| Parameter | Values | Notes |
|-----------|--------|-------|
| `search`   | any text | matches the `title`, the `author` **or** the `language`, case-insensitive, partial match (`malay` finds every Malay book) |
| `genre`    | `Fiction`, `Mystery`, `Fantasy`, `Science`, `History`, `Self Help` | case-insensitive |
| `sort`     | `title`, `price` | `title` sorts A→Z; `price` sorts cheapest→most expensive (books with the same price are sorted by title) |
| `page`     | integer | default `1` |
| `limit`    | integer | default `10` |

`search` and `genre` can be used on their own or **combined** (each one
narrows the results further). There is no separate language filter: search for
the language instead (`English`, `Malay` or `Chinese`). Sorting and pagination are applied to
whatever matches.

There are **60** books in total. With the default `limit=10` that is 6 pages.

**Example**

```
GET http://localhost:5124/books?search=malay&genre=Science&sort=price&page=1&limit=5
```

This returns the first page (5 per page) of Science books whose title, author
or language contains `"malay"`, sorted from the cheapest.

**Response** — an object containing pagination information and a `data` array:

```json
{
  "page": 1,
  "limit": 5,
  "total": 3,
  "totalPages": 1,
  "data": [
    {
      "id": 42,
      "title": "Hutan Hujan Kita",
      "author": "Aminah Sulaiman",
      "genre": "Science",
      "language": "Malay",
      "pages": 186,
      "price": 24.9
    },
    {
      "id": 40,
      "title": "Rahsia Sel Hidup",
      "author": "Rahimah Saad",
      "genre": "Science",
      "language": "Malay",
      "pages": 198,
      "price": 26
    },
    {
      "id": 41,
      "title": "Alam Semesta untuk Semua",
      "author": "Fadzil Mansor",
      "genre": "Science",
      "language": "Malay",
      "pages": 220,
      "price": 28.5
    }
  ]
}
```

> Note: this endpoint does **not** return a bare array. The books are inside
> the `data` property. `total` is the number of books that match your search
> and filters, and `totalPages` tells you how many pagination buttons to
> render.

`pages` is the number of printed pages. `price` is in Malaysian ringgit (RM).

---

### 2. `GET /books/:id`

Returns **one** book, with every field: the six fields from the list plus
`publisher`, `year` (the year it was published), `isbn` and `synopsis`. Use it
for the Book Details page.

**Example**

```
GET http://localhost:5124/books/13
```

**Response**

```json
{
  "id": 13,
  "title": "The River Keeper",
  "author": "Kevin Lau",
  "genre": "Mystery",
  "language": "English",
  "pages": 356,
  "price": 46.9,
  "publisher": "Teluk Indah Books",
  "year": 2020,
  "isbn": "978-967-5231-03-2",
  "synopsis": "A river warden finds a body caught in his nets and is pulled into a case the police would rather close quickly."
}
```

**Unknown id** — if no book has that id (e.g. `GET /books/999`), the API
responds with status **404** and:

```json
{ "error": "Book not found" }
```

---

### 3. `GET /genres`

Returns the list of genres used in the catalogue. Useful for building the
genre dropdown without hard-coding the options.

**Response**

```json
["Fantasy", "Fiction", "History", "Mystery", "Science", "Self Help"]
```

---

## More examples

```
GET /books                                    page 1, 10 books per page, unsorted
GET /books?search=river                       titles containing "river"
GET /books?search=lim                         matches authors too (e.g. Grace Lim)
GET /books?genre=Fantasy                      fantasy books only
GET /books?genre=Self%20Help                  a genre with a space in its name
GET /books?search=chinese                     every Chinese book (search matches the language)
GET /books?search=english&genre=History       search and genre combined
GET /books?sort=title                         sorted A to Z
GET /books?sort=price                         cheapest first
GET /books?limit=20                           20 books per page
GET /books?page=3&limit=5                     third page, 5 books per page
GET /books/1                                  every detail of book 1
GET /books/999                                404 { "error": "Book not found" }
```

## Notes

- Every search, filter, sort and pagination operation is performed **by this
  back-end**. Your React app must send the correct query parameters and render
  whatever the API returns — do not filter or sort the data in the browser.
- Handle the case where no books match: the API returns an empty `data` array
  (with `total` 0) rather than an error.
