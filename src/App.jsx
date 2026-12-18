import { useState, useEffect } from "react";
import ShelfScreen from "./pages/ShelfScreen/ShelfScreen.jsx";

const INITIAL_BOOKS = [
  { id: 1, title: "Мастер и Маргарита", author: "Михаил Булгаков", read: true, color: "#4f6b52" },
  { id: 2, title: "1984", author: "Джордж Оруэлл", read: false, color: "#6b4f4f" },
  { id: 3, title: "Маленький принц", author: "Антуан де Сент-Экзюпери", read: false, color: "#4f5f6b" },
  { id: 4, title: "Преступление и наказание", author: "Фёдор Достоевский", read: true, color: "#6b5a4f" },
];

function createBook(title) {
  const colors = ["#4f6b52", "#6b4f4f", "#4f5f6b", "#6b5a4f", "#5a6b4f", "#5a4f6b"];
  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    title,
    author: "Автор не указан",
    read: false,
    color: colors[Math.floor(Math.random() * colors.length)],
  };
}

export default function App() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [showOnlyUnread, setShowOnlyUnread] = useState(false);

  useEffect(() => {
    const unreadCount = books.filter((book) => !book.read).length;
    document.title = `Shelf — ${unreadCount} непрочитанных`;
  }, [books]);

  function handleAddBook(title) {
    const newBook = createBook(title);
    setBooks((prevBooks) => [...prevBooks, newBook]);
  }

  function handleToggleRead(id) {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === id ? { ...book, read: !book.read } : book
      )
    );
  }

  function handleDeleteBook(id) {
    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
  }

  function handleToggleFilter(checked) {
    setShowOnlyUnread(checked);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div className="brand-name">Shelf</div>
        </div>
      </header>

      <ShelfScreen
        books={books}
        showOnlyUnread={showOnlyUnread}
        onToggleFilter={handleToggleFilter}
        onAddBook={handleAddBook}
        onToggleRead={handleToggleRead}
        onDeleteBook={handleDeleteBook}
      />
    </div>
  );
}
