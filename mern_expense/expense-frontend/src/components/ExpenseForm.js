import React, { useState } from 'react';
import axios from 'axios';

const ExpenseForm = () => {
  const [expense, setExpense] = useState({
    note: '',
    amount: '',
    date: '',
    category: ''
  });

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/expenses', expense);
      alert('Expense added!');
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="note" placeholder="Note" onChange={handleChange} />
      <input name="amount" type="number" placeholder="Amount" onChange={handleChange} />
      <input name="date" type="date" onChange={handleChange} />
      <input name="category" placeholder="Category" onChange={handleChange} />
      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
