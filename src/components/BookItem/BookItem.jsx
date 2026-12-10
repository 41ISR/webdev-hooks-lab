import './BookItem.css';

export default function BookItem({ book, onToggleRead, onDelete }) {
  return (
    <div className="book-row">
      <div className="book-cover" style={{ background: "#4f6b52" }}>
        {book.title.charAt(0).toUpperCase()}
      </div>

      <div className="book-info">
        <p className={`book-title ${book.read ? 'done' : ''}`}>{book.title}</p>
        <div className="book-author">{book.author}</div>
      </div>

      <div
        className={`read-check ${book.read ? 'checked' : ''}`}
        onClick={() => onToggleRead(book.id)}
      >
        <span className="check-circle">{book.read ? '✓' : ''}</span>
        <span className="read-label">Прочитано</span>
      </div>

      <button className="delete-btn" onClick={() => onDelete(book.id)} title="Убрать с полки">
        ✕
      </button>
    </div>
  );
}