function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <ul className="pagination justify-content-center">
      <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
        <button
          type="button"
          className="page-link"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>
      </li>

      {pages.map((pageNumber) => (
        <li
          className={page === pageNumber ? "page-item active" : "page-item"}
          key={pageNumber}
        >
          <button
            type="button"
            className="page-link"
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        </li>
      ))}

      <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
        <button
          type="button"
          className="page-link"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </li>
    </ul>
  );
}

export default Pagination;
