import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchExpenses = async () => {
      const res = await axios.get('http://localhost:5000/api/expenses');
      setExpenses(res.data);
    };
    fetchExpenses();
  }, []);

  return (
    <div>
      <h2>Expenses</h2>
      <ul>
        {expenses.map((exp) => (
          <li key={exp._id}>
            {exp.note} - {exp.amount} - {exp.category}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
