import { useState } from 'react';
import { CATEGORIES } from '../api.js';

const today = () => new Date().toISOString().slice(0, 10);

export default function ExpenseForm({ initial, onSubmit, submitLabel, saving }) {
  const [form, setForm] = useState({
    title: initial?.title || '',
    amount: initial?.amount ?? '',
    category: initial?.category || '',
    date: initial?.date ? initial.date.slice(0, 10) : today(),
    description: initial?.description || '',
  });
  const [errors, setErrors] = useState({});

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Enter a title.';
    if (form.amount === '' || Number(form.amount) <= 0) e.amount = 'Enter an amount greater than 0.';
    if (!form.category) e.category = 'Choose a category.';
    if (!form.date) e.date = 'Choose a date.';
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSubmit({ ...form, title: form.title.trim(), amount: Number(form.amount) });
    }
  };

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <label>
        Title
        <input name="title" value={form.title} onChange={change} placeholder="e.g. Lunch" />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </label>

      <div className="row">
        <label>
          Amount (₹)
          <input name="amount" type="number" min="0" step="0.01" value={form.amount} onChange={change} />
          {errors.amount && <span className="field-error">{errors.amount}</span>}
        </label>
        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={change} />
          {errors.date && <span className="field-error">{errors.date}</span>}
        </label>
      </div>

      <label>
        Category
        <select name="category" value={form.category} onChange={change}>
          <option value="">Choose a category</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        {errors.category && <span className="field-error">{errors.category}</span>}
      </label>

      <label>
        Description <small>(optional)</small>
        <textarea name="description" rows="3" value={form.description} onChange={change} />
      </label>

      <button className="btn primary" disabled={saving}>{saving ? 'Saving…' : submitLabel}</button>
    </form>
  );
}
