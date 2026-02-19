import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BookList } from "./pages/BookList";
import { BookDetail } from "./pages/BookDetail";
import { About } from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/book/works/:workId" element={<BookDetail />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
