import { NavLink, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import AddExpense from './pages/AddExpense.jsx';
import ExpenseHistory from './pages/ExpenseHistory.jsx';
import EditExpense from './pages/EditExpense.jsx';

export default function App() {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <span className="brand">Expense Tracker</span>
          <nav>
            <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/add">Add expense</NavLink>
            <NavLink to="/history">History</NavLink>
          </nav>
        </div>
      </header>
      <main className="page">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddExpense />} />
          <Route path="/history" element={<ExpenseHistory />} />
          <Route path="/edit/:id" element={<EditExpense />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
