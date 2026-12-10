import { useState } from 'react';
import Input from '../Input/Input';
import Button from '../Button/Button';
import './BookForm.css';

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle('');
  };

  return (
    <form className="add-book-row" onSubmit={handleSubmit}>
      <Input value={title} onChange={setTitle} placeholder="Название книги..." />
      <Button type="submit" disabled={!title.trim()}>
        Добавить на полку
      </Button>
    </form>
  );
}