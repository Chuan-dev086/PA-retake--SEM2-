/*
  INSTRUCTION:
  - Import useState and useEffect from "react"
  - Import Link from "react-router"
  - Import the fetchBooks function from "../utils/api"
*/

import { useState, useEffect } from "react";
import { Link } from "react-router";
import { fetchBooks } from "../utils/api";
import Pagination from "./Pagination";

function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const laodData = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchBooks({ search, genre, page, sort, limit });
        setBooks(result.data);
        setTotalPages(result.totalPages);
        console.log(result);
      } catch (error) {
        console.error(error);
        setError("Books cannot load");
      } finally {
        setLoading(false);
      }
    };
    laodData();
  }, [search, genre, page, sort, limit]);

  /*
    INSTRUCTION:
    - Use useState to store the list of books returned by the API
    - Use useState to store the search term and the selected genre
    - Use useState to store the selected sort option, the current page number
      and the number of books per page
    - Use useState to store the total number of books and the total number of
      pages returned by the API
    - Use useState to store a loading flag and an error message

    - Use useEffect to fetch the books from the back-end. The effect must run
      again whenever the search term, the selected genre, the sort option,
      the page number or the number of books per page changes.

    - Remember: this endpoint returns an object. The books are in the `data`
      property, the number of matching books is in the `total` property and
      the number of pages is in the `totalPages` property.

    - When the search term, the genre, the sort option or the number of books
      per page changes, go back to page 1.
  */

  return (
    <>
      <div>
        {/* Search bar */}
        <div className="mb-3">
          <label className="form-label">Search</label>
          <input
            type="text"
            className="form-control"
            placeholder="Title, author or language"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* Dropdown */}
        <div className="mb-3">
          <label className="form-label">Genre</label>
          <select
            className="form-select"
            value={genre}
            onChange={(e) => {
              setGenre(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Genres</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Fiction">Fiction</option>
            <option value="History">History</option>
            <option value="Mystery">Mystery</option>
            <option value="Science">Science</option>
            <option value="Self Help">Self-Help</option>
          </select>
        </div>

        {/* Sorting dropdown */}
        <div className="mb-3">
          <label className="form-label">Sort by</label>
          <select
            className="form-select"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="">None</option>
            <option value="title">A-Z</option>
            <option value="price">Price(Cheapest first)</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Per page</label>
          <select
            className="form-select"
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>

        {loading && <p>Loading plants...</p>}
        {!loading && error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        {!loading && !error && books.length === 0 && <p>No plants found.</p>}
        {!loading && !error & (books.length > 0) && (
          <>
            <ul className="mb-3 list-group">
              {books.map((book) => (
                <Link
                  to={`/books/${book.id}`}
                  key={book.id}
                  className="d-flex list-group-item justify-content-between"
                >
                  <div>
                    <div className="fw-semibold">{book.title}</div>
                    <div className="text-muted small">
                      {book.genre} . {book.author} . {book.language}-
                      {book.pages}pages
                    </div>
                  </div>
                  <span>RM {book.price.toFixed(2)}</span>
                </Link>
              ))}
            </ul>
          </>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </>
  );
}

export default BookList;
{
  /*
        INSTRUCTION:
        - Add these controls above the list:
            - a search box that lets the user search the catalogue. The search
              must be sent to the BACK-END, which matches the search term
              against the book title, the author and the language (typing
              "english" lists every English book).
            - a dropdown to filter by genre, with an option for every genre
              (Fiction, Mystery, Fantasy, Science, History, Self Help) plus an
              "All genres" option that clears the filter
            - a dropdown to sort the books, with three options:
                "None" (the default — no sorting is applied),
                "Title (A-Z)" which sends sort=title,
                "Price (cheapest first)" which sends sort=price
            - a dropdown that lets the user choose how many books are shown
              per page (5, 10 or 20). The default is 10.

        - The search and the genre filter must be able to be applied at the
          same time. Searching,
          filtering and sorting must all be performed by the BACK-END, not in
          the browser.

        - Display the books in a list (for example a Bootstrap "list-group").
          Each item must show:
            the title, the author, the genre, the language, the number of
            pages and the price
        - Each book must be a Link to its Book Details page, e.g. the book
          with id 13 links to "/books/13"

        - Add pagination controls below the list so the user can move between
          pages. The page that is currently being viewed should be highlighted,s
          and the controls must ask the BACK-END for each page.

        - Show a loading message while the data is being fetched
        - Show an error message if the API call fails
        - If no books are returned, display the message "No books found"

        - Refer to Figures 1 to 10 in the question paper
      */
}
