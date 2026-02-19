import { Header } from "../components/Header";

export const About = () => {
  return (
    <>
      <Header />
      <div className="container">
        <div className="detail-page">
          <div style={{ padding: "40px" }}>
            <h1 className="detail-title">About BookFinder</h1>
            <div className="detail-description" style={{ marginTop: "24px" }}>
              <p style={{ marginBottom: "16px" }}>
                BookFinder is a simple application for searching and exploring books using the Open Library API.
              </p>
              <p style={{ marginBottom: "16px" }}>
                This project was created as part of a TypeScript and React learning assignment, demonstrating:
              </p>
              <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
                <li>TypeScript with React</li>
                <li>React Router for navigation</li>
                <li>API integration with proper error handling</li>
                <li>Loading states and user feedback</li>
                <li>Type-safe code without using 'any'</li>
              </ul>
              <p style={{ marginTop: "24px" }}>
                Data is provided by <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb" }}>Open Library</a>, 
                an open, editable library catalog.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
