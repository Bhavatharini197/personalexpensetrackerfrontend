import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm.jsx';
import { errorText, getExpense, updateExpense } from '../api.js';

export default function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expense, setExpense] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    getExpense(id)
      .then(setExpense)
      .catch((err) => setMessage({ type: 'error', text: errorText(err) }));
  }, [id]);

  const handleSubmit = async (data) => {
    setSaving(true);
    setMessage(null);
    try {
      await updateExpense(id, data);
      navigate('/history', { state: { notice: 'Expense updated.' } });
    } catch (err) {
      setMessage({ type: 'error', text: errorText(err) });
      setSaving(false);
    }
  };

  return (
    <section className="narrow">
      <h1>Edit expense</h1>
      {message && <div className={`alert ${message.type}`}>{message.text}</div>}
      {expense ? (
        <ExpenseForm initial={expense} onSubmit={handleSubmit} submitLabel="Save changes" saving={saving} />
      ) : (
        !message && <p>Loading…</p>
      )}
    </section>
  );
}
