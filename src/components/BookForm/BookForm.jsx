import { useState } from "react";
import Input from "../Input/Input.jsx";
import Button from "../Button/Button.jsx";

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onAdd(trimmedTitle);
    setTitle("");
  }

  return (
    <form className="add-book-row" onSubmit={handleSubmit}>
      <Input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Название книги..."
      />
      <Button type="submit">Добавить на полку</Button>
    </form>
  );
}
