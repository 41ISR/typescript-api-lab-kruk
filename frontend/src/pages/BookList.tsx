import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { booksApi } from "../api/booksApi";
import type { Book } from "../types";
import { Loader } from "../components/Loader";
import { ErrorMessage } from "../components/ErrorMessage";
import { Header } from "../components/Header";

export const BookList = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("javascript");
  const [inputValue, setInputValue] = useState("javascript");

  const fetchBooks = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await booksApi.searchBooks(query);
      setBooks(response.docs);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(searchQuery);
  }, [searchQuery]);

  const handleSearch = () => {
    if (inputValue.trim()) {
      setSearchQuery(inputValue.trim());
    }
  };

  const getCoverUrl = (coverId?: number) => {
    return coverId
      ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
      : "https://via.placeholder.com/400x300/4F46E5/ffffff?text=No+Cover";
  };

  return (
    <>
      <Header />
      <div className="container">
        <section className="search-filter-section">
          <div className="search-bar">
            <input
              type="text"
              className="search-input"
              placeholder="Search for books..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            <button className="search-button" onClick={handleSearch}>
              Search
            </button>
          </div>
        </section>

        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={() => fetchBooks(searchQuery)} />}

        {!loading && !error && books.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">📚</div>
            <h2 className="empty-state-title">No books found</h2>
            <p className="empty-state-text">Try searching for something else</p>
          </div>
        )}

        {!loading && !error && books.length > 0 && (
          <>
            <div className="controls-bar">
              <div className="results-count">Showing {books.length} results</div>
            </div>

            <div className="cards-grid">
              {books.map((book) => {
                const workId = book.key.split('/').pop() || '';
                
                return (
                  <Link
                    key={book.key}
                    to={`/book/works/${workId}`}
                    className="card"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <div className="card-image-wrapper">
                      <img
                        src={getCoverUrl(book.cover_i)}
                        alt={book.title}
                        className="card-image"
                      />
                    {book.first_publish_year && (
                      <span className="badge">{book.first_publish_year}</span>
                    )}
                  </div>
                  <div className="card-content">
                    <h3 className="card-title">{book.title}</h3>
                    <p className="card-description">
                      {book.author_name?.join(", ") || "Unknown Author"}
                    </p>
                    <div className="card-tags">
                      {book.subject?.slice(0, 2).map((subject, idx) => (
                        <span key={idx} className="tag">
                          {subject}
                        </span>
                      ))}
                    </div>
                    <div className="card-footer">
                      {book.ratings_average && (
                        <div className="card-rating">
                          <span className="star-icon">★</span>
                          <span>{book.ratings_average.toFixed(1)}</span>
                          {book.ratings_count && (
                            <span style={{ color: "#9ca3af" }}>
                              ({book.ratings_count})
                            </span>
                          )}
                        </div>
                      )}
                      <div className="card-stats">
                        {book.number_of_pages_median && (
                          <span className="stat-item">
                            <span>📄</span>
                            <span>{book.number_of_pages_median}p</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
};
