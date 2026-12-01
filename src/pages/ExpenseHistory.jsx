import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES, deleteExpense, errorText, getExpenses, money, niceDate } from '../api.js';

export default function ExpenseHistory() {
  const location = useLocation();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(
    location.state?.notice ? { type: 'success', text: location.state.notice } : null
  );
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const load = async () => {
    try {
      setExpenses(await getExpenses());
    } catch (err) {
      setMessage({ type: 'error', text: errorText(err) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (expense) => {
    if (!window.confirm(`Delete "${expense.title}"? This cannot be undone.`)) return;
    try {
      await deleteExpense(expense._id);
      setExpenses((list) => list.filter((e) => e._id !== expense._id));
      setMessage({ type: 'success', text: 'Expense deleted.' });
    } catch (err) {
      setMessage({ type: 'error', text: errorText(err) });
    }
  };

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const day = e.date.slice(0, 10);
      if (search && !e.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (category && e.category !== category) return false;
      if (from && day < from) return false;
      if (to && day > to) return false;
      return true;
    });
  }, [expenses, search, category, from, to]);

  const clear = () => { setSearch(''); setCategory(''); setFrom(''); setTo(''); };
  const total = filtered.reduce((sum, e) => sum + e.amount, 0);

  return (
    <section>
      <div className="head-row">
        <h1>Expense history</h1>
        <Link className="btn primary" to="/add">Add expense</Link>
      </div>

      {message && <div className={`alert ${message.type}`}>{message.text}</div>}

      <div className="card filters">
        <input placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
        <button className="btn" onClick={clear}>Clear filters</button>
      </div>

      {loading ? (
        <p>Loading…</p>
      ) : filtered.length === 0 ? (
        <div className="card empty">
          {expenses.length === 0
            ? 'No expenses yet. Add your first one to get started.'
            : 'No expenses match these filters.'}
        </div>
      ) : (
        <>
          <p className="muted">{filtered.length} expense{filtered.length !== 1 && 's'} · {money(total)} total</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th><th>Amount</th><th>Category</th><th>Date</th><th>Description</th><th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e) => (
                  <tr key={e._id}>
                    <td data-label="Title">{e.title}</td>
                    <td data-label="Amount" className="num">{money(e.amount)}</td>
                    <td data-label="Category"><span className="tag">{e.category}</span></td>
                    <td data-label="Date">{niceDate(e.date)}</td>
                    <td data-label="Description">{e.description || '—'}</td>
                    <td className="actions">
                      <Link className="btn small" to={`/edit/${e._id}`}>Edit</Link>
                      <button className="btn small danger" onClick={() => handleDelete(e)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
