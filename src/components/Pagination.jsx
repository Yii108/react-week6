import PropTypes from "prop-types";

function Pagination({ pagination, changePage }) {
  const { current_page, total_pages, has_pre, has_next } = pagination;

  if (!total_pages || total_pages <= 1) return null;

  const handleClick = (event, page) => {
    event.preventDefault();
    changePage(page);
  };

  return (
    <nav aria-label="Page navigation">
      <ul className="pagination justify-content-center">
        <li className="page-item">
          <a
            href="/"
            aria-label="Previous"
            className={`page-link ${has_pre ? "" : "disabled"}`}
            onClick={(e) => handleClick(e, current_page - 1)}
          >
            <span aria-hidden="true">&laquo;</span>
          </a>
        </li>

        {Array.from({ length: total_pages }, (_, i) => (
          <li className="page-item" key={`${i}_page`}>
            <a
              className={`page-link ${i + 1 === current_page && "active"}`}
              href="/"
              onClick={(e) => handleClick(e, i + 1)}
            >
              {i + 1}
            </a>
          </li>
        ))}

        <li className="page-item">
          <a
            href="/"
            aria-label="Next"
            className={`page-link ${has_next ? "" : "disabled"}`}
            onClick={(e) => handleClick(e, current_page + 1)}
          >
            <span aria-hidden="true">&raquo;</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}

Pagination.propTypes = {
  pagination: PropTypes.shape({
    current_page: PropTypes.number,
    total_pages: PropTypes.number,
    has_pre: PropTypes.bool,
    has_next: PropTypes.bool,
  }).isRequired,
  changePage: PropTypes.func.isRequired,
};

export default Pagination;
