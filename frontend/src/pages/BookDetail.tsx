import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { booksApi } from "../api/booksApi";
import type { BookDetails, AuthorInfo } from "../types";
import { Loader } from "../components/Loader";
import { ErrorMessage } from "../components/ErrorMessage";
import { Header } from "../components/Header";

export const BookDetail = () => {
  const { workId } = useParams<{ workId: string }>();
  const [book, setBook] = useState<BookDetails | null>(null);
  const [author, setAuthor] = useState<AuthorInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookDetails = async () => {
    if (!workId) return;

    setLoading(true);
    setError(null);
    try {
      const bookData = await booksApi.getBookDetails(workId);
      setBook(bookData);

      if (bookData.authors && bookData.authors.length > 0) {
        const authorKey = bookData.authors[0].author.key;
        if (authorKey) {
          try {
            const authorData = await booksApi.getAuthorInfo(authorKey);
            setAuthor(authorData);
          } catch (err) {
            
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch book details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookDetails();
  }, [workId]);

  const getCoverUrl = (coverId?: number) => {
    return coverId
      ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
      : "https://via.placeholder.com/600x600/4F46E5/ffffff?text=No+Cover";
  };

  const getDescription = (desc?: string | { value: string }) => {
    if (!desc) return "No description available.";
    return typeof desc === "string" ? desc : desc.value;
  };

  if (loading) return <><Header /><Loader /></>;
  if (error) return <><Header /><ErrorMessage message={error} onRetry={fetchBookDetails} /></>;
  if (!book) return <><Header /><ErrorMessage message="Book not found" /></>;

  return (
    <>
      <Header />
      <div className="container">
        <Link to="/" className="back-button">
          <span className="back-icon">←</span>
          Back to List
        </Link>

        <div className="detail-page">
          <div className="detail-container">
            <div className="detail-image-section">
              <img
                src={getCoverUrl(book.covers?.[0])}
                alt={book.title}
                className="detail-main-image"
              />
            </div>

            <div className="detail-content-section">
              <div className="detail-header">
                <h1 className="detail-title">{book.title}</h1>
                {author && (
                  <p className="detail-subtitle">by {author.name}</p>
                )}
                <div className="detail-meta">
                  <div className="detail-stats">
                    {book.first_publish_date && (
                      <span className="stat-item">
                        <span>📅</span>
                        <span>Published: {book.first_publish_date}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h2 className="section-title">Description</h2>
                <div className="detail-description">
                  <p>{getDescription(book.description)}</p>
                </div>
              </div>

              {book.subjects && book.subjects.length > 0 && (
                <div className="detail-section">
                  <h2 className="section-title">Subjects</h2>
                  <div className="detail-tags">
                    {book.subjects.slice(0, 10).map((subject, idx) => (
                      <span key={idx} className="tag">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {author && (
                <div className="detail-section">
                  <h2 className="section-title">About the Author</h2>
                  <table className="info-table">
                    <tbody>
                      <tr>
                        <th>Name</th>
                        <td>{author.name}</td>
                      </tr>
                      {author.birth_date && (
                        <tr>
                          <th>Birth Date</th>
                          <td>{author.birth_date}</td>
                        </tr>
                      )}
                      {author.bio && (
                        <tr>
                          <th>Biography</th>
                          <td>{getDescription(author.bio)}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="detail-section" style={{ borderBottom: "none" }}>
                <div className="action-buttons">
                  <button
                    className="primary-button"
                    onClick={() => window.open(`https://openlibrary.org${book.key}`, "_blank")}
                  >
                    View on Open Library
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
