import React from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import CategoryForm from './components/categoryForm'
function App() {
  return (
    <div>
      <h1>Expense Tracker</h1>
      <CategoryForm />
      <ExpenseForm />
      <ExpenseList />
    </div>
  );
}

export default App;
