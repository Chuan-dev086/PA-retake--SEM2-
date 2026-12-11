/*
  INSTRUCTION:
  - Import useState and useEffect from "react"
  - Import useParams and Link from "react-router"
  - Import the fetchBookById function from "../utils/api"
*/
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { fetchBookById } from "../utils/api";

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const laodData = async () => {
      setLoading(false);
      setError(null);

      try {
        const result = await fetchBookById(id);
        setBook(result);
      } catch (error) {
        console.error(error);
        setError("Could not load book");
      } finally {
        setLoading(false);
      }
    };
    laodData();
  }, [id]);

  /*
    INSTRUCTION:
    - Use useParams to read the book's id from the URL ("/books/:id")
    - Use useState to store the book returned by the API
    - Use useState to store a loading flag, an error message and whether the
      book was not found

    - Use useEffect to fetch the book from the back-end with fetchBookById.
      The effect must run again whenever the id in the URL changes.
  */

  return (
    <div>
      <Link to="/" className="px-0 mb-3 btn btn-link">
        ← Back to catalogue
      </Link>

      {loading && <p>Loading book...</p>}
      {!loading && error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && book === null && <p>Plant not found.</p>}

      {!loading && !error && book != null && (
        <div className="card">
          <div className="card-body">
            <h2 className="card-title h4"> {book.title} </h2>
            <p>by {book.author}</p>
            <p>{book.synopsis}</p>
            <ul className="mb-0 list-unstyled">
              <li>
                <strong>Genre:</strong> {book.genre}
              </li>
              <li>
                <strong>Language:</strong> {book.language}
              </li>
              <li>
                <strong>Pages:</strong> {book.pages}
              </li>
              <li>
                <strong>Publisher:</strong> {book.publisher}
              </li>
              <li>
                <strong>Year Published:</strong> {book.year}
              </li>
              <li>
                <strong>ISBN:</strong> {book.isbn}
              </li>
              <li>
                <strong>Price:</strong> RM {book.price.toFixed(2)}
              </li>
            </ul>
          </div>
        </div>
      )}

      {/*
        INSTRUCTION:
        - Add a "Back to catalogue" Link that goes back to "/"

        - Display every detail of the book:
            the title, the author, the synopsis, the genre, the language,
            the number of pages, the publisher, the year published, the ISBN
            and the price
          (for example inside a Bootstrap "card")

        - Show a loading message while the book is being fetched
        - Show an error message if the API call fails
        - If the API responds with 404, display the message "Book not found"

        - Refer to Figures 11 and 12 in the question paper
      */}
    </div>
  );
}

export default BookDetail;
