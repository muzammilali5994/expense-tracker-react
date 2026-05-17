import { useEffect, useState } from "react";
import "./App.css";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";

function App() {
  const [expenses, setExpenses] = useState([]);

  // Load From localStorage
  useEffect(() => {
    const savedExpenses = JSON.parse(
      localStorage.getItem("expenses")
    );

    if (savedExpenses) {
      setExpenses(savedExpenses);
    }
  }, []);

  // Save To localStorage
  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  // Add Expense
  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  // Delete Expense
  const deleteExpense = (id) => {
    const filteredExpenses = expenses.filter(
      (expense) => expense.id !== id
    );

    setExpenses(filteredExpenses);
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <ExpenseForm addExpense={addExpense} />

      <Summary expenses={expenses} />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
      />
    </div>
  );
}

export default App;