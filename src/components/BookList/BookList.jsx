import BookItem from "../BookItem/BookItem.jsx";

export default function BookList({ books, onToggleRead, onDelete }) {
  if (books.length === 0) {
    return <p className="empty-note">На этой полке пока пусто.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          onToggleRead={onToggleRead}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
