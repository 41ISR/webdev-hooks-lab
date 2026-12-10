import { useState } from 'react';
import ShelfScreen from './pages/ShelfScreen/ShelfScreen';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [showOnlyUnread, setShowOnlyUnread] = useState(false);

  const handleAdd = (title) => {
    const newBook = {
      id: Date.now(),
      title: title,
      author: 'Неизвестный автор',
      read: false,
    };
    setBooks((prev) => [...prev, newBook]);
  };

  const handleDelete = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  const handleToggleRead = (id) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, read: !book.read } : book
      )
    );
  };

  const handleToggleFilter = () => {
    setShowOnlyUnread((prev) => !prev);
  };

  return (
    <div className="app">
      <div className="app-header">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div className="brand-name">Shelf</div>
        </div>
      </div>

      <ShelfScreen
        books={books}
        showOnlyUnread={showOnlyUnread}
        onAdd={handleAdd}
        onDelete={handleDelete}
        onToggleRead={handleToggleRead}
        onToggleFilter={handleToggleFilter}
      />
    </div>
  );
}

export default App;