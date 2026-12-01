import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { errorText, getSummary, money, niceDate } from '../api.js';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getSummary().then(setSummary).catch((err) => setError(errorText(err)));
  }, []);

  if (error) return <div className="alert error">{error}</div>;
  if (!summary) return <p>Loading…</p>;

  const categories = Object.entries(summary.categorySummary).sort((a, b) => b[1] - a[1]);
  const max = categories.length ? categories[0][1] : 1;

  return (
    <section>
      <div className="head-row">
        <h1>Dashboard</h1>
        <Link className="btn primary" to="/add">Add expense</Link>
      </div>

      <div className="stats">
        <div className="card stat main">
          <span>Total spent</span>
          <strong>{money(summary.totalExpenses)}</strong>
        </div>
        <div className="card stat">
          <span>Transactions</span>
          <strong>{summary.totalTransactions}</strong>
        </div>
        <div className="card stat">
          <span>Highest expense</span>
          <strong>{money(summary.highestExpense)}</strong>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <h2>Spending by category</h2>
          {categories.length === 0 ? (
            <p className="muted">No data yet. Add an expense to see the breakdown.</p>
          ) : (
            categories.map(([name, amount]) => (
              <div className="bar-row" key={name}>
                <div className="bar-label"><span>{name}</span><span>{money(amount)}</span></div>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${(amount / max) * 100}%` }} /></div>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <h2>Recent transactions</h2>
          {summary.recentTransactions.length === 0 ? (
            <p className="muted">Nothing here yet.</p>
          ) : (
            <ul className="recent">
              {summary.recentTransactions.map((e) => (
                <li key={e._id}>
                  <div><strong>{e.title}</strong><small>{e.category} · {niceDate(e.date)}</small></div>
                  <span>{money(e.amount)}</span>
                </li>
              ))}
            </ul>
          )}
          <Link className="btn link" to="/history">See all</Link>
        </div>
      </div>
    </section>
  );
}
