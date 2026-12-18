import BookForm from "../../components/BookForm/BookForm.jsx";
import FilterChip from "../../components/FilterChip/FilterChip.jsx";
import BookList from "../../components/BookList/BookList.jsx";

export default function ShelfScreen({ books, showOnlyUnread, onToggleFilter, onAddBook, onToggleRead, onDeleteBook }) {
  const visibleBooks = showOnlyUnread ? books.filter((book) => !book.read) : books;

  return (
    <section className="screen active">
      <p className="greeting">Добрый вечер</p>
      <p className="greeting-sub">Ваша личная полка для чтения</p>

      <BookForm onAdd={onAddBook} />

      <div className="list-toolbar">
        <span className="toolbar-title">Книги</span>
        <FilterChip
          id="filterCheckbox"
          label="Только непрочитанные"
          checked={showOnlyUnread}
          onChange={onToggleFilter}
        />
      </div>

      <BookList books={visibleBooks} onToggleRead={onToggleRead} onDelete={onDeleteBook} />
    </section>
  );
}
