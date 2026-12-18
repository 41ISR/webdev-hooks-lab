export default function BookItem({ book, onToggleRead, onDelete }) {
  const { id, title, author, read, cover, color } = book;
  const initial = title.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="book-row">
      <div className="book-cover" style={{ background: color }} aria-hidden="true">
        {initial}
      </div>
      <div className="book-info">
        <p className={`book-title ${read ? "done" : ""}`}>{title}</p>
        <div className="book-author">{author}</div>
      </div>

      <button
        type="button"
        className={`read-check ${read ? "checked" : ""}`}
        onClick={() => onToggleRead(id)}
        aria-pressed={read}
        aria-label={read ? `Отметить как непрочитанную: ${title}` : `Отметить как прочитанную: ${title}`}
      >
        <span className="check-circle">{read ? "✓" : ""}</span>
        <span className="read-label">{read ? "Прочитано" : "Не прочитано"}</span>
      </button>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(id)}
        title={`Удалить «${title}»`}
        aria-label={`Удалить книгу ${title}`}
      >
        ×
      </button>
    </div>
  );
}
