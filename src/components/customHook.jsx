import { useState, useEffect } from "react";

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const storedExpenses = localStorage.getItem("expenses");
    if (storedExpenses) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setExpenses(JSON.parse(storedExpenses));
    }
  }, []);

  useEffect(() => {
    if (expenses.length === 0) return;
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function handleAddExpense(expense) {
    setExpenses((prev) => [...prev, expense]);
  }

  function handleReset() {
    setExpenses([]);
  }
  return { expenses, handleReset, handleAddExpense };
}
