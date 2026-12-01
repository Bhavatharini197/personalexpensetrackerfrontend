import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm.jsx';
import { addExpense, errorText } from '../api.js';

export default function AddExpense() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const handleSubmit = async (data) => {
    setSaving(true);
    setMessage(null);
    try {
      await addExpense(data);
      setMessage({ type: 'success', text: 'Expense added.' });
      setFormKey((k) => k + 1); // clears the form
    } catch (err) {
      setMessage({ type: 'error', text: errorText(err) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="narrow">
      <h1>Add expense</h1>
      {message && <div className={`alert ${message.type}`}>{message.text}</div>}
      <ExpenseForm key={formKey} onSubmit={handleSubmit} submitLabel="Save expense" saving={saving} />
      <button className="btn link" onClick={() => navigate('/history')}>View all expenses</button>
    </section>
  );
}
