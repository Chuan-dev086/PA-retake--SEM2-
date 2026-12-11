/*
  INSTRUCTION:
  - Import Routes, Route and Link from "react-router"
  - Import the BookList component from "./components/BookList"
  - Import the BookDetail component from "./components/BookDetail"
*/

import { Routes, Route, Link } from "react-router";
import BookList from "./components/BookList";
import BookDetail from "./components/BookDetail";

function App() {
  /*
    INSTRUCTION:
    - Add a header at the top of the page with the name of the shop
      (Halaman Books) and a short description of it. The shop name must be a
      Link back to the catalogue ("/").
    - Below the header, set up the routes using <Routes> and <Route>:
        "/"           -> BookList   (the catalogue)
        "/books/:id"  -> BookDetail (the details of one book)
    - The header must appear on both pages
    - Refer to Figures 1 and 11 in the question paper for the expected layout
  */

  return (
    <div className="container py-4">
      {/* Your header and routes go here */}
      <header className="pb-3 mb-4 border-bottom">
        <h1 className="mb-1 h3">
          <Link to="/" className="text-reset text-decoration-none">
            Halaman Books
          </Link>
        </h1>
        <p className="mb-0 text-muted">
          An independent bookshop - fiction, mysteries,history and more
        </p>
      </header>

      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/books/:id" element={<BookDetail />}/>
      </Routes>
    </div>
  );
}

export default App;
