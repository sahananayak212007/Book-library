import { useEffect, useState } from 'react';
import { api } from './api.js';

const empty = { title: '', author: '', category: '', status: 'Available' };

export default function Books() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let current = true;
    api(`/books?search=${encodeURIComponent(search)}`)
      .then((data) => current && setBooks(data))
      .catch((e) => current && setError(e.message));
    return () => { current = false; };
  }, [search, version]);

  const run = async (action) => {
    setError('');
    try {
      await action();
      setVersion((v) => v + 1);
    } catch (e) {
      setError(e.message);
    }
  };
  const reset = () => { setForm(empty); setEditId(null); };
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = (e) => {
    e.preventDefault();
    run(async () => {
      await api(editId ? `/books/${editId}` : '/books', editId ? 'PUT' : 'POST', form);
      reset();
    });
  };

  return (
    <>
      <form onSubmit={save}>
        <h2>{editId ? 'Edit Book' : 'Add Book'}</h2>
        {['title', 'author', 'category'].map((f) => (
          <input key={f} name={f} placeholder={f} value={form[f]} onChange={change} required />
        ))}
        <select name="status" value={form.status} onChange={change}>
          <option>Available</option>
          <option>Issued</option>
        </select>
        <button>{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      {error && <p className="error">{error}</p>}
      <input placeholder="Search by title or author" value={search} onChange={(e) => setSearch(e.target.value)} />

      {books.length === 0 && <p>No books found.</p>}
      {books.map((b) => (
        <article key={b._id}>
          <h3>{b.title}</h3>
          <p>{b.author} · {b.category} · <strong>{b.status}</strong></p>
          <button onClick={() => run(() => api(`/books/${b._id}`, 'PUT', { status: b.status === 'Available' ? 'Issued' : 'Available' }))}>
            Mark {b.status === 'Available' ? 'Issued' : 'Available'}
          </button>
          <button onClick={() => { setEditId(b._id); setForm({ title: b.title, author: b.author, category: b.category, status: b.status }); scrollTo(0, 0); }}>
            Edit
          </button>
          <button onClick={() => confirm('Delete this book?') && run(async () => {
            await api(`/books/${b._id}`, 'DELETE');
            if (editId === b._id) reset();
          })}>
            Delete
          </button>
        </article>
      ))}
    </>
  );
}
